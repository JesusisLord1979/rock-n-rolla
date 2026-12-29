// Rock N Rolla Song Workshop v0.12.0 — Multitrack & Single-Track Standard MIDI Encoder
// Encodes directly from buildPerformance() output so MIDI export and SpessaSynth rendering
// always consume the exact same scheduled events.

import { buildPerformance } from "./performance.js";

function writeVLQ(arr, val) {
  let v = Math.max(0, Math.round(val));
  const bytes = [v & 0x7f];
  while ((v >>= 7) > 0) bytes.push((v & 0x7f) | 0x80);
  for (let i = bytes.length - 1; i >= 0; i--) arr.push(bytes[i]);
}

function eventToMidiBytes(ev) {
  switch (ev.type) {
    case "cc":
      return [0xb0 | (ev.channel & 0x0f), ev.controller & 0x7f, ev.value & 0x7f];
    case "program":
      return [0xc0 | (ev.channel & 0x0f), ev.program & 0x7f];
    case "noteOn":
      return [0x90 | (ev.channel & 0x0f), ev.pitch & 0x7f, ev.velocity & 0x7f];
    case "noteOff":
      return [0x80 | (ev.channel & 0x0f), ev.pitch & 0x7f, ev.velocity & 0x7f];
    case "pitchBend": {
      const v = Math.max(0, Math.min(16383, Math.round(ev.value)));
      return [0xe0 | (ev.channel & 0x0f), v & 0x7f, (v >> 7) & 0x7f];
    }
    case "meta":
      return ev.bytes;
    default:
      return null;
  }
}

function makeTrackNameMeta(name) {
  const ascii = Array.from(String(name || "Track")).map(c => c.charCodeAt(0) & 0x7f);
  return { tick: 0, order: 0, type: "meta", bytes: [0xff, 0x03, ascii.length, ...ascii] };
}

function makeTempoAndMeterEvents(perf) {
  const usPerQuarter = Math.round(60000000 / perf.tempo);
  return [
    {
      tick: 0,
      order: 0,
      type: "meta",
      bytes: [0xff, 0x51, 0x03, (usPerQuarter >> 16) & 0xff, (usPerQuarter >> 8) & 0xff, usPerQuarter & 0xff]
    },
    {
      tick: 0,
      order: 1,
      type: "meta",
      bytes: [0xff, 0x58, 0x04, perf.meterNum & 0xff, perf.meterDenPow & 0xff, perf.beatUnit===3?36:24, 8]
    }
  ];
}

function buildTrackChunk(events, endTick) {
  const sorted = events.slice().sort((a, b) => a.tick - b.tick || a.order - b.order);
  const data = [];
  let lastTick = 0;

  for (const ev of sorted) {
    const bytes = eventToMidiBytes(ev);
    if (!bytes) continue;
    const tick = Math.max(lastTick, Math.round(ev.tick));
    writeVLQ(data, tick - lastTick);
    lastTick = tick;
    for (let i = 0; i < bytes.length; i++) data.push(bytes[i]);
  }

  const finalTick = Math.max(lastTick, Math.round(endTick || 0));
  writeVLQ(data, finalTick - lastTick);
  data.push(0xff, 0x2f, 0x00); // End of Track at full endTick (preserves trailing silence)

  const chunk = new Uint8Array(8 + data.length);
  chunk[0] = 0x4d; chunk[1] = 0x54; chunk[2] = 0x72; chunk[3] = 0x6b; // "MTrk"
  const dv = new DataView(chunk.buffer);
  dv.setUint32(4, data.length, false);
  chunk.set(data, 8);
  return chunk;
}

function assembleMidiFile(chunks, ppq, format = 1) {
  const header = new Uint8Array(14);
  header[0] = 0x4d; header[1] = 0x54; header[2] = 0x68; header[3] = 0x64; // "MThd"
  const hdv = new DataView(header.buffer);
  hdv.setUint32(4, 6, false);
  hdv.setUint16(8, format, false);
  hdv.setUint16(10, chunks.length, false);
  hdv.setUint16(12, ppq, false);

  const totalLen = header.length + chunks.reduce((a, t) => a + t.length, 0);
  const midi = new Uint8Array(totalLen);
  midi.set(header, 0);
  let pos = header.length;
  for (const t of chunks) {
    midi.set(t, pos);
    pos += t.length;
  }
  return midi;
}

/**
 * Encode an isolated single-track MIDI file for SpessaSynth per-stem offline rendering.
 * Retains the track's channel (including channel 9 for drums), tempo, meter, absolute timing, and full endTick.
 */
export function encodeSingleTrackMIDI(performance, trackKey) {
  const tr = performance.tracks[trackKey];
  if (!tr) throw new Error(`Unknown trackKey: ${trackKey}`);
  const tempoMeter = makeTempoAndMeterEvents(performance);
  const nameMeta = makeTrackNameMeta(tr.name);
  const chunk = buildTrackChunk([nameMeta, ...tempoMeter, ...tr.events], performance.endTick);
  return assembleMidiFile([chunk], performance.ppq, 0);
}

/**
 * Encode a 4-track Format-1 Standard MIDI File from a performance (or song).
 */
export function encodeSongToMIDI(performanceOrSong) {
  const perf = performanceOrSong && performanceOrSong.tracks && performanceOrSong.ppq
    ? performanceOrSong
    : buildPerformance(performanceOrSong);

  const tempoMeter = makeTempoAndMeterEvents(perf);
  const trackOrder = ["lead", "chords", "bass", "drums"];
  const chunks = trackOrder.map((key, idx) => {
    const tr = perf.tracks[key];
    const baseEvents = [makeTrackNameMeta(tr.name)];
    if (idx === 0) baseEvents.push(...tempoMeter);
    return buildTrackChunk([...baseEvents, ...tr.events], perf.endTick);
  });

  return assembleMidiFile(chunks, perf.ppq, 1);
}
