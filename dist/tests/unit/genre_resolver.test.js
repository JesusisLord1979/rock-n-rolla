import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {GENRE_CATALOG,ARCHETYPE_PROFILES,createGenreSpec,getGenreProfile,composeGenreSong} from '../../src/genres/catalog_361.js';
import {compileRegistry} from '../../src/genres/resolver.js';
import {validateGenre,patchKey} from '../../src/genres/schema.js';
import {auditBanks,inspectPresets} from '../../src/genres/audit_banks.mjs';
import {buildPerformance} from '../../src/performance.js';
import {encodeSongToMIDI} from '../../src/midi.js';
const base = structuredClone(getGenreProfile('bebop'));
const records = (delta,parent='base') => [{id:'child',parent,delta},{id:'base',delta:base}];

test('resolve ordered or forward parent references, replace arrays, deeply freeze output',()=>{
  const r=compileRegistry(records({groove:{timingMs:{bass:-7}},arrangement:{forbidden:['blast_beat']}}));
  assert.equal(r.child.groove.timingMs.bass,-7);
  assert.equal(r.child.groove.timingMs.comp,r.base.groove.timingMs.comp);
  assert.notEqual(r.base.groove.timingMs.bass,-7);
  assert.deepEqual(r.child.arrangement.forbidden,['blast_beat']);
  assert.throws(()=>{r.child.harmony.progression[0][0]=4;},TypeError);
  assert.ok(!Object.isFrozen(base.harmony.progression[0]));
});
test('reject cycles, missing parents, duplicate IDs, non-JSON input, unsafe keys',()=>{
  assert.throws(()=>compileRegistry(records({},'absent')),/Unknown parent/);
  assert.throws(()=>compileRegistry([{id:'a',parent:'b',delta:{}},{id:'b',parent:'a',delta:{}}]),/Cyclic/);
  assert.throws(()=>compileRegistry([{id:'a',delta:base},{id:'a',delta:{}}]),/duplicate/);
  assert.throws(()=>compileRegistry(records(new Date())),/JSON object/);
  assert.throws(()=>compileRegistry(records(JSON.parse('{"__proto__":{}}'))),/Illegal genre key/);
});
test('reject malformed axes, tempo, timing, articulation, velocity, probabilities, and harmony',()=>{
  for(const bad of [
    {groove:{bpm:{min:230}}},{groove:{timingMs:{lead:NaN}}},{groove:{swing:.4}},
    {harmony:{transitions:[[.5,.5]]}},{harmony:{maxLeap:2.5}},
    {instrumentation:{lead:{pan:-101}}},{instrumentation:{bass:{velocity:[123,14]}}},
    {instrumentation:{drums:{patch:{msb:0}}}},
    {gestures:{accentPattern:'0x'}},{gestures:{gate:0}},{groove:{swang:.5}},
    {arrangement:{rare:[{type:'stop_time',probability:.8}]}},{arrangement:{bars:[4]}}
  ]) assert.throws(()=>compileRegistry(records(bad)));
});
test('silent/played alternation replaces the role and exact preset validation fails closed',()=>{
  const muted=compileRegistry(records({instrumentation:{drums:{silent:true,instrument:'zero_kit_solo'}}})).child;
  assert.deepEqual(muted.instrumentation.drums,{silent:true,instrument:'zero_kit_solo'});
  const played=compileRegistry([{id:'a',delta:muted},{id:'b',parent:'a',delta:{instrumentation:{drums:base.instrumentation.drums}}}]).b;
  assert.deepEqual(played.instrumentation.drums,base.instrumentation.drums);
  const inventory = new Set(Object.values(base.instrumentation).map(v=>patchKey(v.patch)));
  assert.doesNotThrow(()=>validateGenre(base,inventory));
  const fakeFarfisa=structuredClone(base);
  fakeFarfisa.instrumentation.lead.patch={bank:'workshop',msb:1,lsb:0,program:16};
  assert.throws(()=>validateGenre(fakeFarfisa,inventory),/missing SoundFont preset workshop:1:0:16/);
});
test('compiled catalog matches all user-supplied CSV records in order',()=>{
  const rows=readFileSync(new URL('../../data/Rock_N_Rolla_361_Canonical_Genres.csv',import.meta.url),'utf8')
    .trim().split(/\r?\n/).slice(1).map(row=>{
      const i=row.indexOf(','), name=row.slice(i+1).replace(/^"|"$/g,'').replaceAll('""','"');
      return [row.slice(0,i),name];
    });
  assert.deepEqual(GENRE_CATALOG.map(({id,name})=>[id,name]),rows);
  assert.equal(new Set(rows.map(r=>r[0])).size,361);
  assert.equal(Object.keys(ARCHETYPE_PROFILES).length,35);
  for(const e of GENRE_CATALOG) {
    assert.ok(e.wave>=1&&e.wave<=6&&e.tags.length>0&&e.group);
    assert.ok(ARCHETYPE_PROFILES[e.parent]);
    assert.ok(Object.isFrozen(e.profile));
  }
  assert.equal(createGenreSpec('classic_arena_rock').genreId,'arena_rock');
  assert.throws(()=>createGenreSpec('phony_style'),/Unknown genre/);
  assert.throws(()=>createGenreSpec('bebop',{bpm:500}),/tempo range/);
});
test('verify SF3 byte sizes, SHA-256, provenance documents and extracted presets',async()=>{
  assert.deepEqual(await auditBanks(),{banks:18,presets:325,genres:361});
  const file=readFileSync(new URL('../../assets/soundfonts/Workshop.sf3',import.meta.url));
  assert.deepEqual(inspectPresets(file).map(p=>p.patch),[25,27,66,73]);
  assert.throws(()=>inspectPresets(file.subarray(7)),/RIFF header/);
});
test('the same 64-bit seed reproduces MIDI and a high word changes the score',()=>{
  const opts={structure:'simple'};
  const midi=seed=>encodeSongToMIDI(composeGenreSong('hard_bop',seed,opts));
  assert.deepEqual(midi(4294967296n),midi('4294967296'));
  assert.notDeepEqual(midi(0),midi('4294967296'));
  assert.equal(composeGenreSong('hard_bop',4,opts).seed,4);
  const wide=composeGenreSong('hard_bop',2n**64n-1n,opts);
  assert.equal(wide.spec.seed64,'18446744073709551615');
  assert.deepEqual(wide,composeGenreSong('hard_bop',undefined,wide.spec));
  for(const invalid of [-1,1.6,'oops',2n**64n,Number.MAX_SAFE_INTEGER+1]){
    assert.throws(()=>composeGenreSong('hard_bop',invalid,opts),/seed|Seed/);
  }
});
test('all base-palette entries compose, render-addressed tracks match their declared presets and MIDI has no duplicates',()=>{
  const hashes=new Set();
  for(const e of GENRE_CATALOG){
    const song=composeGenreSong(e.id,1234,{structure:'simple',soundMode:'base'}), perf=buildPerformance(song);
    assert.equal(song.spec.genreId,e.id);
    assert.equal(perf.resolvedPrograms.allResolved,true);
    for(const [role,tr] of Object.entries(perf.tracks)){
      const v=e.profile.instrumentation[role==='chords'?'comp':role];
      if(v.silent){assert.equal(tr.silent,true);continue;}
      assert.deepEqual([tr.patch.bankMSB,tr.patch.bankLSB,tr.patch.program],[role==='drums'?0:v.patch.msb,v.patch.lsb,v.patch.program],e.id+'/'+role);
      for(const ev of tr.events)assert.ok(Number.isFinite(ev.tick)&&ev.tick>=0);
    }
    hashes.add(createHash('sha256').update(encodeSongToMIDI(perf)).digest('hex'));
  }
  assert.equal(hashes.size,361);
});
test('compound and odd meters agree across section grids and performance',()=>{
  for(const [meter,width] of [['3/4',6],['6/8',6],['5/4',10],['7/8',7],['12/8',12]]){
    const song=composeGenreSong('math_rock_u_s',9,{structure:'simple',meter});
    assert.equal(song.sections[0].eighthsPerBar,width);
    assert.equal(song.totalEighths,song.totalBars*width);
    const perf=buildPerformance(song);
    assert.equal(perf.meter,meter);
    assert.equal(perf.writtenEndTick,song.totalEighths*perf.ppq/2);
  }
});
