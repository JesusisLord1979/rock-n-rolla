import assert from 'node:assert/strict';
import * as E from '../dist/rnr_engine.esm.js';
import {rawRecipe} from '../src/set18.js';
for(let j=0;j<4;j++)for(let i=0;i<32;i++){
 const spec=rawRecipe(j),seed=spec.seed+i;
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
 assert(song.durationSec>=120&&song.durationSec<=165);
 const [intro,v,c,v2,c2,br,hook,rave,last]=song.sections;
 assert([4,8].includes(intro.bars));assert.equal(last.bars,1);
 assert.equal(rave.key,'rave');
 assert(Math.abs(rave.bars*240/spec.bpm-30)<4);
 const snare=s=>s.drumEvents.filter(e=>e.type==='snare').length/s.bars;
 assert(snare(rave)>snare(v)*1.43);
 assert(p.guitar.partners.some(n=>n.kind==='power'));
 assert(p.guitar.partners.every(n=>n.kind==='power'));
 for(const s of song.sections){
   for(const e of s.bassEvents)assert.equal(e.midi%12,s.chords[Math.floor(e.step8/8)][0]);
   assert(s.chords.every(x=>x.length===3));
 }
 assert.deepEqual(c.compEvents.map(e=>e.chordMidis),hook.compEvents.map(e=>e.chordMidis));
 assert.equal(last.leadEvents.length,1);
 assert(p.studio.recording==='basement');
 E.regenerateSingleSection(song,1);assert.deepEqual(song,E.composeFullSong(song.spec,seed));
}
console.log('PASS 128 raw garage songs, note pairing, chord roots, power chords, hook returns, double-time density, length, ending and replay')
