import fs from 'node:fs';
const engine=await import(process.cwd()+'/dist/rnr_engine.esm.js');
globalThis.self=globalThis;
globalThis.fetch=async path=>new Response(fs.readFileSync(path));
let result;
self.postMessage=msg=>{result=msg;if(msg.type.includes('error'))throw Error(JSON.stringify(msg))};
await import(process.cwd()+'/dist/spessa_worker.bundle.js');
for(const name of ['tenor','clarinet','jazz','clean','direct']){
 await self.onmessage({data:{type:'init',jobId:1,bankUrl:'assets/soundfonts/free/'+name+'.sf3'}});
 const opt=result.presets[0];
 const p=engine.buildPerformance(engine.composeFullSong({primaryStyleId:'surf_rock',bpm:120},77));
 const t=p.tracks.lead;
 for(const k of ['chords','bass','drums'])p.tracks[k].silent=true;
 Object.assign(t.patch,opt,{presetName:opt.name});
 t.events=t.events.slice(0,15);
 t.events.find(x=>x.type==='program').program=0;
 for(let i=0;i<60;i++){
  t.events.push({tick:i*960,order:30,type:'noteOn',channel:0,pitch:36+i,velocity:100});
  t.events.push({tick:i*960+480,order:20,type:'noteOff',channel:0,pitch:36+i,velocity:0});
 }
 p.room='none';p.musicalDurationSec=30;
 await self.onmessage({data:{type:'render',jobId:2,performance:p,options:{sampleRate:44100,releaseSec:1}}});
 const pcm=result.bundle.stems.lead.left;
 if(!pcm.every(x=>Number.isFinite(x))||!result.bundle.stems.lead.peak)throw Error(name);
 const played=[];
 for(let i=0;i<60;i++){let peak=0;for(let j=0;j<11025;j++)peak=Math.max(peak,Math.abs(pcm[i*22050+j]));if(peak>.0001)played.push(i+36)}
 console.log(name,result.bundle.actualPresets.lead,result.bundle.stems.lead.peak,played[0],played.at(-1),played.length);
}
