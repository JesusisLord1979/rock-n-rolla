import {APP_VERSION} from '../constants.js';
import {validateRoutes} from '../routing.js'
import {resolveGenreId, GENRE_CATALOG} from '../genres/catalog_361.js'
import {feels} from '../tempo.js'

// Project v2 stores the score as deterministic inputs, a take selection per
// section and a sparse set of note overrides. Audio buffers never enter history.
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
  gridEighths: number
  leadEvents: Note[]
  bassEvents: Note[]
}
export interface SongAST {
  seed: number
  spec: Record<string, unknown> & { primaryStyleId: string }
  sections: Section[]
  sectionTakes?: number[]
}
export interface EditNote {
  section: number
  voice: Voice
  index: number
  midi: number
  velocity: number
  step8?: number
  duration8?: number
}
interface Comp { type: 'comp', first: number, last: number, lane: number }
type Command = EditNote | Comp
type Composer<T extends SongAST = SongAST> = (spec: T['spec'], seed: number | string) => T
function compositionSeed(spec:SongAST['spec'],seed:number) {
  if (!spec.genreDNA || spec.seed64 === undefined) return seed
  if (typeof spec.seed64 !== 'string' || !/^[0-9]{1,20}$/.test(spec.seed64) || BigInt(spec.seed64) > 0xffffffffffffffffn) {
    throw Error('Invalid project seed64.')
  }
  return spec.seed64
}
interface Snapshot { edits: EditNote[], sectionTakes?: number[] }
interface Journal {
  initial: Snapshot
  commands: Command[]
  cursor: number
}
export interface Project extends Snapshot {
  schema: 'RockNRolla.Project'
  appVersion?: string
  version: 2
  title: string
  seed: number
  musicSpec: SongAST['spec']
  history?: Journal
}
function integer(value: unknown, low: number, high: number): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= low && value <= high
}
function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}
function validateEdit(value: unknown): asserts value is EditNote {
  if (!object(value) || !integer(value.section, 0, 255) || !integer(value.index, 0, 65535) ||
      (value.voice !== 'leadEvents' && value.voice !== 'bassEvents') || !integer(value.midi, 0, 127) ||
      typeof value.velocity !== 'number' || !(value.velocity > 0 && value.velocity <= 1)) {
    throw Error('Invalid note address, pitch or velocity.')
  }
}
function changedNote(n: Note, change: EditNote, width: number) {
  const {midi, velocity} = change
  const step8 = change.step8 === undefined ? n.step8 : change.step8
  const duration8 = change.duration8 === undefined ? n.duration8 : change.duration8
  if ((change.step8 !== undefined || change.duration8 !== undefined) &&
      (!Number.isFinite(step8) || !Number.isFinite(duration8) || step8 < 0 || duration8 <= 0 ||
        step8 + duration8 > width + 1e-8)) throw Error('Keep the note inside this section.')
  return {...n, midi, velocity, step8, duration8}
}
export function editNote<T extends SongAST>(song: T, change: EditNote): T {
  validateEdit(change)
  const section = song.sections[change.section]
  const notes = section?.[change.voice]
  if (!notes?.[change.index]) throw Error('The selected note is outside this arrangement.')
  const next = notes.slice()
  next[change.index] = changedNote(notes[change.index], change, section.gridEighths)
  const sections = song.sections.slice()
  sections[change.section] = { ...section, [change.voice]: next }
  return { ...song, sections }
}

