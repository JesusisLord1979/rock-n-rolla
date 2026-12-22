// The v0.19 composer owns the arrangement. Projects record its inputs and note edits.
// Keeping synthesis out of this module makes the same document usable in the game.
export interface Note {
  midi: number
  velocity: number
  step8: number
  duration8: number
}
export type Voice = 'leadEvents' | 'bassEvents'
export interface Section {
  name: string
  bars: number
  leadEvents: Note[]
  bassEvents: Note[]
}
export interface SongAST {
  seed: number
  spec: Record<string, unknown> & { primaryStyleId: string }
  sections: Section[]
}
export interface EditNote {
  section: number
  voice: Voice
  index: number
  midi: number
  velocity: number
}
type Composer = (spec: SongAST['spec'], seed: number) => SongAST
export interface Project {
  schema: 'RockNRolla.Project'
  version: 1
  title: string
  seed: number
  musicSpec: SongAST['spec']
  edits: EditNote[]
}
function integer(value: unknown, low: number, high: number): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= low && value <= high
}
function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}
function validateEdit(value: unknown): asserts value is EditNote {
  if (!object(value) || !integer(value.section, 0, 255) || !integer(value.index, 0, 65535) ||
      !['leadEvents', 'bassEvents'].includes(String(value.voice)) || !integer(value.midi, 0, 127) ||
      typeof value.velocity !== 'number' || !(value.velocity > 0 && value.velocity <= 1)) {
    throw Error('Invalid note address, pitch or velocity.')
  }
}
export function editNote<T extends SongAST>(song: T, change: EditNote): T {
  validateEdit(change)
  const section = song.sections[change.section]
  const notes = section?.[change.voice]
  if (!notes?.[change.index]) throw Error('The selected note is outside this arrangement.')
  const next = notes.slice()
  next[change.index] = { ...notes[change.index], midi: change.midi, velocity: change.velocity }
  const sections = song.sections.slice()
  sections[change.section] = { ...section, [change.voice]: next }
  return { ...song, sections }
}
export class NoteHistory<T extends SongAST> {
  private past: T[] = []
  private future: T[] = []
  song: T
  constructor(song: T) { this.song = song }
  get canUndo() { return this.past.length > 0 }
  get canRedo() { return this.future.length > 0 }
  apply(edit: EditNote) {
    const next = editNote(this.song, edit)
    this.past.push(this.song)
    if (this.past.length > 100) this.past.shift()
    this.future = []
    return this.song = next
  }
  undo() {
    if (this.canUndo) { this.future.push(this.song); this.song = this.past.pop()! }
    return this.song
  }
  redo() {
    if (this.canRedo) { this.past.push(this.song); this.song = this.future.pop()! }
    return this.song
  }
}
function collectEdits(original: SongAST, sections: Section[]): EditNote[] {
  if (!Array.isArray(sections) || original.sections.length !== sections.length) throw Error('Section count differs from the saved arrangement.')
  const edits: EditNote[] = []
  const restored = original.sections.map((section, s) => {
    const saved = sections[s]
    const copy = { ...section }
    for (const voice of ['leadEvents', 'bassEvents'] as const) {
      if (saved?.[voice]?.length !== section[voice].length) throw Error('Note count differs from the saved arrangement.')
      copy[voice] = section[voice].map((note, i) => {
        const {midi, velocity} = saved[voice][i]
        if (midi === note.midi && velocity === note.velocity) return note
        const change = {section: s, voice, index: i, midi, velocity}
        validateEdit(change)
        edits.push(change)
        return {...note, midi, velocity}
      })
    }
    return copy
  })
  // Refuse lossy conversion if a future composer changes other event or section data.
  if (JSON.stringify(restored) !== JSON.stringify(sections)) throw Error('This score uses arrangement edits that this project version cannot reproduce.')
  return edits
}
export function saveProject(song: SongAST, title: string, compose: Composer): Project {
  const original = compose(song.spec, song.seed)
  return {schema: 'RockNRolla.Project', version: 1, title, seed: song.seed,
    musicSpec: structuredClone(song.spec), edits: collectEdits(original, song.sections)}
}
export function openProject(text: string, compose: Composer, knownGenres: readonly string[]) {
  if (text.length > 8 * 1024 * 1024) throw Error('Project exceeds 8 MiB.')
  const doc: unknown = JSON.parse(text, (key, value) => {
    if (['__proto__', 'prototype', 'constructor'].includes(key)) throw Error('Invalid project key.')
    return value
  })
  if (!object(doc) || !integer(doc.seed, 0, 0xffffffff) || !object(doc.musicSpec) ||
      typeof doc.title !== 'string' || doc.title.length > 500 ||
      !knownGenres.includes(String(doc.musicSpec.primaryStyleId))) throw Error('Invalid project header or unknown style.')
  const native = doc.schema === 'RockNRolla.Project'
  if (native ? doc.version !== 1 : (doc.schema !== undefined || !Array.isArray(doc.sections))) throw Error('Unsupported project version or MusicSpec document.')
  const spec = doc.musicSpec as SongAST['spec']
  if (spec.meter !== undefined && !['4/4','2/4','3/4','5/4','6/8','7/8','12/8'].includes(String(spec.meter))) throw Error('Unsupported meter.')
  if (spec.rate17 !== undefined && !['22050','44100'].includes(String(spec.rate17))) throw Error('Unsupported sample rate.')
  if (spec.bpm !== undefined && (typeof spec.bpm !== 'number' || !(spec.bpm >= 60 && spec.bpm <= 210))) throw Error('Tempo is outside the engine range.')
  if (spec.sectionSeeds !== undefined && (!Array.isArray(spec.sectionSeeds) || spec.sectionSeeds.length > 256 ||
      !spec.sectionSeeds.every(seed => integer(seed, 0, 0xffffffff)))) throw Error('Invalid section seeds.')
  let song = compose(spec, doc.seed)
  const edits = native ? doc.edits : collectEdits(song, doc.sections as Section[])
  if (!Array.isArray(edits) || edits.length > 32768) throw Error('Invalid project edit list.')
  // Inputs are validated against the reconstructed score before the caller changes UI state.
  for (const edit of edits) { validateEdit(edit); song = editNote(song, edit) }
  return { title: doc.title, song }
}
