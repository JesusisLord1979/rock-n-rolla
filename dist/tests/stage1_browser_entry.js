import {
  SoundBankLoader,
  SpessaSynthProcessor,
  SpessaSynthSequencer,
  BasicMIDI,
  MIDIBuilder
} from 'spessasynth_core';

function writeVarLen(arr, val) {
  let buf = val & 0x7f;
  while ((val >>= 7) > 0) {
    buf <<= 8;
    buf |= (val & 0x7f) | 0x80;
  }
  while (true) {
    arr.push(buf & 0xff);
    if (buf & 0x80) buf >>= 8;
    else break;
  }
}

function buildFourBarMidi({ channel, program, notes, bpm = 120, ppq = 960, isDrum = false }) {
  const events = [];
  const usPerQuarter = Math.round(60000000 / bpm);
  events.push({ tick: 0, order: 0, bytes: [0xff, 0x51, 0x03, (usPerQuarter >> 16) & 0xff, (usPerQuarter >> 8) & 0xff, usPerQuarter & 0xff] });
  events.push({ tick: 0, order: 1, bytes: [0xff, 0x58, 0x04, 4, 2, 24, 8] });
  // Bank select MSB=0, LSB=0, Program Change
  events.push({ tick: 0, order: 2, bytes: [0xb0 | channel, 0x00, 0x00] });
  events.push({ tick: 0, order: 3, bytes: [0xb0 | channel, 0x20, 0x00] });
  events.push({ tick: 0, order: 4, bytes: [0xc0 | channel, program & 0x7f] });
  events.push({ tick: 0, order: 5, bytes: [0xb0 | channel, 0x07, 100] });

  for (const n of notes) {
    events.push({ tick: n.startTick, order: 10, bytes: [0x90 | channel, n.pitch & 0x7f, n.vel & 0x7f] });
    events.push({ tick: n.endTick, order: 9, bytes: [0x80 | channel, n.pitch & 0x7f, 0] });
  }
  const endTick = ppq * 16; // 4 bars of 4/4
  events.push({ tick: endTick, order: 99, bytes: [0xff, 0x2f, 0x00] });

  events.sort((a, b) => a.tick - b.tick || a.order - b.order);

  const track = [];
  let prev = 0;
  for (const e of events) {
    writeVarLen(track, Math.max(0, e.tick - prev));
    prev = e.tick;
    for (const b of e.bytes) track.push(b);
  }

  const header = [
    0x4d, 0x54, 0x68, 0x64,
    0, 0, 0, 6,
    0, 0, // format 0
    0, 1, // 1 track
    (ppq >> 8) & 0xff, ppq & 0xff
  ];
  const trkHdr = [
    0x4d, 0x54, 0x72, 0x6b,
    (track.length >> 24) & 0xff,
    (track.length >> 16) & 0xff,
    (track.length >> 8) & 0xff,
    track.length & 0xff
  ];
  return new Uint8Array([...header, ...trkHdr, ...track]);
}

function encodeWav(left, right, sampleRate) {
  const n = left.length;
  const buf = new ArrayBuffer(44 + n * 4);
  const v = new DataView(buf);
  const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
  writeStr(0, 'RIFF');
  v.setUint32(4, 36 + n * 4, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 2, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * 4, true);
  v.setUint16(32, 4, true);
  v.setUint16(34, 16, true);
  writeStr(36, 'data');
  v.setUint32(40, n * 4, true);
  let p = 44;
  for (let i = 0; i < n; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    v.setInt16(p, Math.round(l * 32767), true); p += 2;
    v.setInt16(p, Math.round(r * 32767), true); p += 2;
  }
  return new Uint8Array(buf);
}

function analyzeAudio(left, right, sampleRate, musicalDurationSec) {
  let peak = 0;
  let sumSq = 0;
  let nonFinite = 0;
  for (let i = 0; i < left.length; i++) {
    const l = left[i], r = right[i];
    if (!Number.isFinite(l) || !Number.isFinite(r)) { nonFinite++; continue; }
    const a = Math.max(Math.abs(l), Math.abs(r));
    if (a > peak) peak = a;
    sumSq += 0.5 * (l * l + r * r);
  }
  const rms = Math.sqrt(sumSq / Math.max(1, left.length));
  // Check last 0.25s of release tail for decay toward silence
  const tailStart = Math.max(0, left.length - Math.floor(sampleRate * 0.25));
  let tailPeak = 0;
  for (let i = tailStart; i < left.length; i++) {
    tailPeak = Math.max(tailPeak, Math.abs(left[i]), Math.abs(right[i]));
  }
  // Rough zero-crossing rate as a spectral proxy
  let zc = 0;
  for (let i = 1; i < Math.min(left.length, Math.floor(musicalDurationSec * sampleRate)); i++) {
    if ((left[i - 1] >= 0 && left[i] < 0) || (left[i - 1] < 0 && left[i] >= 0)) zc++;
  }
  const zcrHz = zc / (2 * musicalDurationSec);
  return { peak, rms, nonFinite, tailPeak, zcrHz, length: left.length };
}

