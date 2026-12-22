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
