import * as lib from '../dist/rnr_engine.esm.js';
import assert from 'node:assert/strict';
console.log('style,lead_onsets,pitch_contours,drum_parts,bass_parts,chord_parts,exact_duplicate_verses');
for(const st of lib.STYLE_CATALOG){
 const sets=Array.from({length:6},()=>new Set());
 for(let seed=1;seed<=100;seed++){
  const song=lib.composeFullSong({bandId:'Fixed Lineup',primaryStyleId:st.id,bpm:st.bpm,structure:'auto',meter:'4/4'},seed);
  const a=song.sections.find(x=>x.key==='verse');
  const first=f=>a[f+'Events'].filter(x=>x.step8<32);
  const lead=first('lead');
  const parts=[lead.map(n=>n.step8),lead.map(n=>n.midi-lead[0].midi),
    first('drum').map(e=>[e.step8,e.type]), first('bass').map(e=>[e.step8,e.midi]),first('comp').map(e=>[e.step8,e.chordMidis])];
  [...parts,parts].forEach((p,i)=>sets[i].add(JSON.stringify(p)));
  if(seed<=5){
    const perf=lib.buildPerformance(song);
    assert(!perf.diagnostics.some(x=>x.code==='UNRECOGNIZED_DRUM_HIT'));
  }
 }
 console.log([st.id,...sets.slice(0,-1).map(x=>x.size),100-sets[5].size].join(','));
}
