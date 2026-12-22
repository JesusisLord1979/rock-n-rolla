import {specialistBanks,bankPath,specialistPerformance} from "./banks.js";
export {specialistBanks,bankPath,specialistPerformance};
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

  let worker = null;
  let status = "idle"; // idle | loading | rendering | ready | failed
  let lastError = null;
  let bankInfo = null;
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
    worker?.terminate();
    worker = null;
    bankInfo = null;
    availablePresets = null;
    initPromise = null;
    rejectBankInit?.(reason);
    rejectBankInit = null;
  }

  function spawnWorker() {
    const next = new Worker(workerUrl);
    worker = next;
    next.onerror = event => {
      if (next !== worker) return;
      const error = new Error(event.message || "SpessaSynth worker crashed.");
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
          const active = (manifest.banks || []).find(b => b.id === manifest.activeBankId);
          if (!active || !active.path) throw new Error("SoundFont manifest does not define an active bank path.");
          bankMeta = active;
        }
        const rawBankUrl = overrideBankUrl || bankMeta.path;
        const resolvedBankUrl = (typeof location !== "undefined" && location.href) ? new URL(rawBankUrl, location.href).href : rawBankUrl;
        if (epoch !== bankEpoch) throw Object.assign(new Error("Obsolete SoundFont load"), {code:"RENDER_CANCELED"});
        const w = spawnWorker();
        const jobId = ++jobCounter;

        const result = await new Promise((resolve, reject) => {
          rejectBankInit = reject;
          const onMsg = (ev) => {
            const d = ev.data || {};
            if (d.jobId !== jobId) return;
            w.removeEventListener("message", onMsg);
            if (d.type === "init_ok") resolve(d);
            else reject(new Error(d.error || "Worker init failed."));
          };
          w.addEventListener("message", onMsg);
          w.postMessage({
            type: "init",
            jobId,
            bankUrl: resolvedBankUrl,
            bankId: bankMeta.id,
            bankSha256: bankMeta.sha256
          });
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
      closeWorker(err);
      setStatus("idle");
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

    const jobId = ++jobCounter;
    setStatus("rendering", null);

    return new Promise((resolve, reject) => {
      activeRender = { jobId, resolve, reject };
      const w = worker;

      const onMsg = (ev) => {
        const d = ev.data || {};
        if (d.jobId !== jobId) return;
        w.removeEventListener("message", onMsg);
        if (!activeRender || activeRender.jobId !== jobId) {
          // Stale completion ignored
          return;
        }
        activeRender = null;
        if (d.type === "render_ok") {
          setStatus("ready", null);
          resolve({
            ...processRig(d.bundle,perf),
            performance: perf,
            bankInfo
          });
        } else if (d.type === "render_canceled") {
          const err = new Error("Render canceled");
          err.code = "RENDER_CANCELED";
          reject(err);
        } else {
          const msg = d.error || "SpessaSynth render failed.";
          setStatus("failed", msg);
          reject(new Error(msg));
        }
      };

      w.addEventListener("message", onMsg);
      w.postMessage({
        type: "render",
        jobId,
        performance: perf,
        options: {
          terminateOnCancel: true,
          sampleRate: options.sampleRate || DEFAULT_SAMPLE_RATE,
          releaseSec: typeof options.releaseSec === "number" ? options.releaseSec : DEFAULT_RELEASE_SEC
        }
      });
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

export { GENRE_CATALOG, ARCHETYPE_PROFILES, getGenreProfile, createGenreSpec, composeGenreSong } from './genres/catalog_361.js';
export { editNote, NoteHistory, openProject, saveProject } from './project/song.ts';
export { STUDIO_SESSIONS, studioSessionSpec } from './genres/sessions.js';
export { exportDawProject } from './project/dawproject.js';
export { applyCabinet, validateImpulse } from './project/cabinet.ts';
