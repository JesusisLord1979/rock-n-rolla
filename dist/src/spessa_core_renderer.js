// Rock N Rolla Song Workshop v0.12.0 — Core SpessaSynth Offline 4-Stem Renderer
// Shared identically between Browser Web Worker (src/spessa_worker.js) and Node verification tests.
// SpessaSynth (spessasynth_core) + GeneralUser GS SF2 is the SOLE instrument engine.

import {
  SoundBankLoader,
  SpessaSynthProcessor,
  SpessaSynthSequencer,
  BasicMIDI
} from "spessasynth_core";
import {patchTrack,selectSpecialist} from './banks.js';
import { encodeSingleTrackMIDI } from "./midi.js";
import { applyRoomDSP } from "./dsp.js";
import { MAPPING_VERSION } from "./instrument_map.js";

import {RENDERER_VERSION,DEFAULT_SAMPLE_RATE,DEFAULT_RELEASE_SEC} from './constants.js';
export {RENDERER_VERSION,DEFAULT_SAMPLE_RATE,DEFAULT_RELEASE_SEC};
const BLOCK_SIZE = 128;

export function parseSoundBankFromBuffer(arrayBuffer) {
  if (!arrayBuffer || arrayBuffer.byteLength < 64) {
    throw new Error("SoundFont file is empty or too small to be a valid SF2 bank.");
  }
  const magic = String.fromCharCode(...new Uint8Array(arrayBuffer, 0, 4));
  if (magic !== "RIFF") {
    throw new Error(`Invalid SoundFont header "${magic}" (expected RIFF/SF2).`);
  }
  const bank = SoundBankLoader.fromArrayBuffer(arrayBuffer);
  if (!bank || !Array.isArray(bank.presets) || bank.presets.length === 0) {
    throw new Error("Parsed SoundFont contains zero presets.");
  }
  const presets = bank.presets.map(p => ({
    name: p.name,
    program: p.program,
    bankMSB: p.bankMSB,
    bankLSB: p.bankLSB,
    isGMGSDrum: Boolean(p.isGMGSDrum)
  }));
  return {
    bank,
    presets,
    bankInfo: {
      name: bank.soundBankInfo?.name || "GeneralUser GS",
      presetCount: presets.length
    }
  };
}

/**
 * Render a single isolated track through a fresh SpessaSynthProcessor + SpessaSynthSequencer.
 */
async function renderSingleTrack(bank, midiBytes, channel, totalSamples, sampleRate, isCanceled, progress) {
  const synth = new SpessaSynthProcessor(sampleRate, {
    effectsEnabled: false,
    eventsEnabled: false
  });
  synth.soundBankManager.addSoundBank(bank, "main");
  await synth.ready;

  const parsedMidi = BasicMIDI.fromArrayBuffer(
    midiBytes.buffer.slice(midiBytes.byteOffset, midiBytes.byteOffset + midiBytes.byteLength)
  );
  const seq = new SpessaSynthSequencer(synth);
  seq.loopCount = 0;
  seq.skipToFirstNoteOn = false;
  seq.loadNewSongList([parsedMidi]);
  seq.play();

  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  let filled = 0;
  let blocks = 0;
  let deadline = globalThis.performance.now() + 10;
  while (filled < totalSamples) {
    // Posted cancels are tasks, not microtasks. Run a short CPU slice, then
    // let the worker service its message queue before touching another block.
    if (isCanceled && (blocks & 15) === 0) {
      if (isCanceled()) return null;
      if (globalThis.performance.now() >= deadline) {
        if (progress) Object.assign(progress, { channel, filled, totalSamples });
        // A posted task avoids Chromium's nested timer clamp on long renders.
        if (globalThis.scheduler?.postTask) await globalThis.scheduler.postTask(() => {});
        else await new Promise(resolve => setTimeout(resolve, 0));
        if (isCanceled()) return null;
        deadline = globalThis.performance.now() + 10;
      }
    }
    seq.processTick();
    const blockSize = Math.min(BLOCK_SIZE, totalSamples - filled);
    synth.process(left, right, filled, blockSize);
    filled += blockSize;
    blocks++;
  }

  const ch = synth.midiChannels[channel];
  const actualPresetName = ch?.preset?.name || null;

  let peak = 0;
  for (let i = 0; i < totalSamples; i++) {
    const l = left[i], r = right[i];
    if (!Number.isFinite(l) || !Number.isFinite(r)) {
      throw new Error(`Non-finite PCM sample generated on channel ${channel} at frame ${i}.`);
    }
    const aL = Math.abs(l), aR = Math.abs(r);
    if (aL > peak) peak = aL;
    if (aR > peak) peak = aR;
  }

  return { left, right, peak: Number(peak.toFixed(4)), actualPresetName };
}

