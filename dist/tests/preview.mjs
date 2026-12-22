import fs from 'node:fs';
import * as engine from '../dist/rnr_engine.esm.js';
globalThis.self=globalThis;
globalThis.fetch=async path=>new Response(fs.readFileSync(path));
let result;
self.postMessage=msg=>{result=msg;if(msg.type.includes('error'))throw Error(JSON.stringify(msg))};
await import('../dist/spessa_worker.bundle.js');
await self.onmessage({data:{type:'init',jobId:1,bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'}});
const availablePresets=result.presets;
const picks=['surf_rock','garage_punk_60s','punk_77','bebop','chicago_blues','chicago_house','bluegrass','ny_drill'];
for(const [i,style] of [...engine.STYLE_CATALOG,...engine.STYLE_CATALOG.filter(x=>["surf_rock","garage_punk_60s","punk_77"].includes(x.id)).flatMap(x=>[43210,77777].map(seed=>({...x,seed})))].entries()){
 if(process.argv[2] && i%3!==Number(process.argv[2]))continue;
 const filename=style.id+(style.seed||"");
 const long=true;
 const song=engine.composeFullSong({primaryStyleId:style.id,bpm:style.bpm,meter:'4/4',structure:long?'auto':'simple'},style.seed||12345);
 const perf=engine.buildPerformance(song,{availablePresets});
 await self.onmessage({data:{type:'render',jobId:i+2,performance:perf,options:{sampleRate:22050,releaseSec:2}}});
 const mix=engine.mixAndMasterStems(result.bundle,{normalizeLufs:true});
 if(!engine.validateSongAndPCM(song,mix).passed ||mix.metrics.nanCount||mix.metrics.clippingRatio)throw Error(style.id);
 console.log(filename,song.totalBars,mix.metrics.peakDbfs,mix.metrics.lufs,result.bundle.stems.chords.peak,song.sections.map(x=>x.key+x.bars).join('-'));
 if(long){
  fs.writeFileSync('listening_examples/'+filename+'.wav',engine.encodeStereoWAV(mix.left,mix.right,22050));
  fs.writeFileSync('listening_examples/'+filename+'.mid',engine.encodeSongToMIDI(perf));
 }
}
