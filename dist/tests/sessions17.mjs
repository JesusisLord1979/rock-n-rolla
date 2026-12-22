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
const cases=[
 ['surf_rock','direct',12345,'surf','break','clean','clean_twang_guitar'],
 ['surf_rock','clean',43210,'staccato','drive','direct'],
 ['classic_arena_rock','direct',86117,'auto','drive','stack'],
 ['delta_blues','steel',65432,'travis','auto','direct','acoustic_plucked_string'],
 ['bluegrass',null,79192,'travis','auto','auto','banjo_5string_mylar'],
 ['bebop','tenor',88113,'auto','auto','auto'],
 ['cool_jazz','clarinet',19592,'auto','sparse','auto'],
 ['chicago_blues','jazz',14998,'blues','auto','direct'],
 ['synthpop',null,50000,'auto','auto','auto'],
 ['punk_77',null,15777,'auto','drive','auto'],
 ['ny_drill',null,98342,'auto','auto','auto'],
 ['soul_jazz','tenor',51323,'auto','drive','auto']
];
for(const [i,[primaryStyleId,id,seed,technique,arrangementFlavor,amp,rhythmGear]] of cases.entries()){
 if(process.argv[2]!==undefined&&i%3!==+process.argv[2])continue;
 const st=E.getStyleById(primaryStyleId);
 const spec={primaryStyleId,year:st.year,bpm:st.bpm,technique,arrangementFlavor,eraMode:true,recording:'auto',surface:false,matchLevel:false,leadGear:E.specialistBanks[id]?.[2],rhythmGear,interplay:'auto',fingering:'fretted',amp,cab:'auto',performance:78};
 const song=E.composeFullSong(spec,seed);
 const {presets:availablePresets}=await request('init',{bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'});
 const p=E.buildPerformance(song,{availablePresets});
 const b=E.processRig((await request('render',{performance:p,options})).bundle,p);
 if(id){
  const choice=(await request('init',{bankUrl:E.bankPath(id)})).presets.find(x=>x.program===E.specialistBanks[id][1]);
  const performance=E.specialistPerformance(p,choice,id);
  const lead=E.processRig((await request('render',{performance,options})).bundle,performance).stems.lead;
  b.stems.lead=lead;
 }
 const write=(name,m)=>{
   assert(m.metrics.passed&&m.metrics.nanCount===0&&m.metrics.clippingRatio===0);
   console.log(name,primaryStyleId,id,seed,b.recording,m.metrics.lufs,m.metrics.crestDb,m.metrics.peakDbfs,b.stems.lead.peak,b.stems.chords.peak);
   if(process.env.OUT)fs.writeFileSync(process.env.OUT+'/'+name+'.wav',E.encodeStereoWAV(m.left,m.right,sr));
 };
 write('song'+i,E.mixAndMasterStems(b,{}));
 if(i===11){
   const start=sr*10;
   b.length=sr*12;b.durationSec=b.musicalDurationSec=12;
   for(const stem of Object.values(b.stems))for(const side of ['left','right'])stem[side]=stem[side].subarray(start,start+b.length);
   for(const [j,recording] of ['horn','disc','mono','early','tape','glass','war','modern','digital'].entries()){
     const m=E.mixAndMasterStems(b,{recording,matchLevel:true});write('room'+j,m);
     if(j<3)assert(m.left.every((v,k)=>v===m.right[k]));
   }
 }
}
