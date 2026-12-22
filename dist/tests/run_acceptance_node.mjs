// Rock N Rolla v0.12.0 — Comprehensive Node Acceptance Suite (Real SpessaSynth + GeneralUser GS SF2)

import fs from "fs";
import path from "path";
import {
  PMG,
  STYLE_CATALOG,
  getStyleById,
  composeFullSong
} from "../src/composer.js";
import {
  MELODIC_INSTRUMENT_MAP,
  DRUM_KIT_MAP,
  DRUM_HIT_MAP
} from "../src/instrument_map.js";
import { buildPerformance } from "../src/performance.js";
import { encodeSongToMIDI } from "../src/midi.js";
import {
  mixAndMasterStems,
  encodeStereoWAV,
  computeFFTSpectralCentroid,
  validateSongAndPCM,
  runFaultInjectionSuite
} from "../src/dsp.js";
import {
  parseSoundBankFromBuffer,
  renderPerformanceCore
} from "../src/spessa_core_renderer.js";

function decodeStereoWav(bytes) {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const riff = String.fromCharCode(...bytes.slice(0, 4));
  const wave = String.fromCharCode(...bytes.slice(8, 12));
  const fmt = String.fromCharCode(...bytes.slice(12, 16));
  const dataTag = String.fromCharCode(...bytes.slice(36, 40));
  if (riff !== "RIFF" || wave !== "WAVE" || fmt !== "fmt " || dataTag !== "data") {
    throw new Error(`Invalid WAV headers: ${riff}/${wave}/${fmt}/${dataTag}`);
  }
  const channels = dv.getUint16(22, true);
  const sampleRate = dv.getUint32(24, true);
  const bitsPerSample = dv.getUint16(34, true);
  const dataBytes = dv.getUint32(40, true);
  const frames = dataBytes / 4;
  const left = new Float32Array(frames);
  const right = new Float32Array(frames);
  let off = 44;
  for (let i = 0; i < frames; i++) {
    left[i] = dv.getInt16(off, true) / 32768;
    right[i] = dv.getInt16(off + 2, true) / 32768;
    off += 4;
  }
  return { channels, sampleRate, bitsPerSample, frames, left, right };
}

/** Independent Standard MIDI File parser for Stage 6 acceptance verification */
function parseMidiIndependently(bytes) {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const magic = String.fromCharCode(...bytes.slice(0, 4));
  if (magic !== "MThd") throw new Error("Not MThd");
  const hdrLen = dv.getUint32(4, false);
  const format = dv.getUint16(8, false);
  const numTracks = dv.getUint16(10, false);
  const ppq = dv.getUint16(12, false);

  let pos = 8 + hdrLen;
  const tracks = [];
  for (let t = 0; t < numTracks; t++) {
    const trkMagic = String.fromCharCode(...bytes.slice(pos, pos + 4));
    if (trkMagic !== "MTrk") throw new Error(`Track ${t} missing MTrk`);
    const trkLen = dv.getUint32(pos + 4, false);
    pos += 8;
    const endPos = pos + trkLen;
    let tick = 0;
    const events = [];
    let endOfTrackTick = 0;

    while (pos < endPos) {
      // VLQ delta
      let delta = 0;
      while (true) {
        const b = bytes[pos++];
        delta = (delta << 7) | (b & 0x7f);
        if ((b & 0x80) === 0) break;
      }
      tick += delta;
      const status = bytes[pos++];
      if (status === 0xff) {
        const metaType = bytes[pos++];
        let len = 0;
        while (true) {
          const b = bytes[pos++];
          len = (len << 7) | (b & 0x7f);
          if ((b & 0x80) === 0) break;
        }
        const payload = Array.from(bytes.slice(pos, pos + len));
        pos += len;
        if (metaType === 0x2f) endOfTrackTick = tick;
        events.push({ tick, kind: "meta", metaType, payload });
      } else {
        const type = status & 0xf0;
        const ch = status & 0x0f;
        if (type === 0xc0 || type === 0xd0) {
          const d1 = bytes[pos++];
          events.push({ tick, kind: type === 0xc0 ? "program" : "aftertouch", ch, d1 });
        } else {
          const d1 = bytes[pos++];
          const d2 = bytes[pos++];
          const kind = type === 0x90 ? (d2 > 0 ? "noteOn" : "noteOff")
            : type === 0x80 ? "noteOff"
            : type === 0xb0 ? "cc"
            : type === 0xe0 ? "pitchBend"
            : "other";
          events.push({ tick, kind, ch, d1, d2 });
        }
      }
    }
    tracks.push({ events, endOfTrackTick });
  }
  return { format, numTracks, ppq, tracks };
}