/**
 * Render all four aligned stereo stems (lead, chords, bass, drums) from a canonical performance.
 */
export async function renderPerformanceCore(bank, performance, options = {}) {
  if (!bank) throw new Error("SpessaSynth SoundFont bank is not loaded.");
  if (!performance || !performance.tracks) throw new Error("Invalid performance object.");

  const t0 = typeof performance !== "undefined" && typeof globalThis.performance !== "undefined"
    ? globalThis.performance.now()
    : Date.now();

  const sr = options.sampleRate || DEFAULT_SAMPLE_RATE;
  const releaseSec = typeof options.releaseSec === "number" ? options.releaseSec : DEFAULT_RELEASE_SEC;
  const isCanceled = typeof options.isCanceled === "function" ? options.isCanceled : null;

  const musicalDurationSec = (performance.endTick / performance.ppq) * (60 / performance.tempo);
  const totalSamples = Math.max(2048, Math.ceil((musicalDurationSec + releaseSec) * sr));

  const trackKeys = options.roles ?? ["lead", "chords", "bass", "drums"];
  const stems = {};
  const actualPresets = {};

  for (const key of trackKeys) {
    if (isCanceled && isCanceled()) return null;
    const tr = performance.tracks[key];
    if (!tr || tr.silent) {
      stems[key] = {
        left: new Float32Array(totalSamples),
        right: new Float32Array(totalSamples),
        peak: 0
      };
      actualPresets[key] = tr?.patch?.presetName || "SILENT";
      continue;
    }

    const route=options.routes?.[key];
    let current=bank, source=performance, expected;
    if(route){
      const loaded=await options.loadSpecialist(route);
      if(isCanceled && isCanceled())return null;
      const choice=selectSpecialist(loaded.presets,route.id);
      expected=choice.name;
      current=loaded.bank;
      const updated=patchTrack(tr,choice,route.id,key);
      source={...performance,tracks:{...performance.tracks,[key]:updated}};
    }
    const singleMidi = encodeSingleTrackMIDI(source, key);
    const rendered = await renderSingleTrack(current, singleMidi, tr.channel, totalSamples, sr, isCanceled, options.progress);
    if(!rendered)return null;
    if(route && (rendered.actualPresetName!==expected || !rendered.peak))
      throw Error('Invalid or silent '+key+' preset in '+route.bankId+': expected '+expected+', received '+rendered.actualPresetName);


    stems[key] = {
      left: rendered.left,
      right: rendered.right,
      peak: rendered.peak
    };
    actualPresets[key] = rendered.actualPresetName || tr.patch.presetName;
  }

  if (isCanceled && isCanceled()) return null;

  // Retain applyRoomDSP once on lead and chords where appropriate
  if (performance.room && performance.room !== "none") {
    for (const key of ["lead", "chords"]) {
      if (!stems[key]) continue;
      applyRoomDSP(stems[key].left, stems[key].right, sr, performance.room);
      let pk = 0;
      const L = stems[key].left, R = stems[key].right;
      for (let i = 0; i < totalSamples; i++) {
        const aL = Math.abs(L[i]), aR = Math.abs(R[i]);
        if (aL > pk) pk = aL;
        if (aR > pk) pk = aR;
      }
      stems[key].peak = Number(pk.toFixed(4));
    }
  }

  // Never report a successful render for silence on an active song
  const hasAnyNotes = trackKeys.some(k => !performance.tracks[k].silent && performance.tracks[k].noteCount > 0);
  const maxPeak = Math.max(...trackKeys.map(key => stems[key].peak));
  if (hasAnyNotes && maxPeak <= 1e-5) {
    throw new Error("SpessaSynth render produced unexpected silence on an active song.");
  }

  const elapsed = (typeof globalThis.performance !== "undefined" ? globalThis.performance.now() : Date.now()) - t0;

  return {
    rendererVersion: RENDERER_VERSION,
    mappingVersion: MAPPING_VERSION,
    sampleRate: sr,
    length: totalSamples,
    durationSec: totalSamples / sr,
    musicalDurationSec: performance.musicalDurationSec ?? musicalDurationSec,
    legacyMeter: !!performance.studio?.legacyMeter,
    releaseSec,
    renderTimeMs: Number(elapsed.toFixed(1)),
    sectionTimeline: performance.sectionTimeline,
    actualPresets,
    stems
  };
}
