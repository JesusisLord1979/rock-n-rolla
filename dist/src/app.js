import {createTitlePicker} from './project/titles.js';
import {APP_VERSION,performanceLevel} from './constants.js';
import {createPlayback} from './project/playback.js';
import {bindFeedback} from './project/feedback.js';
import {readCabinetImpulse, applyCabinet, validateImpulse} from './project/cabinet.ts';
import {validateAmp} from './project/amp.ts';
import {bindNeuralRack} from './project/amp_rack.js';
import {bindOfflineInstall} from './offline.js';
import {exportDawProject} from './project/dawproject.js';
import {STUDIO_SESSIONS,studioSessionSpec} from './genres/sessions.js';
import {bindScoreEditor} from './project/editor.js';
import {sectionMode,surfSettings} from "./modal.js";
import {tempoBands,tempoChoice,workshopTempo} from './tempo.js';
import {aliasFor,pickerName,slug} from './genres/aliases.js';
import {GENRE_CATALOG, resolveGenreId, genreTempo, createGenreSpec, composeGenreSong} from './genres/catalog_361.js';
import {sides19,sideRecipe,rawRecipe,singleRecipe} from './set18.js';
import {set18,sessionRecipe} from "./set18.js";
import {launchIds,pilotIds,renderStudy,auditPairs} from './qa/launch.js';
import {roots} from './genres/idioms/profiles.js';
import {eraTarget,rootsRooms} from "./eras.js";
import {preparePerformance,soundDefaults,soundSpecOf,manualSpring,normalizeRecording,syncDrumOptions,commitSoundSpec} from './project/recording_state.js';
import {compatibleVoice,checkKit} from './routing.js';
import {capturedStem} from './project/captures.js';
import {specialistBanks,specialistPerformance} from "./banks.js";
import {fingerprint,nearest} from "./catalog.js";
import {media,medium} from "./studio.js";
// Rock N Rolla — Song Workshop application controller
// Sole Audio Engine: SpessaSynth (spessasynth_core) + GeneralUser GS SF2

import {
  PMG,
  clamp,
  PC_NAMES,
  SCALES,
  MAJOR_GENRES,
  STYLE_CATALOG,
  getStyleById,
  parsePromptToMusicSpec,
  composeFullSong,
  regenerateSingleSection
} from "./composer.js";
import { MAPPING_VERSION } from "./instrument_map.js";
import { buildPerformance } from "./performance.js";
import { encodeSongToMIDI } from "./midi.js";
import {
  mixAndMasterStems,
  encodeStereoWAV,
  computeFFTSpectralCentroid,
  runFaultInjectionSuite
} from "./dsp.js";
import {
  createSpessaAudioEngine,
  RENDERER_VERSION
} from "./engine.js";

const $ = id => document.getElementById(id);
const setText = (id, v) => { const el = $(id); if (el) el.textContent = v; };

function showToast(msg, tone) {
  const box = $("toastContainer");
  if (!box) return;
  const el = document.createElement("div");
  const color = tone === "error" ? "bg-rose-950/95 border-rose-500 text-rose-200"
    : (tone === "success" ? "bg-emerald-950/95 border-emerald-500 text-emerald-200" : "bg-slate-900/95 border-sky-500 text-sky-200");
  el.className = `pointer-events-auto px-3.5 py-2.5 rounded-lg border text-xs font-semibold shadow-xl transition-all ${color}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 250); }, 3200);
}

// ==========================================================================
// 1. AUTOMATED CRITICS & ORIGINALITY FIREWALL
// ==========================================================================
const sessionFingerprintArchive = [];

function extractMelodicTrigrams(song) {
  const set = new Set();
  song.sections.forEach(sec => {
    const notes = sec.leadEvents.map(e => e.midi);
    for (let i = 0; i + 2 < notes.length; i++) {
      set.add(`${notes[i + 1] - notes[i]},${notes[i + 2] - notes[i + 1]}`);
    }
  });
  return set;
}

function checkOriginalityAgainstArchive(song, title) {
  const trigrams = extractMelodicTrigrams(song);
  let maxSim = 0;
  let closestTitle = "None (First track in session)";

  sessionFingerprintArchive.forEach(entry => {
    if (entry.seed === song.seed && entry.style === song.spec.primaryStyleId) return;
    let inter = 0;
    trigrams.forEach(g => { if (entry.trigrams.has(g)) inter++; });
    const union = trigrams.size + entry.trigrams.size - inter;
    const sim = union > 0 ? inter / union : 0;
    if (sim > maxSim) { maxSim = sim; closestTitle = `${entry.title} (Seed #${entry.seed})`; }
  });

  const match=nearest(song,readCatalog(song));
  if(match && match.score/100>=maxSim){maxSim=match.score/100;closestTitle=match.title+" (band catalog)";}
  const noveltyPct = Number(((1 - maxSim) * 100).toFixed(1));
  return {
    noveltyPct,
    maxSimilarityPct: Number((maxSim * 100).toFixed(1)),
    closestMatch: closestTitle,
    trigramCount: trigrams.size,
    passed: maxSim < 0.88,
    trigrams
  };
}

function indexSongInArchive(song, title, trigrams) {
  if (sessionFingerprintArchive.some(e => e.seed === song.seed && e.style === song.spec.primaryStyleId)) return;
  sessionFingerprintArchive.unshift({ seed: song.seed, style: song.spec.primaryStyleId, title, trigrams });
  if (sessionFingerprintArchive.length > 40) sessionFingerprintArchive.pop();
}

function evaluateCandidateCritics(song, mixed, title) {
  // 1. Control Adherence (20 pts)
  const bpmOk = Math.abs(song.bpm - song.spec.bpm) <= 1 ? 8 : 4;
  const meterOk = song.meter === song.spec.meter ? 6 : 2;
  const instOk = song.spec.instrumental ? 6 : 0;
  const controlPts = bpmOk + meterOk + instOk;

  // 2. Anti-Yodel & Melodic Pocket (25 pts)
  let transitions = 0, yodels = 0, pocketHits = 0, sustainedCount = 0, totalNotes = 0;
  song.sections.forEach(sec => {
    const m = sec.leadEvents.map(e => e.midi);
    totalNotes += m.length;
    sec.leadEvents.forEach(e => { if (e.sustained) sustainedCount++; });
    for (let i = 1; i < m.length; i++) {
      transitions++;
      if (Math.abs(m[i] - m[i - 1]) <= 4) pocketHits++;
      if (i >= 2) {
        const d1 = m[i - 1] - m[i - 2], d2 = m[i] - m[i - 1];
        if (Math.abs(d1) > 4 && Math.abs(d2) > 4 && d1 * d2 < 0) yodels++;
      }
    }
  });
  const antiYodelPct = transitions > 0 ? ((transitions - yodels) / transitions) * 100 : 100;
  const pocketPct = transitions > 0 ? (pocketHits / transitions) * 100 : 100;
  const melodicPts = Number(clamp((antiYodelPct / 100) * 13 + (pocketPct / 100) * 12, 0, 25).toFixed(1));

  // 3. Structural & Energy Coherence (20 pts)
  const uniqueSecs = new Set(song.sections.map(s => s.key)).size;
  const sustainRatio = totalNotes > 0 ? sustainedCount / totalNotes : 0;
  const structPts = Number(clamp(10 + Math.min(5, uniqueSecs * 1.5) + Math.min(5, sustainRatio * 20), 0, 20).toFixed(1));

  // 4. Audio Quality & -14 LUFS Mastering (20 pts)
  const fft = computeFFTSpectralCentroid(mixed.left, mixed.right, mixed.sampleRate);
  const lufsErr = Math.abs(mixed.metrics.lufs - (mixed.metrics.targetLufs??-14));
  const audioPts = Number(clamp(
    (mixed.metrics.nanCount === 0 ? 6 : 0) +
    (mixed.metrics.clippingRatio === 0 ? 6 : 0) +
    (fft.status === "MEASURED" ? 4 : 0) +
    clamp(4 - lufsErr * 0.6, 0, 4),
    0, 20
  ).toFixed(1));

  // 5. Originality Firewall (15 pts)
  const orig = checkOriginalityAgainstArchive(song, title);
  const origPts = Number(clamp((orig.noveltyPct / 100) * 15, 0, 15).toFixed(1));

  const total = Number(clamp(controlPts + melodicPts + structPts + audioPts + origPts, 0, 100).toFixed(1));

  return {
    total,
    breakdown: {
      controlAdherence: { score: controlPts, max: 20, label: "Control Adherence (BPM/Meter/Instrumental)" },
      melodicPocket:    { score: melodicPts, max: 25, label: `Anti-Yodel (${antiYodelPct.toFixed(0)}%) & Pocket (${pocketPct.toFixed(0)}%)` },
      structuralForm:   { score: structPts,  max: 20, label: `Form Coherence & Sustain (${(sustainRatio * 100).toFixed(0)}%)` },
      audioMastering:   { score: audioPts,   max: 20, label: `Mastering (${mixed.metrics.lufs} LUFS · FFT ${fft.centroidHz || "SILENT"} Hz)` },
      originality:      { score: origPts,    max: 15, label: `Originality Firewall (${orig.noveltyPct}% Novel)` }
    },
    fft,
    originality: orig
  };
}

// ==========================================================================
// 2. STATE & SPESSASYNTH ENGINE INSTANCE
// ==========================================================================
const soundSpec=()=>soundSpecOf(state);
function commitSound(patch){
 const spec=commitSoundSpec(state,refreshEditor,patch);
 renderCandidateDrawer();
 return spec;
}
const playerDefaults={...soundDefaults,tightness:'working',bandChemistry:75,morale:100,fatigue:0,stageEnergy:50,creativeFlair:50,chemicalStability:75,garageCircuit:"starve",garagePart:"low",garageDepth:100,session18:"auto",mode17:"era",wear17:"off",level17:"era",rate17:"48000",technique:"auto",arrangementFlavor:"auto",leadGear:"",rhythmGear:"",amp:"auto",cab:"auto",fingering:"fretted",interplay:"auto",recording:"auto",bandId:"",take:"studio",performanceSkill:78,inspire:"",complexity:50,songwriting:70,takeSeed:0};
// Show the tier closest to a manually chosen skill without rounding that score.
function tightnessFor(skill){return skill<60?'raw':skill>=90?'tight':'working'}
function loadBand(spec){
  spec=normalizeRecording(spec);
  state.manualMeter=!!spec.manualMeter;
  state.presetFlavor=spec.flavor;
  state.topVoice=spec.topVoice??'auto';
  state.backingVoices=spec.backingVoices!==false;
  state.tempoFeel=spec.tempoFeel??'auto';
  state.lockBpm=spec.lockBpm??state.tempoFeel==='manual';
  state.blueprintVersion=spec.blueprintVersion;
  // The written tempo belongs to this seed. It is not a user lock.
  state.fixedRecipe=spec.tempoFeel==null && Number.isFinite(spec.bpm)?
    {seed:spec.seed??state.seed,bpm:spec.bpm,style:spec.primaryStyleId??spec.style}:null;
  for(const [k,value] of Object.entries(playerDefaults)){
    state[k]=(k==="performanceSkill"?spec.performance:k==="inspire"?spec.cards?.[0]:spec[k])??value;
  }
  if(!spec.tightness||spec.performance!=null)state.tightness=tightnessFor(state.performanceSkill);
  if(spec.tightness&&spec.performance==null)state.performanceSkill=performanceLevel[state.tightness];
}
const state = {
  ...playerDefaults,
  level17:'match',
  title: "",
  titleEdited: false,
  seed: 12345,
  genre: "Rock",
  subgenre: "surf_rock",
  blendSubgenre: "",
  blendRole: "rhythm",
  year: 1963,
  bpm: 152,
  tempoFeel:'auto',
  key: "auto",
  mode: "auto",
  meter: "4/4",
  energyCurve: "arc",
  structure: "auto", melodyVariation:0, grooveVariation:0, harmonyVariation:0,
  masterVolume: 0.88,
  stereoWidth: 1.0,
  normalizeLufs: true,
  instruments: {
    lead:   { name: "🎸 Lead Voice",   vol: 1.0, muted: false, solo: false },
    chords: { name: "🎹 Harmony/Comp", vol: 1.0, muted: false, solo: false },
    bass:   { name: "🎸 Bass Groove",  vol: 1.0, muted: false, solo: false },
    drums:  { name: "🥁 Drum Kit",     vol: 1.0, muted: false, solo: false }
  },
  song: null,
  performance: null,
  stemBundle: null,
  mixedMaster: null,
  critics: null,
  candidates: [],
  savedRecipes: [],
  lastQaReport: null,
  engineStatus: "loading",
  engineError: null,
  bankInfo: null
};

function composeScore(spec, seed) {
  return spec.genreDNA ? composeGenreSong(spec.genreId ?? spec.primaryStyleId, seed, spec) : composeFullSong(spec, seed);
}
// The original composer is only selected by an archived project or session.
let genreMode=true;
let canonicalId='surf_rock';
let cabinetImpulse=null, cabinetImportRevision=0;
const neuralRack=bindNeuralRack($('neuralRack'),async rig=>{
  if (!state.song) return;
  clearPendingSlider();
  commitSound({neuralAmp:rig||undefined});
  await renderCurrentSongAudio();
});
let renderSeq=0,insertJob=new AbortController();
function supersede(){
  ++renderSeq;
  neuralRack.cancel();
  insertJob.abort();
  insertJob=new AbortController();
  special?.cancelActiveRender();
  engine.cancelActiveRender();
  return renderSeq;
}
let pendingSliderRender = null;
let pilotEngine = null;

function clearPendingSlider() {
  if (pendingSliderRender !== null) clearTimeout(pendingSliderRender);
  pendingSliderRender = null;
}

function commitSliderEdit() {
  if (pendingSliderRender === null) return;
  clearPendingSlider();
  generateAndRender(false);
}

// Use one shared timer. A second edit, genre switch or explicit generation
// supersedes the old request, even while the worker is still busy.
function bindScoreSlider(id, field, label) {
  const input = $(id);
  if (!input) return;
  input.addEventListener("input", () => {
    const value = Number(input.value);
    if (!Number.isFinite(value) || value === state[field]) return;
    if(field==='bpm'){
      state.fixedRecipe=null;
      state.tempoFeel='manual';
      $('tempoFeel').value='manual';
    }
    state[field] = value;
    if(field==='bpm')syncTempo();
    setText(label, value);
    if (pendingSliderRender === null) {
      supersede();
    }
    clearPendingSlider();
    pendingSliderRender = setTimeout(commitSliderEdit, 250);
    syncActionAvailability();
  });
  input.addEventListener("change", commitSliderEdit);
}

