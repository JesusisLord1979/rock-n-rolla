import assert from 'node:assert/strict';
import * as E from '../dist/rnr_engine.esm.js';
import {singleRecipe} from '../src/set18.js';
for(let j=0;j<3;j++)for(let i=0;i<32;i++){
 const spec=singleRecipe(j),seed=spec.seed+i;
 const song=E.composeFullSong(spec,seed),p=E.buildPerformance(song);
 assert(p.resolvedPrograms.lead.program===27&&p.resolvedPrograms.chords.program===18);
 assert(p.studio.splitFuzz&&p.studio.garageCircuit==='starve');
 for(const t of Object.values(p.tracks)){
 const on=new Set();
 for(const e of t.events){
 const key=e.channel+'/'+e.pitch;
 if(e.type==='noteOn'){assert(e.pitch>=0&&e.pitch<128&&!on.has(key));on.add(key)}
 if(e.type==='noteOff')assert(on.delete(key));
 }
 assert(!on.size);
 }

 assert(song.sections.flatMap(s=>s.stops).length>=4);
 assert(new Set(song.sections.flatMap(s=>s.fills.map(x=>x.pattern))).size>1);
 assert.equal(song.sections.some(x=>x.key==='bridge'),j===2);
 for(const s of song.sections)for(const e of [...s.leadEvents,...s.drumEvents,...s.bassEvents,...s.compEvents]){
   assert(e.step8>=0&&e.step8<s.gridEighths);
   for(const z of s.stops)assert(e.step8>=z.to||e.step8+(e.duration8??.01)<=z.from+.0001, JSON.stringify({e,z,j,i}));
 }
 const hooks=song.sections.filter(s=>s.key==='chorus').map(s=>s.compEvents.map(e=>[e.step8,e.chordMidis]));
 assert.deepEqual(hooks[0],hooks.at(-1));
 const before=song.sections[1].seed;E.regenerateSingleSection(song,1);assert(before!==song.sections[1].seed);assert.deepEqual(song,E.composeFullSong(song.spec,seed));
}
console.log('PASS 96 single arrangements, stops, fill variety, hook returns, MIDI and section replay')