window.runStage1Proof = async function runStage1Proof() {
  const sampleRate = 22050;
  const ppq = 960;
  const bpm = 120;
  const musicalDurationSec = (16 * 60) / bpm; // 8.0s for 4 bars at 120 BPM
  const releaseSec = 2.0;
  const totalSamples = Math.ceil((musicalDurationSec + releaseSec) * sampleRate);

  const t0 = performance.now();
  const resp = await fetch('/assets/soundfonts/GeneralUser-GS.sf2');
  if (!resp.ok) throw new Error('Failed to fetch SF2: ' + resp.status);
  const sf2Buf = await resp.arrayBuffer();
  const bank = SoundBankLoader.fromArrayBuffer(sf2Buf);
  const loadMs = performance.now() - t0;

  const melodicNotes = [
    { startTick: 0, endTick: 880, pitch: 60, vel: 100 },
    { startTick: 960, endTick: 1840, pitch: 64, vel: 95 },
    { startTick: 1920, endTick: 2800, pitch: 67, vel: 100 },
    { startTick: 2880, endTick: 3760, pitch: 72, vel: 105 },
    { startTick: 3840, endTick: 5600, pitch: 67, vel: 95 },
    { startTick: 5760, endTick: 7500, pitch: 64, vel: 95 },
    { startTick: 7680, endTick: 11200, pitch: 60, vel: 100 }
  ];
  const bassNotes = melodicNotes.map(n => ({ ...n, pitch: n.pitch - 24 }));
  const drumNotes = [];
  for (let bar = 0; bar < 4; bar++) {
    const base = bar * ppq * 4;
    drumNotes.push({ startTick: base, endTick: base + 240, pitch: 36, vel: 110 });
    drumNotes.push({ startTick: base + ppq, endTick: base + ppq + 240, pitch: 38, vel: 105 });
    drumNotes.push({ startTick: base + ppq * 2, endTick: base + ppq * 2 + 240, pitch: 36, vel: 110 });
    drumNotes.push({ startTick: base + ppq * 3, endTick: base + ppq * 3 + 240, pitch: 38, vel: 105 });
    for (let e = 0; e < 8; e++) {
      drumNotes.push({ startTick: base + e * 480, endTick: base + e * 480 + 180, pitch: 42, vel: 85 });
    }
  }

  const cases = [
    { id: 'clean_guitar', channel: 0, program: 27, notes: melodicNotes, isDrum: false },
    { id: 'rock_organ', channel: 1, program: 18, notes: melodicNotes, isDrum: false },
    { id: 'finger_bass', channel: 2, program: 33, notes: bassNotes, isDrum: false },
    { id: 'standard_drums', channel: 9, program: 0, notes: drumNotes, isDrum: true }
  ];

  const results = {};
  const buffers = {};

  for (const c of cases) {
    const synth = new SpessaSynthProcessor(sampleRate, { effectsEnabled: false, eventsEnabled: false });
    synth.soundBankManager.addSoundBank(bank, 'main');
    await synth.ready;

    const midiBytes = buildFourBarMidi({ ...c, bpm, ppq });
    const parsedMidi = BasicMIDI.fromArrayBuffer(midiBytes.buffer);
    const seq = new SpessaSynthSequencer(synth);
    seq.loopCount = 0;
    seq.skipToFirstNoteOn = false;
    seq.loadNewSongList([parsedMidi]);
    seq.play();

    const left = new Float32Array(totalSamples);
    const right = new Float32Array(totalSamples);
    let filled = 0;
    while (filled < totalSamples) {
      seq.processTick();
      const block = Math.min(128, totalSamples - filled);
      synth.process(left, right, filled, block);
      filled += block;
    }

    const ch = synth.midiChannels[c.channel];
    const presetName = ch?.preset?.name || 'UNKNOWN';
    const stats = analyzeAudio(left, right, sampleRate, musicalDurationSec);
    results[c.id] = { presetName, ...stats };
    buffers[c.id] = { left, right };
  }

  // Verify clean_guitar and rock_organ are audibly different (normalized cross-difference)
  let diffSq = 0;
  const gL = buffers.clean_guitar.left, oL = buffers.rock_organ.left;
  for (let i = 0; i < gL.length; i++) {
    const d = gL[i] - oL[i];
    diffSq += d * d;
  }
  const guitarVsOrganRmsDiff = Math.sqrt(diffSq / gL.length);

  // Mix all 4 and encode WAV
  const mixL = new Float32Array(totalSamples);
  const mixR = new Float32Array(totalSamples);
  for (const k of Object.keys(buffers)) {
    for (let i = 0; i < totalSamples; i++) {
      mixL[i] += buffers[k].left[i] * 0.4;
      mixR[i] += buffers[k].right[i] * 0.4;
    }
  }
  const wavBytes = encodeWav(mixL, mixR, sampleRate);
  const wavHeader = String.fromCharCode(...wavBytes.slice(0, 4)) + '/' + String.fromCharCode(...wavBytes.slice(8, 12));

  return {
    bankName: bank.soundBankInfo?.name,
    sf2Bytes: sf2Buf.byteLength,
    loadMs: Math.round(loadMs),
    results,
    guitarVsOrganRmsDiff,
    wavBytesLength: wavBytes.length,
    wavHeader
  };
};
