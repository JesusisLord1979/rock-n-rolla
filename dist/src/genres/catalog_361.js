import {roots,previous,launchProfile,launchSettings} from './idioms/profiles.js';
import {meters} from './meter.js';
import parts from './archetypes/parts.json' with {type:'json'};
import {sections} from './archetypes/sections.js';
import {hasGrid} from './grooves.js';
import {validateGenre} from './schema.js';
// canonical.json follows the exact order, IDs and display names in the supplied
// data/Rock_N_Rolla_361_Canonical_Genres.csv. Each row adds an authored family,
// representative tempo, lead timbre, sixteenth-note accent pattern and era.
import {aliasFor,slug} from './aliases.js';
import {tempoChoice} from '../tempo.js';
import {surfSettings} from '../modal.js';
import {STYLE_CATALOG, SCALES} from '../composer.js';
import {MELODIC_INSTRUMENT_MAP, DRUM_KIT_MAP} from '../instrument_map.js';
import {compileRegistry, freezeDeep} from './resolver.js';
import {traditions} from './archetypes/traditions.js';
import variants from './archetypes/variants.json' with {type:'json'};
import canonical from './canonical.json' with {type:'json'};
import pockets from './archetypes/pockets.json' with {type:'json'};
import heavy from './archetypes/heavy.json' with {type:'json'};
import {families, colors} from './archetypes/families.js';
import {performGenre} from './perform.js';

export const CATALOG_TARGET_COUNT = 361;
const styles = new Map(STYLE_CATALOG.map(style => [style.id,style]));
const forms = {
  riff:     [['intro','verse','chorus','verse','solo','chorus','outro'],[2,8,4,8,8,4,2]],
  chorus:   [['intro','verse','chorus','verse','chorus','bridge','chorus'],[4,8,8,8,8,4,8]],
  strophic: [['verse','verse','solo','verse','outro'],[8,8,8,8,2]],
  strains:  [['verse','verse','bridge','bridge','solo','outro'],[8,8,8,8,8,4]],
  aaba:     [['verse','verse','bridge','verse','solo','verse'],[8,8,8,8,8,8]],
  twelve:   [['verse','solo','verse'],[12,12,12]],
  beats:    [['intro','verse','chorus','verse','chorus','outro'],[4,16,8,16,8,4]],
  dance:    [['intro','verse','chorus','bridge','chorus','outro'],[8,8,8,8,16,8]]
};
const sectionEnergy = {intro:.66,verse:.78,chorus:.95,solo:1,bridge:.68,outro:.7};
const bank = 'generaluser-gs-2.0.3';
const bands = {basement:[62,9200],horn:[200,2750],disc:[90,5500],mono:[40,13000],early:[40,16000],tape:[35,17000],glass:[38,20000],war:[25,20000],modern:[20,21000]};
const roles = ['lead','comp','bass','drums'];

function instrumentation(style) {
  return Object.fromEntries(roles.map(role => {
    const instrument = style.dna[role];
    const map = (role === 'drums' ? DRUM_KIT_MAP : MELODIC_INSTRUMENT_MAP)[instrument];
    if (!map) throw new Error('Unknown v0.19 instrument ' + instrument);
    if (map.silent) return [role,{instrument,silent:true}];
    return [role,{instrument,patch:{bank, msb:role==='drums'?128:map.bankMSB, lsb:map.bankLSB, program:map.program},
      gainDb:Math.round(200*Math.log10(map.cc7/127))/10,pan:{lead:5,comp:-13,bass:0,drums:0}[role],velocity:[24,122]}];
  }));
}

function blueprint(style, tradition, delta = {}) {
  const era = delta.era ?? tradition.era;
  const [form, bars] = forms[tradition.form];
  const matrix = style.chords.map((_,i,all) => all.map((__,j) =>
    j === (i+1)%all.length ? .85 : j === i ? .15 : 0));
  return {
    instrumentation: instrumentation(style),
    groove:{meter:'4/4',bpm:{min:tradition.tempo[0],default:style.bpm,max:tradition.tempo[1]},
      subdivision:tradition.grid,swing:.5+style.swing/4,timingMs:Object.fromEntries(roles.map((role,i)=>[role,tradition.pocket[i]])),
      ghostDensity:tradition.ghost,velocityJitter:tradition.jitter},
    harmony:{scale:style.scale,pitchClasses:SCALES[style.scale].degrees,voicing:tradition.voicing,
      progression:style.chords,transitions:matrix,cadence:tradition.cadence,maxLeap:tradition.maxLeap,contour:tradition.contour},
    gestures:{lead:style.dna.gesture,comp:tradition.comp,bass:tradition.bass,drums:tradition.drums,accentPattern:'048c',gate:.78},
    arrangement:{form,bars,energy:form.map(s=>sectionEnergy[s]),rare:[{type:tradition.rare,probability:.15}],forbidden:tradition.forbidden},
    dsp:{era,highPassHz:bands[era][0],lowPassHz:bands[era][1],bus:['basement','horn','disc','mono'].includes(era)?'mono':'stereo',
      surface:['horn','disc'].includes(era),targetLufs:-14,room:style.dna.room,amp:delta.amp??tradition.amp}
  };
}

