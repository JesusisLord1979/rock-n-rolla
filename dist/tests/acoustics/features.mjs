// Each genre accumulates statistics over independent, seeded performances.
// Release tails count for clipping/loudness but not for the musical feature window.
import { fftRadix2 } from '../../src/dsp.js';

const windowSize = 2048;
const hann = Float64Array.from({ length: windowSize }, (_, i) =>
  0.5 - 0.5 * Math.cos(2 * Math.PI * i / (windowSize - 1)));

export function accumulator() {
  return {
    duration: 0, attacks: 0, intervals: new Map(), pitchClass: Array(12).fill(0),
    power: [0, 0, 0], frequencyMoment: 0, drumEnergy: 0, melodicEnergy: 0
  };
}

export function countEnt(counts) {
  const total = counts.reduce((a, b) => a + b, 0);
  return counts.reduce((sum, n) => n ? sum - n / total * Math.log2(n / total) : sum, 0);
}

export function addScore(acc, perf) {
  const times = new Set();
  for (const [role, track] of Object.entries(perf.tracks)) {
    if (track.silent) continue;
    for (const e of track.events) {
      if (e.type !== 'noteOn' || e.velocity <= 0) continue;
      times.add(e.tick);
      if (role !== 'drums') acc.pitchClass[e.pitch % 12]++;
    }
  }
  const ticks = [...times].sort((a, b) => a - b);
  const secPerTick = 60 / (perf.tempo * perf.ppq);
  acc.attacks += ticks.length;
  acc.duration += perf.musicalDurationSec;
  // 10 ms bins, absolute time. Simultaneous attacks count once.
  for (let i = 1; i < ticks.length; i++) {
    const bin = Math.floor((ticks[i] - ticks[i - 1]) * secPerTick * 100);
    acc.intervals.set(bin, (acc.intervals.get(bin) || 0) + 1);
  }
}

export function pcmHealth({ left, right }) {
  if (!left.length || left.length !== right.length) throw Error('Missing or unaligned stereo PCM');
  let peak = 0, clips = 0;
  for (const channel of [left, right]) {
    for (let i = 0; i < channel.length; i++) {
      const v = Math.abs(channel[i]);
      if (!Number.isFinite(v)) throw Error('Non-finite PCM at frame ' + i);
      if (v >= 1) clips++;
      if (v > peak) peak = v;
    }
  }
  return { peak, clips };
}

export function addSpectrum(acc, master, frames) {
  const step = windowSize / 2;
  const re = new Float64Array(windowSize), im = new Float64Array(windowSize);
  // Separate stereo FFTs preserve energy when the two channels have opposite polarity.
  for (const ch of [master.left, master.right]) {
    for (let offset = 0; offset + windowSize <= frames; offset += step) {
      for (let i = 0; i < windowSize; i++) re[i] = ch[offset + i] * hann[i];
      im.fill(0);
      fftRadix2(re, im);
      for (let k = 1; k <= step; k++) {
        const hz = k * master.sampleRate / windowSize;
        const power = re[k] ** 2 + im[k] ** 2;
        acc.frequencyMoment += hz * power;
        acc.power[hz < 250 ? 0 : hz < 2500 ? 1 : 2] += power;
      }
    }
  }
}

export function addStemEnergy(acc, stems, frames) {
  // Measure drums in isolation and compare with the coherent dry melodic submix.
  // Signed channel summation captures the actual combined RMS of the melodic bus.
  const melodic = Object.entries(stems).filter(([role]) => role !== 'drums').map(([, s]) => s);
  for (const channel of ['left', 'right']) {
    const drum = stems.drums[channel];
    const mel = melodic.map(stem => stem[channel]);
    for (let i = 0; i < frames; i++) {
      let v = 0;
      for (const track of mel) v += track[i];
      acc.melodicEnergy += v * v;
      acc.drumEnergy += drum[i] * drum[i];
    }
  }
}

export function summarize(acc) {
  const totalPower = acc.power.reduce((a, b) => a + b, 0);
  if (!(totalPower > 0 && acc.duration > 0 && acc.melodicEnergy > 0)) {
    throw Error('Silence or insufficient material for acoustic analysis');
  }
  return {
    centroidHz: acc.frequencyMoment / totalPower,
    low: acc.power[0] / totalPower, mid: acc.power[1] / totalPower, high: acc.power[2] / totalPower,
    attacksPerSecond: acc.attacks / acc.duration, ioiEntropy: countEnt([...acc.intervals.values()]),
    pitchClassEntropy: countEnt(acc.pitchClass), drumMelodicRms: Math.sqrt(acc.drumEnergy / acc.melodicEnergy)
  };
}

const groups = [
  ['centroidHz', 'low', 'mid', 'high'], ['attacksPerSecond', 'ioiEntropy'],
  ['pitchClassEntropy'], ['drumMelodicRms']
];

export function distanceMatrix(rows, minimum = 0.28) {
  if (rows.length < 2 || new Set(rows.map(row => row.id)).size !== rows.length) {
    throw Error('The matrix needs at least two unique genres');
  }
  const normalization = {};
  for (const key of groups.flat()) {
    const v = rows.map(row => row.features[key]);
    if (v.some(x => !Number.isFinite(x))) throw Error('Missing feature ' + key);
    const mean = v.reduce((a, b) => a + b, 0) / v.length;
    const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length);
    normalization[key] = { mean, sd };
  }
  const pairs = [];
  for (let i = 1; i < rows.length; i++) {
    for (const a of rows.slice(0, i)) {
      const b = rows[i];
      // RMS within each multi-component axis gives all four axes equal weight.
      const axes = groups.map(keys => Math.sqrt(keys.reduce((sum, key) => {
        const sd = normalization[key].sd;
        return sum + (sd ? ((a.features[key] - b.features[key]) / sd) ** 2 : 0);
      }, 0) / keys.length));
      const distance = Math.hypot(...axes);
      pairs.push({ a: a.id, b: b.id, distance, axes, pass: distance >= minimum });
    }
  }
  pairs.sort((a, b) => a.distance - b.distance);
  return { minimum, groups, normalization, pairs };
}