function updateEngineStatusUI({ status, error, bankInfo }) {
  state.engineStatus = status;
  state.engineError = error || null;
  if (bankInfo) state.bankInfo = bankInfo;

  const pill = $("engineStatusPill");
  const retryBtn = $("retryEngineBtn");
  const errBox = $("engineErrorMsg");
  const statusText = $("engineStatusText");

  if (statusText) {
    const bankLabel = bankInfo?.name ? bankInfo.name : "GeneralUser GS";
    statusText.textContent = `SpessaSynth / ${bankLabel}`;
  }

  if (pill) {
    pill.textContent = status;
    if (status === "ready") {
      pill.className = "font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40";
    } else if (status === "failed") {
      pill.className = "font-mono text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40";
    } else {
      pill.className = "font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40";
    }
  }

  if (retryBtn) {
    if (status === "failed") retryBtn.classList.remove("hidden");
    else retryBtn.classList.add("hidden");
  }

  if (errBox) {
    if (error) {
      errBox.textContent = error;
      errBox.classList.remove("hidden");
    } else {
      errBox.textContent = "";
      errBox.classList.add("hidden");
    }
  }

  syncActionAvailability();
}

function syncActionAvailability() {
  const pending = pendingSliderRender !== null;
  for (const id of ["exportMidiBtn", "exportJsonBtn", "saveRecipeBtn"]) {
    if ($(id)) $(id).disabled = pending;
  }
  const audioReady = !pending && state.engineStatus === "ready" && Boolean(state.stemBundle && state.mixedMaster);
  const playBtn = $("playBtn");
  const mixerPlayBtn = $("mixerPlayBtn");
  const exportWavBtn = $("exportWavBtn");
  if (playBtn) playBtn.disabled = !audioReady;
  if (mixerPlayBtn) mixerPlayBtn.disabled = !audioReady;
  if (exportWavBtn) exportWavBtn.disabled = !audioReady;
  if ($("exportDawBtn")) $("exportDawBtn").disabled=!audioReady;
  document.querySelectorAll("button[data-dl-stem]").forEach(btn => {
    btn.disabled = !audioReady;
    btn.classList.toggle("opacity-40", !audioReady);
  });
}

const engine = createSpessaAudioEngine({
  workerUrl: "dist/spessa_worker.bundle.js",
  manifestUrl: "assets/soundfonts/manifest.json",
  onStatusChange: updateEngineStatusUI
});

// ==========================================================================
// 3. MASTER TRANSPORT
// ==========================================================================
let transportState='stopped',pausedAtSec=0,totalDurSec=24;
let progTimer=null,vizMode='both',mixerDebounceTimer=null,playRevision=0;
const player=createPlayback(error=>{
  stopPlay();
  if(error)showToast(error,'error');
},()=>pausePlay());
window.addEventListener('pagehide',()=>{stopPlay();player.release();});