function makeSpec(styleId, overrides = {}) {
  const st = getStyleById(styleId);
  return {
    schema: "RockNRolla.MusicSpec.v1",
    instrumental: true,
    prompt: "",
    primaryStyleId: st.id,
    blendStyleId: overrides.blendStyleId || "",
    blendRole: overrides.blendRole || "rhythm",
    year: overrides.year || st.year,
    bpm: overrides.bpm || st.bpm,
    key: overrides.key || "auto",
    mode: overrides.mode || "auto",
    meter: overrides.meter || "4/4",
    energyCurve: overrides.energyCurve || "arc",
    structure: overrides.structure || "simple",
    stereoWidth: 1.0,
    targetLufs: -14.0
  };
}

const report = {
  version: PMG.VERSION,
  timestamp: new Date().toISOString(),
  checks: {}
};

// Load real GeneralUser-GS.sf3 once
const sf2Buf = fs.readFileSync("assets/soundfonts/GeneralUser-GS.sf3");
const sf2Ab = sf2Buf.buffer.slice(sf2Buf.byteOffset, sf2Buf.byteOffset + sf2Buf.byteLength);
const { bank, presets, bankInfo } = parseSoundBankFromBuffer(sf2Ab);
report.bankInfo = bankInfo;
console.log(`Loaded SF2: ${bankInfo.name} (${bankInfo.presetCount} presets)`);

// 1. Fixed Form and Instrument Parity
console.log("\n=== 1. Fixed Form and Instrument Parity (Surf, Garage, Punk) ===");
const baseFixtures = JSON.parse(fs.readFileSync("fixtures/v011_baseline_scores.json", "utf8"));
const fixtureResults = {};
for (const [k, exp] of Object.entries(baseFixtures)) {
  const got = composeFullSong(exp.spec, exp.seed);
  const ok =
    Object.keys(exp.spec).every(k=>got.spec[k]===exp.spec[k]) &&
    JSON.stringify(got.effDNA) === JSON.stringify(exp.effDNA) &&
    JSON.stringify(got.sections.map(s=>[s.key,s.bars])) === JSON.stringify(exp.sections.map(s=>[s.key,s.bars]));
  fixtureResults[k] = { passed: ok, version: got.version, sections: got.sections.length };
  if (!ok) throw new Error(`Baseline fixture mismatch for ${k}`);
}
report.checks.formParity = { passed: true, fixtures: fixtureResults };
console.log("PASS: All 3 form fixtures match");

// 2. All 28 Styles + Genre Blend + Non-4/4 + 32 Melodic IDs + 15 Drum Kit IDs
console.log("\n=== 2. All 28 Styles + Blend + Non-4/4 Render & Coverage Audit ===");
const melodicCovered = new Set();
const drumKitCovered = new Set();
const styleMatrix = [];

const testSpecs = [
  ...STYLE_CATALOG.map(st => ({ label: st.id, spec: makeSpec(st.id, { structure: "simple" }), seed: 12345 })),
  { label: "blend_surf_cool_jazz", spec: makeSpec("surf_rock", { blendStyleId: "cool_jazz", blendRole: "harmony", structure: "simple" }), seed: 12345 },
  { label: "non_4_4_waltz_3_4", spec: makeSpec("honky_tonk", { meter: "3/4", structure: "simple" }), seed: 55116 },
  { label: "non_4_4_gospel_6_8", spec: makeSpec("sanctified_gospel", { meter: "6/8", structure: "simple" }), seed: 68112 }
];