const records = Object.entries(traditions).map(([name,t]) => ({id:name+'_base',delta:blueprint(styles.get(t.source),t)}));
for (const style of STYLE_CATALOG) {
  const variant = variants[style.id];
  if (!variant || !Object.hasOwn(traditions,variant.parent)) throw new Error('Missing archetype for ' + style.id);
  const t = traditions[variant.parent];
  const p = blueprint(style,t,variant);
  // Preserve v0.19 patch assignments and harmonic material; only the differences
  // between this style and its parent are compiled as child overrides.
  const delta = style.id === t.source ? {} : {
    instrumentation:p.instrumentation, groove:{bpm:{default:style.bpm},swing:p.groove.swing,...variant.groove},
    harmony:{scale:p.harmony.scale,pitchClasses:p.harmony.pitchClasses,progression:p.harmony.progression,transitions:p.harmony.transitions,...variant.harmony},
    gestures:{lead:style.dna.gesture,...variant.gestures}, dsp:p.dsp
  };
  if (delta.groove) delta.groove.bpm = {...variant.groove?.bpm,default:style.bpm};
  records.push({id:'legacy_'+style.id,parent:variant.parent+'_base',delta});
}

const legacy = compileRegistry(records);
const familyRecords = Object.entries(families).map(([id, family]) => {
  const [style,,,,subdivision,accentPattern,lead,comp,gate] = family;
  const p = legacy['legacy_'+style];
  const delta = {
    ...p, instrumentation:instrumentation({...styles.get(style),dna:{...styles.get(style).dna,lead}}),
    groove:{...p.groove,subdivision}, gestures:{...p.gestures,comp,accentPattern,gate}
  };
  return {id:'family_'+id,delta};
});

const byFamily = new Map(familyRecords.map(record=>[record.id,record.delta]));
const keyData = {
  garage:'blues_hex',hip_hop:'dorian',trap:'aeolian',drill:'phrygian',
  punk:'aeolian',post_punk:'dorian',indie:'ionian',psych:'mixolydian',rnb:'dorian',
  house:'dorian',techno:'aeolian',breaks:'aeolian',electro:'dorian',disco:'mixolydian'
};
const details = new Map();
const archivedMix = new Map();
const previousDetails=new Map();
function canonicalRecord([id,name,familyId,tempo,color,riff,era,tier='expansion'],index) {
  const [source,,wave,group] = families[familyId];
  const parent = 'family_'+familyId, p = byFamily.get(parent);
  const style = styles.get(source), overrides = heavy[id] ?? {};
  const bpm = overrides.bpm ?? tempo;
  const scale = overrides.mode ?? keyData[familyId] ?? style.scale;
  const lead = overrides.lead ?? colors[color];
  if (!lead || !SCALES[scale]) throw new Error(id + ': unknown timbre or mode');
  const patchDNA = {...style.dna,lead,comp:overrides.comp??style.dna.comp,bass:overrides.bass??style.dna.bass};
  // Basement uses clean DI before its two-stage pedal.
  if (source==='garage_punk_60s' && patchDNA.lead==='germanium_fuzz_guitar') patchDNA.lead='clean_twang_guitar';
  const recording = overrides.era ?? era;
  const [low,high] = bands[recording];
  const width = ['jazz_combo','metal','folk'].includes(familyId)?26:16;
  const min = Math.max(40,bpm-width), max = Math.min(260,bpm+width);
  const delta = {
    instrumentation:instrumentation({...style,dna:patchDNA}),
    groove:{bpm:{min,default:bpm,max},swing:['straight_8th','straight_16th','double_time','half_time'].includes(p.groove.subdivision)?0.5:
      p.groove.subdivision==='shuffle'?.665:p.groove.subdivision==='swung_8th'?.62:.575},
    harmony:{scale,pitchClasses:SCALES[scale].degrees,maxLeap:overrides.maxLeap??p.harmony.maxLeap},
    gestures:{accentPattern:overrides.riff??riff,gate:overrides.gate??p.gestures.gate},
    dsp:{era:recording,highPassHz:low,lowPassHz:high,bus:['horn','disc','mono','basement'].includes(recording)?'mono':'stereo',surface:['horn','disc'].includes(recording)}
  };
  const pocket=pockets[id];
  if(pocket){
    archivedMix.set(id,structuredClone(delta.instrumentation));
    const [pattern,part,drumDb]=pocket;
    if (pattern) delta.gestures.drums=pattern;
    if (part) delta.instrumentation.comp=instrumentation({...style,dna:{...patchDNA,comp:colors[part]}}).comp;
    if (drumDb!=null) delta.instrumentation.drums.gainDb=drumDb;
  }
  index.set(id,{id,name,wave,parent,group,family:familyId,source,releaseTier:tier,year:{horn:1918,disc:1940,mono:1955,basement:1966,early:1965,tape:1975,glass:1986,war:1998,modern:2016}[recording]});
  return {id,parent,delta};
}
const canonicalRecords=canonical.map(row=>canonicalRecord(row,details));
const oldRecords=canonical.filter(([id])=>previous[id]).map(([id,name])=>
  canonicalRecord([id,name,...previous[id].row],previousDetails));
