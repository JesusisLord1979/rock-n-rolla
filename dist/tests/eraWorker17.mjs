import fs from 'node:fs';
import * as engine from '../dist/rnr_engine.esm.js';
globalThis.self=globalThis;
globalThis.fetch=async path=>new Response(fs.readFileSync(path));
let result;
self.postMessage=msg=>{result=msg;if(msg.type.includes('error'))throw Error(JSON.stringify(msg))};
await import('../dist/spessa_worker.bundle.js');
await self.onmessage({data:{type:'init',jobId:1,bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'}});
const availablePresets=result.presets;
import assert from 'node:assert/strict';
import {mixAndMasterStems} from '../src/dsp.js';
for(const primaryStyleId of ['surf_rock','delta_blues','ny_drill']){
 const st=engine.getStyleById(primaryStyleId);
 const song=engine.composeFullSong({primaryStyleId,bpm:st.bpm,year:st.year},43121);
 const performance=engine.buildPerformance(song,{availablePresets});
 await self.onmessage({data:{type:'render',jobId:2,performance,options:{sampleRate:44100,releaseSec:2}}});
 const bundle=result.bundle;
 for(const stem of Object.values(bundle.stems))for(const k of ['left','right'])stem[k]=stem[k].subarray(441000,44100*20);
 bundle.length=441000;
 for(const recording of ['horn','disc','mono','early','tape','glass','war','modern','digital']){
  const a=mixAndMasterStems(bundle,{eraMode:true,recording});
  const m=a.metrics;
  console.log(primaryStyleId,recording,m.lufs,m.peakDbfs,m.crestDb,m.dcOffset);
  assert(m.passed&&!m.nanCount&&!m.clippingRatio);
 }
}
