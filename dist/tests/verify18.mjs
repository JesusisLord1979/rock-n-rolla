import assert from 'node:assert/strict';
import * as E from '../dist/rnr_engine.esm.js';
import {set18,sessionRecipe} from '../src/set18.js';
import {room18,driveCab} from '../src/amp18.js';
let count=0;
for(const [i,row] of set18.entries()){
 const spec=sessionRecipe(i,E.getStyleById(row[1]));
 let attacks=0,bends=0,stops=0,unison=0,pedal=0;
 for(let n=0;n<10;n++){
  const seed=spec.seed+n;
  const song=E.composeFullSong(spec,seed),perf=E.buildPerformance(song);
  assert(perf.resolvedPrograms.allResolved);
  assert.equal(perf.diagnostics.filter(x=>x.severity==='error'||x.code==='UNRECOGNIZED_DRUM_HIT').length,0);
  for(const [name,t] of Object.entries(perf.tracks)){
    let last=-1;
    const live=new Set();
    for(const e of t.events){
      assert(Number.isInteger(e.tick)&&e.tick>=last);last=e.tick;
      const key=e.channel+'/'+e.pitch;
      if(e.type==='noteOn'){assert(!live.has(key),name+key);live.add(key);assert(e.pitch>=0&&e.pitch<128&&e.velocity>0);}
      if(e.type==='noteOff'){assert(live.has(key));live.delete(key);}
    }
    assert(!live.size);
  }
  if(i<3){assert(perf.tracks.drums.silent);assert(song.sections.some(s=>s.key==='C'));}
  if(i===11){
    const notes=new Set(perf.tracks.drums.events.filter(e=>e.type==='noteOn').map(e=>e.pitch));
    for(const pitch of [69,70,73,74])assert(notes.has(pitch));
    assert(perf.tracks.lead.events.filter(e=>e.controller===11).length>32);
  }
  if(perf.guitar){
   const g=perf.guitar;
   attacks+=g.actions.length;bends+=g.actions.filter(x=>x.rise).length;
   stops+=g.partners.length;unison+=g.partners.filter(x=>x.kind==='unison').length;pedal+=g.partners.filter(x=>x.kind==='open').length;
  }
  if(i>=7){
    for(const s of song.sections){
      const hits=new Map();
      for(const e of [...s.drumEvents,...s.bassEvents,...s.compEvents,...s.leadEvents]){
       if(hits.has(e.step8))assert.equal(hits.get(e.step8),e.offsetMs);
       hits.set(e.step8,e.offsetMs);
      }
    }
  }
  if(n===0){
    E.regenerateSingleSection(song,1);
    assert.deepEqual(song,E.composeFullSong(song.spec,seed));
  }
  count++;
 }
 if(i===7||i===8){assert(bends/attacks<.08);assert(stops>0);}
 console.log(row[0],{attacks,bends,stops,unison,pedal});
}
for(const st of E.STYLE_CATALOG){
 const s=E.composeFullSong({primaryStyleId:st.id,session18:'auto',bpm:st.bpm,technique:'auto'},912);
 s.sections=s.sections.slice(0,1);
 const sec=s.sections[0];sec.drumEvents=[{type:'kick',step8:1,velocity:.4}];sec.bassEvents=[{step8:1,duration8:1,midi:42,velocity:.3}];sec.compEvents=[{step8:1,duration8:1,chordMidis:[55],velocity:.3}];sec.leadEvents=[{step8:1,duration8:1,midi:65,velocity:.3}];
 const p=E.buildPerformance(s);
 const starts=Object.values(p.tracks).map(t=>t.events.find(e=>e.type==='noteOn')?.tick).filter(t=>t!=null);
 assert.equal(new Set(starts).size,1,st.id+starts);
}
for(const style of ['rockabilly','honky_tonk','bakersfield_country']){
 const a=new Float32Array(16000);a[0]=.2;
 const stem={left:a,right:a.slice(),peak:.2};
 room18({sampleRate:44100,stems:{lead:stem}},{studio:{style},sectionTimeline:[],resolvedPrograms:{lead:{program:27}}});
 const first=a.findIndex((v,i)=>i>500&&Math.abs(v)>.0001);
 assert(first>3700&&first<5400);
 assert(!a.slice(7000).some(v=>Math.abs(v)>.00001));
}
console.log('PASS',count,'arrangements, all 28 style timing probes and 3 single-repeat checks');