function stopSources(){
  ++playRevision;
  player.stop();
  clearInterval(progTimer);progTimer=null;
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function transportProgress(c){
  const pct = totalDurSec > 0 ? clamp((c / totalDurSec) * 100, 0, 100) : 0;
  if($('tab-editor').classList.contains('active'))refreshEditor.tick(c, transportState === 'playing');
  setText('playbackPath',transportState==='playing'?(player.path==='live'?'Live mix':'WAV'):'');
  const bar = $("progBar");
  if (bar) bar.style.width = `${pct.toFixed(1)}%`;
  setText("timeElapsedLbl", fmtTime(c));
  setText("timeTotalLbl", fmtTime(totalDurSec));

}
function updateTransportUI(curSec) {
  const c = typeof curSec === "number" ? curSec : pausedAtSec;
  transportProgress(c);
  const pill = $("transportStatusPill");
  const playBtn = $("playBtn");
  const stopBtn = $("stopBtn");

  if (state.engineStatus === "loading" || state.engineStatus === "rendering") {
    if (playBtn) playBtn.textContent = state.engineStatus === "loading" ? "Loading..." : "Rendering...";
    if (stopBtn) stopBtn.disabled = true;
    if (pill) {
      pill.textContent = state.engineStatus === "loading" ? "Loading" : "Rendering";
      pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/50";
    }
    setText("nowPlayingLbl", state.engineStatus === "loading" ? "Loading instruments…" : "Rendering four stems…");
    return;
  }

  if (state.engineStatus === "failed") {
    if (playBtn) playBtn.textContent = "▶ Play";
    if (stopBtn) stopBtn.disabled = true;
    if (pill) {
      pill.textContent = "⚠ Audio Failed";
      pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-400/50";
    }
    setText("nowPlayingLbl", `Audio engine failed: ${state.engineError || "Retry required"}`);
    return;
  }

  if (transportState === "playing") {
    if (playBtn) playBtn.textContent = "⏸ Pause";
    if (stopBtn) stopBtn.disabled = false;
    if (pill) {
      pill.textContent = "▶ Playing";
      pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/50";
    }
    setText("nowPlayingLbl", `Playing "${state.title}" · ${state.meter} @ ${state.bpm} BPM`);
  } else if (transportState === "paused") {
    if (playBtn) playBtn.textContent = `▶ Resume (${fmtTime(c)})`;
    if (stopBtn) stopBtn.disabled = false;
    if (pill) {
      pill.textContent = `⏸ Paused (${fmtTime(c)})`;
      pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/50";
    }
    setText("nowPlayingLbl", `Paused at ${fmtTime(c)} — Click Resume to continue`);
  } else {
    if (playBtn) playBtn.textContent = "▶ Play";
    if (stopBtn) stopBtn.disabled = c <= 0.01;
    if (pill) {
      pill.textContent = "● Ready";
      pill.className = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35";
    }
    setText("nowPlayingLbl", "Ready · Click Play to listen");
  }
}

async function startPlay(offsetSec,endSec=Infinity,mixer=false){
  if(pendingSliderRender!==null||!state.mixedMaster||state.engineStatus!=='ready')return;
  stopSources();
  const id=playRevision;
  const off=clamp(offsetSec||0,0,Math.max(0,totalDurSec-.05));
  pausedAtSec=off;
  transportState='playing';
  updateTransportUI(off);
  try{
    if(!await player.play(state.mixedMaster,off,endSec,mixer)||id!==playRevision)return;
  }catch(error){
    if(id!==playRevision)return;
    pausePlay();
    showToast(error.name==='NotAllowedError'?'Tap Play to start audio on this device.':error.message,'info');
    return;
  }
  // The scope samples already-rendered PCM, so no analyser or audio
  // callback depends on the UI thread. Skip hidden tabs and panels.
  updateTransportUI(off);
  progTimer=setInterval(()=>{
    if(transportState!=='playing')return;
    pausedAtSec=player.position();
    if(document.hidden)return;
    transportProgress(pausedAtSec);
    if($('tab-studio').classList.contains('active'))tickViz(pausedAtSec/Math.max(1,totalDurSec));
  },lightDisplay.matches?250:125);
}

/**
 * Remix current stems through mixAndMasterStems() and crossfade seamlessly if playing.
 * Ensures normal listening and master WAV export use identical mix settings and DSP.
 */
function applyCommittedMixChange() {
  if (!state.stemBundle) return;
  state.mixedMaster = mixAndMasterStems(state.stemBundle, {
    masterVolume: state.masterVolume,
    stereoWidth: state.stereoWidth,
    normalizeLufs: state.normalizeLufs,
    instruments: state.instruments
  });
  clearTimeout(mixerDebounceTimer);mixerDebounceTimer=null;

  const m = state.mixedMaster.metrics;
  if(state.song)studioDisplay(state.song,state.stemBundle.recording);
  setText("lufsBadge", `${m.lufs} LUFS (${m.peakDbfs} dBFS)`);
  setText("masterTelemetryLbl", `Measured: ${m.lufs} LUFS · Peak: ${m.peakDbfs} dBFS · DC: ${m.dcOffset} · Render: ${state.stemBundle.renderTimeMs}ms`);

  if(transportState==='playing'){
    player.remix(state.mixedMaster).catch(error=>{stopPlay();showToast(error.message,'error');});
  }else player.prime(state.mixedMaster);
}

function scheduleMixChange() {
  if(transportState==='playing')player.prepareLive().catch(error=>showToast(error.message,'info'));
  if (mixerDebounceTimer) clearTimeout(mixerDebounceTimer);
  mixerDebounceTimer = setTimeout(() => {
    mixerDebounceTimer = null;
    applyCommittedMixChange();
  }, 45);
}

function pausePlay() {
  if (transportState !== "playing") return;
  pausedAtSec=player.position();
  stopSources();
  transportState = "paused";
  updateTransportUI(pausedAtSec);
  drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
}

function stopPlay() {
  stopSources();
  transportState = "stopped";
  pausedAtSec = 0;
  updateTransportUI(0);
  drawVisualizer(0);
}

// ==========================================================================
// 4. ASYNC RENDER WORKFLOWS & LOW-MEMORY 4-CANDIDATE RERANKER
// ==========================================================================
function releasePreset(){
  if(!genreMode || state.blueprintVersion<=25){
    const id=canonicalId || mappedStyle(state.subgenre);
    const catalog=createGenreSpec(id,{seed:state.seed});
    genreMode=true;
    canonicalId=id;
    state.subgenre=catalog.primaryStyleId;
    if(launchIds.includes(id))Object.assign(state,{recording:catalog.recording,amp:catalog.amp,soundMode:'auto',year:catalog.year,mode:'auto'});
    state.blueprintVersion=undefined;
    state.session18='auto';
    if(state.fixedRecipe)state.soundMode='auto';
    $('bandDynamics').hidden=false;
  }
  state.fixedRecipe=null;
  if(!state.lockBpm && state.tempoFeel==='manual')state.tempoFeel='auto';
  syncControlsFromState();
}
function fixedTempo(){
  return state.fixedRecipe?.seed===state.seed && state.fixedRecipe?.style===state.subgenre;
}
function syncTempo(){
  const id=canonicalId||state.subgenre;
  const range=genreMode?genreTempo(id,state):workshopTempo(getStyleById(id));
  const fixed=fixedTempo();
  const selection=tempoChoice(id,range,state.seed,fixed?'manual':state.tempoFeel,
    genreMode?clamp(fixed?state.fixedRecipe.bpm:state.bpm,range.min,range.max):state.bpm);
  $('lockBpm').checked=!!state.lockBpm;
  state.bpm=selection.bpm;
  if(genreMode&&launchIds.includes(id)&&!(state.blueprintVersion<=25)&&!state.manualMeter&&!fixed){
    const auto=createGenreSpec(id,{seed:state.seed,bpm:state.bpm,tempoFeel:state.tempoFeel,takeSeed:state.takeSeed});
    state.meter=auto.meter;
    state.bpm=auto.bpm;
    $('meterSelect').value=state.meter;
  }
  $('tempoFeel').value=state.tempoFeel;
  if(id==='surf_rock')syncSurfScale();
  const value=$('tempoRange');
  value.min=genreMode?range.min:60;
  value.max=genreMode?range.max:210;
  value.value=state.bpm;
  setText('tempoVal',state.bpm);
  const [lo,hi]=tempoBands(id,range)[selection.tempoBand];
  const manual=fixed||state.tempoFeel==='manual';
  const label=document.createElement('strong');
  label.textContent=manual?(state.lockBpm?'Locked · ':'This take · ')+state.bpm+' BPM':
    ({slow:'Slow',mid:'Mid',fast:'Fast'})[selection.tempoBand]+' · '+lo+'–'+hi+' BPM';
  $('tempoHint').replaceChildren(label,state.lockBpm?'Stays fixed on Generate':manual?'Generate varies the tempo':'Move the slider for this take');
}
$('lockBpm').onchange=()=>{
  $('tempoFeel').value=$('lockBpm').checked?'manual':'auto';
  $('tempoFeel').dispatchEvent(new Event('change'));
};
$('tempoFeel').addEventListener('change',event=>{
  state.fixedRecipe=null;
  state.tempoFeel=event.target.value;
  state.lockBpm=state.tempoFeel==='manual';
  state.candidates=[];renderCandidateDrawer();
  syncTempo();generateAndRender(false);
});
function buildCurrentSpec() {
  syncTempo();
  const recall=fixedTempo() && !genreMode && state.soundMode==='base';
  return {
    schema: "RockNRolla.MusicSpec.v1",
    ...(cabinetImpulse ? {cabinetImpulse} : {}),
    ...(neuralRack.rig ? {neuralAmp:neuralRack.rig} : {}),
    ...(genreMode ? {genreDNA: true,genreId:canonicalId,tightness:state.tightness,
      ...(fixedTempo()&&state.presetFlavor?{flavor:state.presetFlavor}:{}),
      ...(canonicalId==='doo_wop'?{topVoice:state.topVoice,backingVoices:state.backingVoices}:{}),
      bandChemistry:state.bandChemistry, fatigue:state.fatigue, morale:state.morale, stageEnergy:state.stageEnergy,
      creativeFlair:state.creativeFlair,chemicalStability:state.chemicalStability} : {}),
    instrumental: true,
    prompt: $("promptInput") ? $("promptInput").value.trim() : "",
    primaryStyleId: state.subgenre,
    blendStyleId: state.blendSubgenre,
    blendRole: state.blendRole,
    year: state.year,
    bpm: state.bpm,...(recall?{}:{tempoFeel:fixedTempo()?'manual':state.tempoFeel,lockBpm:!!state.lockBpm}),
    ...(state.blueprintVersion?{blueprintVersion:state.blueprintVersion}:{}),
    key: state.key,
    mode: state.mode,
    ...(genreMode&&launchIds.includes(canonicalId)&&!(state.blueprintVersion<=25)&&!fixedTempo()&&!state.manualMeter?
      {}:{meter:state.meter,...(state.manualMeter?{manualMeter:true}:{})}),
    energyCurve: state.energyCurve,
    garageCircuit:state.garageCircuit,garagePart:state.garagePart,garageDepth:state.garageDepth,session18:state.session18,technique:state.technique,arrangementFlavor:state.arrangementFlavor,...soundSpec(),mode17:state.mode17,wear17:state.wear17,level17:state.level17,rate17:state.rate17,
    eraMode:state.mode17!=='legacy',surface:state.wear17==='on',matchLevel:state.level17==='match',
    leadGear:state.leadGear,rhythmGear:state.rhythmGear,amp:state.amp,cab:state.cab,fingering:state.fingering,interplay:state.interplay,recording:state.recording,bandId:state.bandId||null,take:state.take,takeSeed:state.takeSeed,performance:state.performanceSkill,
    cards:state.inspire?[state.inspire]:[],songwriting:state.songwriting,complexity:state.complexity,
    structure: state.structure, melodyVariation:state.melodyVariation, grooveVariation:state.grooveVariation,harmonyVariation:state.harmonyVariation,
    stereoWidth: state.stereoWidth,
    targetLufs: state.mode17==='legacy'?-14:eraTarget(state.recording==='auto'?medium(state.year):state.recording)
  };
}

const pickTitle=createTitlePicker();
function generateAutoTitle(spec) {
  const id=spec.genreId||mappedStyle(spec.primaryStyleId);
  return pickTitle(gameStyles.get(id)?.family,spec.year,state.title);
}
function nameCurrentTake(spec){
  state.title=generateAutoTitle(spec);
  state.suggestedIn=spec.year;
  state.titleEdited=true;
  $('songTitleInput').value=state.title;
}

function preflightSong(song){
  const result=preparePerformance(song,s=>engine.buildPerformance(s));
  if(result.notice)showToast(result.notice,'info');
  return result;
}
function buildCurrentPerformance(){
  const checked=preflightSong(state.song);
  if(checked.notice){
    state.routeDrums=$('routeDrums').value='auto';
    commitSound({routeDrums:'auto'});
  }
  return checked.performance;
}
async function renderCurrentSongAudio(opts = {}) {
  if (!state.song) return false;
  const seq=supersede();
  clearTimeout(mixerDebounceTimer);mixerDebounceTimer=null;
  $('jump17').disabled=true;

  // Clear stale audio buffers before starting a new render
  stopPlay();
  state.stemBundle = null;
  state.mixedMaster = null;
  player.release();
  syncActionAvailability();
  updateTransportUI(0);

  try {
    await engine.initBank();
    if (seq !== renderSeq) return false;

    const perf = buildCurrentPerformance();
    state.performance = perf;

    const bundle = await renderWithLead(perf, { sampleRate: +state.rate17, releaseSec: 3.2 },seq);
    if (seq !== renderSeq) return false;

    const mixed = mixAndMasterStems(bundle, {
      masterVolume: state.masterVolume,
      stereoWidth: state.stereoWidth,
      normalizeLufs: state.normalizeLufs,
      instruments: state.instruments
    });

    state.stemBundle = bundle;
    if(neuralRack.bypassed)state.performance={...perf,studio:bundle.performance.studio};
    state.mixedMaster = mixed;
    player.prime(mixed);
    totalDurSec = bundle.durationSec;
    state.critics = evaluateCandidateCritics(state.song, state.mixedMaster, state.title);
    if (!opts.skipArchiveIndex) {
      indexSongInArchive(state.song, state.title, state.critics.originality.trigrams);
    }
    syncActionAvailability();
    refreshAllViews();
    return true;
  } catch (err) {
    if (err && err.code === "RENDER_CANCELED") {
      return false;
    }
    if (seq !== renderSeq) return false;
    state.stemBundle = null;
    state.mixedMaster = null;
    player.release();
    syncActionAvailability();
    refreshAllViews();
    showToast(`SpessaSynth render failed: ${err && err.message ? err.message : err}`, "error");
    return false;
  }
}

async function generateAndRender(autoPlayAfter,sectionSeeds=null) {
  clearPendingSlider();
  const wasPlaying = transportState === "playing";
  if(autoPlayAfter||wasPlaying)player.prepareLive().catch(()=>{});
  stopPlay();

  const spec = buildCurrentSpec();
  if(sectionSeeds)spec.sectionSeeds=sectionSeeds;
  if(!state.titleEdited || (state.suggestedIn!=null && state.suggestedIn!==spec.year))
    nameCurrentTake(spec);
  state.song = composeScore(spec, state.seed);
  state.performance = buildCurrentPerformance();
  refreshAllViews();

  const ok = await renderCurrentSongAudio();
  if (ok && (autoPlayAfter || wasPlaying)) {
    await startPlay(0);
  }
}

async function runFourCandidateRerank() {
  releasePreset();
  player.prepareLive().catch(()=>{});
  clearPendingSlider();
  const seq=supersede();
  stopPlay();
  const spec = buildCurrentSpec();
  const cands = [];

  try {
    await engine.initBank();
    for (let i = 0; i < 4; i++) {
      if (seq !== renderSeq) return;
      const cSeed = (state.seed + i * 7919) >>> 0;
      const cTitle = generateAutoTitle(spec);
      const {song,performance:perf}=preflightSong(composeScore(spec,cSeed));
      // Compare the four dry amp inputs. Only the selected take gets
      // an expensive neural bounce. Keep no candidate PCM in history.
      let bundle = await renderWithLead(perf, { sampleRate: +state.rate17, releaseSec: 3.2 },seq,true);
      if (seq !== renderSeq) return;
      let mixed = mixAndMasterStems(bundle, {
        masterVolume: state.masterVolume,
        stereoWidth: state.stereoWidth,
        normalizeLufs: state.normalizeLufs,
        instruments: state.instruments
      });
      // Do NOT mutate sessionFingerprintArchive during candidate comparison
      const critics = evaluateCandidateCritics(song, mixed, cTitle);
      const metrics = { ...mixed.metrics };
      const diagnostics = perf.diagnostics.slice();
      // Discard PCM immediately before starting the next candidate
      bundle = null;
      mixed = null;
      cands.push({ seed: cSeed, title: cTitle, song, diagnostics, metrics, critics });
    }

    if (seq !== renderSeq) return;
    cands.sort((a, b) => b.critics.total - a.critics.total);
    state.candidates = cands;

    if (!await selectCandidate(0, false)) return;
    renderCandidateDrawer();
    showToast(`Reranked 4 candidates! Winner: "${cands[0].title}" (${cands[0].critics.total}/100)`, "success");
  } catch (err) {
    if (err && err.code === "RENDER_CANCELED") return;
    showToast(`4-Candidate rerank failed: ${err && err.message ? err.message : err}`, "error");
  }
}

async function selectCandidate(idx, autoPlay = false) {
  const c = state.candidates[idx];
  if (!c) return false;
  if(autoPlay)player.prepareLive().catch(()=>{});
  clearPendingSlider();
  stopPlay();
  state.seed = c.seed;
  state.title = c.title;
  state.titleEdited=true;state.suggestedIn=c.song.spec.year;
  state.song = c.song;
  const spec=c.song.spec; genreMode=!!spec.genreDNA; canonicalId=spec.genreId??null; loadBand(spec);
  Object.assign(state,{subgenre:spec.primaryStyleId,genre:getStyleById(spec.primaryStyleId).major, blendSubgenre:spec.blendStyleId||""});
  for(const field of ["melodyVariation","harmonyVariation","grooveVariation","structure","meter","key","mode","bpm","year","energyCurve","blendRole"])state[field]=spec[field];
  syncControlsFromState();
  if ($("seedInput")) $("seedInput").value = String(c.seed);
  if ($("songTitleInput")) $("songTitleInput").value = c.title;
  renderCandidateDrawer();

  // Re-render chosen stored score; renderCurrentSongAudio indexes the selected song once
  const ok = await renderCurrentSongAudio();
  if (!ok || state.song !== c.song) return false;
  renderCandidateDrawer();
  if (autoPlay) await startPlay(0);
  return true;
}

function renderCandidateDrawer() {
  const drawer = $("candidateDrawer");
  const grid = $("candidateGrid");
  if (!drawer || !grid) return;
  if (!state.candidates.length) { drawer.classList.add("hidden"); return; }
  drawer.classList.remove("hidden");
  grid.innerHTML = "";
  state.candidates.forEach((c, idx) => {
    const isSelected = c.seed === state.seed;
    const card = document.createElement("div");
    card.className = `p-3 rounded-lg border cursor-pointer transition ${isSelected ? "bg-purple-500/20 border-purple-400" : "bg-studio-input border-studio-border hover:border-slate-500"}`;
    card.innerHTML = `
      <div class="flex justify-between items-center mb-1">
        <span class="font-mono text-[11px] font-bold ${idx === 0 ? "text-emerald-300" : "text-slate-400"}">${idx === 0 ? "🏆 #1 Winner" : `Candidate #${idx + 1}`}</span>
        <span class="font-mono text-xs font-extrabold text-white">${c.critics.total} / 100</span>
      </div>
      <div class="text-xs font-bold text-white truncate">${c.title}</div>
      <div class="font-mono text-[10px] text-slate-400 mt-1">Seed #${c.seed} · Novelty ${c.critics.originality.noveltyPct}% · ${c.metrics.lufs} LUFS</div>
    `;
    card.addEventListener("click", () => { selectCandidate(idx, true); });
    grid.appendChild(card);
  });
}

// ==========================================================================
// 5. VIEWS, MIXER STRIPS, VISUALIZER & RECIPES
// ==========================================================================
function refreshAllViews() {
  refreshFeedback();
  if(state.song) {displayCatalog(state.song); refreshEditor();}
  syncSpring(state.performance?.studio);
  syncDrumOptions($('routeDrums'),state.performance?.tracks.drums);
  const activeStyle=genreMode&&gameStyles.has(canonicalId)?pickerName(gameStyles.get(canonicalId)):getStyleById(state.subgenre).name.replace(/\s*\(\d{4}\)$/,'');
  setText('genreProfileStatus',state.song?.spec.flavor?
    ({south_side:'South Side heavy',swamp:'Swamp shuffle',west_side:'West Side minor',boogie:'Boogie piano',honk:'Honking tenor',gospel_club:'Gospel club',guitar_sting:'Guitar sting',ballad:'Gospel ballad',bounce:'Street-corner bounce'})[state.song.spec.flavor]+
    (state.song.spec.beatUnit===3?' · dotted-quarter pulse':' · quarter-note pulse'):genreMode?'Career catalog · 361 styles with band dynamics':'Archived arrangement · Generate creates a new catalog song');
  const song = state.song;
  if (!song) return;
  const dna = song.effDNA;
  const scaleObj = SCALES[dna.scaleId] || SCALES.mixolydian;
  const m = state.mixedMaster ? state.mixedMaster.metrics : null;
  const blendLabel = dna.blendStyle ? ` + ${dna.blendStyle.name} (${dna.blendRole})` : "";

  setText("eraBadge", `${Math.floor(state.year / 10) * 10}s (${state.year})`);
  setText("waveBadge", genreMode ? gameStyles.get(canonicalId)?.releaseTier==="launch"?"Launch Core":"Career style" : "Archive");
  setText("activeRigPill", `${(specialName()||state.performance?.resolvedPrograms?.lead?.presetName||dna.lead).replace(/_/g, " ").toUpperCase()} · ${song.meter}`);
  setText("songSubtitle", `${state.year} ${activeStyle}${blendLabel} · Key of ${PC_NAMES[song.tonic]} ${dna.surfChart==='interchange'&&song.sections.some(s=>s.key==='bridge')?'major · borrowed bridge':scaleObj.name} · ${song.bpm} BPM · ${song.meter}`);
  setText("formSummaryPill", `${song.sections.length} Sections · ${song.totalBars} Bars (${fmtTime(song.durationSec)})`);

  if (m && state.stemBundle) {
    setText("lufsBadge", `${m.lufs} LUFS (${m.peakDbfs} dBFS)`);
    setText("masterTelemetryLbl", `Measured: ${m.lufs} LUFS · Peak: ${m.peakDbfs} dBFS · DC: ${m.dcOffset} · Render: ${state.stemBundle.renderTimeMs}ms`);
  } else {
    setText("lufsBadge", state.engineStatus === "failed" ? "Audio Failed" : "Rendering...");
    setText("masterTelemetryLbl", state.engineStatus === "failed" ? `Error: ${state.engineError}` : "Awaiting SpessaSynth offline render...");
  }

  if (state.critics) {
    setText("qualityBadge", `Score ${state.critics.total} / 100`);
    setText("originalityBadge", `Novelty ${state.critics.originality.noveltyPct}%`);
  }

  // 1. Section Planner Cards
  const pGrid = $("sectionPlannerGrid");
  if (pGrid) {
    pGrid.innerHTML = "";
    song.sections.forEach((sec, idx) => {
      const chordStr = sec.chordNames.join(" · ");
      const card = document.createElement("div");
      card.className = "p-2.5 rounded-lg bg-studio-input border border-studio-border flex flex-col justify-between gap-1.5";
      card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-white">${idx + 1}. ${sec.name}</span>
          <button data-regen-sec="${idx}" title="Regenerate only this section" class="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-sky-600 text-[10px] font-bold text-slate-200 transition">🔄</button>
        </div>
        <div class="font-mono text-[10px] text-sky-300">${chordStr}</div><div class="text-xs text-slate-400">${sec.bars} bars · ${sec.texture}${sec.spotlight?' · '+sec.spotlight.role+' break':''}</div>
        <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-sky-400 to-rose-400" style="width:${Math.round(sec.energy * 100)}%"></div>
        </div>
      `;
      pGrid.appendChild(card);
    });
    pGrid.querySelectorAll("button[data-regen-sec]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const idx = parseInt(btn.getAttribute("data-regen-sec"), 10);
        const wasPlaying = transportState === "playing";
        stopPlay();
        const seeds=state.song.sections.map(s=>s.seed);
        seeds[idx]=(seeds[idx]+0x9E3779B9)>>>0;
        if (state.song.spec.genreDNA) state.song=composeScore({...state.song.spec,sectionSeeds:seeds},state.song.seed);
        else {state.song=structuredClone(state.song); regenerateSingleSection(state.song, idx);}
        const ok = await renderCurrentSongAudio();
        if (ok) {
          showToast(`Regenerated Section ${idx + 1} (${state.song.sections[idx].name})!`, "success");
          if (wasPlaying) await startPlay(0);
        }
      });
    });
  }

  // 2. Mixer Strips
  renderMixerStrips();

  // 3. DNA & SpessaSynth Inspector
  const resolved = state.performance ? state.performance.resolvedPrograms : null;
  setText("dnaInspectorBox", JSON.stringify({
    rendererVersion: RENDERER_VERSION,
    mappingVersion: MAPPING_VERSION,
    bank: state.bankInfo ? { id: state.bankInfo.id, name: state.bankInfo.name, sha256: state.bankInfo.sha256 } : null,
    musicSpec: song.spec,
    actualPresets:state.stemBundle?.actualPresets,
    stemBanks:state.performance?.routes,
    resolvedPrograms: resolved ? {
      lead:   { id: resolved.lead.instrumentId,   program: resolved.lead.program,   preset: resolved.lead.presetName },
      chords: { id: resolved.chords.instrumentId, program: resolved.chords.program, preset: resolved.chords.presetName },
      bass:   { id: resolved.bass.instrumentId,   program: resolved.bass.program,   preset: resolved.bass.presetName },
      drums:  { id: resolved.drums.instrumentId,  program: resolved.drums.program,  preset: resolved.drums.presetName, silent: resolved.drums.silent }
    } : null,
    masteringMetrics: m
  }, null, 2));

  // 4. Critics & Originality Tab
  const cBox = $("criticBarsContainer");
  if (cBox && state.critics) {
    cBox.innerHTML = "";
    Object.values(state.critics.breakdown).forEach(item => {
      const pct = clamp((item.score / item.max) * 100, 0, 100);
      const row = document.createElement("div");
      row.innerHTML = `
        <div class="flex justify-between text-xs mb-1">
          <span class="text-slate-300 font-medium">${item.label}</span>
          <span class="font-mono font-bold text-sky-300">${item.score} / ${item.max}</span>
        </div>
        <div class="w-full h-2 bg-studio-input rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-400" style="width:${pct.toFixed(1)}%"></div>
        </div>
      `;
      cBox.appendChild(row);
    });

    const orig = state.critics.originality;
    setText("sessionArchiveCount", `${sessionFingerprintArchive.length} Tracks Indexed`);
    setText("originalityLogBox", [
      `Current Track : "${state.title}" (Seed #${song.seed})`,
      `Trigrams      : ${orig.trigramCount} unique melodic interval 3-grams`,
      `Novelty Score : ${orig.noveltyPct}% (Max Similarity: ${orig.maxSimilarityPct}%)`,
      `Closest Match : ${orig.closestMatch}`,
      `Firewall Gate : ${orig.passed ? "PASS (< 88% similarity threshold)" : "FLAGGED FOR REVIEW"}`
    ].join("\n"));
  }

  updateTransportUI(pausedAtSec);
  drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
}

