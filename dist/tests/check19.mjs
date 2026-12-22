import assert from 'node:assert/strict';
import * as E from '../dist/rnr_engine.esm.js';
import {sideRecipe} from '../src/set18.js';
for(let j=0;j<10;j++)for(let i=0;i<12;i++){
 const spec=sideRecipe(j),seed=spec.seed+i;
 const song=E.composeFullSong(spec,seed),p=E.buildPerformance(song);
 assert(p.resolvedPrograms.lead.program===27&&p.resolvedPrograms.chords.program===[27,18,28,18,66,22,25,18,27,105][j]);
 assert(p.studio.splitFuzz===(spec.amp==="fuzz")&&p.studio.garageCircuit==='starve');
 for(const t of Object.values(p.tracks)){
 const on=new Set();
 for(const e of t.events){
 const key=e.channel+'/'+e.pitch;
 if(e.type==='noteOn'){assert(e.pitch>=0&&e.pitch<128&&!on.has(key));on.add(key)}
 if(e.type==='noteOff')assert(on.delete(key));
 }
 assert(!on.size);
 }
 assert(Math.abs(song.durationSec-p.musicalDurationSec)<.00001);
 assert(p.sectionTimeline.some(s=>s.bpm>spec.bpm+3));
 assert(song.sections.at(-1).key==='outro');
 assert(song.sections.every(s=>s.key!=='solo'||s.bars<=12));
 assert(song.sections.filter(s=>s.stopAt<s.gridEighths).length<=2);
 assert(p.tracks.drums.noteCount&&p.tracks.chords.noteCount&&p.tracks.bass.noteCount);
 for(const s of song.sections)for(const e of [...s.leadEvents,...s.bassEvents,...s.drumEvents,...s.compEvents]){
   assert(e.step8>=0&&e.step8<s.stopAt);
   if(e.duration8!=null)assert(e.duration8>0&&e.step8+e.duration8<=s.stopAt+.001,JSON.stringify({e,i,j,stop:s.stopAt}));
 }
 E.regenerateSingleSection(song,1);assert.deepEqual(song,E.composeFullSong(song.spec,seed));
}
console.log('PASS 120 new scores, section tempo, player programs, note pairing, replay, solo length, stops and endings')