// Limit composition to the four deterministic takes, even when a project
// replays a long sequence of swipes. Reuse unaffected sections by reference.
class Takes<T extends SongAST> {
  private cache = new Map<number, T>()
  private song: T
  private compose: Composer<T>
  constructor(song:T, compose:Composer<T>) { this.song = song; this.compose = compose }
  section(lane: number, i: number) {
    if (!this.cache.has(lane)) {
      const {spec, seed} = this.song
      const input = lane ? {...spec, takeSeed: (Number(spec.takeSeed ?? 0) + lane) >>> 0} : spec
      this.cache.set(lane, this.compose(input, compositionSeed(input,seed)))
    }
    const section = this.cache.get(lane)!.sections[i]
    if (!section || section.gridEighths !== this.song.sections[i].gridEighths) {
      throw Error('The alternate take does not match the arrangement.')
    }
    return section
  }
  baseline(takes?: number[]): T {
    if (takes !== undefined && (!Array.isArray(takes) || takes.length !== this.song.sections.length ||
      !takes.every(n => integer(n, 0, 3)))) throw Error('Invalid section takes.')
    const sections = this.song.sections.map((_,i) => this.section(takes?.[i] ?? 0, i))
    const result = {...this.song, sections}
    if (takes?.some(Boolean)) result.sectionTakes = takes.slice()
    else delete result.sectionTakes
    return result
  }
  select(song: T, {first, last, lane}: Comp): T {
    if (!integer(first, 0, song.sections.length-1) || !integer(last, first, song.sections.length-1) ||
        !integer(lane,0,3)) throw Error('Invalid take range.')
    const selection = song.sections.map((_,i) => song.sectionTakes?.[i] ?? 0)
    const sections = song.sections.slice()
    for (let i = first; i <= last; i++) {
      if (selection[i] === lane) continue
      // Note edits stay attached to the chart when changing performances.
      const edits = sectionEdits(this.section(selection[i],i), song.sections[i], i)
      let replacement = this.section(lane, i)
      if (edits.length) {
        replacement = {...replacement, leadEvents: replacement.leadEvents.slice(), bassEvents: replacement.bassEvents.slice()}
        for (const edit of edits) {
          const notes = replacement[edit.voice]
          if (!notes[edit.index]) throw Error('This take cannot retain the edited note.')
          notes[edit.index] = changedNote(notes[edit.index],edit,replacement.gridEighths)
        }
      }
      sections[i] = replacement
      selection[i] = lane
    }
    const result = {...song, sections}
    if (selection.some(Boolean)) result.sectionTakes = selection
    else delete result.sectionTakes
    return result
  }
}