function renderMixerStrips() {
  const grid = $("mixerStripsGrid");
  if (!grid) return;
  const resolved = state.performance ? state.performance.resolvedPrograms : null;
  const dna = state.song ? state.song.effDNA : null;
  const labels = {
    lead:   resolved?.lead?.presetName   || (dna ? dna.lead : "lead"),
    chords: resolved?.chords?.presetName || (dna ? dna.comp : "comp"),
    bass:   resolved?.bass?.presetName   || (dna ? dna.bass : "bass"),
    drums:  resolved?.drums?.presetName  || (dna ? dna.drums : "drums")
  };

  grid.innerHTML = "";
  ["lead", "chords", "bass", "drums"].forEach(k => {
    const tr = state.instruments[k];
    const pk = state.stemBundle ? Math.min(100, Math.round(state.stemBundle.stems[k].peak * 130)) : 0;
    const strip = document.createElement("div");
    strip.className = `p-3.5 rounded-xl bg-studio-alt border ${tr.solo ? "border-amber-400" : (tr.muted ? "border-rose-500/70 opacity-60" : "border-studio-borderHi")} space-y-3`;
    strip.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="font-bold text-xs text-white">${tr.name}</span>
        <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 truncate max-w-[125px]" title="${labels[k]}">${labels[k]}</span>
      </div>
      <div class="w-full h-1.5 bg-studio-input rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-rose-400" style="width:${tr.muted ? 0 : pk}%"></div>
      </div>
      <div>
        <div class="flex justify-between text-[11px] text-slate-300 mb-1">
          <span>Fader</span><span class="font-mono text-sky-300">${Math.round(tr.vol * 100)}%</span>
        </div>
        <input type="range" min="0" max="150" value="${Math.round(tr.vol * 100)}" data-stem-vol="${k}" class="w-full" />
      </div>
      <div class="flex gap-1.5">
        <button data-stem-mute="${k}" class="flex-1 py-1.5 rounded-lg text-xs font-bold border ${tr.muted ? "bg-rose-600 border-rose-400 text-white" : "bg-slate-800 border-slate-600 text-slate-200"}">${tr.muted ? "Muted" : "Mute"}</button>
        <button data-stem-solo="${k}" class="flex-1 py-1.5 rounded-lg text-xs font-bold border ${tr.solo ? "bg-amber-600 border-amber-400 text-white" : "bg-slate-800 border-slate-600 text-slate-200"}">${tr.solo ? "Soloed" : "Solo"}</button>
      </div>
      <button data-dl-stem="${k}" class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-700 border border-slate-600 text-[11px] font-bold text-slate-200 transition">⬇ Export ${k.toUpperCase()} WAV</button>
    `;
    grid.appendChild(strip);
  });

  grid.querySelectorAll("input[data-stem-vol]").forEach(inp => {
    inp.addEventListener("input", e => {
      const k = e.target.getAttribute("data-stem-vol");
      state.instruments[k].vol = (+e.target.value) / 100;
      e.target.previousElementSibling.lastElementChild.textContent = `${e.target.value}%`;
      scheduleMixChange();
    });
    inp.addEventListener("change", () => applyCommittedMixChange());
  });
  grid.querySelectorAll("button[data-stem-mute]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-stem-mute");
      state.instruments[k].muted = !state.instruments[k].muted;
      applyCommittedMixChange();
      renderMixerStrips();
    });
  });
  grid.querySelectorAll("button[data-stem-solo]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-stem-solo");
      const was = state.instruments[k].solo;
      Object.keys(state.instruments).forEach(n => state.instruments[n].solo = false);
      state.instruments[k].solo = !was;
      applyCommittedMixChange();
      renderMixerStrips();
    });
  });
  grid.querySelectorAll("button[data-dl-stem]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-dl-stem");
      if (!state.stemBundle) return;
      const st = state.stemBundle.stems[k];
      const wav = encodeStereoWAV(st.left, st.right, state.stemBundle.sampleRate);
      downloadBytes(wav, "audio/wav", `${safeSlug(state.title)}_stem_${k}_seed${state.seed}.wav`);
      showToast(`Exported isolated ${k.toUpperCase()} stem WAV!`, "success");
    });
  });
  syncActionAvailability();
}

const lightDisplay=matchMedia('(pointer:coarse), (max-width:760px), (prefers-reduced-motion:reduce)');
let rollCache;
function drawVisualizer(playheadRatio) {
  const canvas = $("vizCanvas");
  if (!canvas || !canvas.parentElement) return;
  const rect = canvas.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const key=[Math.floor(rect.width),Math.floor(rect.height),vizMode].join('/');
  if(rollCache?.song===state.song && rollCache?.key===key)return tickViz(playheadRatio,true);
  rollCache={key,song:state.song};
  if (canvas.width !== Math.floor(rect.width) || canvas.height !== Math.floor(rect.height)) {
    canvas.width = Math.max(1, Math.floor(rect.width));
    canvas.height = Math.max(120, Math.floor(rect.height));
  }
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.fillStyle = "#060911";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(51, 65, 85, 0.28)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }

  const song = state.song;
  if (!song) return;
  const total8 = Math.max(1, song.totalEighths);
  const pxPer8 = W / total8;

  if (vizMode === "both" || vizMode === "roll") {
    let cur8 = 0;
    song.sections.forEach(sec => {
      const sx = cur8 * pxPer8;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
      ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, H); ctx.stroke();
      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 10px ui-monospace, monospace";
      // A two-bar pickup can be narrower than even its abbreviated name.
      const room=sec.gridEighths*pxPer8-7;
      const title=sec.name.toUpperCase();
      const label=[title,title.slice(0,3),title[0]].find(s=>s&&ctx.measureText(s).width<=room);
      if(label)ctx.fillText(label,sx+4,13);

      sec.drumEvents.forEach(d => {
        const x = (cur8 + d.step8) * pxPer8;
        ctx.fillStyle = d.type === "kick" ? "#f59e0b" : (d.type === "snare" ? "#fde047" : "rgba(148,163,184,0.35)");
        ctx.fillRect(x, d.type === "kick" ? H - 12 : (d.type === "snare" ? H - 22 : H - 28), Math.max(2, pxPer8 * 0.45), 6);
      });
      sec.bassEvents.forEach(b => {
        const x = (cur8 + b.step8) * pxPer8;
        const y = H - 36 - clamp((b.midi - 32) / 24, 0, 1) * 30;
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(x, y, Math.max(3, b.duration8 * pxPer8 * 0.85), 5);
      });
      sec.leadEvents.forEach(l => {
        const x = (cur8 + l.step8) * pxPer8;
        const y = H - 72 - clamp((l.midi - 52) / 28, 0, 1) * (H - 92);
        ctx.fillStyle = l.sustained ? "#fb7185" : "#f43f5e";
        ctx.fillRect(x, y, Math.max(3, l.duration8 * pxPer8 * 0.88), 6);
      });
      cur8 += sec.gridEighths;
    });
  }

  // The roll is its own persistent raster layer. Transport ticks never repaint it.
  $('vizScope').width=W;
  $('vizScope').height=H;
  tickViz(playheadRatio,true);
}
function tickViz(playheadRatio,reset=false){
  if(document.hidden)return;
  const scope=$('vizScope'),W=scope.width,H=scope.height;
  const head=$('vizHead');
  head.hidden=playheadRatio<=0;
  head.style.transform='translateX('+Math.round(W*playheadRatio)+'px)';
  if(lightDisplay.matches&&!reset&&vizMode!=='scope')return;
  const ctx=scope.getContext('2d');
  if(reset||vizMode!=='roll')ctx.clearRect(0,0,W,H);
  if ((!lightDisplay.matches||vizMode==='scope') && (transportState === "playing"||vizMode==='scope') && state.mixedMaster && (vizMode === "both" || vizMode === "scope")) {
    const {left,right,sampleRate}=state.mixedMaster;
    const at=Math.floor(Math.max(0,pausedAtSec)*sampleRate);
    ctx.strokeStyle = "#34d399";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const sw = W / 512;
    for (let i = 0; i < 512; i++) {
      const y = (1+((left[at+i]||0)+(right[at+i]||0))*.5)*(H/2);
      if (i === 0) ctx.moveTo(0, y); else ctx.lineTo(i * sw, y);
    }
    ctx.stroke();
  }

}

function safeSlug(s) {
  return String(s || "song").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function downloadBytes(bytes, mime, filename) {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

// ==========================================================================
// 6. CURATED STARTER RECIPES
// ==========================================================================
const STARTER_RECIPES = [
  { title: "Neon Summer", style: "surf_rock", blend: "", meter: "4/4", bpm: 152, year: 1963, seed: 12345, desc: "1963 Surf Rock · Double-Pick Clean Guitar · Spring Tank" },
  { title: "52nd Street Flight", style: "bebop", blend: "", meter: "4/4", bpm: 158, year: 1947, seed: 47158, desc: "Bebop Tenor Sax Lead · Walking Acoustic Bass · Brush Kit" },
  { title: "Sunday Sanctuary Swell", style: "sanctified_gospel", blend: "", meter: "6/8", bpm: 112, year: 1968, seed: 68112, desc: "6/8 Tonewheel Organ + Strings Pad · Standard Kit" },
  { title: "Hitsville Motor Groove", style: "motown_sound", blend: "p_funk", blendRole: "rhythm", meter: "4/4", bpm: 122, year: 1965, seed: 65122, desc: "Hybrid · Motown Horn & Rhodes + P-Funk Slap Bass" },
  { title: "Mothership Clavinet", style: "p_funk", blend: "", meter: "4/4", bpm: 108, year: 1974, seed: 74108, desc: "Clavinet Comp & Lead · Slap Bass · Funk Pocket" },
  { title: "Maple Leaf Parlor", style: "ragtime", blend: "", meter: "4/4", bpm: 108, year: 1912, seed: 19120, desc: "Solo Honky-Tonk Piano · Zero-Kit Solo · Parlor Horn DSP" },
  { title: "Blue Ridge Breakdown", style: "bluegrass", blend: "", meter: "4/4", bpm: 154, year: 1954, seed: 54154, desc: "GM Banjo Scruggs Roll + G4 Drone · Acoustic Bass" },
  { title: "Bakersfield Waltz", style: "honky_tonk", blend: "", meter: "3/4", bpm: 116, year: 1955, seed: 55116, desc: "3/4 Waltz · Pitch-Bend Pedal Steel Glide · Acoustic Bass" },
  { title: "Queensbridge SP-1200", style: "boom_bap", blend: "cool_jazz", blendRole: "harmony", meter: "4/4", bpm: 92, year: 1988, seed: 88092, desc: "Hybrid · 808/909 Kit + 12-Bit Vinyl DSP + Cool Jazz Dorian" }
];

function renderRecipes() {
  const sGrid = $("starterRecipesGrid");
  if (sGrid) {
    sGrid.innerHTML = "";
    STARTER_RECIPES.forEach((r, idx) => {
      const st = getStyleById(r.style);
      const card = document.createElement("div");
      card.className = "p-3.5 rounded-xl bg-studio-alt border border-studio-borderHi flex flex-col justify-between gap-2.5";
      card.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-1">
            <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-800 text-sky-300">${r.year} · ${st.major} · ${r.meter}</span>
            <span class="font-mono text-[11px] text-slate-400">${r.bpm} BPM</span>
          </div>
          <h4 class="font-bold text-sm text-white"></h4>
          <p class="text-xs text-slate-400 mt-0.5">${r.desc}</p>
        </div>
        <button data-load-starter="${idx}" class="w-full py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition">▶ Load &amp; Play</button>
      `;
      card.querySelector('h4').textContent=r.title;
      sGrid.appendChild(card);
    });
    sGrid.querySelectorAll("button[data-load-starter]").forEach(btn => {
      btn.addEventListener("click", () => {

        loadRecipe(STARTER_RECIPES[parseInt(btn.getAttribute("data-load-starter"), 10)], true);
      });
    });
  }

  const uGrid = $("savedRecipesGrid");
  setText("savedCountBadge", `${state.savedRecipes.length} Saved`);
  if (uGrid) {
    if (!state.savedRecipes.length) {
      uGrid.innerHTML = `<div class="text-xs text-slate-500 col-span-full">No saved songs yet. Click "⭐ Bookmark Current Song" to save your current MusicSpec &amp; seed.</div>`;
      return;
    }
    uGrid.innerHTML = "";
    state.savedRecipes.forEach((r, idx) => {
      const card = document.createElement("div");
      card.className = "p-3.5 rounded-xl bg-studio-alt border border-studio-borderHi flex flex-col justify-between gap-2";
      card.innerHTML = `
        <div>
          <div class="font-mono text-[10px] text-purple-300">${r.year} · ${r.meter} · ${r.bpm} BPM · Seed #${r.seed}</div>
          <h4 class="font-bold text-sm text-white"></h4>
        </div>
        <button data-load-saved="${idx}" class="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold">▶ Load &amp; Play</button>
      `;
      card.querySelector('h4').textContent=r.title;
      uGrid.appendChild(card);
    });
    uGrid.querySelectorAll("button[data-load-saved]").forEach(btn => {
      btn.addEventListener("click", () => {

        loadRecipe(state.savedRecipes[parseInt(btn.getAttribute("data-load-saved"), 10)], true);
      });
    });
  }
}

