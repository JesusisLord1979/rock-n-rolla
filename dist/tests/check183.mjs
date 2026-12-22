import assert from 'node:assert/strict';
import * as E from '../dist/rnr_engine.esm.js';
import {sessionRecipe} from '../src/set18.js';
const base=sessionRecipe(4,E.getStyleById('garage_punk_60s'));
for(const mode of ['keysFirst','trade','axeFirst'])for(let i=0;i<30;i++){
 const seed=669835+i,spec={...base,bpm:139,session18:mode,garageCircuit:'starve',garageDepth:100};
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
 const old=E.composeFullSong({...spec,session18:'organ'},seed);
 const hook=s=>s.sections.find(x=>x.key==='chorus');
 assert.deepEqual(hook(old).leadEvents.map(e=>[e.step8,e.midi]),hook(song).compEvents.map(e=>[e.step8,e.chordMidis[0]]));
 const before=song.sections[1].seed;E.regenerateSingleSection(song,1);assert(before!==song.sections[1].seed);assert.deepEqual(song,E.composeFullSong(song.spec,seed));
}
console.log('PASS 90 duet arrangements, clean organ hooks, MIDI note pairing and section replay')
