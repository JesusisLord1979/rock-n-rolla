import {STYLE_CATALOG, composeFullSong,buildPerformance,regenerateSingleSection} from '../dist/rnr_engine.esm.js';
import assert from 'node:assert/strict';
let total=0,breaks=0;
for(const st of STYLE_CATALOG){
 const base={primaryStyleId:st.id,technique:'auto',eraMode:true,recording:'auto',bpm:st.bpm,year:st.year,interplay:'auto',fingering:'fretted'};
 for(const meter of ['4/4','6/8','3/4'])for(const arrangementFlavor of ['auto','classic','break','drive','sparse']){
   const spec={...base,meter,arrangementFlavor};
   const s=composeFullSong(spec,12345);
   const p=buildPerformance(s);
   assert(p.resolvedPrograms.allResolved);
   for(const tr of Object.values(p.tracks))for(const ev of tr.events){
    assert(Number.isFinite(ev.tick)&&ev.tick>=0);
    if(ev.pitch!=null)assert(Number.isInteger(ev.pitch)&&ev.pitch>=0&&ev.pitch<=127);
   }
   regenerateSingleSection(s,1);assert.deepEqual(s,composeFullSong(s.spec,12345));total++;
 }
 for(let seed=1;seed<=50;seed++){
  const song=composeFullSong({...base,arrangementFlavor:'break'},seed);
  const sec=song.sections.find(s=>s.spotlight);assert(sec,st.id+' '+seed);
  const {role,start8,duration8}=sec.spotlight;
  const active=e=>e.step8>=start8&&e.step8<start8+duration8;
  const part={drums:'drumEvents',chords:'compEvents',bass:'bassEvents'}[role];
  assert(sec[part].some(active));assert(!sec.leadEvents.some(active));
  if(st.id==='surf_rock')assert(role==='drums'&&![...sec.compEvents,...sec.bassEvents].some(active));
  breaks++;
 }
}
console.log(total,'score and section replay checks,',breaks,'instrument breaks');