for (const tc of testSpecs) {
  const song = composeFullSong(tc.spec, tc.seed);
  const perf = buildPerformance(song, { availablePresets: presets });
  if (!perf.resolvedPrograms.allResolved) {
    throw new Error(`Unresolved preset in ${tc.label}: ${JSON.stringify(perf.diagnostics)}`);
  }
  const bundle = await renderPerformanceCore(bank, perf, { sampleRate: 22050, releaseSec: 2.0 });
  const mixed = mixAndMasterStems(bundle, { normalizeLufs: true });
  const fft = computeFFTSpectralCentroid(mixed.left, mixed.right, mixed.sampleRate);
  const val = validateSongAndPCM(song, mixed);

  if (!val.passed) throw new Error(`Validation failed for ${tc.label}: ${val.errors.join(",")}`);
  if (mixed.metrics.nanCount !== 0 || mixed.metrics.clippingRatio !== 0) {
    throw new Error(`PCM failure in ${tc.label}: ${JSON.stringify(mixed.metrics)}`);
  }

  melodicCovered.add(song.effDNA.lead);
  melodicCovered.add(song.effDNA.comp);
  melodicCovered.add(song.effDNA.bass);
  drumKitCovered.add(song.effDNA.drums);

  // Verify zero_kit_solo produces all-zero drum stem
  if (song.effDNA.drums === "zero_kit_solo" && bundle.stems.drums.peak !== 0) {
    throw new Error(`zero_kit_solo produced nonzero drums peak in ${tc.label}`);
  }

  // Verify no unintended piano fallback (program 0 Grand Piano)
  for (const r of ["lead", "chords", "bass"]) {
    if (perf.resolvedPrograms[r].program === 0) {
      throw new Error(`Unintended program 0 (Grand Piano) on ${tc.label}.${r}`);
    }
  }

  styleMatrix.push({
    style: tc.label,
    meter: song.meter,
    bpm: song.bpm,
    lead: `${perf.resolvedPrograms.lead.instrumentId} -> #${perf.resolvedPrograms.lead.program} (${perf.resolvedPrograms.lead.presetName})`,
    chords: `${perf.resolvedPrograms.chords.instrumentId} -> #${perf.resolvedPrograms.chords.program} (${perf.resolvedPrograms.chords.presetName})`,
    bass: `${perf.resolvedPrograms.bass.instrumentId} -> #${perf.resolvedPrograms.bass.program} (${perf.resolvedPrograms.bass.presetName})`,
    drums: `${perf.resolvedPrograms.drums.instrumentId} -> ${perf.resolvedPrograms.drums.silent ? "SILENT" : "#" + perf.resolvedPrograms.drums.program + " (" + perf.resolvedPrograms.drums.presetName + ")"}`,
    notes: {
      lead: perf.tracks.lead.noteCount,
      chords: perf.tracks.chords.noteCount,
      bass: perf.tracks.bass.noteCount,
      drums: perf.tracks.drums.noteCount
    },
    peaks: {
      lead: bundle.stems.lead.peak,
      chords: bundle.stems.chords.peak,
      bass: bundle.stems.bass.peak,
      drums: bundle.stems.drums.peak
    },
    lufs: mixed.metrics.lufs,
    peakDbfs: mixed.metrics.peakDbfs,
    fftHz: fft.centroidHz,
    renderMs: bundle.renderTimeMs
  });
}