async function loadRecipe(r, autoPlay) {
  $('patch16').value='';
  neuralRack.restore(r.neuralAmp);
  cabinetImportRevision++; cabinetImpulse=r.cabinetImpulse??null;
  $('cabinetFile').value=''; setText('cabinetName',cabinetImpulse?.name??'Built-in cabinet');
  const target=r.genreId??(r.soundMode==='base'||r.session18&&!r.genreDNA?null:mappedStyle(r.style));
  if(target && !r.genreId){
    const defaults=createGenreSpec(target,{seed:r.seed});
    r={...defaults,...r,tempoFeel:r.tempoFeel,level17:'match'};
  }
  if(target)r={...r,genreDNA:true,genreId:resolveGenreId(target),style:createGenreSpec(target).primaryStyleId};
  genreMode = !!r.genreDNA; canonicalId=r.genreId??null;
  const st = getStyleById(r.style);
  state.genre = st.major;
  state.subgenre = st.id;
  state.blendSubgenre = r.blend || "";
  state.blendRole = r.blendRole || "rhythm";
  state.year = r.year;
  state.bpm = r.bpm;
  state.meter = r.meter || "4/4";
  state.seed = r.seed; loadBand(r);
  Object.assign(state,{structure:r.structure||"auto",mode:r.mode||"auto",key:r.key??"auto",energyCurve:r.energyCurve||"arc"});
  for(const k of ["melodyVariation","harmonyVariation","grooveVariation"])state[k]=r[k]||0;
  state.title=r.title??'';
  state.titleEdited=!!r.title;
  state.suggestedIn=null;
  syncControlsFromState();
  const studioTab = document.querySelector('.tab-btn[data-tab="tab-studio"]');
  if (studioTab) studioTab.click();
  await generateAndRender(autoPlay,r.sectionSeeds);
}

// ==========================================================================
// 7. UI WIRING & INITIALIZATION
// ==========================================================================
// Archived arrangements stay available through project and session recall.
// Filters never edit a song. Selecting a style commits the change.
const gameStyles=new Map(GENRE_CATALOG.map(row=>[row.id,row]));
function mappedStyle(id){
  return id==='synthpop'?'synthwave_retrowave_u_s_scene':resolveGenreId(id);
}
function populateDropdowns() {
  const genres = new Set(GENRE_CATALOG.map(s=>s.group));
  $('genreSelect').replaceChildren(new Option('All genres',''), ...[...genres].sort().map(g=>new Option(g,g)));
  $('canonicalGenre').replaceChildren(...GENRE_CATALOG.map(row=>new Option(pickerName(row),row.id)));
  for(const scale of new Set(GENRE_CATALOG.map(r=>r.profile.harmony.scale))){
    if(!Array.from($('modeSelect').options).some(o=>o.value===scale))
      $('modeSelect').add(new Option(SCALES[scale]?.name||scale.replaceAll('_',' '),scale));
  }
  const bSel = $("blendSubgenreSelect");
  if (bSel) {
    bSel.innerHTML = '<option value="">None (Pure Primary Style)</option>';
    STYLE_CATALOG.forEach(s => {
      const o = document.createElement("option");
      o.value = s.id; o.textContent = `[${s.major}] ${s.name}`;
      bSel.appendChild(o);
    });
  }
}

function renderStyles() {
  const group=$('genreSelect').value;
  const query=$('findGenre').value.trim().toLowerCase();
  const sel=$('subgenreSelect');
  const current='game:'+(canonicalId||mappedStyle(state.subgenre));
  sel.replaceChildren();
  let count=0;
  for(const row of GENRE_CATALOG){
    if($('releaseTier').value==='launch'&&row.releaseTier!=='launch')continue;
    if(group && row.group!==group)continue;
    const name=pickerName(row);
    if(!slug(name+' '+row.name+' '+row.id).includes(slug(query)) && aliasFor(query)!==row.id)continue;
    sel.append(new Option(name,'game:'+row.id));
    count++;
  }
  sel.value=current;
  if(sel.selectedIndex<0){
    const prompt=new Option(count?'Choose a style…':'No matches', '');
    prompt.disabled=true;
    sel.prepend(prompt);
    sel.value='';
  }
  sel.disabled=!count;
  setText('genreCount',count+' matches');
}

function syncControlsFromState() {
  $('dooChoices').hidden=!(genreMode&&canonicalId==='doo_wop'&&!(state.blueprintVersion<=25));
  $('dooLead').value=state.topVoice??'auto';
  $('dooBacking').checked=state.backingVoices!==false;
  $('surfChoice').hidden=(canonicalId||state.subgenre)!=='surf_rock';
  syncSurfScale();
  syncSpring();
  $('bandDynamics').hidden=!genreMode;
  syncTempo();
  for(const k of Object.keys(playerDefaults)){
    const input=$(k==="performanceSkill"?"performance":k);
    if(input)input.value=String(state[k]);
  }
  const active=gameStyles.get(canonicalId||mappedStyle(state.subgenre));
  $('findGenre').value='';
  if(active?.releaseTier!=='launch')$('releaseTier').value='all';
  $('genreSelect').disabled=$('releaseTier').value==='launch';
  $('genreSelect').value=$('genreSelect').disabled?'':active?.group||state.genre;
  $('canonicalGenre').value=active?.id||'';
  renderStyles();
  for(const opt of $('meterSelect').options)opt.hidden=!genreMode && !['4/4','3/4','6/8'].includes(opt.value);
  if ($("blendSubgenreSelect")) $("blendSubgenreSelect").value = state.blendSubgenre;
  if ($("blendRoleSelect")) $("blendRoleSelect").value = state.blendRole;
  if ($("yearRange")) $("yearRange").value = String(state.year);
  setText("yearVal", String(state.year));
  if ($("tempoRange")) $("tempoRange").value = String(state.bpm);
  setText("tempoVal", String(state.bpm));
  if ($("keySelect")) $("keySelect").value = state.key;
  if ($("modeSelect")) $("modeSelect").value = state.mode;
  if ($("meterSelect")) $("meterSelect").value = state.meter;
  if ($("energyCurveSelect")) $("energyCurveSelect").value = state.energyCurve;
  if ($("structureSelect")) $("structureSelect").value = state.structure;
  if ($("seedInput")) $("seedInput").value = String(state.seed);
  if ($("songTitleInput")) $("songTitleInput").value = state.title;
  syncSpring();
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle('active', b===btn);
      b.setAttribute('aria-pressed',String(b===btn));
    });
    const id=btn.dataset.tab;
    document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle('active',p.id===id));
    window.scrollTo(0,0);
    if (id==='tab-editor') refreshEditor();
    if (btn.getAttribute("data-tab") === "tab-studio") drawVisualizer(pausedAtSec / Math.max(1, totalDurSec));
  });
});

$("retryEngineBtn")?.addEventListener("click", async () => {
  try {
    const seq=supersede();
    await engine.initBank({ forceReload: true });
    if (seq !== renderSeq || pendingSliderRender !== null) return;
    if (state.song && !await renderCurrentSongAudio()) return;
    showToast("SpessaSynth / GeneralUser GS reloaded successfully!", "success");
  } catch (err) {
    showToast(`Retry failed: ${err && err.message ? err.message : err}`, "error");
  }
});

$("parsePromptBtn")?.addEventListener("click", () => {
  const txt = $("promptInput").value.trim();
  if (!txt) { showToast("Enter a prompt first (or click one of the example chips).", "info"); return; }
  if(genreMode){state.recording="auto";state.amp="auto";state.session18="auto";}
  genreMode = false;canonicalId=null;
  resetVoices();
  const spec = parsePromptToMusicSpec(txt, state);
  state.fixedRecipe=null;
  state.tempoFeel=spec.tempoFeel??'auto';
  state.lockBpm=state.tempoFeel==='manual';
  state.blueprintVersion=undefined;state.manualMeter=false;state.presetFlavor=null;
  const exact=GENRE_CATALOG.find(row=>slug(row.name)===slug(txt)||slug(txt)===row.id);
  spec.genreId=exact?.id||spec.genreId||mappedStyle(spec.primaryStyleId);
  if(spec.genreId){
    genreMode=true;canonicalId=resolveGenreId(spec.genreId);
    if(launchIds.includes(canonicalId)&&exact){
      const preset=createGenreSpec(canonicalId,{seed:state.seed});
      return loadRecipe({...preset,mode:'auto',seed:state.seed,tightness:state.tightness},false);
    }
    const limits=genreTempo(canonicalId,spec);
    spec.bpm=clamp(spec.bpm,limits.min,limits.max);
    spec.primaryStyleId=createGenreSpec(canonicalId).primaryStyleId;
    state.recording=createGenreSpec(canonicalId).recording;
    state.amp=createGenreSpec(canonicalId).amp;
  }
  const st = getStyleById(spec.primaryStyleId);
  state.genre = st.major;
  state.subgenre = st.id;
  state.blendSubgenre = spec.blendStyleId;
  state.blendRole = spec.blendRole;
  state.year = spec.year;
  state.bpm = spec.bpm;
  state.key = spec.key;
  state.mode = spec.mode;
  state.meter = spec.meter;
  state.energyCurve = spec.energyCurve;
  state.titleEdited = false;
  syncControlsFromState();
  generateAndRender(false);
  showToast(`Applied ${genreMode?pickerName(gameStyles.get(canonicalId)):st.name}${spec.blendStyleId ? " + " + getStyleById(spec.blendStyleId).name : ""} · ${spec.meter} at ${state.bpm} BPM`, "success");
});

document.querySelectorAll(".prompt-chip").forEach(ch => {
  ch.addEventListener("click", () => {
    $("promptInput").value = ch.getAttribute("data-prompt");
    $("parsePromptBtn").click();
  });
});

$('dooLead').onchange=()=>{
  state.topVoice=$('dooLead').value;
  state.leadGear=$('leadGear').value='';
  state.library17=$('library17').value='auto';
  $('patch16').value='';
  changeTake();
};
$('dooBacking').onchange=()=>{state.backingVoices=$('dooBacking').checked;changeTake()};
$('releaseTier').onchange=()=>{
  $('genreSelect').disabled=$('releaseTier').value==='launch';
  $('genreSelect').value='';$('findGenre').value='';renderStyles();
};
$('genreSelect').onchange=()=>{ $('findGenre').value='';renderStyles(); };
$('findGenre').oninput=()=>{
  if($('findGenre').value)$('genreSelect').value='';
  renderStyles();
};
$('promptInput').onkeydown=e=>{if(e.key==='Enter')$('parsePromptBtn').click();};
$("subgenreSelect")?.addEventListener("change", e => {
  if(e.target.value.startsWith('game:')){
    $('canonicalGenre').value=e.target.value.slice(5);
    return $('genreProfileBtn').click();
  }

});

