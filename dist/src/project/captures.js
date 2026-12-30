import {renderInsert,aborted} from './offline_render.ts';
// Process only the supplied lead. The spring send is parallel and upstream of
// the amp. The speaker response replaces the modeled box after the drive stage.
import captures from '../../assets/captures/manifest.json' with {type:'json'};
import {applyNeuralAmp,supportsSimd} from './amp.ts';
import {processRig,bulletHarp} from '../studio.js';
import {guitarEQ,harpSlapback} from './lane_dsp.js';
import {seatPlayers} from '../amp18.js';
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
// The reply has its own instrument and amp. A user-supplied amp, cabinet or
// spring send affects the primary only, even when both share the Lead fader.
function replyPerformance(perf,id,skip){
  const chicago=perf.studio.genreId==='chicago_blues';
  const harp=chicago&&id==='harp',direct=chicago&&id==='direct';
  const patch=perf.tracks.lead.voices.find(v=>v.id===id)?.patch;
  if(!patch)throw Error('Missing patch for answering voice '+id);
  return {
    studio:{genreId:perf.studio.genreId,style:perf.studio.style,flavor:perf.studio.flavor,
      amp:harp?'harp_tweed':'auto',autoDeluxe:direct&&!skip,bypassLeadAmp:direct,
      capture:harp||direct&&!skip?'us':'off'},
    guitar:direct?perf.responseGuitar:null,
    resolvedPrograms:{...perf.resolvedPrograms,lead:patch}
  };
}

function level(stem,trim,ceiling){
  const gain=Math.min(trim,ceiling/Math.max(stem.peak,1e-8));
  if(gain===1)return;
  for(const data of new Set([stem.left,stem.right]))for(let i=0;i<data.length;i++)data[i]*=gain;
  stem.peak*=gain;
}

export async function processRecordedRig(bundle,perf,base,guard=()=>{},signal,options={}){
  guard();
  const separate=!!perf.studio?.genreId;
  const sr=bundle.sampleRate;
  async function lane(part,voice,key){
    let settings=voice.studio||{};
    const harp=voice.studio&&bulletHarp(voice);
    const chicago=settings.genreId==='chicago_blues';
    const program=voice.resolvedPrograms.lead.program;
    const inserts=[];
    const active=!!part.stems.lead.peak;
    if(separate)(bundle.laneInserts??={})[key]=inserts;
    if(harp&&!settings.capture)settings={...settings,capture:'us'};
    if(settings.autoDeluxe&&!supportsSimd()){
      settings={...settings,amp:'combo',bypassLeadAmp:false,autoDeluxe:false};
      bundle.ampNotice='SIMD unavailable · using combo drive and speaker IR';
      if(active)inserts.push('combo');
    }
    if(settings!==voice.studio&&voice.studio)voice={...voice,studio:settings};
    const record=name=>{
      inserts.push(name);
      if(!(bundle.inserts??=[]).includes(name))bundle.inserts.push(name);
    };
    const insert=async name=>{
      part.stems.lead=await capturedStem(part.stems.lead,sr,name,settings,base,signal);
      guard();
      record(name);
    };
    if(active&&settings.spring>0)await insert('spring-akg.wav');
    processRig(part,voice,separate);
    if(!active)return;
    if(part.harpTweed){
      bundle.harpTweed=true;
      inserts.push('harp_tweed');
    }
    if(settings.genreId==='jump_blues'&&program===66)inserts.push('reed_drive');
    if(settings.autoDeluxe){
      if(chicago){
        guitarEQ(part.stems.lead,sr,'presence');
        inserts.push('presence');
      }
      const driveDb=chicago&&settings.flavor!=='west_side'?5.5:8;
      part.stems.lead=await applyNeuralAmp(part.stems.lead,sr,{preset:'deluxe',driveDb,cabinet:'none'},
        {signal,assetBaseUrl:base?new URL('assets/nam/',base).href:undefined});
      guard();
      record('deluxe.nam');
      if(settings.genreId==='rhythm_and_blues_original'){
        guitarEQ(part.stems.lead,sr,'lowpass');
        inserts.push('lowpass');
      }
    }
    if(settings.capture&&settings.capture!=='off'&&(!settings.bypassLeadAmp||settings.autoDeluxe))
      await insert('vintage-'+settings.capture+'.wav');
    if(harp){
      harpSlapback(part.stems.lead,sr);
      inserts.push('slapback');
    }
    // A single gain across both channels preserves full instrument decay.
    if(settings.autoDeluxe)level(part.stems.lead,10**(-3/20),.88);
  }

  await lane(bundle,perf,'lead');
  guard();
  if(options.leadInsert&&bundle.stems.lead.peak){
    await options.leadInsert(bundle);
    guard();
  }
  const lead=bundle.stems.lead;
  const replies=bundle.leadReplies;
  delete bundle.leadReplies;
  for(const id of Object.keys(replies||{})){
    const {samples,peak}=replies[id];
    delete replies[id];
    const voice=replyPerformance(perf,id,options.skipResponseAmp);
    // Return mono to both channels. Pick-envelope processing and the
    // non-SIMD amp fallback require separate writable L/R arrays.
    const right=voice.guitar||voice.studio.autoDeluxe&&!supportsSimd()?samples.slice():samples;
    const reply={sampleRate:sr,stems:{lead:{left:samples,right,peak}}};
    await lane(reply,voice,id);
    guard();
    const wet=reply.stems.lead;
    if(wet.left.length!==lead.left.length)throw Error('Unaligned '+id+' response');
    let mixPeak=0;
    for(let i=0;i<lead.left.length;i++){
      lead.left[i]+=wet.left[i];
      lead.right[i]+=wet.right[i];
      mixPeak=Math.max(mixPeak,Math.abs(lead.left[i]),Math.abs(lead.right[i]));
    }
    if(!Number.isFinite(mixPeak))throw Error('Non-finite '+id+' response');
    lead.peak=mixPeak;
  }
  if(separate){
    seatPlayers(bundle,perf);
    level(lead,1,.88);
  }
  return bundle;
}