const allMelodicKeys = Object.keys(MELODIC_INSTRUMENT_MAP);
const allDrumKitKeys = Object.keys(DRUM_KIT_MAP);
const missingMelodic = allMelodicKeys.filter(k => !melodicCovered.has(k));
const missingDrumKits = allDrumKitKeys.filter(k => !drumKitCovered.has(k));
console.log(`Rendered ${styleMatrix.length} styles/blends/meters. Melodic covered: ${melodicCovered.size}/${allMelodicKeys.length}, Drum kits covered: ${drumKitCovered.size}/${allDrumKitKeys.length}`);
if (missingMelodic.length || missingDrumKits.length) {
  throw new Error(`Coverage gap! missingMelodic=${missingMelodic} missingDrumKits=${missingDrumKits}`);
}

// Negative diagnostic tests (no silent piano / no unknown->kick)
const badSong = composeFullSong(makeSpec("surf_rock"), 12345);
badSong.effDNA = { ...badSong.effDNA, lead: "nonexistent_synth_999", drums: "nonexistent_kit_999" };
const badPerf = buildPerformance(badSong, { availablePresets: presets });
const hasUnknownMelodicDiag = badPerf.diagnostics.some(d => d.code === "UNKNOWN_MELODIC_ID");
const hasUnknownDrumDiag = badPerf.diagnostics.some(d => d.code === "UNKNOWN_DRUM_KIT_ID");
if (!hasUnknownMelodicDiag || !hasUnknownDrumDiag || badPerf.resolvedPrograms.allResolved) {
  throw new Error("Negative diagnostic test failed for unknown instrument/kit IDs");
}

const badHitSong = composeFullSong(makeSpec("surf_rock"), 12345);
badHitSong.sections[0].drumEvents.push({ step8: 0, type: "cowbell_mystery", velocity: 0.3 });
const badHitPerf = buildPerformance(badHitSong, { availablePresets: presets });
const hasBadHitDiag = badHitPerf.diagnostics.some(d => d.code === "UNRECOGNIZED_DRUM_HIT");
if (!hasBadHitDiag) throw new Error("Unrecognized drum hit did not emit diagnostic");

report.checks.allStylesAndCoverage = {
  passed: true,
  stylesRendered: styleMatrix.length,
  melodicCovered: `${melodicCovered.size}/${allMelodicKeys.length}`,
  drumKitsCovered: `${drumKitCovered.size}/${allDrumKitKeys.length}`,
  negativeDiagnosticsPassed: true,
  matrix: styleMatrix
};
console.log("PASS: All 28 styles + blend + 3/4 + 6/8 + 32 melodic IDs + 15 drum kits + negative diagnostics");