const prior=compileRegistry([...familyRecords,...oldRecords]);
for(const id of Object.keys(pockets))if(!details.has(id))throw Error("Unknown rhythm profile "+id);
if (new Set(details.keys()).size!==CATALOG_TARGET_COUNT) throw new Error('Canonical catalog must contain exactly 361 unique IDs');
const archive = compileRegistry([...familyRecords,...canonicalRecords]);
for(const id of Object.keys(parts))if(!details.has(id))throw Error('Unknown section style '+id);
const registry={...archive};
function applyPart({id,family,source},base,part={},launch=false){
  const config=sections[family];
  if(!config)throw Error('Missing section settings for '+family);
  const grid=part.grid??pockets[id]?.[0]??config.grid;
  if(grid&&!hasGrid(grid))throw Error('Missing grid '+grid+' for '+id);
  const rule=part.rule??config.rule??base.gestures.comp;
  for(const field of Object.keys(part))if(!['grid','rule','riff','mode','gate','swing','drumDb',...roles].includes(field))
    throw Error(id+': unknown part override '+field);
  if(!['stride','shell','boogie','thumb','chop','roll','response','power','drone','dyad','chug','scratch','octave',
    'slice','stab','pedal','triad','strum','skank','swells','contrast','jangle','montuno','twoHands','fingerstyle',
    'polka','tejano','breakdown','tremolo','extensions','quartal','barrelhouse','triplets','gospel_sway','slow_blues_12_8'].includes(rule))
    throw Error(id+': unknown comping rule '+rule);
  const style=styles.get(source);
  const voices={...base.instrumentation};
  for(const role of roles){
    if(!part[role])continue;
    const instrument=colors[part[role]]??part[role];
    const voice=instrumentation({...style,dna:{...style.dna,[role]:instrument}})[role];
    voices[role]=voice;
  }
  if(part.drumDb!=null)voices.drums={...voices.drums,gainDb:part.drumDb};
  const scale=part.mode??base.harmony.scale;
  const profile={...base,instrumentation:voices,
    gestures:{...base.gestures,comp:rule,drums:grid??base.gestures.drums,
      accentPattern:part.riff??base.gestures.accentPattern,gate:part.gate??base.gestures.gate},
    groove:{...base.groove,swing:part.swing??base.groove.swing},
    harmony:{...base.harmony,scale,pitchClasses:SCALES[scale].degrees,voicing:part.rule??base.harmony.voicing}};
  const resolved=launch?launchProfile(id,profile,base.groove.bpm.default,part,voices):profile;
  return freezeDeep(validateGenre(resolved,null,id));
}
for(const info of details.values()){
  const {id}=info;
  registry[id]=applyPart(info,archive[id],parts[id],!!roots[id]);
  if(roots[id])info.year=roots[id].year;
}
const prior25=Object.fromEntries([...previousDetails].map(([id,info])=>[id,applyPart(info,prior[id],previous[id].part)]));
Object.freeze(registry);
export const ARCHETYPE_PROFILES = freezeDeep(Object.fromEntries(familyRecords.map(r=>[r.id,registry[r.id]])));
export const GENRE_CATALOG = freezeDeep(canonicalRecords.map(({id})=>{
  const profile=registry[id], info=details.get(id);
  return {...info,tags:[info.group,profile.groove.subdivision,profile.harmony.scale],profile};
}));
export {GENRE_ALIASES} from './aliases.js';
export function resolveGenreId(id) {
  if(details.has(id)||id==='synthpop')return id;
  const normalized=slug(id);
  const target=aliasFor(normalized)??normalized;
  if(details.has(target))return target;
  throw new RangeError('Unknown genre ID '+id);
}
function genreInfo(id) {
  if (id==='synthpop') return {id,name:styles.get(id).name,source:id,family:'synth_pop',year:1984};
  return details.get(resolveGenreId(id));
}
export function getGenreProfile(id) {
  const info=genreInfo(id);
  return registry[info.id]??legacy['legacy_'+info.source];
}
export function genreTempo(id,options={}){
  id=resolveGenreId(id);
  if(options.blueprintVersion<=25&&prior25[id])return prior25[id].groove.bpm;
  const range=getGenreProfile(id).groove.bpm;
  if(id==='surf_rock'&&options.blueprintVersion<=23 && options.tempoFeel)
    return {...range,min:72,archived:true};
  if(id==='surf_rock' && options.tempoFeel && options.soundMode==='base')return {...range,min:72};
  if(['garage_rock','garage_punk_60s','rock','arena_rock'].includes(id) && !(options.blueprintVersion<=22))
    return {...range,min:Math.min(range.min,88),max:Math.max(range.max,164)};
  const settings=surfSettings({...options,genreId:id,soundMode:options.soundMode??(options.blueprintVersion===20?'base':'auto')});
  return settings?{...range,min:72,default:settings.tempo}:range;
}
function versionedProfile(id,version){
  if(version<=24)return prior[id]??archive[id]??getGenreProfile(id);
  if(version===25&&prior25[id])return prior25[id];
  return getGenreProfile(id);
}
export function createGenreSpec(id, overrides = {}) {
  return specForSeed(id,overrides,overrides.seed64??overrides.seed);
}
function specForSeed(id,overrides,seed) {
  const current=genreInfo(id);
  const version=overrides.blueprintVersion??26;
  const info=version<=25&&previousDetails.get(current.id)||current;
  const legacy=version<=22;
  const p=versionedProfile(info.id,version);
  if(overrides.tightness!=null&&!['raw','working','tight'].includes(overrides.tightness))throw new RangeError('Unknown band tightness');

  const tempoFeel=legacy?undefined:overrides.tempoFeel??(overrides.bpm==null?'auto':'manual');
  const range=genreTempo(id,{...overrides,tempoFeel});
  let bpm=overrides.bpm??range.default;
  if(version>=26&&info.id==='chicago_blues'&&['south_side','swamp','west_side'].includes(overrides.flavor)&&Number.isFinite(bpm))
    bpm=Math.min(range.max,Math.max(range.min,bpm));
  if (!Number.isFinite(bpm) || bpm < range.min || bpm > range.max) throw new RangeError(info.name+' tempo range is '+range.min+'–'+range.max+' BPM');
  const meter=overrides.meter??p.groove.meter;
  if (!meters.includes(meter)) throw new RangeError('Unsupported meter '+meter);
  const soundMode=overrides.soundMode??(overrides.blueprintVersion===20?'base':'auto');
  const mode=soundMode==='auto' && info.id==='surf_rock'?'auto':p.harmony.scale;
  const tempo=tempoFeel&&seed!=null?tempoChoice(info.id,range,seed,tempoFeel,bpm):{bpm,...(tempoFeel?{tempoFeel}:{})};
  const settings=version>=26&&roots[info.id]?launchSettings(info.id,seed,tempo,overrides):{};
  const year=legacy?info.year:({surf_rock:1963,garage_rock_revival:2003}[info.id]??info.year);
  return {year,key:'auto',mode,meter,structure:'auto',soundMode,
    recording:p.dsp.era,amp:p.dsp.amp,eraMode:true,matchLevel:true,surface:p.dsp.surface,targetLufs:p.dsp.targetLufs,
    ...overrides,...(legacy?{}:{blueprintVersion:version}),primaryStyleId:info.source,genreId:info.id,genreDNA:true,...tempo,...settings};
}

export function composeGenreSong(id, seed, options = {}) {
  const spec=specForSeed(id,options,seed??options.seed64??0);
  const profile=versionedProfile(spec.genreId,spec.blueprintVersion);
  const archived=spec.blueprintVersion===20 && archivedMix.get(spec.genreId);
  const info=spec.blueprintVersion<=25&&previousDetails.get(spec.genreId)||genreInfo(id);
  return performGenre(spec,seed,archived?{...profile,instrumentation:archived}:profile,info.family);
}