$("blendSubgenreSelect")?.addEventListener("change", e => { state.blendSubgenre = e.target.value; syncSurfScale(); generateAndRender(false); });
$("blendRoleSelect")?.addEventListener("change", e => { state.blendRole = e.target.value; syncSurfScale(); generateAndRender(false); });
bindScoreSlider("yearRange", "year", "yearVal");
bindScoreSlider("tempoRange", "bpm", "tempoVal");
$("keySelect")?.addEventListener("change", e => { state.key = e.target.value; generateAndRender(false); });
function syncSurfScale(){
  $('surfHarmony').hidden=$('surfChoice').hidden||state.soundMode!=='auto';
  const profile=surfSettings({...state,blueprintVersion:state.blueprintVersion??25,
    tempoBand:tempoChoice('surf_rock',genreTempo('surf_rock',state),state.seed,fixedTempo()?'manual':state.tempoFeel,state.bpm).tempoBand,blendStyleId:state.blendSubgenre,genreId:canonicalId,primaryStyleId:state.subgenre});
  const chart=profile?.surfChart;
  const chartName={melodic:'Melodic',noir:'Noir',stomp:'Stomp',drive:'Driving 12-bar',interchange:'Major pedal',plagal:'Mixolydian return'};
  $('surfScale').options[0].text=state.mode==='auto'&&state.surfChart==='auto'?'Auto · '+(chartName[chart]||'Follow blend'):'Auto · follow tempo';
  $('surfScale').value=state.mode==='auto'?state.surfChart:state.mode;
  $('surfDetail').hidden=$('surfHarmony').hidden;
  $('surfDetail').textContent=chart==='interchange'?
    ['showcase','verse-chorus','simple'].includes(state.structure)?'I pedal · this form omits the bridge':
    'I pedal in the verse · ♭III – ♭VII – ♭VI in the bridge':
    chart==='plagal'?'I – ♭VII – IV – I · gentle return':
    chartName[chart]?chartName[chart]+' · '+SCALES[profile.scaleId].name:SCALES[state.mode]?.name||'Follow blend';

}
for(const option of $('modeSelect').options){
  if(!Array.from($('surfScale').options).some(o=>o.value===option.value))$('surfScale').add(new Option(option.text,option.value));
}
for(const id of ['modeSelect','surfScale'])$(id).addEventListener('change',e=>{
  const fromSurf=id==='surfScale'&&['interchange','plagal','melodic','noir','stomp','drive','auto'].includes(e.target.value);
  state.surfChart=fromSurf?e.target.value:'auto';
  state.mode=fromSurf?'auto':e.target.value;
  // Harmony is independent of tempo. A manual BPM survives a voice change.
  syncControlsFromState();generateAndRender(false);
});
$("meterSelect")?.addEventListener("change", e => { state.manualMeter=true; state.meter = e.target.value; generateAndRender(false); });
$("energyCurveSelect")?.addEventListener("change", e => { state.energyCurve = e.target.value; generateAndRender(false); });
function catalogKey(song){return 'rnr16/catalog/'+(song.spec.bandId||'House band').trim().toLowerCase();}
const fallback=new Map();
function readCatalog(song){
 const key=catalogKey(song);
 if(fallback.has(key))return fallback.get(key);
 try{const data=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(data)?data.filter(x=>x?.fp&&['melody','rhythm','harmony','form'].every(k=>Array.isArray(x.fp[k]))):[];}catch{return [];}
}
function displayCatalog(song){
 const studyName={brisk:'Bright cakewalk',concert:'Concert rag',wistful:'Minor-key rag',harp:'Echoed harmonica',sax:'Rough tenor',organ:'Combo organ',fuzz:'Fuzz lead'};
 const focus=['ragtime','garage_punk_60s'].includes(song.spec.primaryStyleId);
 $('variant18').hidden=!focus;
 $('pedal181').hidden=song.spec.primaryStyleId!=='garage_punk_60s';
 for(const opt of Array.from($('session18').options||[]))opt.hidden=!!opt.dataset.style&&opt.dataset.style!==song.spec.primaryStyleId;
 setText('now18',song.study&&/^cuts[0-9]$/.test(song.spec.session18)?sides19[+song.spec.session18.slice(-1)][4]+' · '+song.totalBars+' bars · '+song.sections.map(s=>s.tempo19).join(' → ')+' BPM':song.study?({trash:'Three-chord sneer',bounce:'Three-chord bounce',minorDrop:'Minor descent',twoChord:'Two-chord vamp',stomp:'Stop-time stomp',sneer:'Organ shout',haze:'Feedback break',keysFirst:'Organ hook + fuzz',trade:'Trading bars',axeFirst:'Fuzz riff + organ'}[song.spec.session18]||studyName[song.study])+' · '+song.totalBars+' bars':focus?'General arrangement. Choose Auto form, 4/4, Auto mode and no blend for the dedicated arrangements.':song.lockedPocket?'Shared rhythm pattern · '+song.sections[0].figure:'');
 const entries=readCatalog(song),m=nearest(song,entries),p=state.performance;
 const rec=song.spec.recording==='auto'?medium(song.spec.year,!!song.spec.eraMode):song.spec.recording||'digital';
 studioDisplay(song,rec);
 const patches=state.stemBundle?.actualPresets;
 const rig=p?.studio,lanes=state.stemBundle?.laneInserts;
 const signal=['lead','chords','bass','drums'].map(role=>{
   const names=[patches?.[role],...(p?.tracks[role].voices??[]).map(v=>patches?.[v.id])].filter(Boolean);
   return role+' · '+(p?.tracks[role].silent?'silent':names.join(' + ')||'rest');
 });
 setText('signal16',patches&&p?signal.join('   /   '):'Preparing instrument routing…');
 const inserts=[];
 if(state.stemBundle?.ampNotice)inserts.push(state.stemBundle.ampNotice);
 else if(neuralRack.bypassed)inserts.push('SIMD unavailable · Deluxe bypassed');
 if(lanes?.lead?.includes('harp_tweed'))inserts.push('Harp · bullet mic, tweed and slapback');
 if(lanes?.lead?.includes('deluxe.nam'))inserts.push('Guitar · Deluxe Reverb '+(rig?.genreId==='chicago_blues'&&rig.flavor!=='west_side'?'+5.5 dB':'+8 dB'));
 if(lanes?.direct?.includes('deluxe.nam'))inserts.push('Guitar reply · Deluxe Reverb +5.5 dB');
 if(lanes?.harp?.includes('harp_tweed'))inserts.push('Harp reply · bullet mic, tweed and slapback');
 if(lanes?.oohsPad)inserts.push('Backing oohs · ribbon and hall');
 setText('captureStatus',rig?[
   ...inserts,
   rig.spring?'AKG spring · '+Math.round(rig.spring*100)+'%':'Spring off',
   cabinetImpulse?cabinetImpulse.name:rig.capture&&rig.capture!=='off'?'Vintage '+rig.capture.toUpperCase():'Amp cabinet'
 ].join('  /  '):'');
 setText('titles16',entries.map(e=>e.title+' (#'+e.seed+')').join(' · ')||'No saved songs yet.');
 setText('memory16',(song.spec.bandId||'House band')+' · '+entries.length+' saved'+(fallback.has(catalogKey(song))?' (session only — storage unavailable)':'')+
 (m?' · Closest to “'+m.title+'” at '+m.score+'%'+(m.score>=88?' · Strong resemblance':'')+' — '+Object.entries(m.breakdown).map(([k,v])=>k+' '+v+'%').join(', '):''));
}
$('save16').onclick=()=>{
 const s=state.song;if(!s)return;
 const key=catalogKey(s),entries=readCatalog(s),fp=fingerprint(s);
 if(entries.some(e=>JSON.stringify(e.fp)===JSON.stringify(fp)))return showToast('Already in this band’s catalog.','info');
 entries.push({title:state.title,seed:s.seed,fp});
 try{localStorage.setItem(key,JSON.stringify(entries));fallback.delete(key);}catch{fallback.set(key,entries);}
 state.candidates=[];$('candidateDrawer').classList.add('hidden');
 displayCatalog(s);
};
$('find16').onclick=()=>{
 releasePreset();
 const spec=buildCurrentSpec(),list=readCatalog(state.song).concat({fp:fingerprint(state.song),title:state.title});
 let best=101,seed=state.seed;
 for(let i=1;i<=24;i++){
   const n=(state.seed+7919*i)>>>0,dist=nearest(composeScore(spec,n),list).score;
   if(dist<best){best=dist;seed=n;}
 }
 state.titleEdited=false;state.seed=seed;$('seedInput').value=seed;
 state.candidates=[];$('candidateDrawer').classList.add('hidden');
 generateAndRender(false);
};
let special=null,specialUrl=null,presets16=[],bankEpoch=0;
function selected16(){return $('patch16').value?presets16[Number($('patch16').value)]:null;}
const selectors={lead:'library17',chords:'routeChords',bass:'routeBass',drums:'routeDrums'};
for(const [role,control] of Object.entries(selectors)){
 const select=$(control);
 select.add(new Option('Follow palette','auto'));
 select.add(new Option('GeneralUser GS','base'));
 const groups=new Map();
 for(const [id,row] of Object.entries(specialistBanks)){
   if(!compatibleVoice(id,role))continue;
   const label=row[7]===65||row[7]===66||id==='brushKit'||id==='acousticKit'||!row[6]&&row[0]!=='Workshop'?'Recorded':'Modeled';
   if(!groups.has(label)){
     const group=document.createElement('optgroup');group.label=label;groups.set(label,group);select.append(group);
   }
   groups.get(label).append(new Option(id==='b3'?'B3 Drawbar · rotary':id==='harp'?'Hohner Special 20 · harmonica':row[3],id));
 }
}
function resetVoices(){
 Object.assign(state,soundDefaults,{leadGear:'',rhythmGear:'',technique:'auto',amp:'auto'});
 $('patch16').value='';
}
function syncSpring(rig){
 const surf=(canonicalId||state.subgenre)==='surf_rock';
 const automatic=rig ? Math.round((rig.spring||0)*100) :
   !surf||state.surfVoice==='keys'?0:state.surfVoice==='acoustic'?7:36;
 const amount=state.springSend==='manual'?state.springMix:state.springSend==='off'?0:automatic;
 for(const k of ['dwell','tankTone','springMix']){
   const value=k==='springMix'?amount:state[k];
   $(k+'Value').textContent=value+'%';
   $(k).value=value;
 }
}
function specialName(){
 return selected16()?.name||state.stemBundle?.actualPresets?.lead;
}
async function updateSound(){
 if(!state.song)return;
 clearPendingSlider();
 commitSound(soundSpec());
 syncSpring();
 await renderCurrentSongAudio();
}
for(const k of ['dwell','tankTone','springMix']){
 $(k).oninput=()=>{$(k+'Value').textContent=$(k).value+'%';};
}
$('deepDrip').onclick=()=>{
 Object.assign(state,{springSend:'manual',dwell:82,tankTone:80,springMix:48});
 $('springSend').value='manual';syncSpring();updateSound();
};
$('sf16').onchange=async()=>{
 const file=$('sf16').files[0];if(!file)return;
 const epoch=++bankEpoch,url=URL.createObjectURL(file);
 const next=createSpessaAudioEngine({bankUrl:url});
 setText('sfStatus','Reading SoundFont…');
 try{
   const {presets}=await next.initBank();
   if(epoch!==bankEpoch){next.dispose();return;}
   const choices=presets.filter(p=>!p.isGMGSDrum);
   if(!choices.length)throw Error('No melodic presets.');
   special?.cancelActiveRender();special?.dispose();special=next; if(specialUrl)URL.revokeObjectURL(specialUrl);specialUrl=url;state.library17=$('library17').value='base';presets16=choices;
   $('patch16').replaceChildren(new Option('Bundled sounds',''));
   choices.forEach((p,i)=>$('patch16').add(new Option(p.name+' · '+p.bankMSB+'/'+p.bankLSB+'/'+p.program,String(i))));
   setText('sfStatus',file.name+' · '+choices.length+' presets');changeTake();
 }catch(e){next.dispose();if(epoch===bankEpoch)setText('sfStatus','Could not load bank. '+e.message);}
 finally{if(url!==specialUrl)URL.revokeObjectURL(url);}
};
$('patch16').onchange=()=>{state.library17=$('library17').value='base';changeTake();};
const roomNotes={...rootsRooms,
 basement:'Basement tape • mono, short room spill and overloaded tape.',
 horn:'Acoustic horn • narrow mono, a resonant midrange and a short, boxy room.',
 disc:'Early tube • warm mono, low-mid bloom and a gentle compression knee.',
 mono:'Tube hi-fi • rounded bass, tape saturation and a dark chamber.',
 early:'Early stereo • instruments split left and right with opposite room returns.',
 tape:'Classic analog • centered rhythm, tape drive and a close drum room.',
 glass:'Glassy stereo • bright chorus, a long hall and gated drums.',
 war:'Loudness war • scooped mids, bus pumping and a target of −8.2 LUFS.',
 modern:'Hyper-compressed • mono sub, multiband compression, ducked space and a target of −6.55 LUFS.',
 digital:'Digital reference • original stem balance without an era chain.'
};
let previousRoom='auto';
function studioDisplay(song,rec){
 const mono=song.spec.eraMode&&(['basement','horn','disc','mono'].includes(rec)||Object.hasOwn(rootsRooms,rec));
 const width=$('stereoWidthRange');
 width.disabled=mono;
 width.title=mono?'This recording chain sums both channels to mono.':'';
 setText('stereoWidthVal',mono?'Mono recording':Math.round(state.stereoWidth*100)+'%');
 const idx=song.sections.findIndex(s=>s.spotlight);
 const info=song.sections[idx]?.spotlight;
 const when=info?(song.sections.slice(0,idx).reduce((n,s)=>n+s.gridEighths,0)+info.start8)*30/(state.performance?.tempo||song.bpm):0;
 const figure=song.sections.find(s=>s.figure)?.figure;
 $('jump17').hidden=!info;
 $('jump17').disabled=!state.stemBundle;
 $('jump17').onclick=()=>{if(state.stemBundle){startPlay(Math.max(0,when-1.5));}};
 setText('player17',[figure,info?info.role+' break at '+fmtTime(when):'',state.performance?.guitar?.technique].filter(Boolean).join(' · '));
 setText('room17',(song.spec.eraMode?roomNotes[rec]:'Original recording effects')+(state.mixedMaster?'  •  '+state.mixedMaster.metrics.lufs+' LUFS':''));
 setText('swap17',rec==='digital'?'Return to '+(previousRoom==='auto'?'year':media[previousRoom]?.[0]):'Compare with digital');
}
function setRoom(){
 if(!state.song)return;
 const s={...state.song.spec};
 for(const key of ['wear17','level17','recording','mode17'])s[key]=state[key];
 const recording=s.recording==='auto'?medium(s.year,s.mode17!=='legacy'):s.recording;
 const settings={surface:s.wear17==='on',matchLevel:s.level17==='match',eraMode:s.mode17!=='legacy'};
 commitSound({...s,...settings,targetLufs:settings.eraMode?eraTarget(recording):-14});
 if(!state.stemBundle||state.engineStatus!=='ready')return renderCurrentSongAudio();
 Object.assign(state.stemBundle,settings,{recording});
 Object.assign(state.performance.studio,settings,{recording});
 state.candidates=[];$('candidateDrawer').classList.add('hidden');
 applyCommittedMixChange();
 state.critics=evaluateCandidateCritics(state.song,state.mixedMaster,state.title);
 refreshAllViews();
}
$('swap17').onclick=()=>{
 if(state.recording==='digital')state.recording=previousRoom;
 else {previousRoom=state.recording;state.recording='digital';}
 $('recording').value=state.recording;setRoom();
};
$('surf17').onclick=()=>{
 $('patch16').value='';
 state.candidates=[];$('candidateDrawer').classList.add('hidden');
 loadRecipe({...starter17(),arrangementFlavor:'break',technique:'surf',rhythmGear:'clean_twang_guitar',level17:state.level17,rate17:state.rate17,bandId:state.bandId},false);
};
function starter17(){return {style:'surf_rock',seed:12345,year:1963,bpm:152,title:'Neon Summer • Drum break',meter:'4/4'};}

async function renderWithLead(perf,opts,seq,scoring=false){
 const ir=cabinetImpulse,signal=insertJob.signal;
 if(scoring&&perf.studio.autoDeluxe)perf={...perf,studio:{...perf.studio,autoDeluxe:false,capture:'off'}};
 if(neuralRack.bypassed){
   const old=perf.studio;
   perf={...perf,studio:{...old,bypassLeadAmp:false,
     capture:ir||state.cabCapture==='off'?'off':old.capture==='uk'?'uk':'us',
     spring:state.springSend==='off'?0:state.springSend==='manual'?old.spring:old.spring||.22}};
 }
 opts={...opts,skipResponseAmp:scoring};
 if(ir||neuralRack.rig&&!neuralRack.bypassed)opts.leadInsert=async bundle=>{
   const cabinet=perf.studio.capture;
   const external=cabinet && cabinet!=='off';
   if (scoring && neuralRack.rig&&!neuralRack.bypassed)return;
   if (neuralRack.rig && !neuralRack.bypassed && seq===renderSeq){
     bundle.stems.lead=await neuralRack.render(bundle.stems.lead,bundle.sampleRate,!!ir||external);
     if(!ir && external && seq===renderSeq)
       bundle.stems.lead=await capturedStem(bundle.stems.lead,bundle.sampleRate,'vintage-'+cabinet+'.wav',perf.studio,undefined,signal);
   }
   if (ir && seq===renderSeq) bundle.stems.lead=await applyCabinet(bundle.stems.lead,bundle.sampleRate,ir,signal);
 };
 const local=selected16();
 let bundle;
 if(local && special && !perf.tracks.lead.silent){
   const routes={...perf.routes};delete routes.lead;
   const backing={...perf,tracks:{...perf.tracks,lead:{...perf.tracks.lead,silent:true}}};
   const [base,extra]=await Promise.all([
     engine.renderPerformance(backing,{...opts,leadInsert:undefined,routes}),
     special.renderPerformance(specialistPerformance(perf,local),{...opts,routes:{}})
   ]);
   if(extra.actualPresets.lead!==local.name||!extra.stems.lead.peak)throw Error('Local lead preset unavailable.');
   base.stems.lead=extra.stems.lead;base.actualPresets.lead=extra.actualPresets.lead;
   bundle=base;
 }else bundle=await engine.renderPerformance(perf,opts);

 return bundle;
}

