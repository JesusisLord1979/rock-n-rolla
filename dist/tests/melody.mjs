import assert from 'node:assert/strict';
import {STYLE_CATALOG,composeFullSong,regenerateSingleSection} from '../src/composer.js';
import {composeFullSong as bundled} from '../dist/rnr_engine.esm.js';
const source=process.argv[2]?await import(process.argv[2]):{composeFullSong};
let total=0,min=100,counts={};
for(const style of STYLE_CATALOG)for(const meter of ['4/4','3/4','6/8']){
 const rhythms=new Set(), shapes=new Set();
 const spec={primaryStyleId:style.id,meter,bpm:style.bpm,structure:'full'};
 for(let seed=1;seed<=100;seed++){
  const song=source.composeFullSong(spec,seed),notes=song.sections[0].leadEvents;
  rhythms.add(notes.map(n=>n.step8).join('/'));
  shapes.add(notes.map(n=>n.midi-notes[0].midi).join('/'));
  total++;
  if(process.argv[2])continue;
  for(const s of song.sections){
    let end=0;
    for(const e of s.leadEvents){
      assert(e.step8>=end && e.duration8>0 && e.midi>=0 && e.midi<128);
      end=e.step8+e.duration8;assert(end<=s.gridEighths);
    }
  }
  if(seed===1){
    assert.deepEqual(bundled(spec,seed),song);
    const snap=composeFullSong(spec,seed); assert.deepEqual(snap,song);
    const head=s=>s.leadEvents.filter(n=>n.step8<s.eighthsPerBar);
    assert.deepEqual(head(song.sections[2]),head(song.sections[4]));
    regenerateSingleSection(song,1);
    assert.notDeepEqual(song.sections[1].leadEvents,snap.sections[1].leadEvents);
    song.sections[1]=snap.sections[1];assert.deepEqual(snap,song);
  }
 }
 min=Math.min(min,rhythms.size);
 if(meter==='4/4' && ['surf_rock','garage_punk_60s','punk_77'].includes(style.id))counts[style.id]=[rhythms.size,shapes.size];
}
console.log({total,min,counts});
if(!process.argv[2])assert(min>=70);
