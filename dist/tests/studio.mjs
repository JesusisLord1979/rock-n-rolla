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
const cases=[
 ['delta_blues','','','direct','horn'],['delta_blues','','','direct','disc'],['delta_blues','','','direct','digital'],
 ...['clean','combo','stack','fuzz'].map(a=>['surf_rock','clean_twang_guitar','clean_twang_guitar',a,'digital']),
 ...['hollow_guitar','muted','acoustic_plucked_string'].map(g=>['surf_rock',g,'clean_twang_guitar','clean','digital']),
 ...['grand','rhodes_electric_piano','pad','hammond_b3_organ'].map(g=>['yacht_rock','brass_sax_lead',g,'direct','tape']),
 ['garage_punk_60s','clean_twang_guitar','vox_combo_organ','fuzz','early'],['bebop','','','auto','mono']
];
for(const [i,[primaryStyleId,leadGear,rhythmGear,amp,recording]] of cases.entries()){
 const st=engine.getStyleById(primaryStyleId);
 const song=engine.composeFullSong({primaryStyleId,leadGear,rhythmGear,amp,recording,interplay:'reply',fingering:'fretted',bpm:st.bpm,year:st.year},43121);
 const perf=engine.buildPerformance(song,{availablePresets});
 assert(perf.resolvedPrograms.allResolved);
 await self.onmessage({data:{type:'render',jobId:i+2,performance:perf,options:{sampleRate:22050,releaseSec:2}}});
 const bundle=engine.processRig(result.bundle,perf);
 const mix=engine.mixAndMasterStems(bundle,{normalizeLufs:true});
 assert(engine.validateSongAndPCM(song,mix).passed&&!mix.metrics.nanCount&&!mix.metrics.clippingRatio);
 const mono=mix.left.every((x,j)=>x===mix.right[j]);
 if(['horn','disc','mono'].includes(recording))assert(mono);
 console.log(i,primaryStyleId,amp,recording,bundle.actualPresets.lead,bundle.actualPresets.chords,mix.metrics.lufs,mix.metrics.peakDbfs,mono?'mono':'stereo',song.sections.flatMap(s=>s.compEvents).filter(e=>e.answer).length);
 if(process.env.OUT)fs.writeFileSync(process.env.OUT+'/'+i+'.wav',engine.encodeStereoWAV(mix.left,mix.right,22050));
}
