import assert from 'node:assert/strict';
import test from 'node:test';
import {GENRE_CATALOG,composeGenreSong,getGenreProfile} from '../../src/genres/catalog_361.js';
import {roots} from '../../src/genres/idioms/profiles.js';
import {buildPerformance} from '../../src/performance.js';
import {defaults,renderLanes,validateRoutes,bindRoutes} from '../../src/routing.js';
import {bulletHarp} from '../../src/studio.js';
import {STUDIO_SESSIONS,studioSessionSpec} from '../../src/genres/sessions.js';
import manifest from '../../assets/soundfonts/manifest.json' with {type:'json'};

const ids=Object.keys(roots);
const score=(id,i,opts={})=>composeGenreSong(id,i,{tightness:'working',...opts});
const pitches=t=>t.events.filter(e=>e.type==='noteOn').map(e=>e.pitch);

test('The launch filter, session roster and every automatic route point to canonical entries',()=>{
  const roster=new Set(GENRE_CATALOG.map(r=>r.id));
  for(const id of Object.keys(defaults))assert(roster.has(id),id);
  assert.deepEqual(new Set(GENRE_CATALOG.filter(g=>g.releaseTier==='launch').map(g=>g.id)),new Set([...ids,'surf_rock']));
  assert.equal(STUDIO_SESSIONS.length,76);
  const seen=new Set();
  for(let n=90;n<=105;n++){
    const s=studioSessionSpec(n);
    assert.equal(score(s.genreId,s.seed,s).spec.flavor,s.flavor);
    seen.add(s.flavor);
  }
  assert.equal(seen.size,9);
});

