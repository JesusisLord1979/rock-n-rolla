import test from 'node:test'
import assert from 'node:assert/strict'
import { composeFullSong } from '../../src/composer.js'
import { saveProject, openProject, NoteHistory } from '../../src/project/song.ts'

const seed = 196605
const song = composeFullSong({primaryStyleId:'garage_punk_60s', bpm:140}, seed)
const open = doc => openProject(JSON.stringify(doc), composeFullSong, ['garage_punk_60s'])
test('note edits round-trip and undo/redo branches preserve the original score', () => {
  const history = new NoteHistory(song)
  const before = song.sections[0].leadEvents[0].midi
  const edit = {section:0,voice:'leadEvents',index:0,midi:before+1,velocity:.53}
  history.apply(edit)
  assert.equal(song.sections[0].leadEvents[0].midi, before)
  assert.equal(history.undo(), song)
  history.redo()
  const saved = saveProject(history.song, 'Playback test', composeFullSong)
  assert.deepEqual(saved.edits, [edit])
  assert.deepEqual(open(saved).song, history.song)
  history.undo()
  history.apply({...edit,midi:before-2})
  assert.equal(history.canRedo, false)
})
test('migrate the v0.19 MusicSpec export and reject data that cannot replay', () => {
  const legacy = {seed, title:'Take', musicSpec:song.spec, sections:song.sections}
  assert.deepEqual(open(legacy).song, song)
  const changed = structuredClone(legacy)
  changed.sections[0].bars++
  assert.throws(() => open(changed), /cannot reproduce/)
  const project = saveProject(song, 'Take', composeFullSong)
  assert.throws(() => open({...project, version:99}), /Unsupported/)
  assert.throws(() => open({...project, edits:[{section:0,voice:'leadEvents',index:65535,midi:64,velocity:1}]}), /outside/)
})

test('v2 take ranges preserve surrounding sections, edits and a saved redo branch', () => {
  const history = new NoteHistory(song,composeFullSong)
  const note = song.sections[0].leadEvents[0]
  const edit = {section:0,voice:'leadEvents',index:0,midi:note.midi+2,velocity:.44,step8:1.125,duration8:.5}
  const edited = history.apply(edit)
  const mixed = history.apply({type:'comp',first:0,last:1,lane:2})
  assert.equal(mixed.sections[2],edited.sections[2])
  assert.equal(mixed.sections[0].leadEvents[0].step8,1.125)
  assert.equal(mixed.sections[0].leadEvents[0].duration8,.5)
  assert.equal(mixed.sections[0].leadEvents[0].velocity,.44)
  assert.equal(mixed.sections[0].leadEvents[0].midi,note.midi+2)
  assert.deepEqual(mixed.sections[1],composeFullSong({...song.spec,takeSeed:2},seed).sections[1])
  assert.deepEqual(mixed.sectionTakes.slice(0,3),[2,2,0])
  history.undo()
  const saved = saveProject(history.song,'Take test',composeFullSong,history)
  const result = open(saved)
  assert.deepEqual(result.song,edited)
  assert.deepEqual(result.history.redo(),mixed)
  assert.deepEqual(result.history.undo(),edited)
  assert.deepEqual(result.history.undo(),song)
  const legacy = saveProject(edited,'Legacy',composeFullSong)
  assert.deepEqual(open({...legacy,version:1}).song,edited)
  assert.throws(()=>open({...saved,edits:[]}),/disagrees/)
  assert.throws(()=>history.apply({...edit,step8:-1}),/inside/)
  assert.throws(()=>history.apply({...edit,duration8:Infinity}),/inside/)
  assert.throws(()=>open({...saved,sectionTakes:[0,99]}),/takes/)
  assert.throws(()=>open({...saved,history:{...saved.history,cursor:999}}),/history/)
})

test('tab positions respect tuning and fret limits and scale snap handles boundaries',async()=>{
  const {strings,tabPositions,snapPitch}=await import('../../src/project/roll.js')
  for (const voice of Object.keys(strings)) {
    const events=Array.from({length:128},(_,midi)=>({midi}))
    const positions=tabPositions(events,voice)
    positions.forEach(({string,fret},midi)=>{
      const playable=midi>=strings[voice].at(-1)&&midi<=strings[voice][0]+21
      if(!playable){assert.equal(fret,'×');return}
      assert.equal(strings[voice][string]+fret,midi)
      assert.ok(fret>=0&&fret<=21)
    })
  }
  for(const n of [0,1,60,72,127])assert.equal((snapPitch(n,5,[0])-5+120)%12,0)
})

test('canonical projects keep their full seed and version 1 uses the 0.20 chart', async () => {
  const {composeGenreSong} = await import('../../src/genres/catalog_361.js')
  const compose = (spec,seed) => composeGenreSong(spec.genreId,seed,spec)
  const chart = composeGenreSong('hard_bop','18446744073709551615')
  const history = new NoteHistory(chart,compose)
  const mix = history.apply({type:'comp',first:0,last:0,lane:1})
  const saved = saveProject(mix,'Wide seed',compose,history)
  const read = data => openProject(JSON.stringify(data),compose,[chart.spec.primaryStyleId])
  assert.deepEqual(read(saved).song,mix)
  assert.throws(()=>read({...saved,seed:(chart.seed+1)>>>0}),/seed/)
  assert.throws(()=>read({...saved,musicSpec:{...saved.musicSpec,seed64:'18446744073709551616'}}),/seed/)
  const legacy = {...saveProject(chart,'Legacy',compose),version:1}
  delete legacy.musicSpec.blueprintVersion
  assert.equal(read(legacy).song.spec.blueprintVersion,20)
})