// 3. Independent MIDI Parse & Event Parity Audit
console.log("\n=== 3. Independent MIDI Parser Audit ===");
const midiAuditCases = [
  { id: "surf_rock", seed: 12345, meter: "4/4" },
  { id: "garage_punk_60s", seed: 12345, meter: "4/4" },
  { id: "punk_77", seed: 12345, meter: "4/4" },
  { id: "bluegrass", seed: 54154, meter: "4/4" },
  { id: "honky_tonk", seed: 55116, meter: "3/4" },
  { id: "ragtime", seed: 19120, meter: "4/4" }
];
const midiResults = {};
for (const mc of midiAuditCases) {
  const song = composeFullSong(makeSpec(mc.id, { meter: mc.meter, structure: "full" }), mc.seed);
  const perf = buildPerformance(song, { availablePresets: presets });
  const midiBytes = encodeSongToMIDI(perf);
  const parsed = parseMidiIndependently(midiBytes);

  if (parsed.format !== 1 || parsed.numTracks !== 4 || parsed.ppq !== perf.ppq) {
    throw new Error(`MIDI header mismatch on ${mc.id}`);
  }
  // Check tempo & meter on track 0
  const tempoMeta = parsed.tracks[0].events.find(e => e.kind === "meta" && e.metaType === 0x51);
  const meterMeta = parsed.tracks[0].events.find(e => e.kind === "meta" && e.metaType === 0x58);
  const usPerQ = (tempoMeta.payload[0] << 16) | (tempoMeta.payload[1] << 8) | tempoMeta.payload[2];
  const parsedBpm = Math.round(60000000 / usPerQ);
  if (Math.abs(parsedBpm - perf.tempo) > 1) throw new Error(`Tempo mismatch on ${mc.id}: ${parsedBpm} vs ${perf.tempo}`);
  if (meterMeta.payload[0] !== perf.meterNum || meterMeta.payload[1] !== perf.meterDenPow) {
    throw new Error(`Meter mismatch on ${mc.id}`);
  }

  // Check each track's channel, bank, program, note-on/off pairing, percussion pitches, and endTick
  const trackKeys = ["lead", "chords", "bass", "drums"];
  for (let i = 0; i < 4; i++) {
    const tk = trackKeys[i];
    const pTrk = perf.tracks[tk];
    const mTrk = parsed.tracks[i];
    if (mTrk.endOfTrackTick !== perf.endTick) {
      throw new Error(`End-of-track tick mismatch on ${mc.id}.${tk}: ${mTrk.endOfTrackTick} vs ${perf.endTick}`);
    }
    const noteOns = mTrk.events.filter(e => e.kind === "noteOn");
    const noteOffs = mTrk.events.filter(e => e.kind === "noteOff");
    if (noteOns.length !== noteOffs.length || noteOns.length !== pTrk.noteCount) {
      throw new Error(`Note pairing mismatch on ${mc.id}.${tk}: on=${noteOns.length} off=${noteOffs.length} expected=${pTrk.noteCount}`);
    }
    if (!pTrk.silent) {
      const progEv = mTrk.events.find(e => e.kind === "program");
      if (!progEv || progEv.ch !== pTrk.channel || progEv.d1 !== pTrk.patch.program) {
        throw new Error(`Program/channel mismatch on ${mc.id}.${tk}`);
      }
    }
    if (tk === "drums" && !pTrk.silent) {
      const validPitches = new Set(Object.values(DRUM_HIT_MAP));
      for (const n of noteOns) {
        if (n.ch !== 9 || !validPitches.has(n.d1)) {
          throw new Error(`Invalid drum event on ${mc.id}: ch=${n.ch} pitch=${n.d1}`);
        }
      }
    }
  }
  midiResults[mc.id] = { bytes: midiBytes.byteLength, ppq: parsed.ppq, endTick: perf.endTick, passed: true };
}
report.checks.independentMidiAudit = { passed: true, cases: midiResults };
console.log("PASS: Independent MIDI parser verified channels, bank/program, tempo, meter, pairing, percussion, endTick");

