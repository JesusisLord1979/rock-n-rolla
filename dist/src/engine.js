export {APP_VERSION} from './constants.js';
import {processRecordedRig} from './project/captures.js';
export {processRecordedRig};
export {tempoChoice,tempoBands} from './tempo.js';
import {bindRoutes,partitionRoutes,checkKit} from './routing.js';
export {planBanks,bindRoutes} from './routing.js';
import {specialistBanks,bankPath,specialistPerformance,selectSpecialist} from "./banks.js";
export {specialistBanks,bankPath,specialistPerformance,selectSpecialist};
// Rock N Rolla Song Workshop v0.12.0 — Standalone Game-Callable Audio Engine Module
// Can be called directly by Rock N Rolla game code without mounting Workshop DOM controls.
// Enforces one active render job, clean cancellation, SoundFont manifest loading, and retry.

import {processRig,medium,fretboard} from "./studio.js";
import {fingerprint,nearest} from "./catalog.js";
export {processRig,medium,fretboard,fingerprint,nearest};
import {
  PMG,
  STYLE_CATALOG,
  MAJOR_GENRES,
  SCALES,
  PC_NAMES,
  getStyleById,
  parsePromptToMusicSpec,
  resolveEffectiveDNA,
  composeFullSong,
  regenerateSingleSection
} from "./composer.js";
import { MAPPING_VERSION, resolveSongInstruments } from "./instrument_map.js";
import { buildPerformance } from "./performance.js";
import { encodeSongToMIDI } from "./midi.js";
import {
  mixAndMasterStems,
  encodeStereoWAV,
  computeFFTSpectralCentroid,
  validateSongAndPCM,
  runFaultInjectionSuite
} from "./dsp.js";
import { RENDERER_VERSION, DEFAULT_SAMPLE_RATE, DEFAULT_RELEASE_SEC } from "./constants.js";

export {
  PMG,
  STYLE_CATALOG,
  MAJOR_GENRES,
  SCALES,
  PC_NAMES,
  MAPPING_VERSION,
  RENDERER_VERSION,
  getStyleById,
  parsePromptToMusicSpec,
  resolveEffectiveDNA,
  composeFullSong,
  regenerateSingleSection,
  resolveSongInstruments,
  buildPerformance,
  encodeSongToMIDI,
  mixAndMasterStems,
  encodeStereoWAV,
  computeFFTSpectralCentroid,
  validateSongAndPCM,
  runFaultInjectionSuite
};

