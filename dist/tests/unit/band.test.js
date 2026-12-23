import test from 'node:test';
import assert from 'node:assert/strict';
import {composeGenreSong, getGenreProfile} from '../../src/genres/catalog_361.js';
import {listenToBand} from '../../src/genres/grooves.js';
import {buildPerformance} from '../../src/performance.js';

const take = (genre, overrides = {}) => composeGenreSong(genre, 52, {structure:'simple', ...overrides});

test('shared attacks follow the drummer without erasing genre-specific timing or ghosting the lead', () => {
  const profile = {
    groove: {timingMs: {drums: -5, bass: 7, comp: 3}},
    instrumentation: {bass: {velocity:[40,100]}, comp: {velocity:[35,110]}}
  };
  const score = {
    drumEvents: [
      {step8:0, type:'kick', offsetMs:-2, velocity:.35},
      {step8:2, type:'snare', offsetMs:-1, velocity:.23},
      {step8:4, type:'snare', offsetMs:-5, velocity:.16, ghost:true}
    ],
    bassEvents: [{step8:0, offsetMs:-5, velocity:100/290}],
    compEvents: [2,4,6].map(step8 => ({step8, offsetMs:-3, velocity:80/460})),
    leadEvents: [{step8:2}, {step8:6}]
  };
  const original = structuredClone(score);
  listenToBand(score,profile,0);
  assert.deepEqual(score,original);
  listenToBand(score,profile,100);
  const [bass] = score.bassEvents;
  // Kick was 3 ms later than the intended grid. Bass follows that drift
  // while keeping its own 7 ms placement, so its target is 10 ms.
  assert.ok(Math.abs(bass.offsetMs-10)<2);
  assert.equal(bass.velocity,100/290);
  const [snare, ghost, solo] = score.compEvents;
  assert.ok(snare.offsetMs > -3 && snare.offsetMs < 7);
  assert.deepEqual(ghost, original.compEvents[1]);
  assert.equal(solo.offsetMs,-3);
  assert.ok(solo.velocity < ghost.velocity);
  assert.deepEqual(score.leadEvents,original.leadEvents);
});

test('chemistry tightens the kick and bass on repeated takes and preserves the written groove', () => {
  const id = 'trap_southern_trap';
  const band = bandChemistry => take(id,{bandChemistry, technicalAbility:35});
  const tight = band(100), loose = band(0);
  assert.deepEqual(tight,band(100));
  const grid = ({sections:[sec]}) => sec.bassEvents.map(e=>[e.step8, e.midi]);
  assert.deepEqual(grid(tight),grid(loose));
  const offsets = getGenreProfile(id).groove.timingMs;
  const lag = ({sections:[sec]}) => {
    const kicks = sec.drumEvents.filter(e=>e.type==='kick');
    assert.ok(kicks.length >= 8);
    return kicks.reduce((total, kick) => {
      const note = sec.bassEvents.find(e=>e.step8===kick.step8);
      return total+Math.abs((note.offsetMs-offsets.bass)-(kick.offsetMs-offsets.drums));
    },0);
  };
  assert.ok(lag(tight) < lag(loose)*.25);
  assert.equal(take('delta_blues', {bandChemistry:100, fatigue:100}).sections[0].drumEvents.length,0);
});

test('hard bop encloses the next downbeat and stride walks down into the left-hand jump', () => {
  const bop = take('hard_bop').sections[0];
  const stride = take('stride_piano').sections[0];
  const walk = sec => [14,15,16].map(step=>sec.bassEvents.find(e=>e.step8===step).midi);
  const [before, after, landing] = walk(bop);
  assert.equal(Math.abs(before-landing),1);
  assert.equal(before+after,2*landing);
  assert.ok(bop.drumEvents.some(e=>e.type==='kick' && e.step8===15));
  const [high, mid, low] = walk(stride);
  assert.deepEqual([high-low,mid-low],[2,1]);
  assert.equal(stride.drumEvents.length,0);
  for(const id of ['stride_piano','hard_bop']){
    const classic = take(id,{blueprintVersion:20}).sections[0];
    assert.ok(!classic.bassEvents.some(e=>e.step8===15));
  }
});

