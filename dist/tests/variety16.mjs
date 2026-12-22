import {composeFullSong,STYLE_CATALOG,buildPerformance,fingerprint,nearest,medium} from '../dist/rnr_engine.esm.js';
import assert from 'node:assert/strict';
const scores=[];
for(const st of STYLE_CATALOG){
 const spec={primaryStyleId:st.id,year:st.year,amp:'auto',recording:'auto',interplay:'auto',fingering:'fretted',bandId:'Carolina',bpm:st.bpm};
 const first=composeFullSong(spec,42),entries=[{fp:fingerprint(first)}];
 const rerun=composeFullSong({...spec,take:'live',takeSeed:9,recording:'digital'},42);
 assert.equal(nearest(rerun,entries).score,100);
 const batch=[];
 for(let seed=43;seed<67;seed++){
   const song=composeFullSong(spec,seed),perf=buildPerformance(song);
   assert.equal(perf.studio.recording,medium(st.year,false));
   assert(perf.resolvedPrograms.allResolved);
   for(const track of Object.values(perf.tracks))for(const event of track.events)assert(Number.isFinite(event.tick)&&event.tick>=0);
   const score=nearest(song,entries).score;
   batch.push(score);scores.push(score);
 }
 console.log(st.id,Math.min(...batch),Math.max(...batch));
}
console.log('Comparisons',scores.length,'flags >=88',scores.filter(x=>x>=88).length);