function sectionEdits(section: Section, saved: Section, s: number): EditNote[] {
  const edits: EditNote[] = []
  const copy = {...section}
  for (const voice of ['leadEvents', 'bassEvents'] as const) {
    if (saved?.[voice]?.length !== section[voice].length) throw Error('Note count differs from the saved arrangement.')
    copy[voice] = section[voice].map((note,i) => {
      const {midi, velocity, step8, duration8} = saved[voice][i]
      if (midi === note.midi && velocity === note.velocity && step8 === note.step8 && duration8 === note.duration8) return note
      const change: EditNote = {section:s, voice, index:i, midi, velocity}
      if (step8 !== note.step8) change.step8 = step8
      if (duration8 !== note.duration8) change.duration8 = duration8
      validateEdit(change)
      edits.push(change)
      return changedNote(note,change,section.gridEighths)
    })
  }
  if (JSON.stringify(copy) !== JSON.stringify(saved)) throw Error('This score uses arrangement edits that this project version cannot reproduce.')
  return edits
}
function snapshot(song: SongAST, takes: Takes<SongAST>): Snapshot {
  const original = takes.baseline(song.sectionTakes)
  if (!Array.isArray(song.sections) || original.sections.length !== song.sections.length) throw Error('Section count differs from the saved arrangement.')
  const edits = original.sections.flatMap((sec, i) => sectionEdits(sec,song.sections[i],i))
  return original.sectionTakes ? {sectionTakes: original.sectionTakes, edits} : {edits}
}
function recreate(doc: unknown, takes: Takes<SongAST>) {
  if (!object(doc) || !Array.isArray(doc.edits) || doc.edits.length > 32768) throw Error('Invalid project edit list.')
  const song = takes.baseline(doc.sectionTakes as number[] | undefined)
  const copied = new Set<number>()
  for (const edit of doc.edits) {
    validateEdit(edit)
    const section = song.sections[edit.section]
    if (!section?.[edit.voice][edit.index]) throw Error('The selected note is outside this arrangement.')
    if (!copied.has(edit.section)) {
      song.sections[edit.section] = {...section, leadEvents:section.leadEvents.slice(),bassEvents:section.bassEvents.slice()}
      copied.add(edit.section)
    }
    const notes = song.sections[edit.section][edit.voice]
    notes[edit.index] = changedNote(notes[edit.index],edit,section.gridEighths)
  }
  return song
}
interface Entry<T> {before:T, command:Command, after:T}
export class NoteHistory<T extends SongAST> {
  private past: Entry<T>[] = []
  private future: Entry<T>[] = []
  private takes?: Takes<T>
  song: T
  constructor(song: T, compose?: Composer<T>) {
    this.song = song
    if (compose) this.takes = new Takes(song, compose)
  }
  // Rebase only recording options. Undoing note edits must keep the new rig.
  replaceSound(spec:T['spec']) {
    const update = (song:T):T => ({...song,spec})
    const rebase = (e:Entry<T>):Entry<T> => ({...e,before:update(e.before),after:update(e.after)})
    this.past=this.past.map(rebase)
    this.future=this.future.map(rebase)
    return this.song=update(this.song)
  }
  get canUndo() { return this.past.length > 0 }
  get canRedo() { return this.future.length > 0 }
  apply(command: Command) {
    let next: T
    if ('type' in command && command.type === 'comp') {
      if (!this.takes) throw Error('A composer is required to select a take.')
      next = this.takes.select(this.song, command)
    } else next = editNote(this.song, command as EditNote)
    this.past.push({before:this.song,command:{...command},after:next})
    if (this.past.length > 100) this.past.shift()
    this.future = []
    return this.song = next
  }
  undo() {
    const entry = this.past.pop()
    if (entry) { this.future.push(entry); this.song = entry.before }
    return this.song
  }
  redo() {
    const entry = this.future.pop()
    if (entry) { this.past.push(entry); this.song = entry.after }
    return this.song
  }
  journal(compose: Composer): Journal {
    const entries = [...this.past,...this.future.slice().reverse()]
    const first = entries[0]?.before ?? this.song
    return {initial:snapshot(first,new Takes<SongAST>(first,compose)),commands:entries.map(e=>({...e.command})),cursor:this.past.length}
  }
}
export function saveProject<T extends SongAST>(song:T, title:string, compose:Composer, history?:NoteHistory<T>): Project {
  const project: Project = {schema:'RockNRolla.Project', appVersion:APP_VERSION, version:2, title, seed:song.seed,
    musicSpec:structuredClone(song.spec), ...snapshot(song,new Takes<SongAST>(song, compose))}
  if (history?.song === song && (history.canUndo || history.canRedo)) project.history = history.journal(compose)
  if (new TextEncoder().encode(JSON.stringify(project)).length > 8*1024*1024) throw Error('Project exceeds 8 MiB.')
  return project
}