test('Southern trap and Brooklyn drill play different kicks, divided hats and sliding bass', () => {
  const trap = take('trap_southern_trap'), drill = take('brooklyn_drill_ny_drill');
  const kicks = song => song.sections[0].drumEvents.filter(e=>e.step8<8 && e.type==='kick').map(e=>e.step8);
  assert.deepEqual(kicks(trap),[0,3,5.5]);
  assert.deepEqual(kicks(drill),[0,2.5,4.5,7]);
  for (const song of [trap,drill]) {
    const hatRoll = song.sections[0].drumEvents.filter(e=>e.type==='hihat_closed' && !Number.isInteger(e.step8*2));
    assert.ok(hatRoll.length>=2);
  }
  assert.ok(buildPerformance(drill).tracks.bass.events.some(e=>e.type==='pitchBend' && e.value!==8192));
});

test('MusicianService attributes tighten timing and put more attack into energetic takes', () => {
  const id='trap_southern_trap';
  const play = (ability,energy) => take(id,{
    bandChemistry:0,
    players:{bass:{attributes:{'Technical Ability':ability,'Stage Energy':energy,'Chemical Stability':100}}}
  }).sections[0].bassEvents;
  const loose=play(35,50), expert=play(95,50), energetic=play(95,100);
  const pocket=getGenreProfile(id).groove.timingMs.bass;
  const error=note=>Math.abs(note.offsetMs-pocket);
  assert.ok(loose.some(e=>error(e)>8) && loose.every(e=>error(e)<=15));
  assert.ok(expert.every(e=>error(e)<=2));
  for(const [i,note] of energetic.entries()){
    assert.ok(note.duration8<expert[i].duration8);
    assert.ok(Math.abs(note.offsetMs-expert[i].offsetMs+4)<.001);
    assert.equal(Math.round((note.velocity-expert[i].velocity)*290),12);
  }
});

test('a retake varies timing across recreated parts while preserving the written notes and hits', () => {
  const chart = events => events.map(({midi,chordMidis,type,step8})=>[midi,chordMidis,type,step8]);
  for (const id of ['hard_bop','bluegrass','stride_piano','trap_southern_trap']){
    const play=takeSeed=>take(id,{take:'studio',takeSeed,bandChemistry:75,creativeFlair:95}).sections[0];
    const first=play(0), second=play(1);
    assert.deepEqual(second,play(1));
    for (const key of ['leadEvents','compEvents','bassEvents','drumEvents']){
      assert.deepEqual(chart(first[key]),chart(second[key]));
      if(first[key].length)assert.ok(first[key].some((e,i)=>e.offsetMs!==second[key][i].offsetMs), id+' '+key);
    }
  }
});

test('imported v0.20 retakes retain the original performance', async () => {
  const {openProject} = await import('../../src/project/song.ts');
  const {encodeSongToMIDI} = await import('../../src/midi.js');
  const {createHash} = await import('node:crypto');
  const musicSpec = {year:1955,key:'auto',mode:'bebop_dom',meter:'4/4',structure:'simple',recording:'mono',
    amp:'direct',eraMode:true,matchLevel:true,surface:false,targetLufs:-14,takeSeed:2,take:'studio',
    primaryStyleId:'bebop',genreId:'hard_bop',genreDNA:true,bpm:153,seed64:'52'};
  const doc = {schema:'RockNRolla.Project',version:1,title:'Studio take',seed:52,musicSpec,edits:[]};
  const {song} = openProject(JSON.stringify(doc),(spec,seed)=>composeGenreSong(spec.genreId,seed,spec),['bebop']);
  // MIDI of the second retake from the v0.20.0-preview.1 game export.
  assert.equal(createHash('sha256').update(encodeSongToMIDI(song)).digest('hex'),
    'a66ea35e0b6992504b98bc4b08122786e6f4dcef7943eca297ba6d67398f4841');
});