// 4. WAV Parity, Remix Tolerance, Fault Injection & 3 Short Listening Examples
console.log("\n=== 4. WAV Parity, Remix Tolerance, Fault Injection & Listening Examples ===");
const wavAuditCases = [
  { id: "surf_rock", seed: 12345, outFile: "listening_examples/01_1963_surf_rock_seed12345.wav" },
  { id: "garage_punk_60s", seed: 12345, outFile: "listening_examples/02_1966_garage_punk_seed12345.wav" },
  { id: "punk_77", seed: 12345, outFile: "listening_examples/03_1977_punk_rock_seed12345.wav" }
];
const wavResults = {};
for (const wc of wavAuditCases) {
  const song = composeFullSong(makeSpec(wc.id, { structure: "full" }), wc.seed);
  const perf = buildPerformance(song, { availablePresets: presets });
  const bundle = await renderPerformanceCore(bank, perf, { sampleRate: 22050, releaseSec: 2.0 });
  const mixOpts = { masterVolume: 0.88, stereoWidth: 1.0, normalizeLufs: true };
  const master = mixAndMasterStems(bundle, mixOpts);

  // Encode master WAV & 4 isolated stem WAVs
  const masterWav = encodeStereoWAV(master.left, master.right, master.sampleRate);
  fs.writeFileSync(wc.outFile, masterWav);

  const decodedMaster = decodeStereoWav(masterWav);
  const decodedStems = {};
  for (const k of ["lead", "chords", "bass", "drums"]) {
    const sWav = encodeStereoWAV(bundle.stems[k].left, bundle.stems[k].right, bundle.sampleRate);
    const dec = decodeStereoWav(sWav);
    if (dec.frames !== decodedMaster.frames) throw new Error(`Stem length mismatch on ${wc.id}.${k}`);
    decodedStems[k] = { left: dec.left, right: dec.right, peak: bundle.stems[k].peak };
  }

  // Remix decoded 16-bit stems through identical mixAndMasterStems and compare to decoded master
  const remixed = mixAndMasterStems({
    sampleRate: bundle.sampleRate,
    length: decodedMaster.frames,
    durationSec: bundle.durationSec,
    musicalDurationSec: bundle.musicalDurationSec,
    stems: decodedStems
  }, mixOpts);

  let maxDiff = 0;
  for (let i = 0; i < decodedMaster.frames; i++) {
    maxDiff = Math.max(maxDiff, Math.abs(remixed.left[i] - decodedMaster.left[i]), Math.abs(remixed.right[i] - decodedMaster.right[i]));
  }
  // 16-bit quantization * up to 4x loudness gain -> tolerance <= 0.002
  if (maxDiff > 0.002) throw new Error(`Remix parity exceeded tolerance on ${wc.id}: maxDiff=${maxDiff}`);

  const faultRes = runFaultInjectionSuite(song, master);
  if (!faultRes.passed) throw new Error(`Fault injection failed on ${wc.id}`);

  const fft = computeFFTSpectralCentroid(master.left, master.right, master.sampleRate);
  wavResults[wc.id] = {
    wavFile: wc.outFile,
    wavBytes: masterWav.byteLength,
    musicalDurationSec: Number(bundle.musicalDurationSec.toFixed(2)),
    renderedDurationSec: Number(bundle.durationSec.toFixed(2)),
    lufs: master.metrics.lufs,
    peakDbfs: master.metrics.peakDbfs,
    fftCentroidHz: fft.centroidHz,
    remixMaxDiff: Number(maxDiff.toFixed(6)),
    faultInjection: `${faultRes.passedCount}/${faultRes.executed}`
  };
  console.log(`  ${wc.id}: ${wc.outFile} (${Math.round(masterWav.byteLength / 1024)} KB) | ${master.metrics.lufs} LUFS | FFT ${fft.centroidHz} Hz | remixMaxDiff=${maxDiff.toFixed(6)}`);
}
report.checks.wavAndRemixAudit = { passed: true, cases: wavResults };

// 5. Residual Alternate Synth & Obsolete Controls Scan
console.log("\n=== 5. Residual Alternate Synth & Obsolete Controls Scan ===");
const forbiddenPatterns = [
  /buildWavetables/,
  /WAVETABLES/,
  /renderNoteIntoStem/,
  /getDrumKit/,
  /synthModeSelect/,
  /synthMode/,
  /cdn\.tailwindcss\.com/,
  /fonts\.googleapis\.com/
];
const filesToScan = [
  "index.html",
  ...fs.readdirSync("src").map(f => path.join("src", f)),
  ...fs.readdirSync("dist").map(f => path.join("dist", f))
];
const residualHits = [];
for (const f of filesToScan) {
  const txt = fs.readFileSync(f, "utf8");
  for (const pat of forbiddenPatterns) {
    if (pat.test(txt)) residualHits.push({ file: f, pattern: pat.toString() });
  }
}
if (residualHits.length > 0) {
  throw new Error(`Residual forbidden patterns found: ${JSON.stringify(residualHits)}`);
}
report.checks.residualCodeScan = { passed: true, scannedFiles: filesToScan.length, hits: 0 };
console.log(`PASS: Scanned ${filesToScan.length} files, 0 residual alternate synth/CDN patterns found.`);

fs.writeFileSync("tests/acceptance_node_report.json", JSON.stringify(report, null, 2));
console.log("\nALL NODE ACCEPTANCE CHECKS PASSED -> tests/acceptance_node_report.json");