export function createSpessaAudioEngine(config = {}) {
  const workerUrl = config.workerUrl || "dist/spessa_worker.bundle.js";
  const manifestUrl = config.manifestUrl || "assets/soundfonts/manifest.json";
  let overrideBankUrl = config.bankUrl || null;
  const onStatusChange = typeof config.onStatusChange === "function" ? config.onStatusChange : () => {};

  // Each processor still receives one isolated MIDI file per stem. On capable
  // desktops split the four jobs over two workers. Do not duplicate a second
  // specialist bank, or pay for two decoded banks on mobile.
  const parallel = config.parallel ?? (typeof navigator !== "undefined" &&
    navigator.hardwareConcurrency >= 2 && navigator.deviceMemory >= 4 &&
    !/Android|iPad|iPhone/i.test(navigator.userAgent));
  const workers = [];
  let worker = null;
  let status = "idle"; // idle | loading | rendering | ready | failed
  let lastError = null;
  let bankInfo = null, bankRegistry = null;
  let availablePresets = null;
  let initPromise = null;
  let jobCounter = 0;
  let requestEpoch = 0;
  let bankEpoch = 0;
  let rejectBankInit = null;
  let activeRender = null; // { jobId, reject, resolve }

  function setStatus(next, err = null) {
    status = next;
    lastError = err;
    onStatusChange({ status, error: lastError, bankInfo });
  }

  function closeWorker(reason) {
    ++bankEpoch;
    for(const w of workers.splice(0)) w.terminate();
    worker = null;
    bankInfo = bankRegistry = null;
    availablePresets = null;
    initPromise = null;
    rejectBankInit?.(reason);
    rejectBankInit = null;
  }

  function spawnWorker() {
    const next = new Worker(workerUrl);
    workers.push(next);
    next.onerror = event => {
      if (!workers.includes(next)) return;
      const error = new Error(event.message || "SpessaSynth worker crashed.");
      activeRender?.cleanup();
      activeRender?.reject(error);
      activeRender = null;
      closeWorker(error);
      setStatus("failed", error.message);
    };
    return next;
  }

  async function initBank(opts = {}) {
    if (opts.forceReload || (opts.bankUrl !== undefined && opts.bankUrl !== overrideBankUrl)) {
      resetBank("RELOAD");
    }
    if (opts.bankUrl !== undefined) overrideBankUrl = opts.bankUrl;
    if (bankInfo && availablePresets && worker && status !== "failed" && !opts.forceReload) {
      return { bankInfo, presets: availablePresets };
    }
    if (initPromise && !opts.forceReload) return initPromise;

    setStatus("loading", null);
    const epoch = bankEpoch;
    initPromise = (async () => {
      try {
        let bankMeta = { id: "generaluser-gs-2.0.3", name: "GeneralUser GS", path: "assets/soundfonts/GeneralUser-GS.sf3", sha256: null };
        if (!overrideBankUrl) {
          const mResp = await fetch(manifestUrl);
          if (!mResp.ok) throw new Error(`Failed to load SoundFont manifest (${mResp.status}) from ${manifestUrl}`);
          const manifest = await mResp.json();
          if (epoch !== bankEpoch) throw Object.assign(new Error('Obsolete bank load'), {code:'RENDER_CANCELED'});
          bankRegistry=manifest;
          const bankId = config.bankId ?? manifest.activeBankId;
          const active = (manifest.banks || []).find(b => b.id === bankId);
          if (config.bankId && !active?.sha256) throw new Error("Missing registered SoundFont or checksum for " + bankId);
          if (!active || !active.path) throw new Error("SoundFont manifest does not define an active bank path.");
          bankMeta = active;
        }
        const rawBankUrl = overrideBankUrl || bankMeta.path;
        const resolvedBankUrl = (typeof location !== "undefined" && location.href) ? new URL(rawBankUrl, location.href).href : rawBankUrl;
        if (epoch !== bankEpoch) throw Object.assign(new Error("Obsolete SoundFont load"), {code:"RENDER_CANCELED"});
        const split = parallel && !config.bankId && !overrideBankUrl;
        // Fetch once. Both workers independently verify the manifest digest
        // before decoding their private copy of the compressed bank.
        let bankBytes;
        if (split) {
          const response = await fetch(resolvedBankUrl);
          if(!response.ok) throw Error("Failed to load SoundFont (" + response.status + ")");
          bankBytes = await response.arrayBuffer();
          if(epoch !== bankEpoch) throw Object.assign(new Error("Obsolete SoundFont load"), {code:"RENDER_CANCELED"});
        }
        worker = spawnWorker();
        if (split) spawnWorker();
        const jobId = ++jobCounter;
        const [result] = await new Promise((resolve, reject) => {
          rejectBankInit = reject;
          const results = [];
          for (const w of workers) {
            const onMsg = ({data}) => {
              if (data?.jobId !== jobId) return;
              w.removeEventListener("message", onMsg);
              if (data.type !== "init_ok") return reject(new Error(data.error || "Worker init failed."));
              results.push(data);
              if (results.length === workers.length) resolve(results);
            };
            w.addEventListener("message",onMsg);
            w.postMessage({type:"init", jobId, bankBytes, bankUrl:resolvedBankUrl,
              bankId:bankMeta.id, bankSha256:bankMeta.sha256});
          }
        });

        if (epoch !== bankEpoch) throw Object.assign(new Error("Obsolete SoundFont load"), {code:"RENDER_CANCELED"});
        rejectBankInit = null;
        bankInfo = { ...bankMeta, ...result.bankInfo };
        availablePresets = result.presets;
        setStatus("ready", null);
        return { bankInfo, presets: availablePresets };
      } catch (err) {
        if (epoch !== bankEpoch) throw err;
        closeWorker(err);
        initPromise = null;
        bankInfo = null;
        availablePresets = null;
        setStatus("failed", err && err.message ? err.message : String(err));
        throw err;
      }
    })();

    return initPromise;
  }

  function cancelActiveRender(reason = "RENDER_CANCELED") {
    ++requestEpoch;
    if (activeRender) {
      const ar = activeRender;
      activeRender = null;
      const err = new Error(reason);
      err.code = "RENDER_CANCELED";
      ar.controller.abort();
      ar.cleanup();
      for(const w of workers)w.postMessage({type:'cancel',jobId:ar.jobId});
      setStatus(bankInfo?'ready':'idle');
      ar.reject(err);
    }
  }

  /**
   * Render a performance (or composed song) into 4 aligned stereo stems via SpessaSynth worker.
   * Cancels any obsolete in-flight render job automatically.
   */
  async function renderPerformance(performanceOrSong, options = {}) {
    cancelActiveRender("SUPERSEDED_BY_NEWER_RENDER");
    const epoch = requestEpoch;
    await initBank();
    // Multiple submissions can share the SoundFont load on cold startup.
    if (epoch !== requestEpoch) {
      throw Object.assign(new Error("SUPERSEDED_DURING_INIT"), { code: "RENDER_CANCELED" });
    }

    const perf = performanceOrSong && performanceOrSong.tracks && performanceOrSong.ppq
      ? performanceOrSong
      : buildPerformance(performanceOrSong, { availablePresets });

    if (!perf.resolvedPrograms.allResolved) {
      const errMsgs = perf.diagnostics.filter(d => d.severity === "error").map(d => d.message).join(" ");
      setStatus("failed", errMsgs || "Unresolved instrument preset(s).");
      throw new Error(errMsgs || "Unresolved instrument preset(s).");
    }

    const entries=bindRoutes(options.routes??perf.routes,bankRegistry,globalThis.location?.href);
    checkKit(entries.drums?.id,perf.tracks.drums);
    const jobId = ++jobCounter;
    setStatus("rendering", null);

    return new Promise((resolve, reject) => {
      const listeners=new Map();
      const timer=setTimeout(()=>fail(Error('Audio render timed out. Retry to reload the SoundFonts.')),config.renderTimeoutMs??180000);
      function cleanup(){
        clearTimeout(timer);
        for(const [w,listener] of listeners)w.removeEventListener('message',listener);
        listeners.clear();
      }
      const controller=new AbortController();
      activeRender = { jobId, resolve, reject, cleanup, controller };
      const started = performance.now();
      const parts = [];
      const fail = err => {
        if (activeRender?.jobId !== jobId) return;
        cleanup();
        activeRender = null;
        controller.abort();
        closeWorker(err);
        setStatus("failed",err.message);
        reject(err);
      };
      // Co-locate every stem that needs the same specialist bank.
      const groups = workers.length===2 ? partitionRoutes(entries) : [undefined];
      for (const [i,w] of workers.entries()) {
        const onMsg = async ({data:d}) => {
          if (d?.jobId !== jobId) return;
          w.removeEventListener("message",onMsg);
          if (activeRender?.jobId !== jobId) return;
          if (d.type !== "render_ok") return fail(new Error(d.error || "SpessaSynth render failed."));
          parts[i] = d.bundle;
          if (parts.filter(Boolean).length !== groups.length) return;
          const bundle = parts[0];
          try {
            if (parts.length===2) {
              const second = parts[1];
              if(second.length!==bundle.length) throw Error("Unaligned performance stems");
              Object.assign(bundle.stems, second.stems);
              Object.assign(bundle.actualPresets, second.actualPresets);
              if(second.leadReplies)bundle.leadReplies=second.leadReplies;
              if(second.laneInserts)bundle.laneInserts={...bundle.laneInserts,...second.laneInserts};
              parts[1]=null;
              bundle.renderTimeMs = +(performance.now()-started).toFixed(1);
            }
            if(Object.values(perf.tracks).some(t=>!t.silent && t.noteCount>0) &&
               !Object.values(bundle.stems).some(s=>s.peak>1e-5)&&
               !Object.values(bundle.leadReplies||{}).some(s=>s.peak>1e-5)) throw Error("Silent render");
            bundle.routes=entries;
            const guard=()=>{if(activeRender?.jobId!==jobId) throw Object.assign(Error('Obsolete capture'),{code:'RENDER_CANCELED'});};
            await processRecordedRig(bundle,perf,config.assetBaseUrl,guard,controller.signal,options);
            guard();
            bundle.renderTimeMs=+(performance.now()-started).toFixed(1);
          } catch (error) { fail(error); return; }
          cleanup();
          activeRender = null;
          setStatus("ready");
          resolve({...bundle, performance:perf, bankInfo});
        };
        listeners.set(w,onMsg);
        w.addEventListener("message",onMsg);
        try {
          w.postMessage({type:"render", jobId, performance:perf, options:{
            isolateLead:!!perf.studio?.genreId,
            roles:groups[i], routes:entries, terminateOnCancel:false, sampleRate:options.sampleRate || DEFAULT_SAMPLE_RATE,
            releaseSec:typeof options.releaseSec==="number"?options.releaseSec:DEFAULT_RELEASE_SEC
          }});
        } catch(error) { fail(error); return; }
      }
    });
  }

  function resetBank(reason) {
    cancelActiveRender(reason);
    closeWorker(Object.assign(new Error(reason), {code:"RENDER_CANCELED"}));
  }

  function dispose() {
    resetBank("DISPOSED");
    setStatus("idle", null);
  }

  function setBankUrlOverride(url) {
    resetBank("BANK_CHANGED");
    overrideBankUrl = url;
    // Changing the source prepares a retry. Keep the diagnostic and Retry
    // control available until the next load actually starts.
    if (status !== "failed") setStatus("idle");
  }

  return {
    initBank,
    buildPerformance: (song) => buildPerformance(song, { availablePresets }),
    renderPerformance,
    encodeSongToMIDI,
    cancelActiveRender,
    dispose,
    getStatus: () => ({ status, error: lastError, bankInfo }),
    getAvailablePresets: () => availablePresets,
    setBankUrlOverride
  };
}

export { GENRE_CATALOG, ARCHETYPE_PROFILES, getGenreProfile, resolveGenreId, GENRE_ALIASES, genreTempo, createGenreSpec, composeGenreSong } from './genres/catalog_361.js';
export { editNote, NoteHistory, openProject, saveProject } from './project/song.ts';
export { STUDIO_SESSIONS, studioSessionSpec } from './genres/sessions.js';
export { exportDawProject } from './project/dawproject.js';
export { applyCabinet, validateImpulse } from './project/cabinet.ts';

export { applyNeuralAmp, attachLiveAmp, setNAMRuntime, validateAmp, ampPresets, cabinetPresets } from './project/amp.ts';
