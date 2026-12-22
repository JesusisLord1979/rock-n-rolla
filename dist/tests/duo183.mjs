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
{
const [session18,seed,bpm,title]=[['keysFirst',669835,139,'Wrong_Number_Fuzz'],['trade',671803,124,'Back_Door_Static'],['axeFirst',672104,157,'Outta_My_Way']][+process.env.ID];
const spec={...sessionRecipe(4,E.getStyleById('garage_punk_60s')),seed,bpm,title,session18,garageCircuit:'starve',garageDepth:100,garagePart:'low'},id=null;
 const song=E.composeFullSong(spec,spec.seed);
 const {presets:availablePresets}=await request('init',{bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'});
 const p=E.buildPerformance(song,{availablePresets});
 assert(p.resolvedPrograms.allResolved);
 const b=E.processRig((await request('render',{performance:p,options})).bundle,p);
 if(id){
  const choice=(await request('init',{bankUrl:E.bankPath(id)})).presets.find(x=>x.program===E.specialistBanks[id][1]);
  const performance=E.specialistPerformance(p,choice,id);
  const lead=E.processRig((await request('render',{performance,options})).bundle,performance).stems.lead;
  b.stems.lead=lead;
 }
 const m=E.mixAndMasterStems(b,{matchLevel:true});
 assert(m.metrics.passed&&m.metrics.nanCount===0&&!m.metrics.clippingRatio&&E.validateSongAndPCM(song,m).passed);
 const levels=Object.values(b.stems).map(x=>Math.round(10*Math.log10(x.left.reduce((a,v)=>a+v*v,0)/x.left.length)));
 assert(b.garagePedal&&p.resolvedPrograms.chords.program===18);console.log(session18,spec.title,m.metrics.lufs,m.metrics.peakDbfs,levels,p.guitar?.partners.length);
 if(process.env.OUT){
  const f=process.env.OUT+'/'+title;
  fs.writeFileSync(f+'.wav',E.encodeStereoWAV(m.left,m.right,sr));
  fs.writeFileSync(f+'.json',JSON.stringify({spec,sections:p.sectionTimeline,metrics:m.metrics,levels,notes:p.tracks.lead.noteCount}));
  fs.writeFileSync(f+'.mid',E.encodeSongToMIDI(p));
 }
}