for(const [id,profile] of Object.entries(roots))test(id+' · ten seeded performances and every sub-flavor',()=>{
  const variants=new Set();
  for(let seed=1;seed<=10;seed++){
    const s=score(id,seed),p=buildPerformance(s),voices=p.routes;
    const {flavor}=s.spec;
    variants.add(flavor);
    const [lo,hi]=profile.flavors[flavor];
    assert(s.bpm>=lo&&s.bpm<=hi);
    assert.equal(p.tempo,s.bpm*(s.meter==='12/8'?1.5:1));
    assert.equal(p.studio.recording,profile.era);
    assert.deepEqual(s.sections,score(id,seed).sections);
    assert.equal(voices.bass,'uprightBass');
    assert(voices.lead&&voices.chords);
    assert.equal(voices.drums,id==='doo_wop'?'brushKit':'acousticKit');
    assert.equal(voices.chords,id==='chicago_blues'?'clean':'livingPiano');
    const bindings=bindRoutes(voices,manifest);
    for(const t of Object.values(p.tracks)){
      for(const voice of t.voices??[]){
        if(voice.id==='oohsPad'){
          const {bankMSB,bankLSB,program,resolved}=voice.patch;
          assert.equal(id,'doo_wop');
          assert.deepEqual([bankMSB,bankLSB,program,resolved],[0,0,53,true]);
        }else assert(bindings[voice.id]);
      }
      assert(t.events.every(e=>Number.isFinite(e.tick)&&e.tick>=0&&e.tick<=p.endTick));
    }
    assert(pitches(p.tracks.bass).every(n=>n>=28&&n<=67));
    assert(!p.diagnostics.some(d=>d.severity==='error'||d.code==='UNRECOGNIZED_DRUM_HIT'));
    const leads=s.sections.flatMap(x=>x.leadEvents);
    assert(leads.length&&leads.every(e=>Math.abs(e.bendFrom)<=2));
    for(const part of s.sections){
      const width=part.eighthsPerBar;
      for(const field of ['leadEvents','bassEvents','compEvents','drumEvents']){
        for(const e of part[field]){
          assert(e.step8>=0&&e.step8<part.gridEighths);
          if(e.duration8)assert(e.duration8+e.step8<=part.gridEighths+.001);
        }
      }
      if(s.meter==='12/8'){
        assert.equal(width,12);
        assert(part.compEvents.length>part.bars&&part.bassEvents.length>part.bars);
        assert(part.compEvents.every(e=>e.unswung));
      }
    }
    if(id==='chicago_blues'){
      assert(bulletHarp(p));assert.equal(p.studio.capture,'us');
      assert.equal(voices.lead,'harp');
      assert.equal(voices.direct,flavor==='smokestack'?undefined:'direct');
      assert.equal(p.resolvedPrograms.lead.program,22);
      assert.deepEqual(new Set(s.sections[0].tokens),new Set(flavor==='darlin'?['1:7','4:7','5:7']:['1:7']));
    }
    if(id==='jump_blues'){
      assert.equal(voices.lead,'tenor');assert.equal(voices.brassStab,'brassStab');
      assert.equal(voices.honk,'honk');
      const barks=leads.filter(e=>e.responseVoice==='honk');
      assert(barks.length>=12&&new Set(barks.slice(0,3).map(e=>e.midi)).size>=2);
      assert(barks.every(e=>e.bendFrom>=-.7&&e.bendFrom<=-.4));
      assert(p.tracks.lead.voices.some(v=>v.id==='honk'&&v.patch.program===66));
      assert(s.sections[0].compEvents.some(e=>Math.min(...e.chordMidis)<48));
      assert(s.sections[0].drumEvents.some(e=>e.type==='snare'&&e.step8===2));
    }
    if(id==='rhythm_and_blues_original'){
      assert.equal(voices.lead,'clean');assert.equal(voices.brassStab,'brassStab');
      assert(p.studio.autoDeluxe);assert.equal(p.studio.capture,'us');
      assert(s.sections.some(x=>x.stopBars?.length));
      assert(s.sections[0].tokens.includes('4m')&&s.sections[0].tokens.includes('#4dim'));
    }
    if(id==='doo_wop'){
      assert(['clarinet','jazz','clean'].includes(voices.lead));
      assert.equal(voices.tenor,'tenor');
      assert.notEqual(p.resolvedPrograms.lead.program,48);
      assert(leads.some(e=>e.responseVoice==='tenor'));
      assert(s.sections.some(x=>x.bassBreaks?.length));
      for(const sec of s.sections){
        assert(sec.leadEvents.every(e=>(e.responseVoice==='tenor')===(sec.key==='bridge')));
        assert(sec.compEvents.every(e=>Math.min(...e.chordMidis)>=52||(e.strumMs===45&&e.chordMidis.length===5&&sec.key==='outro')));
      }
    }
  }
  assert.deepEqual(variants,new Set(Object.keys(profile.flavors)));
});

test('Manual drums preserve recorded hits while all hand percussion gets its own lane',()=>{
  const p=buildPerformance(score('zydeco',31,{routeDrums:'acousticKit'}));
  assert.equal(p.routes.drums,'acousticKit');
  const track=p.tracks.drums;
  track.events.push(...[39,54,56,58,63,75].map(pitch=>({type:'noteOn',pitch,velocity:80})));
  const [kit,aux]=renderLanes('drums',track,{id:'acousticKit'});
  assert(pitches(kit.track).includes(36));assert.equal(aux.key,'percussion');
  for(const n of [39,54,56,58,63,75])assert(!pitches(kit.track).includes(n)&&pitches(aux.track).includes(n));
  assert.equal(pitches(kit.track).length+pitches(aux.track).length,pitches(track).length);
  assert.throws(()=>validateRoutes({blueprintVersion:26,routeBass:'livingPiano'}));
});
test('The B3 follows organ parts and can replace a lead or comp independently',()=>{
  assert.equal(buildPerformance(score('soul_jazz',42)).routes.lead,'b3');
  const s=score('surf_rock',89,{library17:'b3',routeChords:'harp'});
  const p=buildPerformance(s);
  assert.equal(p.routes.lead,'b3');assert.equal(p.resolvedPrograms.lead.program,16);
  assert.equal(p.routes.chords,'harp');assert.equal(p.studio.capture,'off');
  assert.equal(p.resolvedPrograms.chords.program,22);
  assert(!buildPerformance(score('soul_jazz',42,{blueprintVersion:25})).routes.lead);
});
test('Tightness changes the pocket within the same chart, and player stats take precedence',()=>{
  const get=(tightness,extra)=>score('chicago_blues',8,{tightness,...extra});
  const pocket=getGenreProfile('chicago_blues').groove.timingMs.lead;
  const deviation=s=>s.sections.flatMap(x=>x.leadEvents).reduce((n,e)=>n+Math.abs(e.offsetMs-pocket),0);
  const raw=get('raw'),normal=get('working'),tight=get('tight');
  assert(deviation(raw)>deviation(normal)&&deviation(normal)>deviation(tight));
  assert.deepEqual(raw.sections.map(x=>x.chords),tight.sections.map(x=>x.chords));
  assert.equal(deviation(get('raw',{players:{lead:{technicalAbility:96}}})),deviation(tight));
  assert.throws(()=>get('unknown'));
});

