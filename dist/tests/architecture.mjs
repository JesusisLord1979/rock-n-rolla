import * as e from '../dist/rnr_engine.esm.js';
import * as v from '../fixtures/composer_v013.mjs';
import assert from 'node:assert/strict';
let n=0,blends=0;
function check(s){
 for(const a of s.sections){
  assert.equal(a.bars,a.chords.length);
  for(const f of ['leadEvents','compEvents','bassEvents','drumEvents'])for(const x of a[f]){
    assert(x.step8>=0 && x.step8<a.gridEighths && x.step8+(x.duration8||0)<=a.gridEighths);
    assert(x.velocity>0&&x.velocity<=1);
    for(const m of x.chordMidis||[x.midi??0])assert(Number.isInteger(m)&&m>=0&&m<=127);
  }
  if(s.effDNA.drums==='zero_kit_solo')assert(!a.drumEvents.length);
 }
}
for(const st of e.STYLE_CATALOG){
 const forms=new Set(),harm=new Set(),old=new Set(),rhythm=new Set();
 for(const meter of ['4/4','3/4','6/8'])for(let seed=1;seed<=100;seed++){
  const spec={primaryStyleId:st.id,structure:'auto',meter,bpm:st.bpm};
  const s=e.composeFullSong(spec,seed);
  check(s);n++;
  if(meter==='4/4'){
    forms.add(s.sections.map(a=>a.key+a.bars).join('/'));
    const verse=s=>s.sections.find(a=>a.key==='verse').chords.slice(0,4).flat().join(',');
    harm.add(verse(s));old.add(verse(v.composeFullSong({...spec,structure:'full'},seed)));
    rhythm.add(s.sections.find(a=>a.key==='verse').bassEvents.map(x=>x.step8%8).slice(0,10).join(','));
  }
  if(seed===1){
   assert.deepEqual(e.composeFullSong(spec,seed),s);
   const r=e.composeFullSong({...spec,grooveVariation:1},seed);
   assert.deepEqual(r.sections.map(a=>a.leadEvents),s.sections.map(a=>a.leadEvents));
   const m=e.composeFullSong({...spec,melodyVariation:1},seed);
   assert.deepEqual(m.sections.map(a=>a.compEvents),s.sections.map(a=>a.compEvents));
   const b=e.composeFullSong({...spec,bandId:'Rivals',performance:43},seed);
   assert.notDeepEqual(b.sections,s.sections);
   const perf=e.buildPerformance(s);
   assert(e.encodeSongToMIDI(perf).length>64);
  }
 }
 for(const other of e.STYLE_CATALOG)for(const blendRole of ['harmony','rhythm','timbre']){
   check(e.composeFullSong({primaryStyleId:st.id,blendStyleId:other.id,blendRole},42)); blends++;
 }
 console.log(st.id,forms.size,old.size,harm.size,rhythm.size);
}
console.log('songs',n,'blend cases',blends);
