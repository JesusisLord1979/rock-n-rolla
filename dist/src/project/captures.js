import {renderInsert,aborted} from './offline_render.ts';
// Process only the supplied lead. The spring send is parallel and upstream of
// the amp. The speaker response replaces the modeled box after the drive stage.
import captures from '../../assets/captures/manifest.json' with {type:'json'};
import {applyNeuralAmp,supportsSimd} from './amp.ts';
import {processRig,bulletHarp} from '../studio.js';
const cache=new Map();
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
async function impulse(name,ctx,base){
  const meta=captures[name];
  if(!meta)throw Error('Unknown cabinet or spring');
  const url=new URL('assets/captures/'+name,base).href;
  const key=url+'#'+ctx.sampleRate;
  if(!cache.has(key)){
    const task=(async()=>{
      const response=await fetch(url);
      if(!response.ok)throw Error('Cannot load '+meta.name);
      const bytes=await response.arrayBuffer();
      const digest=await crypto.subtle.digest('SHA-256',bytes);
      if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!==meta.sha256)
        throw Error('Impulse checksum mismatch: '+meta.name);
      const ir=await ctx.decodeAudioData(bytes);
      if(ir.numberOfChannels!==meta.channels||Math.abs(ir.duration-meta.frames/meta.sampleRate)>2/ctx.sampleRate)
        throw Error('Invalid response: '+meta.name);
      // Resampling an impulse changes its area. Preserve calibrated passband gain.
      const scale=meta.sampleRate/ctx.sampleRate*10**(meta.gainDb/20);
      for(let c=0;c<ir.numberOfChannels;c++){
        const data=ir.getChannelData(c);
        for(let j=0;j<data.length;j++)data[j]*=scale;
      }
      return ir;
    })();
    cache.set(key,task);
    task.catch(()=>cache.delete(key));
  }
  return cache.get(key);
}
function springPath(ctx,source,ir,settings){
  const drive=clamp(settings.dwell??55,0,100)/100;
  const tone=clamp(settings.tone??60,0,100)/100;
  const wet=clamp(settings.spring,0,.7);
  const filter=(type,hz,q)=>{
    const f=ctx.createBiquadFilter(); f.type=type; f.frequency.value=hz; f.Q.value=q; return f;
  };
  // High-pass the spring input. Extra drive emphasizes string transients,
  // with soft saturation before the physical tank response.
  const input=ctx.createGain(), shaper=ctx.createWaveShaper();
  input.gain.value=10**((drive*22-7)/20);
  shaper.curve=Float32Array.from({length:2049},(_,i)=>.35*Math.tanh((i/1024-1)/.35));
  source.connect(filter('highpass',235,0)).connect(input).connect(shaper);
  const tank=ctx.createConvolver();tank.normalize=false;tank.buffer=ir;
  const returnEQ=filter('lowpass',2000+tone*6100,0);
  shaper.connect(tank).connect(returnEQ);
  // The recorded tank supplies the decay. A short, dispersive reflection
  // on the same pick transient gives the early splash its falling contour.
  const path=ctx.createDelay(.08);
  path.delayTime.value=.025;
  let tail=shaper.connect(filter('bandpass',2250,1.15)).connect(path);
  for(let k=0;k<16;k++)tail=tail.connect(filter('allpass',960+65*k,6));
  const drip=ctx.createGain();drip.gain.value=.08+.36*drive;
  tail.connect(drip).connect(returnEQ);
  const mix=ctx.createGain();mix.gain.value=wet/Math.sqrt(input.gain.value);
  returnEQ.connect(mix).connect(ctx.destination);
  source.connect(ctx.destination);
  return [input,shaper,tank,path,drip,mix];
}
// An original, deterministic diffuse impulse for the hall return. The physical
// AKG tank stays in parallel with the dry signal. No recorded hall is claimed.
function hallSend(ctx,source){
  const rate=ctx.sampleRate,ir=ctx.createBuffer(1,Math.round(2.1*rate),rate);
  const data=ir.getChannelData(0);
  let state=1953,soft=0,energy=0;
  for(let i=Math.round(.044*rate);i<data.length;i++){
    state=(Math.imul(1664525,state)+1013904223)>>>0;
    soft+=.31*(state/2147483648-1-soft);
    data[i]=soft*Math.exp(-7*i/data.length);
    energy+=data[i]*data[i];
  }
  const hall=ctx.createConvolver(),level=ctx.createGain();
  hall.normalize=false;hall.buffer=ir;level.gain.value=.074/Math.sqrt(energy);
  source.connect(hall).connect(level).connect(ctx.destination);
  return [hall,level];
}
export async function capturedStem(stem,rate,name,settings,base=globalThis.location?.href,signal){
  if(signal?.aborted)throw aborted();
  if(!stem.peak)return stem;
  if(typeof OfflineAudioContext==='undefined')throw Error('Captured responses require OfflineAudioContext.');
  const ctx=new OfflineAudioContext(2,stem.left.length,rate);
  const ir=await impulse(name,ctx,base);
  if(signal?.aborted)throw aborted();
  const source=ctx.createBufferSource();
  source.buffer=ctx.createBuffer(2,stem.left.length,rate);
  source.buffer.copyToChannel(stem.left,0);source.buffer.copyToChannel(stem.right,1);
  let nodes;
  if(name==='spring-akg.wav'){
    nodes=springPath(ctx,source,ir,settings);
    if(settings.recording==='doowop_hall_53')nodes.push(...hallSend(ctx,source));
  }
  else{
    const cab=ctx.createConvolver();cab.normalize=false;cab.buffer=ir;
    source.connect(cab).connect(ctx.destination);nodes=[cab];
  }
  const result=await renderInsert(ctx,source,nodes,signal);
  const left=result.getChannelData(0),right=result.getChannelData(1);
  let peak=0;
  for(let i=0;i<left.length;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
  if(!Number.isFinite(peak)||peak===0)throw Error('Invalid output from '+name);
  return {left,right,peak};
}
export async function processRecordedRig(bundle,perf,base,guard=()=>{},signal){
  guard();
  let settings=perf.studio||{};
  const harp=perf.studio && bulletHarp(perf);
  if(harp && !settings.capture)settings={...settings,capture:'us'};
  if(settings.autoDeluxe && !supportsSimd()){
    settings={...settings,amp:'combo',bypassLeadAmp:false,autoDeluxe:false};
    bundle.ampNotice='SIMD unavailable · using combo drive and speaker IR';
  }
  if(settings!==perf.studio && perf.studio)perf={...perf,studio:settings};
  const insert=async name=>{
    bundle.stems.lead=await capturedStem(bundle.stems.lead,bundle.sampleRate,name,settings,base,signal);
    (bundle.inserts??=[]).push(name);
    guard();
  };
  if(settings.spring>0)await insert('spring-akg.wav');
  processRig(bundle,perf);
  if(settings.autoDeluxe && bundle.stems.lead.peak){
    bundle.stems.lead=await applyNeuralAmp(bundle.stems.lead,bundle.sampleRate,
      {preset:'deluxe',driveDb:5,cabinet:'none'},{signal,assetBaseUrl:base?new URL('assets/nam/',base).href:undefined});
    guard();
    (bundle.inserts??=[]).push('deluxe.nam');
  }
  if(settings.capture && settings.capture!=='off'&&(!settings.bypassLeadAmp||settings.autoDeluxe)){
    await insert('vintage-'+settings.capture+'.wav');
  }
  // Allow headroom for the measured speaker response on the Club guitar.
  // Apply a single gain across both channels, preserving the entire decay.
  if(settings.autoDeluxe){
    const stem=bundle.stems.lead;
    const gain=Math.min(10**(-3/20),.88/Math.max(stem.peak,1e-8));
    for(const data of new Set([stem.left,stem.right]))for(let i=0;i<data.length;i++)data[i]*=gain;
    stem.peak*=gain;
  }
  return bundle;
}