for(const [id,row] of sides19.entries()){
 $('song18').add(new Option((id+20)+' · '+row[0],String(id+19)));
 const choice=new Option(row[4],'cuts'+id);choice.dataset.style='garage_punk_60s';$('session18').add(choice);
}
for (const session of STUDIO_SESSIONS) $('song18').add(new Option(session.number+' · '+session.title,String(session.number-1)));
$('wrong183').onclick=()=>{
 $('patch16').value='';state.candidates=[];$('candidateDrawer').classList.add('hidden');
 loadRecipe({...sessionRecipe(4,getStyleById('garage_punk_60s')),title:'Wrong Number',bpm:139,seed:669835,session18:'keysFirst',garageCircuit:'starve',garageDepth:100,garagePart:'low',rate17:state.rate17},true);
};
$('kick182').onclick=()=>{
 const r=sessionRecipe(6,getStyleById('garage_punk_60s'));
 $('patch16').value='';state.candidates=[];$('candidateDrawer').classList.add('hidden');
 loadRecipe({...r,title:'Kick the Door',bpm:162,seed:671940,garageDepth:84,garageCircuit:'reverse',garagePart:'low',rate17:state.rate17},true);
};
$('cue18').onclick=()=>{
 const i=Number($('song18').value)||0;
 const r=i>=29?studioSessionSpec(i+1):i>=19?sideRecipe(i-19):i>=15?rawRecipe(i-15):i>=12?singleRecipe(i-12):sessionRecipe(i,getStyleById(set18[i][1]));
 $('patch16').value='';state.candidates=[];$('candidateDrawer').classList.add('hidden');
 loadRecipe({...r,tempoFeel:undefined,lockBpm:false,soundMode:i<29?'base':'auto',rate17:state.rate17},true);
};
function changeTake(){
  state.candidates=[];
  $("candidateDrawer").classList.add("hidden");
  generateAndRender(false,state.song?.spec.sectionSeeds);
}
for(const k of Object.keys(playerDefaults)){
 const input=$(k==="performanceSkill"?"performance":k);
 if(k==="takeSeed"||!input)continue;
 input.addEventListener("change",()=>{
   if(k==='routeDrums'){
     try{checkKit(input.value,state.performance?.tracks.drums);}
     catch(error){input.value=state[k];showToast(error.message,'info');return;}
   }
   state[k]=typeof playerDefaults[k]==="number"?Number(input.value):input.value.trim();
   if(k==='tightness'){
     state.performanceSkill=performanceLevel[state.tightness];
     $('performance').value=String(state.performanceSkill);
   }
   if(input.type==='number'){
     state[k]=Math.round(clamp(state[k],0,100));
     input.value=state[k];
   }
   if(k==='performanceSkill')$('tightness').value=state.tightness=tightnessFor(state.performanceSkill);
   if(k==='surfVoice'){
     state.mode='auto';state.surfChart='auto';
     state.leadGear='';state.rhythmGear='';state.amp='auto';state.technique='auto';
     state.library17='auto';state.routeChords='auto';state.soundMode='auto';state.springSend='auto';state.cabCapture='auto';

     $('patch16').value='';syncControlsFromState();return changeTake();
   }
   if(Object.hasOwn(soundDefaults,k)){
     if(k==='library17')$('patch16').value='';
     if(['dwell','tankTone','springMix'].includes(k)){
       Object.assign(state,manualSpring(state,k,input.value));
       $('springSend').value=state.springSend;
     }
     if(k==='springSend'&&state.springSend==='manual'&&!state.springMix)state.springMix=36;
     if(k==='soundMode'){
       if(genreMode)state.bpm=Math.max(state.bpm,genreTempo(canonicalId,state).min);
       syncControlsFromState();return changeTake();
     }
     return updateSound();
   }
   if(['wear17','recording','level17','mode17'].includes(k))return setRoom();
   if(k==='session18'&&state.session18!=='classic'){
     if(['trash','bounce','minorDrop','twoChord','stomp','sneer','haze','keysFirst','trade','axeFirst'].includes(state.session18))Object.assign(state,{garageCircuit:'starve',garageDepth:100,garagePart:'low'});
     state.library17='base';state.leadGear='';state.rhythmGear='';state.amp='auto';
     state.blendSubgenre='';state.mode='auto';state.structure='auto';state.meter='4/4';
     $('patch16').value='';
     if(['trash','bounce','minorDrop','twoChord'].includes(state.session18))state.recording='basement';
     const tempo={trash:158,bounce:148,minorDrop:131,twoChord:171,stomp:164,sneer:141,haze:126,keysFirst:139,trade:124,axeFirst:157,concert:106,brisk:137,wistful:89,harp:142,organ:132,sax:158,fuzz:147};
     if(/^cuts[0-9]$/.test(state.session18)){
       const {bpm,amp,garageCircuit,garagePart,garageDepth,recording,cab}=sideRecipe(+state.session18.slice(-1));
       Object.assign(state,{bpm,amp,garageCircuit,garagePart,garageDepth,recording,cab});
     }
     if(tempo[state.session18])state.bpm=tempo[state.session18];
     state.tempoFeel='manual';state.fixedRecipe=null;state.lockBpm=false;
     syncControlsFromState();return generateAndRender(false);
   }
   if(k==='technique'&&state.technique==='travis'){
     const g=state.rhythmGear||state.song?.effDNA.comp||'';
     if(!/banjo|guitar|jaguar|acoustic_plucked|muted|nylon|steel|slide|metal/.test(g))state.rhythmGear=$('rhythmGear').value='acoustic_plucked_string';
   }
   if(k==='leadGear'){state.library17=$('library17').value='auto';$('patch16').value='';}
   if(k==='rhythmGear')state.routeChords=$('routeChords').value='auto';
   changeTake();
 });
}
$("retake").addEventListener("click",()=>{state.takeSeed++;changeTake();});
document.querySelectorAll("[data-vary]").forEach(button=>button.onclick=()=>{
  const k=button.dataset.vary;
  state[k]=(state[k]||0)+1;
  state.candidates=[];
  $("candidateDrawer").classList.add("hidden");
  generateAndRender(false,state.song?.spec.sectionSeeds);
});
$("structureSelect")?.addEventListener("change", e => { state.structure = e.target.value; syncSurfScale(); generateAndRender(false); });
$("seedInput")?.addEventListener("input", e => { state.seed = (+e.target.value) || 1; state.titleEdited=false; releasePreset();generateAndRender(false); });
$("nextSeedBtn")?.addEventListener("click", () => {
  state.seed = Math.floor(Math.random() * 899999 + 100000);
  state.titleEdited = false;
  $("seedInput").value = String(state.seed);
  releasePreset();generateAndRender(false);
});

$("songTitleInput")?.addEventListener("input", e => { state.title = e.target.value || "Untitled"; state.titleEdited = true; state.suggestedIn=null; });
$("rollTitleBtn")?.addEventListener("click", () => {
  nameCurrentTake({genreId:canonicalId,primaryStyleId:state.subgenre,year:state.year});
  updateTransportUI(transportState==='playing'?player.position():pausedAtSec);
});

$("genBtn")?.addEventListener("click", () => {
  state.seed = (state.seed + 1013904223) % 999999;
  state.titleEdited = false;
  $("seedInput").value = String(state.seed);
  releasePreset();generateAndRender(false);
});
$("rerankBtn")?.addEventListener("click", () => { runFourCandidateRerank(); });
$("closeCandidateDrawerBtn")?.addEventListener("click", () => $("candidateDrawer").classList.add("hidden"));

const togglePlay = event => {

  if (transportState === "playing") pausePlay();
  else startPlay(pausedAtSec,Infinity,event?.currentTarget?.id==='mixerPlayBtn');
};
$("playBtn")?.addEventListener("click", togglePlay);
$("mixerPlayBtn")?.addEventListener("click", togglePlay);
$("stopBtn")?.addEventListener("click", stopPlay);

$("scrubberTrack")?.addEventListener("click", e => {
  if (!state.stemBundle) return;
  const r = $("scrubberTrack").getBoundingClientRect();
  const t = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1) * totalDurSec;
  pausedAtSec = t;
  if (transportState === "playing") {

    startPlay(t);
  } else {
    transportState = "paused";
    updateTransportUI(t);
    drawVisualizer(t / Math.max(1, totalDurSec));
  }
});

function displayMode(){
  if(lightDisplay.matches&&vizMode==='both')vizMode='roll';
  const label={roll:'Roll',scope:'Scope',both:'Roll + scope'}[vizMode];
  setText('vizModeBtn',label);
  $('vizModeBtn').setAttribute('aria-label','Player display, '+label+'. Change display');
}
displayMode();
lightDisplay.addEventListener?.('change',displayMode);
$('vizModeBtn').addEventListener('click',()=>{
  vizMode=vizMode==='both'?'roll':vizMode==='roll'?'scope':'both';
  displayMode();
  drawVisualizer(pausedAtSec/Math.max(1,totalDurSec));
});

const genrePicker=$('canonicalGenre');
$('genreProfileBtn').onclick = () => {
 const id=genrePicker.value;
 const range=genreTempo(id);
 const lock=state.lockBpm && state.bpm>=range.min && state.bpm<=range.max;
 const spec=createGenreSpec(id,{seed:state.seed,tightness:state.tightness,performance:state.performanceSkill,...(lock?{bpm:state.bpm,tempoFeel:'manual'}:{})});

 return loadRecipe({...spec,...(roots[id]?{mode:'auto'}:{}),...(id==='doo_wop'?{topVoice:'auto'}:{}),genreDNA:true,style:spec.primaryStyleId,seed:state.seed,rate17:state.rate17,
   level17:'match',mode17:'era',wear17:spec.surface?'on':'off'},false);
};
const refreshEditor=bindScoreEditor({
 degrees:key=>(SCALES[sectionMode(state.song.effDNA,key)]||SCALES.mixolydian).degrees,
 ready:()=>!!state.mixedMaster,
 timeline:()=>state.performance?.sectionTimeline,
 cue:index=>{
   if(transportState==="playing")return stopPlay();
   const range=state.performance?.sectionTimeline[index];
   if(range&&state.mixedMaster){startPlay(range.startSec,range.endSec);}
 },
 getSong:()=>state.song,getTitle:()=>state.title,compose:composeScore,genres:STYLE_CATALOG.map(style=>style.id),
 preflight:song=>{
   const spec=normalizeRecording(song.spec);
   if(spec.cabinetImpulse)validateImpulse(spec.cabinetImpulse);
   if(spec.neuralAmp)validateAmp(spec.neuralAmp);
   return preflightSong(song).song;
 },
 notify:message=>showToast(message,'error'),
 save:project=>{
   if(selected16())throw Error('Select a bundled SoundFont before saving a portable project.');
   downloadBytes(JSON.stringify(project),'application/json',safeSlug(state.title)+'.rnrproj');
 },
 restore:async(song,title)=>{
   clearPendingSlider();
   if(title!==undefined) {
     const spec=song.spec;
     if (spec.rate17!=null && !['22050','44100','48000'].includes(String(spec.rate17))) throw Error('Unsupported project sample rate.');
     normalizeRecording(spec);
     if (spec.cabinetImpulse) validateImpulse(spec.cabinetImpulse);
     neuralRack.restore(spec.neuralAmp);
     cabinetImportRevision++; cabinetImpulse=spec.cabinetImpulse??null;setText('cabinetName',cabinetImpulse?.name??'Built-in cabinet');
     loadBand(spec);
     genreMode=!!spec.genreDNA; canonicalId=spec.genreId??null;
     Object.assign(state,{subgenre:spec.primaryStyleId,genre:getStyleById(spec.primaryStyleId).major,seed:song.seed,title,titleEdited:true,suggestedIn:null,
       bpm:song.bpm,year:spec.year??getStyleById(spec.primaryStyleId).year,meter:song.meter,key:spec.key??'auto',mode:spec.mode??'auto',
       structure:spec.structure,energyCurve:spec.energyCurve??'arc',blendSubgenre:spec.blendStyleId??'',blendRole:spec.blendRole??'rhythm'});
     for (const k of ['melodyVariation','grooveVariation','harmonyVariation']) state[k]=spec[k]??0;
     $('promptInput').value=spec.prompt??'';
     $('patch16').value='';
     state.candidates=[]; renderCandidateDrawer(); syncControlsFromState();
   }
   state.song=song;
   state.performance=buildCurrentPerformance();
   refreshAllViews(); await renderCurrentSongAudio();
 }
});

// Exports (do NOT recompose on export; use current stems & performance)
$("exportWavBtn")?.addEventListener("click", () => {
  if (!state.stemBundle) return;
  if(mixerDebounceTimer!==null)applyCommittedMixChange();
  const mixed=state.mixedMaster;
  const wav = encodeStereoWAV(mixed.left, mixed.right, mixed.sampleRate);
  downloadBytes(wav, "audio/wav", `${safeSlug(state.title)}_${state.subgenre}_seed${state.seed}.wav`);
  showToast(`Exported ${mixed.metrics.lufs} LUFS Master WAV (${Math.round(wav.byteLength / 1024)} KB)`, "success");
});

