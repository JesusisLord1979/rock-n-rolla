import {room18} from '../src/amp18.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as E from '../dist/rnr_engine.esm.js';
globalThis.self=globalThis;
globalThis.fetch=async path=>new Response(fs.readFileSync(path));
let result;
self.postMessage=msg=>{result=msg;if(msg.type.includes('error'))throw Error(JSON.stringify(msg))};
await import('../dist/spessa_worker.bundle.js');
let jobId=0;
async function request(type,item){await self.onmessage({data:{type,jobId:++jobId,...item}});return result;}
const sr=44100,options={sampleRate:sr,releaseSec:3.2};
import {set18,sessionRecipe} from '../src/set18.js';
import {garageTank} from '../src/garage.js';
const {presets:availablePresets}=await request('init',{bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'});
const songSpec=sessionRecipe(6,E.getStyleById('garage_punk_60s'));
const build=(spec)=>E.buildPerformance(E.composeFullSong(spec,spec.seed),{availablePresets});
for(const opts of [{session18:'classic',amp:'auto'},{leadGear:'germanium_fuzz_guitar'},{session18:'fuzz'}]){
 const p=build({...songSpec,...opts});
 assert.equal(p.resolvedPrograms.lead.program,27);
 assert.equal(p.resolvedPrograms.chords.program,18);
}
assert.equal(build({...songSpec,leadGear:'germanium_fuzz_guitar',amp:'direct'}).resolvedPrograms.lead.program,30);
const p=build(songSpec);
const raw=(await request('render',{performance:p,options})).bundle;
console.log(raw.actualPresets,p.studio);
const organ=structuredClone(raw.stems.chords);room18({sampleRate:sr,stems:{chords:organ}},p);garageTank(organ,sr);
const db=a=>10*Math.log10(a.reduce((s,x)=>s+x*x,0)/a.length);
for(const depth of [84,0,100,-1]){
 const test=depth===-1?{...p,studio:{...p.studio,amp:'direct',splitFuzz:false}}:build({...songSpec,garageDepth:depth});
 assert.deepEqual(test.tracks.lead.events,p.tracks.lead.events);
 const b=E.processRig(structuredClone(raw),test);
 assert.equal(!!b.garagePedal,depth!==-1);
 assert.equal(E.processRig(b,test),b);
 const {lead,chords}=b.stems;
 assert(Buffer.from(lead.left.buffer).equals(Buffer.from(lead.right.buffer)));
 if(depth===84){
   const trim=Math.min(1.85,.92/organ.peak);
   assert(chords.left.every((v,i)=>Math.abs(v-organ.left[i]*trim)<1e-6));
 }
 const m=E.mixAndMasterStems(b,{matchLevel:true});
 assert(m.metrics.passed&&m.metrics.nanCount===0&&!m.metrics.clippingRatio);
 console.log(depth,m.metrics.lufs,m.metrics.peakDbfs,Object.values(b.stems).map(s=>db(s.left).toFixed(1)));
 if(process.env.OUT){
   fs.writeFileSync(process.env.OUT+'/'+depth+'.wav',E.encodeStereoWAV(m.left,m.right,sr));
   fs.writeFileSync(process.env.OUT+'/'+depth+'lead.wav',E.encodeStereoWAV(lead.left,lead.right,sr));
 }
}
