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
import {rotaryCabinet} from './project/rotary.js';
import {renderLanes} from './routing.js';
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
async function renderSingleTrack(bank, midiBytes, channel, totalSamples, sampleRate, isCanceled, progress, mixInto) {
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

  // Extra lanes use one scratch block rather than allocating another
  // full-length stereo song per response or hand-percussion layer.
  const left = new Float32Array(mixInto ? BLOCK_SIZE : totalSamples);
  const right = new Float32Array(left.length);
  let layerPeak=0;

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
    if(mixInto){
      left.fill(0);right.fill(0);
      synth.process(left,right,0,blockSize);
      for(let j=0;j<blockSize;j++){
        layerPeak=Math.max(layerPeak,Math.abs(left[j]),Math.abs(right[j]));
        mixInto.left[filled+j]+=left[j];
        mixInto.right[filled+j]+=right[j];
      }
    }else synth.process(left, right, filled, blockSize);
    filled += blockSize;
    blocks++;
  }

  const ch = synth.midiChannels[channel];
  const actualPresetName = ch?.preset?.name || null;

  if(mixInto)return {peak:layerPeak,actualPresetName};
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

    const lanes=renderLanes(key,tr,options.routes?.[key]);
    let stem=null;
    for(const lane of lanes){
      if(!lane.track.events.some(e=>e.type==='noteOn'&&e.velocity>0))continue;
      const part=lane.key;
      const route=options.routes?.[part];
      if(isCanceled && isCanceled())return null;
      let current=bank, track=lane.track, expected;
      if(route){
        const loaded=await options.loadSpecialist(route);
        if(isCanceled && isCanceled())return null;
        const choice=selectSpecialist(loaded.presets,route.id);
        expected=choice.name;
        current=loaded.bank;
        track=patchTrack(track,choice,route.id,key);
      }else if(part==='percussion'){
        track=patchTrack(track,track.patch,null,key);
        expected=track.patch.presetName;
      }else if(performance.studio?.genreId&&performance.routes?.[part]&&!tr.localOverride){
        throw Error('Missing specialist routing for '+part);
      }
      const source={...performance,tracks:{[key]:track}};
      const singleMidi=encodeSingleTrackMIDI(source,key);
      const rendered=await renderSingleTrack(current,singleMidi,track.channel,totalSamples,sr,isCanceled,options.progress,stem);
      if(!rendered)return null;
      if(expected&&(rendered.actualPresetName!==expected||!rendered.peak))
        throw Error('Invalid or silent '+part+' preset in '+(route?.bankId||'GM')+': expected '+expected+', received '+rendered.actualPresetName);
      // Process the drawbar keyboard before mixing in any answering horns.
      if(route?.id==='b3')rotaryCabinet(rendered,sr,part==='lead');
      if(!stem)stem={left:rendered.left,right:rendered.right,peak:rendered.peak};
      actualPresets[part]=rendered.actualPresetName||track.patch.presetName;
    }
    if(!stem)throw Error('Active '+key+' stem contains no notes.');
    if(lanes.length>1){
      let peak=0;
      for(let i=0;i<totalSamples;i++)peak=Math.max(peak,Math.abs(stem.left[i]),Math.abs(stem.right[i]));
      if(!Number.isFinite(peak))throw Error('Non-finite samples in layered '+key+' stem.');
      stem.peak=Number(peak.toFixed(4));
      actualPresets[key]??=actualPresets[lanes.find(l=>actualPresets[l.key]).key];
    }
    stems[key]=stem;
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