$('cabinetFile').onchange=async event=>{
 const file=event.target.files[0]; event.target.value=''; if(!file)return;
 const revision=++cabinetImportRevision;
 try {
  const ir=await readCabinetImpulse(file,+state.rate17); if(revision!==cabinetImportRevision)return;
  cabinetImpulse=ir; setText('cabinetName',ir.name); commitSound({cabinetImpulse:ir});
  await renderCurrentSongAudio();
 }catch(e){showToast(e.message,'error');}
};
$('cabinetBypass').onclick=async()=>{
 ++cabinetImportRevision; cabinetImpulse=null; commitSound({cabinetImpulse:undefined}); setText('cabinetName','Built-in cabinet'); await renderCurrentSongAudio();
};
bindOfflineInstall();
$("exportDawBtn").onclick=()=>{
 if (!state.stemBundle||!state.performance) return;
 const zip=exportDawProject(state.song,state.performance,state.stemBundle,state.title);
 downloadBytes(zip,'application/zip',safeSlug(state.title)+'.dawproject');
};
$("exportMidiBtn")?.addEventListener("click", () => {
  if (!state.song) return;
  const perf = state.performance || buildCurrentPerformance();
  const midi = encodeSongToMIDI(perf);
  downloadBytes(midi, "audio/midi", `${safeSlug(state.title)}_${state.subgenre}_seed${state.seed}.mid`);
  showToast(`Exported 4-Track Standard MIDI (${midi.byteLength} bytes)`, "success");
});

$("exportJsonBtn")?.addEventListener("click", () => {
  if (!state.song) return;
  const perf = state.performance || buildCurrentPerformance();
  const rp = perf.resolvedPrograms;
  const payload = {
    specialistLead: specialistBanks[state.library17]||selected16()||null,
    version: APP_VERSION,
    rendererVersion: RENDERER_VERSION,
    mappingVersion: MAPPING_VERSION,
    sampleRate: state.stemBundle?.sampleRate || +state.rate17 || 48000,
    bank: state.bankInfo ? {
      id: state.bankInfo.id,
      name: state.bankInfo.name,
      version: state.bankInfo.version || "2.0.3",
      sha256: state.bankInfo.sha256
    } : null,
    resolvedPrograms: {
      lead:   { instrumentId: rp.lead.instrumentId,   bankMSB: rp.lead.bankMSB,   bankLSB: rp.lead.bankLSB,   program: rp.lead.program,   presetName: rp.lead.presetName },
      chords: { instrumentId: rp.chords.instrumentId, bankMSB: rp.chords.bankMSB, bankLSB: rp.chords.bankLSB, program: rp.chords.program, presetName: rp.chords.presetName },
      bass:   { instrumentId: rp.bass.instrumentId,   bankMSB: rp.bass.bankMSB,   bankLSB: rp.bass.bankLSB,   program: rp.bass.program,   presetName: rp.bass.presetName },
      drums:  { instrumentId: rp.drums.instrumentId,  bankMSB: rp.drums.bankMSB,  bankLSB: rp.drums.bankLSB,  program: rp.drums.program,  presetName: rp.drums.presetName, silent: rp.drums.silent }
    },
    title: state.title,
    seed: state.seed,
    musicSpec: state.song.spec,
    effDNA: state.song.effDNA,
    players:state.song.players, sections: state.song.sections
  };
  downloadBytes(JSON.stringify(payload, null, 2), "application/json", `${safeSlug(state.title)}_MusicSpec.json`);
  showToast("Exported MusicSpec & Symbolic Score JSON", "success");
});

// Mixer Master Bus (remix & crossfade seamlessly; never recompose)
$("masterVolRange")?.addEventListener("input", e => {
  state.masterVolume = (+e.target.value) / 100;
  setText("masterVolVal", `${e.target.value}%`);
  scheduleMixChange();
});
$("masterVolRange")?.addEventListener("change", () => applyCommittedMixChange());

$("stereoWidthRange")?.addEventListener("input", e => {
  state.stereoWidth = (+e.target.value) / 100;
  setText("stereoWidthVal", `${e.target.value}%`);
  scheduleMixChange();
});
$("stereoWidthRange")?.addEventListener("change", () => applyCommittedMixChange());

$("lufsNormCheck")?.addEventListener("change", e => {
  state.normalizeLufs = e.target.checked;
  applyCommittedMixChange();
});

$("resetMixerBtn")?.addEventListener("click", () => {
  Object.keys(state.instruments).forEach(k => { state.instruments[k].vol = 1; state.instruments[k].muted = false; state.instruments[k].solo = false; });
  state.masterVolume = 0.88; state.stereoWidth = 1.0;
  if ($("masterVolRange")) $("masterVolRange").value = "88";
  setText("masterVolVal", "88%");
  if ($("stereoWidthRange")) $("stereoWidthRange").value = "100";
  setText("stereoWidthVal", "100%");
  applyCommittedMixChange();
  renderMixerStrips();
});

$("saveRecipeBtn")?.addEventListener("click", () => {
  state.savedRecipes.unshift({
    title: state.title, style: state.subgenre, blend: state.blendSubgenre, blendRole: state.blendRole,
    ...buildCurrentSpec(),seed:state.seed,sectionSeeds:state.song?.spec.sectionSeeds
  });
  renderRecipes();
  showToast(`Bookmarked "${state.title}" to Saved Recipes!`, "success");
});

// ==========================================================================
// 8. TRUSTWORTHY QA RUNNERS (LIVE EXECUTION ONLY — SPESSASYNTH ONLY)
// ==========================================================================
function setQaBadge(id, text, passed) {
  const el = $(id);
  if (!el) return;
  el.textContent = text;
  el.className = passed
    ? "font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
    : "font-mono text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40";
}

$("runFftAuditBtn")?.addEventListener("click", () => {
  if (!state.mixedMaster || !state.stemBundle) {
    showToast("Wait for SpessaSynth render to complete before running FFT audit.", "info");
    return;
  }
  const m = state.mixedMaster.metrics;
  const fft = computeFFTSpectralCentroid(state.mixedMaster.left, state.mixedMaster.right, state.mixedMaster.sampleRate);
  const ok = m.passed && fft.status === "MEASURED";
  setQaBadge("qaPillar1Badge", ok ? "CURRENT_RUN · PASS" : "CURRENT_RUN · FAIL", ok);
  $("qaPillar1Stats").innerHTML = `
    <div>FFT Centroid: ${fft.centroidHz ? fft.centroidHz + " Hz" : fft.status}</div>
    <div>LUFS / Peak : ${m.lufs} / ${m.peakDbfs} dBFS</div>
    <div>Dur (Mus/Rnd): ${state.stemBundle.musicalDurationSec.toFixed(1)}s / ${state.stemBundle.durationSec.toFixed(1)}s</div>
  `;
  setText("qaMasterBadge", ok ? "CURRENT_RUN · FFT VERIFIED" : "CHECK DSP");
  setText("qaConsoleBox", `[CURRENT_RUN · PILLAR 1 FFT & MASTERING AUDIT (SpessaSynth)]\n• Track: "${state.title}" (${state.subgenre}, ${state.meter}, ${state.bpm} BPM)\n• Musical Duration: ${state.stemBundle.musicalDurationSec.toFixed(2)}s | Rendered Duration (+${state.stemBundle.releaseSec}s tail): ${state.stemBundle.durationSec.toFixed(2)}s\n• 2048-pt Hann Radix-2 FFT Centroid: ${fft.centroidHz} Hz (${fft.activeFrames} active frames)\n• Loudness: ${m.lufs} LUFS | Sample peak: ${m.peakDbfs} dBFS | DC Offset: ${m.dcOffset} | NaNs: ${m.nanCount}`);
});

$("runDistinctivenessBtn")?.addEventListener("click", async () => {
  if (pilotEngine) return;
  // No Studio status callback, job counter, preset cache or PCM references.
  const qa = pilotEngine = createSpessaAudioEngine({parallel:false});
  const button = $('runDistinctivenessBtn');
  const group=$('qaGroup');
  button.disabled=group.disabled=true;
  state.lastQaReport=null;
  setQaBadge('qaPillar2Badge','RUNNING',true);
  const ids=group.value==='cluster'?launchIds:pilotIds;
  try {
    await qa.initBank();
    const rows=[];
    for(const id of ids){
      setText('qaConsoleBox','Rendering '+(rows.length+1)+' of '+ids.length+' · '+pickerName(gameStyles.get(id)));
      rows.push((await renderStudy(qa,id,12345)).row);
    }
    const matrix=auditPairs(rows);
    const {pairs,passed}=matrix;
    const lines=['48 kHz · 2048-point FFT · 8 bars per style'];
    for(const row of rows)lines.push(row.id+' · '+row.bpm+' BPM · '+row.meter+' · '+row.lead+' · '+row.features.centroidHz.toFixed(1)+' Hz · '+row.features.attacksPerSecond.toFixed(2)+' onsets/s');
    lines.push('Pair distances · minimum 0.28. Groove, harmony and lead are independent diagnostics.');
    for(const p of pairs) lines.push(p.a+' / '+p.b+' · '+p.distance.toFixed(3)+' · Δ '+p.bpmDelta+' BPM · groove '+p.grooveDelta.toFixed(2)+' · chords '+p.chordDelta.toFixed(2)+' · '+(p.differentLead?'different leads':'same lead'));
    setQaBadge('qaPillar2Badge',passed?'CURRENT_RUN · PASS':'CURRENT_RUN · FAIL',passed);
    setText('qaPillar2Stats',pairs.length+' pairs · closest '+pairs[0].distance.toFixed(3)+' / 0.28 minimum');
    setText('qaConsoleBox',lines.join('\n'));
    state.lastQaReport={version:APP_VERSION,rendererVersion:RENDERER_VERSION,executionStatus:'CURRENT_RUN',group:group.value,pilotFingerprints:rows,...matrix};
  } catch (err) {
    setQaBadge("qaPillar2Badge", "FAIL", false);
    setText("qaConsoleBox", `[FAILED] Distinctiveness pilot failed: ${err && err.message ? err.message : err}`);
  } finally {
    qa.dispose();
    pilotEngine = null;
    group.disabled = button.disabled = false;
  }
});

$("runFaultBtn")?.addEventListener("click", () => {
  if (!state.song || !state.mixedMaster) return;
  const res = runFaultInjectionSuite(state.song, state.mixedMaster);
  setQaBadge("qaPillar3Badge", res.passed ? "CURRENT_RUN · 3/3" : "FAIL", res.passed);
  $("qaPillar3Stats").innerHTML = res.tests.map(t => `<div>${t.id.slice(0, 15).padEnd(15)}: ${t.caught ? "CAUGHT" : "MISSED"}</div>`).join("");
  setText("qaConsoleBox", `[CURRENT_RUN · 3-TEST FAULT-INJECTION VERIFICATION]\n` +
    res.tests.map(t => `• [${t.caught ? "PASS" : "FAIL"}] ${t.id} -> validator returned ${t.status} (${t.errors.join(", ")})`).join("\n"));
});

$("runExportQaBtn")?.addEventListener("click", () => {
  if (!state.song || !state.mixedMaster) return;
  const wav = encodeStereoWAV(state.mixedMaster.left, state.mixedMaster.right, state.mixedMaster.sampleRate);
  const perf = state.performance || buildCurrentPerformance();
  const midi = encodeSongToMIDI(perf);
  const wavOk = String.fromCharCode(wav[0], wav[1], wav[2], wav[3]) === "RIFF" && String.fromCharCode(wav[8], wav[9], wav[10], wav[11]) === "WAVE";
  const midiOk = String.fromCharCode(midi[0], midi[1], midi[2], midi[3]) === "MThd" && midi.byteLength > 32;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  setQaBadge("qaPillar4Badge", wavOk && midiOk ? "CURRENT_RUN · PASS" : "FAIL", wavOk && midiOk);
  $("qaPillar4Stats").innerHTML = `
    <div>WAV RIFF/WAVE: ${wavOk ? "VALID" : "FAIL"}</div>
    <div>MIDI MThd    : ${midiOk ? "VALID" : "FAIL"}</div>
    <div>Physical iOS : ${isIOS ? "CURRENT_RUN" : "NOT_RUN"}</div>
  `;
  setText("qaConsoleBox", `[CURRENT_RUN · EXPORT & DEVICE EVIDENCE]\n• WAV Header : ${wavOk ? "RIFF/WAVE Valid" : "Invalid"} (${Math.round(wav.byteLength / 1024)} KB)\n• MIDI Header: ${midiOk ? "MThd Format-1 Valid" : "Invalid"} (${midi.byteLength} bytes)\n• Physical iOS Device: ${isIOS ? "CURRENT_RUN (iOS detected)" : "NOT_RUN (Desktop browser session)"}`);
});

$("exportQaReportBtn")?.addEventListener("click", () => {
  const rep = state.lastQaReport || { version: APP_VERSION, rendererVersion: RENDERER_VERSION, executionStatus: "NOT_RUN", note: "Run a QA pillar first to capture live measurements." };
  downloadBytes(JSON.stringify(rep, null, 2), "application/json", `rock_n_rolla_qa_report.json`);
});

window.addEventListener("resize", () => drawVisualizer(pausedAtSec / Math.max(1, totalDurSec)));
window.addEventListener("beforeunload", () => { clearPendingSlider(); special?.dispose();pilotEngine?.dispose(); stopPlay(); engine.dispose(); });

// Expose clean runtime API for game integration & automated acceptance testing
window.RockNRollaEngine = {
  fingerprint,nearest,medium,resolveGenreId,genreTempo,tempoBands,tempoChoice,createGenreSpec,composeGenreSong,
  version: APP_VERSION,
  rendererVersion: RENDERER_VERSION,
  mappingVersion: MAPPING_VERSION,
  createSpessaAudioEngine,
  composeFullSong,
  regenerateSingleSection,
  buildPerformance,
  encodeSongToMIDI,
  mixAndMasterStems,
  encodeStereoWAV
};
window.RNR_WORKSHOP = {
  state,
  engine,
  getTransportState: () => ({transportState,pausedAtSec,totalDurSec,path:player.path}),
  generateAndRender,
  renderCurrentSongAudio,
  runFourCandidateRerank,
  selectCandidate,
  startPlay,
  pausePlay,
  stopPlay,
  applyCommittedMixChange
};

const refreshFeedback=bindFeedback({
  getSong:()=>state.song, getTitle:()=>state.title,
  getTime:()=>transportState==='playing'?player.position():pausedAtSec,
  getPlayback:()=>({path:player.path,rate:state.mixedMaster?.sampleRate})
});
$('feedbackPlay').onclick=togglePlay;
$('songTitleInput').addEventListener('input',refreshFeedback);
$('rollTitleBtn').addEventListener('click',refreshFeedback);
// Boot App
populateDropdowns();
renderRecipes();
syncControlsFromState();
setText("qaConsoleBox", "[ROCK N ROLLA v"+APP_VERSION+" · SPESSASYNTH / GENERALUSER GS · TRUSTWORTHY QA ENGINE READY]\nAll verification pillars start as NOT_RUN. Click any button above to run live FFT, distinctiveness, fault-injection, or export checks.");
generateAndRender(false);
