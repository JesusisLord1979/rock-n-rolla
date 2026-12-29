import assert from 'node:assert/strict';
import test from 'node:test';
import {GENRE_CATALOG,GENRE_ALIASES,composeGenreSong,createGenreSpec,genreTempo,resolveGenreId} from '../../src/genres/catalog_361.js';
import {STYLE_CATALOG,composeFullSong,parsePromptToMusicSpec} from '../../src/composer.js';
import {pickerName} from '../../src/genres/aliases.js';
import {tempoChoice,tempoBands,workshopTempo} from '../../src/tempo.js';
import {buildPerformance} from '../../src/performance.js';
import {partitionRoutes,kitCovers} from '../../src/routing.js';
import {saveProject,openProject,NoteHistory} from '../../src/project/song.ts';
import {manualSpring,commitSoundSpec} from '../../src/project/recording_state.js';

const compose=(spec,seed)=>spec.genreDNA?composeGenreSong(spec.genreId,seed,spec):composeFullSong(spec,seed);
const read=doc=>openProject(JSON.stringify(doc),compose,STYLE_CATALOG.map(r=>r.id));
test('Every game style and Workshop arrangement has three non-overlapping, reachable tempo bands',()=>{
  for(const row of [...GENRE_CATALOG,...STYLE_CATALOG]){
    const range=row.profile?genreTempo(row.id,{tempoFeel:'auto'}):workshopTempo(row);
    const bands=tempoBands(row.id,range);
    assert(bands.slow[1]<bands.mid[0]&&bands.mid[1]<bands.fast[0],row.id);
    for(const [feel,[lo,hi]] of Object.entries(bands)){
      const a=tempoChoice(row.id,range,100,feel);
      assert(a.bpm>=lo&&a.bpm<=hi&&lo>=range.min&&hi<=range.max,row.id);
    }
    const choices=new Set();
    for(let seed=0;seed<100;seed++)choices.add(tempoChoice(row.id,range,seed).tempoBand);
    assert.equal(choices.size,3,row.id);
  }
});
test('Weighted Surf choices are deterministic and manual slider BPM survives seed changes',()=>{
  const range=genreTempo('surf_rock'),counts={slow:0,mid:0,fast:0};
  for(let seed=0;seed<10000;seed++){
    const {bpm,tempoBand}=tempoChoice('surf_rock',range,seed);
    assert.equal(tempoChoice('surf_rock',range,String(seed)).bpm,bpm);
    counts[tempoBand]++;
    assert(bpm>=88&&bpm<=112||bpm>=115&&bpm<=140||bpm>=145&&bpm<=168);
  }
  console.log('Surf seed distribution',counts);
  for(const [band,n] of Object.entries({slow:2500,mid:4500,fast:3000}))assert(Math.abs(counts[band]-n)<150);
  for(const seed of [1,42,254,'18446744073709551615']){
    const options={structure:'simple',bpm:108};
    assert.equal(composeGenreSong('surf_rock',seed,options).bpm,108);
    const varied=composeGenreSong('surf_rock',seed,{structure:'simple'});
    assert.equal(varied.bpm,tempoChoice('surf_rock',range,seed).bpm);
    assert.equal(composeGenreSong('surf_rock',seed,{...varied.spec,takeSeed:2}).bpm,varied.bpm);
  }
});
test('Archived v0.23 arrangers use the period kick, backbeat, toms, transitions and a distinct bass pocket per tempo',()=>{
 for(const game of [true,false]){
  let lastDensity=0;
  for(const [tempoFeel,bassSlots] of [['slow',[0,3,4,7]],['mid',[0,2,4,6]],['fast',[0,1,2,3,4,5,6,7]]]){
    const song=compose({primaryStyleId:'surf_rock',genreDNA:game,genreId:game?'surf_rock':undefined,soundMode:'auto',blueprintVersion:23,tempoFeel,structure:'full'},42);
    const performance=buildPerformance(song);
    assert.equal(performance.routes.bass,'fingerYR');
    assert.equal(performance.routes.drums,'acousticKit');
    assert(performance.studio.mutedBass);
    const verse=song.sections.find(s=>s.key==='verse');
    assert.equal(verse.surfPocket,tempoFeel);
    assert.deepEqual(verse.bassEvents.filter(e=>e.step8<8).map(e=>e.step8),bassSlots);
    const root=verse.bassEvents[0].midi;
    if(tempoFeel==='mid')assert.deepEqual(verse.bassEvents.slice(0,4).map(e=>e.midi-root),[0,7,9,7]);
    if(tempoFeel==='fast')assert(verse.bassEvents.slice(0,6).every(e=>e.midi===root));
    for(const [i,s] of song.sections.entries()){
      assert(!s.drumEvents.some(e=>e.type.includes('hat')||e.type==='crash'&&e.step8!==0));
      assert(s.drumEvents.filter(e=>e.type==='kick').every(e=>[0,3,4].includes(e.step8%8)));
      const back=s.drumEvents.filter(e=>e.type==='snare'&&e.step8<8).map(e=>e.step8);
      assert.deepEqual(back,[2,6]);
      if(s.key==='chorus')assert(s.drumEvents.some(e=>e.type==='ride'));
      if(s.key==='verse')assert(s.drumEvents.some(e=>e.type==='floortom'));
      if(tempoFeel!=='slow' && i+1<song.sections.length){
        for(const delta of [.5,1,1.5])assert(s.drumEvents.some(e=>e.step8===s.gridEighths-delta));
      }
    }
    const count=performance.tracks.lead.noteCount;
    assert(count>=lastDensity,'lead density should follow tempo');
    lastDensity=count;
    assert(!performance.diagnostics.some(d=>d.code==='UNRECOGNIZED_DRUM_HIT'));
  }
 }
});
test('Canonical aliases, prompt and saved primary style map to one ID without losing variants',()=>{
  assert.equal(new Set(GENRE_CATALOG.map(pickerName)).size,361);
  for(const [alias,id] of Object.entries(GENRE_ALIASES))assert.equal(resolveGenreId(alias),id);
  assert.equal(resolveGenreId('1966 garage rock'),'garage_rock');
  assert.equal(parsePromptToMusicSpec("60s garage rock",{}).genreId,'garage_rock');
  assert.equal(parsePromptToMusicSpec('Garage Rock Revival',{}).genreId,'garage_rock_revival');
  assert.equal(createGenreSpec('1966 garage rock').year,1966);
  assert.throws(()=>resolveGenreId('surf_pop'));
  const song=composeGenreSong('garage_rock',72,{structure:'simple'});
  const doc=saveProject(song,'garage',compose);
  doc.musicSpec.primaryStyleId='1966 garage rock';
  delete doc.musicSpec.genreId;
  assert.equal(read(doc).song.spec.genreId,'garage_rock');
});
test('Compatible kit coverage is checked before either worker receives the track',()=>{
 const track={silent:false,separatePercussion:false,events:[36,38,69,70,73,74].map(pitch=>({pitch}))};
 assert(!kitCovers('acousticKit',track));
 assert(kitCovers('latinKit',track));
 const song=composeFullSong({primaryStyleId:'zydeco',tempoFeel:'mid',soundMode:'auto',structure:'simple'},135);
 const perf=buildPerformance(song);
 assert.notEqual(perf.routes.drums,'acousticKit');
 assert.throws(()=>buildPerformance({...song,spec:{...song.spec,routeDrums:'acousticKit'}}),{code:'KIT_RANGE'});
});
test('All possible specialist overlaps use one worker per bank',()=>{
 const roles=['lead','chords','bass','drums'];
 for(let n=0;n<81;n++){
   const entries={};
   roles.forEach((role,i)=>{const id=Math.floor(n/3**i)%3;if(id)entries[role]={bankId:String(id)};});
   const groups=partitionRoutes(entries);
   assert.deepEqual(groups.flat().sort(),[...roles].sort());
   const [a,b]=groups.map(g=>new Set(g.map(r=>entries[r]?.bankId).filter(Boolean)));
   assert(![...a].some(id=>b.has(id)));
 }
});
test('Manual spring edits preserve mix and every project route is checked before composition',()=>{
 assert.equal(manualSpring({springSend:'auto',springMix:36},'dwell',65).springMix,36);
 assert.equal(manualSpring({springSend:'auto',springMix:0},'tankTone',52).springMix,36);
 assert.equal(manualSpring({springSend:'auto',springMix:36},'springMix',0).springMix,0);
 const song=composeGenreSong('surf_rock',91,{structure:'simple',tempoFeel:'mid'});
 const doc=saveProject(song,'take',compose);
 for(const key of ['library17','routeChords','routeBass','routeDrums']){
   assert.throws(()=>read({...doc,musicSpec:{...doc.musicSpec,[key]:'no_such_bank'}}),/SoundFont/);
 }
 assert.throws(()=>read({...doc,musicSpec:{...doc.musicSpec,routeDrums:'direct'}}),/SoundFont/);
 const history=new NoteHistory(song,compose);
 const n=song.sections[0].leadEvents[0];
 const state={song:history.apply({section:0,voice:'leadEvents',index:0,midi:n.midi+1,velocity:n.velocity})};
 const editor={updateSound:s=>history.replaceSound(s)};
 commitSoundSpec(state,editor,{routeBass:'pickYR'});
 commitSoundSpec(state,editor,{recording:'digital',wear17:'off'});
 const back=history.undo();
 assert.equal(back.spec.recording,'digital');assert.equal(back.spec.routeBass,'pickYR');
 assert.equal(back.sections[0].leadEvents[0].midi,n.midi);
 assert.equal(history.redo().spec.recording,'digital');
 assert.deepEqual(read(saveProject(history.song,'take',compose,history)).song,history.song);
});
test('Surf drum breaks leave space in all the pitched parts for both arrangers',()=>{
  for(const game of [true,false])for(const tempoFeel of ['slow','mid','fast']){
    const song=compose({primaryStyleId:'surf_rock',genreDNA:game,genreId:game?'surf_rock':undefined,
      soundMode:'auto',tempoFeel,structure:'simple',arrangementFlavor:'break'},12345);
    const s=song.sections[0],{role,start8,duration8}=s.spotlight;
    assert.equal(role,'drums');
    const inside=e=>e.step8>=start8&&e.step8<start8+duration8;
    for(const field of ['leadEvents','compEvents','bassEvents'])assert(!s[field].some(inside),field);
    assert(s.drumEvents.some(e=>inside(e)&&e.step8%1===.5));
    assert(!s.drumEvents.some(e=>e.type==='crash'&&e.step8!==0));
  }
});
test('Manual surf thresholds reserve fast grooves for 145 BPM and above',()=>{
  for(const [bpm,expected] of [[92,'slow'],[102,'slow'],[112,'slow'],[115,'mid'],[132,'mid'],[144,'mid'],[145,'fast'],[168,'fast']]){
    const spec=createGenreSpec('surf_rock',{seed:1,bpm});
    assert.equal(spec.tempoBand,expected);
    const workshop=composeFullSong({primaryStyleId:'surf_rock',bpm,structure:'simple'},1);
    assert.equal(workshop.sections[0].surfPocket,expected);
    assert.equal(workshop.bpm,bpm);
    assert.equal(spec.bpm,bpm);
  }
  assert.equal(createGenreSpec('Garage Rock Revival').year,2003);
  assert.equal(createGenreSpec('garage rock').year,1966);
  const doc=saveProject(composeGenreSong('garage_rock',341,{structure:'simple'}),'garage',compose);
  delete doc.musicSpec.genreId;
  doc.musicSpec.primaryStyleId='garage_rock';
  assert.equal(read(doc).song.spec.genreId,'garage_rock');
});
test('The bundled game module composes and routes all 1,167 style and tempo combinations',async()=>{
  const api=await import('../../dist/rnr_engine.esm.js');
  let count=0;
  for(const row of [...api.GENRE_CATALOG,...api.STYLE_CATALOG]){
    for(const tempoFeel of ['slow','mid','fast']){
      const spec={tempoFeel,primaryStyleId:row.id,structure:'simple',soundMode:'auto'};
      const song=row.profile?api.composeGenreSong(row.id,19072023,spec):api.composeFullSong(spec,19072023);
      const performance=api.buildPerformance(song);
      assert.equal(song.spec.tempoBand,tempoFeel,row.id);
      assert(Number.isFinite(song.bpm)&&performance.tracks.lead.noteCount>0,row.id);
      count++;
    }
  }
  assert.equal(count,1167);
});