export function openProject(text: string, compose: Composer, knownGenres: readonly string[]) {
  if (text.length > 8 * 1024 * 1024) throw Error('Project exceeds 8 MiB.')
  const doc: unknown = JSON.parse(text, (key, value) => {
    if (['__proto__', 'prototype', 'constructor'].includes(key)) throw Error('Invalid project key.')
    return value
  })
  if(object(doc) && object(doc.musicSpec)){
    const data=doc.musicSpec
    const missingPrimary=!knownGenres.includes(String(data.primaryStyleId))
    if((data.genreId!=null || missingPrimary) && typeof (data.genreId??data.primaryStyleId)==='string'){
      const key=resolveGenreId(data.genreId??data.primaryStyleId)
      const row=GENRE_CATALOG.find((entry:{id:string,source:string})=>entry.id===key)
      if(row && (missingPrimary || data.genreId!==key)){
        data.genreId=row.id
        data.primaryStyleId=row.source
        data.genreDNA=true
      }
    }
  }
  if (!object(doc) || !integer(doc.seed, 0, 0xffffffff) || !object(doc.musicSpec) ||
      typeof doc.title !== 'string' || doc.title.length > 500 ||
      !knownGenres.includes(String(doc.musicSpec.primaryStyleId))) throw Error('Invalid project header or unknown style.')
  const native = doc.schema === 'RockNRolla.Project'
  if (native ? (doc.version !== 1 && doc.version !== 2) : (doc.schema !== undefined || !Array.isArray(doc.sections))) throw Error('Unsupported project version or MusicSpec document.')
  const spec = doc.musicSpec as SongAST['spec']
  if (spec.meter !== undefined && !['4/4','2/4','3/4','5/4','6/8','7/8','12/8'].includes(String(spec.meter))) throw Error('Unsupported meter.')
  if (spec.rate17 !== undefined && !['22050','44100','48000'].includes(String(spec.rate17))) throw Error('Unsupported sample rate.')
  if (native && doc.version === 1 && spec.genreDNA) spec.blueprintVersion = 20
  validateRoutes(spec)
  if(spec.tempoFeel!==undefined && !feels.includes(String(spec.tempoFeel)))throw Error('Unsupported tempo feel.')
  if(spec.genreDNA && spec.soundMode===undefined)spec.soundMode='base'
  if(spec.tempoFeel!==undefined && spec.blueprintVersion===undefined)spec.blueprintVersion=23
  if(spec.genreDNA && spec.soundMode==='base' && spec.blueprintVersion===undefined)spec.blueprintVersion=21
  if(spec.tempoFeel===undefined && spec.blueprintVersion===undefined &&
    (spec.genreDNA && spec.soundMode==='auto' || spec.primaryStyleId==='surf_rock' && !spec.schema))spec.blueprintVersion=22
  const [minimum,maximum] = spec.genreDNA ? [40,260] : [60,210]
  if (spec.bpm !== undefined && (typeof spec.bpm !== 'number' || !(spec.bpm >= minimum && spec.bpm <= maximum))) throw Error('Tempo is outside the engine range.')
  if (spec.sectionSeeds !== undefined && (!Array.isArray(spec.sectionSeeds) || spec.sectionSeeds.length > 256 ||
      !spec.sectionSeeds.every(seed => integer(seed, 0, 0xffffffff)))) throw Error('Invalid section seeds.')
  const base = compose(spec,compositionSeed(spec,doc.seed))
  if (base.seed !== doc.seed) throw Error('Saved seed does not match the project seed64.')
  const takes = new Takes(base, compose)
  const saved = native ? doc : snapshot({...base,sections:doc.sections as Section[]},takes)
  const song = recreate(saved,takes)
  if (doc.version === 2 && doc.history !== undefined) {
    const journal = doc.history
    if (!object(journal) || !Array.isArray(journal.commands) || journal.commands.length > 100 ||
        !integer(journal.cursor, 0, journal.commands.length)) throw Error('Invalid project history.')
    const history = new NoteHistory(recreate(journal.initial,takes),compose)
    for (const command of journal.commands) {
      if (!object(command)) throw Error('Invalid history entry.')
      history.apply(command as unknown as Command)
    }
    for (let i=journal.cursor; i<journal.commands.length; i++) history.undo()
    if (JSON.stringify(song.sections) !== JSON.stringify(history.song.sections) ||
        JSON.stringify(song.sectionTakes) !== JSON.stringify(history.song.sectionTakes)) throw Error('Saved history disagrees with the score.')
    return {title:doc.title,song:history.song,history}
  }
  return {title:doc.title,song,history:new NoteHistory(song,compose)}
}
