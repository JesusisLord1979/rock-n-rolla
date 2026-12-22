import fs from 'node:fs';
import assert from 'node:assert/strict';
const root=process.cwd();
const {composeFullSong,STYLE_CATALOG}=await import(root+'/src/composer.js');
const {buildPerformance}=await import(root+'/src/performance.js');
const {processGuitar}=await import(root+'/src/guitar.js');
for(let style of STYLE_CATALOG){
 let sum={};
 for(let seed=300;seed<308;seed++){
   const spec={primaryStyleId:style.id,technique:'auto',bpm:style.bpm};
   const song=composeFullSong(spec,seed);
   const p=buildPerformance(song);
   if(!p.guitar)continue;
   assert.deepEqual(p.guitar,buildPerformance(song).guitar);
   let last=-1,active=false;
   for(let e of p.tracks.lead.events){
    assert(Number.isFinite(e.tick)&&e.tick>=last);last=e.tick;
    if(e.type==='noteOn'&&e.channel===0){assert(!active);active=true;}
    if(e.type==='noteOff'&&e.channel===0){assert(active);active=false;}
    if(e.type==='pitchBend')assert(e.value>=0&&e.value<16384);
   }
   assert(!active);
   for(let e of p.guitar.actions){
    sum[e.action]=(sum[e.action]||0)+1;
    if(e.feedback)sum.feedback=(sum.feedback||0)+1;
    assert.equal(e.pitch,[0,64,59,55,50,45,40][e.string]+e.fret);
   }
 }
 if(Object.keys(sum).length)console.log(style.id,JSON.stringify(sum));
}
globalThis.self=globalThis;
globalThis.fetch=async path=>new Response(fs.readFileSync(path));
let result;
self.postMessage=msg=>{result=msg;if(msg.type.includes('error'))throw Error(JSON.stringify(msg))};
await import(root+'/dist/spessa_worker.bundle.js');
await self.onmessage({data:{type:'init',jobId:1,bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'}});
const availablePresets=result.presets;
for(const primaryStyleId of ['surf_rock','classic_arena_rock','delta_blues']){
 const song=composeFullSong({primaryStyleId,technique:'auto',structure:'simple'},12345);
 const perf=buildPerformance(song,{availablePresets});
 await self.onmessage({data:{type:'render',jobId:2,performance:perf,options:{sampleRate:22050,releaseSec:2}}});
 const b=result.bundle,stem=b.stems.lead;
 const old=stem.left.slice();
 processGuitar(b,perf);
 let dry=0,diff=0,wet=0;
 for(let i=0;i<old.length;i++){dry+=old[i]**2;diff+=(old[i]-stem.left[i])**2;wet+=stem.left[i]**2;}
 assert(diff>0&&Number.isFinite(wet)&&wet<dry*6);
 console.log(primaryStyleId,{dry,diff,wet,peak:stem.peak});
}