test('Saved eight-bar masters cover ten seeds per genre with measurable separation',async()=>{
  const {readFile}=await import('node:fs/promises');
  const {auditPairs}=await import('../../src/qa/launch.js');
  const {rows,averages,trialIds}=JSON.parse(await readFile(new URL('../reports/v026-cluster1a.json',import.meta.url)));
  assert.equal(rows.length,40);
  assert.equal(new Set(trialIds).size,12);
  for(const id of ids){
    const group=rows.filter(r=>r.id===id);
    assert.equal(new Set(group.map(r=>r.seed)).size,10);
    assert.deepEqual(new Set(group.map(r=>r.flavor)),new Set(Object.keys(roots[id].flavors)));
    for(const r of group){
      assert(r.peak>0&&r.peak<1&&r.sampleRate===48000&&Math.abs(r.lufs+14)<=.5);
      assert.equal(r.presets.bass,'Upright Bass');
      if(id==='jump_blues'){
        assert.equal(r.presets.honk,'Tenor Honk');
        assert.deepEqual(r.laneInserts.honk,['reed_drive']);
      }
      if(id==='chicago_blues'){
        const train=r.flavor==='smokestack';
        assert.deepEqual(r.laneInserts.lead,['harp_tweed','vintage-us.wav','slapback']);
        assert.deepEqual(r.laneInserts.direct,train?undefined:['presence','deluxe.nam','vintage-us.wav']);
      }
      if(id==='rhythm_and_blues_original')assert.deepEqual(r.laneInserts.lead,['deluxe.nam','lowpass','vintage-us.wav']);
      if(id==='doo_wop'){
        assert.deepEqual(r.laneInserts.oohsPad,['ribbon','hall']);
        assert.equal(r.presets.oohsPad,'Voice Oohs');
      }
      if(id==='chicago_blues')assert(Object.values(r.presets).includes('Hohner Special 20')&&r.harpTweed);
    }
  }
  for(let i=0;i<10;i++)assert(auditPairs(rows.slice(4*i,4*i+4)).passed);
  // One normalization over the 40 renders. Compare every Chicago bounce
  // to every Jump and Early R&B take, regardless of their order or seed.
  const {distanceMatrix}=await import('../../src/qa/features.js');
  const all=distanceMatrix(rows.map((r,i)=>({id:String(i),features:r.features})));
  const bounces=rows.filter(r=>r.id==='chicago_blues'&&r.flavor==='darlin');
  assert(bounces.length);
  for(const id of ['jump_blues','rhythm_and_blues_original']){
    const pairs=all.pairs.filter(({a,b})=>[a,b].some(i=>rows[i].flavor==='darlin')&&[a,b].some(i=>rows[i].id===id));
    assert.equal(pairs.length,10*bounces.length);
    assert(pairs.every(pair=>pair.pass&&pair.distance>=.28));
  }
  for(const pair of auditPairs(averages).pairs){
    assert(pair.pass&&pair.distance>=.28&&pair.differentLead);
    assert(pair.bpmDelta>.1&&pair.grooveDelta>.01&&pair.chordDelta>.01);
    assert(pair.centroidDeltaHz>1&&pair.densityDelta>.1);
  }
});
