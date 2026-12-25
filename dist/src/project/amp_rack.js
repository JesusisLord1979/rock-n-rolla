import {supportsSimd,applyNeuralAmp, ampPresets, cabinetPresets, validateAmp, setNAMRuntime} from './amp.ts';

export function bindNeuralRack(host, commit) {
  host.innerHTML=`<details class="score-editor"><summary>Lead amp · <span id="namTitle">Bypassed</span></summary>
    <p class="text-sm text-slate-300 mt-2">This insert follows the guitar rig. For a clean input, choose Direct electric and bypass the guitar amp. An imported speaker impulse replaces this insert’s cabinet.</p>
    <div class="score-controls">
      <label>Neural model<select id="namPreset"></select></label>
      <label>Drive <output id="namDb">0 dB</output><input type="range" id="namDrive" min="-18" max="18" value="0" step="1"></label>
      <label>Cabinet<select id="namCab"></select></label>
      <button id="namPrint" type="button">Apply amp</button>
      <button id="namOff" type="button">Bypass</button>
    </div>
    <div class="score-controls"><label>Local NAM model<input id="namFile" type="file" accept=".nam" style="width:100%;max-width:17rem"></label></div>
    <p class="text-xs text-slate-400">Deluxe Reverb uses Steven Atkinson’s captured vibrato channel. It takes longer to render and requires WebAssembly SIMD. The other three presets are modeled circuits. Imported mono NAM files (≤1 MiB) are saved in the project.</p>
    <details><summary>Enable A2, WaveNet and multilayer models</summary>
      <p class="text-xs text-slate-400">For this session, select dist/nam-engine.wasm from neural-amp-modeler-wasm 4.1.0. The file is checked locally. Built-in presets, single-layer LSTMs and 3 × 24 LSTMs work without it.</p>
      <label>Optional engine <input id="namRuntime" type="file" accept=".wasm" style="width:100%;max-width:17rem"></label>
    </details>
    <output id="namStatus"  role="status" class="text-sm text-sky-300"></output>
  </details>`;
  const el=id=>host.querySelector('#nam'+id);
  const preset=el('Preset'), cabinet=el('Cab'), drive=el('Drive'), status=el('Status'), file=el('File');
  for (const [id,name] of Object.entries(ampPresets)) preset.add(new Option(name,id));
  for (const [id,name] of Object.entries(cabinetPresets)) cabinet.add(new Option(name,id));
  let capture, current=null, controller, revision=0;
  const label=()=>{el('Db').textContent=Number(drive.value)+' dB';};
  drive.oninput=label;
  const choose=()=>{
    preset.querySelector('option[value="custom"]')?.remove();
    if(capture) preset.add(new Option(capture.name,'custom'));
  };
  const bypassed=()=>current?.preset==='deluxe'&&!supportsSimd();
  function restore(rig) {
    if(rig) validateAmp(rig);
    ++revision;
    capture=rig?.capture;
    choose();
    current=rig??null;
    preset.value=rig?.preset??'copper';
    cabinet.value=rig?.cabinet??'open';
    drive.value=rig?.driveDb??0;
    label();
    el('Off').disabled=!rig;
    el('Title').textContent=rig?preset.selectedOptions[0].text:'Bypassed';
    if(bypassed()){
      el('Title').textContent='Deluxe bypassed · SIMD unavailable';
      status.textContent='This device cannot run the Deluxe capture. Using the cabinet and spring controls instead.';
    }else status.textContent='';
  }
  function draft(){
    const rig={preset:preset.value,driveDb:Number(drive.value),cabinet:cabinet.value};
    if (rig.preset==='custom') rig.capture=capture;
    validateAmp(rig);
    return rig;
  }
  el('Runtime').onchange=async event=>{
    const binary=event.target.files[0];event.target.value='';if(!binary)return;
    try{
      if(binary.size>1024*1024) throw Error('Select the version 4.1.0 engine.');
      await setNAMRuntime(await binary.arrayBuffer());
      status.textContent='A2 engine verified for this session. Choose Apply amp to render.';
    }catch(e){status.textContent=e.message;}
  };
  file.onchange=async()=>{
    const target=file.files[0];file.value='';if(!target)return;
    const request=++revision;
    try {
      if(target.size>1024*1024) throw Error('Choose a NAM file no larger than 1 MiB.');
      const candidate={name:target.name,json:await target.text()};
      if(request!==revision)return;
      validateAmp({preset:'custom',capture:candidate,cabinet:'none',driveDb:0});
      capture=candidate;choose();preset.value='custom';
      status.textContent='Model loaded locally. Choose Apply amp to render.';
    } catch(e){if(request===revision)status.textContent='Cannot load this NAM model. '+e.message;}
  };
  async function apply(rig) {
    restore(rig);
    if(rig&&!bypassed()) status.textContent='Preparing the lead…';
    await commit(rig);
  }
  el('Print').onclick=()=>apply(draft());
  el('Off').onclick=()=>apply(null);
  restore(null);
  return {
    restore,
    get bypassed(){return bypassed();},
    get rig(){return current;},
    cancel(){controller?.abort();},
    async render(stem,rate,overrideCab){
      const rig=current;
      if(!rig)return stem;
      controller?.abort();
      const job=new AbortController();
      controller=job;
      status.textContent='Rendering the neural amp…';
      try{
        const processed=await applyNeuralAmp(stem,rate,overrideCab?{...rig,cabinet:'none'}:rig,{signal:job.signal});
        if(!job.signal.aborted) status.textContent='Applied · '+rig.driveDb+' dB · '+(overrideCab?'external impulse':cabinetPresets[rig.cabinet]);
        return processed;
      }catch(e){
        if(!job.signal.aborted) status.textContent='Amp failed. '+e.message+' Try Bypass.';
        throw e;
      }finally{if(controller===job)controller=null;}
    }
  };
}
