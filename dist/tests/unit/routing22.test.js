import test from 'node:test';
import assert from 'node:assert/strict';
import {GENRE_CATALOG,createGenreSpec,genreTempo} from '../../src/genres/catalog_361.js';
import {SCALES,resolveEffectiveDNA,PC_NAMES} from '../../src/composer.js';
import {bindRoutes,planBanks} from '../../src/routing.js';
import {fitChord,applyChart,surfScale,sectionMode} from '../../src/modal.js';
import {chartFor} from '../../src/arrangement.js';
import manifest from '../../assets/soundfonts/manifest.json' with {type:'json'};

function tracks(row){
  return Object.fromEntries(Object.entries(row.profile.instrumentation).map(([id,slot])=>
    [id==='comp'?'chords':id,{patch:{instrumentId:slot.instrument},silent:slot.silent,noteCount:1,events:[]}]));
}
const surf=GENRE_CATALOG.find(row=>row.id==='surf_rock');
test('Every blueprint has compatible automatic specialist assignments in the audited manifest',()=>{
  assert.equal(GENRE_CATALOG.length,361);
  for(const row of GENRE_CATALOG){
    const routes=planBanks(createGenreSpec(row.id),tracks(row));
    assert(Object.keys(routes).length,row.id);
    assert.deepEqual(Object.keys(bindRoutes(routes,manifest)),Object.keys(routes));
  }
  assert.throws(()=>bindRoutes({lead:'pickYR'},manifest));
  assert.throws(()=>bindRoutes({lead:'archtop'},{banks:[]}));
});
test('Automatic, shared, manual, silent and legacy routes',()=>{
  const t=tracks(surf);
  const acoustic=createGenreSpec(surf.id,{surfVoice:'acoustic'});
  assert.deepEqual(planBanks(acoustic,t),{lead:'archtop',chords:'wurlitzer',bass:'pickYR',drums:'acousticKit'});
  assert.equal(planBanks({...acoustic,routeChords:'archtop'},t).chords,'archtop');
  assert.equal(planBanks({...acoustic,surfVoice:'keys'},t).lead,'direct');
  assert.equal(planBanks({...acoustic,library17:'base'},t).lead,undefined);
  t.drums.events=[{pitch:70}];
  assert.equal(planBanks(acoustic,t).drums,'acousticKit');
  t.drums.separatePercussion=false;
  assert.equal(planBanks({...acoustic,blueprintVersion:22},t).drums,undefined);
  t.bass.silent=true;
  assert.equal(planBanks(acoustic,t).bass,undefined);
  assert.deepEqual(planBanks({...acoustic,soundMode:'base'},t),{});
});
test('Independent modal constraints cover 7 scale degrees and all 12 keys',()=>{
  for(const mode of ['phrygian','phrygian_dominant','double_harmonic_major','aeolian']){
    const dna=resolveEffectiveDNA(createGenreSpec(surf.id,{mode}));
    const scale=surfScale(dna,SCALES,'verse');
    assert.equal(dna.surfChart,null);
    for(let tonic=0;tonic<12;tonic++)for(let degree=1;degree<=7;degree++){
      const {notes}=fitChord(String(degree),tonic,scale,PC_NAMES);
      assert.equal(new Set(notes).size,3);
      assert(notes.every(n=>scale.includes((n+12-tonic)%12)));
      if(degree===1)assert.equal((notes[1]-tonic+12)%12,['phrygian','aeolian'].includes(mode)?3:4);
    }
  }
});
test('User harmonic templates preserve borrowed major qualities, transposition and the plagal cadence',()=>{
  const electric=createGenreSpec(surf.id);
  const acoustic=createGenreSpec(surf.id,{surfVoice:'acoustic'});
  assert.equal(electric.bpm,152);
  assert.equal(acoustic.bpm,92);
  assert.equal(genreTempo(surf.id,{soundMode:'base'}).min,136);
  assert.throws(()=>createGenreSpec(surf.id,{bpm:70}));
  assert.equal(createGenreSpec(surf.id,{bpm:104,surfVoice:'acoustic'}).bpm,104);
  const drive=resolveEffectiveDNA(electric),soft=resolveEffectiveDNA(acoustic);
  const bridge=applyChart({key:'bridge',texture:'breakdown',bars:8},drive);
  assert.equal(bridge.texture,'full');
  assert.equal(new Set(bridge.tokens).size,3);
  for(const quality of new Set(bridge.tokens))
    assert(bridge.tokens.filter(t=>t===quality).length<=3);
  assert.equal(drive.defaultKey,4);
  assert.equal(soft.defaultKey,2);
  assert.equal(sectionMode(drive,'bridge'),'aeolian');
  assert.equal(sectionMode(drive,'verse'),'ionian');
  assert.equal(sectionMode(soft,'verse'),'mixolydian');
  const chart=(dna,key,tonic=dna.defaultKey)=>chartFor(applyChart({key,bars:8},dna),tonic,surfScale(dna,SCALES,key));
  assert.deepEqual(new Set(chart(drive,'verse').chordNames),new Set(['E']));
  assert.deepEqual([...new Set(chart(drive,'bridge').chordNames)],['G','D','C']);
  assert.deepEqual(chart(soft,'verse').chordNames.slice(0,4),['D','C','G','D']);
  for(let key=0;key<12;key++)for(const [dna,section] of [[drive,'verse'],[drive,'bridge'],[soft,'verse']]){
    for(const [r,t,f] of chart(dna,section,key).chords){
      assert.equal((12+t-r)%12,4);
      assert.equal((12+f-r)%12,7);
    }
  }
});
