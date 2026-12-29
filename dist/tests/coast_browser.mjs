// Mobile layout, native WAV, recovery from a saved kit conflict and a
// non-SIMD device. The test does not claim physical Bluetooth coverage.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {APP_VERSION} from '../src/constants.js';
import {composeGenreSong} from '../src/genres/catalog_361.js';
import {createHash} from 'node:crypto';

const root=resolve(process.argv[2]??'.'),base='https://workshop.test/rock-n-rolla/';
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--mute-audio']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[],requests=[];
page.on('pageerror',e=>errors.push(e.message));
page.setDefaultTimeout(120000);
const change=(id,value)=>page.evaluate(([id,value])=>{
  const el=document.getElementById(id);el.value=value;
  el.dispatchEvent(new Event('change',{bubbles:true}));
},[id,value]);
const ready=async()=>{
  await page.waitForFunction(()=>window.RNR_WORKSHOP &&
    (RNR_WORKSHOP.state.engineStatus==='failed'||(RNR_WORKSHOP.state.mixedMaster&&RNR_WORKSHOP.state.engineStatus==='ready')));
  assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.engineError),null);
};
const save=async id=>{
  const wait=page.waitForEvent('download');
  await page.locator('#'+id).evaluate(el=>el.click());
  const item=await wait;
  return readFile(await item.path());
};
const tab=key=>page.click('[data-tab="tab-'+key+'"]');
try{
  await page.route('**/*',async route=>{
    const url=route.request().url();
    if(!url.startsWith(base)){errors.push(url);return route.abort();}
    const name=url.slice(base.length)||'index.html';
    requests.push(name);
    const type=({js:'text/javascript',html:'text/html',css:'text/css',json:'application/json',
      wasm:'application/wasm',wav:'audio/wav'})[name.split('.').at(-1)]||'application/octet-stream';
    try{return await route.fulfill({contentType:type,body:await readFile(resolve(root,name))});}
    catch{errors.push('Missing '+name);return route.abort();}
  });
  await page.addInitScript(()=>{
    const validate=WebAssembly.validate.bind(WebAssembly);
    WebAssembly.validate=bytes=>bytes?.[bytes.length-19]===253?false:validate(bytes);
    window.framesPainted={vizCanvas:0,vizScope:0};
    window.overlappingLabels=[];
    const write=CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText=function(text,x,y,...args){
      if(this.canvas.id==='vizCanvas'&&y===13){
        const end=x+this.measureText(text).width;
        if(x<=this.labelX)this.labelEnd=0;
        if(x<this.labelEnd||end>this.canvas.width)overlappingLabels.push(text);
        this.labelX=x;
        this.labelEnd=end;
      }
      return write.call(this,text,x,y,...args);
    };
    for(const name of ['fillRect','clearRect','stroke']){
      const native=CanvasRenderingContext2D.prototype[name];
      CanvasRenderingContext2D.prototype[name]=function(...args){
        if(this.canvas.id in framesPainted)framesPainted[this.canvas.id]++;
        return native.apply(this,args);
      };
    }
  });
  await page.goto(base);
  await page.waitForFunction(()=>window.RNR_WORKSHOP?.state.song);
  assert.equal(await page.inputValue('#rate17'),'48000');
  assert.equal(await page.inputValue('#subgenreSelect'),'game:surf_rock');
  await change('genreSelect','');
  assert.equal(await page.locator('#subgenreSelect option:not([disabled])').count(),361);
  assert.equal(await page.locator('#subgenreSelect optgroup').count(),0);
  await change('structureSelect','simple');
  await ready();
  const titles=await page.evaluate(()=>{
    const {state}=RNR_WORKSHOP;
    const audio=state.mixedMaster,score=state.song,seed=state.seed;
    const names=[state.title];
    for(let i=0;i<24;i++){
      document.getElementById('rollTitleBtn').click();
      names.push(document.getElementById('songTitleInput').value);
    }
    return {names,intact:audio===state.mixedMaster&&score===state.song&&state.seed===seed};
  });
  assert(titles.intact);
  assert.equal(new Set(titles.names).size,25);
  assert(titles.names.every(n=>n&&!/Mixtape|Voice Memo|Cassette|Flip Phone|Ringtone/.test(n)));
  await page.fill('#songTitleInput','Our Working Title');
  const pcm=await page.evaluate(async()=>{
    const el=document.getElementById('masterPlayer'), {mixedMaster:m,performance:p}=RNR_WORKSHOP.state;
    if(!el.isConnected||!el.hasAttribute('playsinline')||el.preload!=='auto')throw Error('Player missing');
    const body=await (await fetch(el.src)).arrayBuffer();
    const hash=await crypto.subtle.digest('SHA-256',body);
    return {digest:Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join(''),
      frames:m.metrics.measuredFrames,written:Math.round(p.musicalDurationSec*m.sampleRate),
      total:m.length,rate:m.sampleRate,lufs:m.metrics.lufs};
  });
  assert(Math.abs(pcm.lufs+14)<=.5);
  assert.equal(pcm.rate,48000);assert.equal(pcm.frames,pcm.written);assert(pcm.frames<pcm.total);
  const wav=await save('exportWavBtn');
  assert.equal(createHash('sha256').update(wav).digest('hex'),pcm.digest);
  assert.equal(wav.length,44+4*pcm.total);
  assert.deepEqual(await page.evaluate(()=>overlappingLabels),[]);
  assert.equal(await page.innerText('#vizModeBtn'),'Roll');
  if(process.env.COAST_CAPTURE)await page.screenshot({path:process.env.COAST_CAPTURE});
  await page.click('#playBtn');
  await page.waitForFunction(()=>RNR_WORKSHOP.getTransportState().pausedAtSec>.14);
  const painted=await page.evaluate(()=>({...framesPainted,head:vizHead.style.transform}));
  await page.waitForFunction(last=>document.getElementById('vizHead').style.transform!==last,painted.head);
  assert.deepEqual(await page.evaluate(()=>framesPainted),{vizCanvas:painted.vizCanvas,vizScope:painted.vizScope});
  await tab('qa');
  const notes=page.locator('#listenerNotes');
  await notes.locator('[name=output]').selectOption('Bluetooth');
  await page.click('#markMoment');
  assert.equal(await notes.locator('[name=source]').inputValue(),'Native WAV');
  assert.equal(await notes.locator('[name=markedRate]').inputValue(),'48000');
  assert(+await notes.locator('[name=seconds]').inputValue()>0);
  await tab('studio');
  await page.click('#stopBtn');
  console.log('PASS mobile transport, static canvas, preloaded 48 kHz WAV, identical exported master and musical LUFS window');
  await change('tempoFeel','slow');await ready();
  assert.equal(await page.inputValue('#songTitleInput'),'Our Working Title');
  const fixed=await page.inputValue('#tempoRange');
  await page.locator('#tempoRange').evaluate((el,fixed)=>{
    el.value=fixed==='103'?'107':'103';
    el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'));
  },fixed);
  await ready();
  assert.equal(await page.isChecked('#lockBpm'),false);
  await page.click('#genBtn');await ready();
  assert.equal(await page.inputValue('#tempoFeel'),'auto');
  assert.notEqual(await page.inputValue('#songTitleInput'),'Our Working Title');
  console.log('PASS 25 distinct period suggestions, unchanged score and master on title rolls, working title kept during edits');
  const s=await page.evaluate(()=>{const {song:s,seed}=RNR_WORKSHOP.state;return {seed,bpm:s.bpm,tonic:s.tonic};});
  const expected=composeGenreSong('surf_rock',s.seed);
  assert.equal(s.bpm,expected.bpm);assert.equal(s.tonic,expected.tonic);
  console.log('PASS one-shot slider and deterministic seed/key/tempo parity with game');
  await tab('recording');
  await page.click('#neuralRack summary');
  await change('namPreset','deluxe');await page.click('#namPrint');await ready();
  assert.match(await page.innerText('#namTitle'),/SIMD unavailable/);
  assert(!requests.some(path=>path.includes('deluxe.nam')||path.includes('deluxe-lstm.wasm')));
  assert(requests.some(path=>path.endsWith('spring-akg.wav'))&&requests.some(path=>path.endsWith('vintage-us.wav')));
  assert(await page.isEnabled('#playBtn'));
  console.log('PASS simulated device without WASM SIMD, visible bypass, cabinet and spring remain playable');
  await page.click('#namOff');await ready();
  await tab('editor');
  const project=JSON.parse(await save('saveProject'));
  assert.equal(project.appVersion,APP_VERSION);
  const z=composeGenreSong('zydeco',1234,{blueprintVersion:25,structure:'simple',rate17:'22050',routeDrums:'acousticKit'});
  project.seed=z.seed;project.musicSpec=z.spec;project.title='Hand percussion';
  project.edits=[];delete project.history;delete project.sectionTakes;
  await page.locator('#openProject').setInputFiles({name:'legacy.rnrproj',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(project))});
  await page.waitForFunction(()=>RNR_WORKSHOP.state.song.spec.genreId==='zydeco');await ready();
  assert.equal(await page.inputValue('#routeDrums'),'auto');
  const recovered=JSON.parse(await save('saveProject'));
  assert.equal(recovered.musicSpec.routeDrums,'auto');
  await tab('studio');
  const spec=JSON.parse(await save('exportJsonBtn'));
  assert.equal(spec.version,APP_VERSION);assert.equal(spec.sampleRate,22050);
  assert.equal(spec.musicSpec.routeDrums,'auto');
  const midi=await save('exportMidiBtn');
  assert.equal(midi.toString('ascii',0,4),'MThd');
  assert.equal(midi.readUInt16BE(10),4);
  const daw=await save('exportDawBtn');
  assert.equal(daw.toString('ascii',0,2),'PK');
  assert(daw.includes(Buffer.from('version="'+APP_VERSION+'"')));
  for(const part of ['lead','chords','bass','drums'])assert(daw.includes(Buffer.from('audio/'+part+'.wav')));
  await change('recording','basement');await ready();
  assert(await page.isDisabled('#stereoWidthRange'));
  await change('recording','digital');await ready();
  assert(await page.isEnabled('#stereoWidthRange'));
  assert.deepEqual(errors,[]);
  console.log('PASS kit-safe project restore, synchronized MIDI and DAW exports, mono width controls, no external calls');
} catch(error){
  console.error(errors,await page.evaluate(()=>({status:window.RNR_WORKSHOP?.state.engineStatus,editor:document.querySelector('#editStatus')?.textContent})));
  throw error;
} finally {await browser.close();}
