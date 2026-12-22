import test from 'node:test';
import assert from 'node:assert/strict';
import { accumulator, addSpectrum, addScore, addStemEnergy, pcmHealth, summarize, distanceMatrix, countEnt } from './features.mjs';
import { scorePanel } from './audition.mjs';

test('Hann spectrum preserves an antiphase stereo tone and the three band fractions', () => {
  const acc = accumulator(), sampleRate = 16384;
  const left = Float32Array.from({ length: 8192 }, (_, i) => Math.sin(2 * Math.PI * 1024 * i / sampleRate));
  const right = left.map(x => -x);
  addSpectrum(acc, { left, right, sampleRate }, left.length);
  assert.ok(acc.power[1] > 1e8 * (acc.power[0] + acc.power[2]));
  assert.ok(Math.abs(acc.frequencyMoment / acc.power.reduce((a, b) => a + b) - 1024) < 0.001);
});

test('coincident notes share an onset while percussion is excluded from pitch entropy', () => {
  const acc = accumulator();
  const notes = (...notes) => ({ events: notes.map(([tick, pitch]) => ({ tick, pitch, velocity: 110, type: 'noteOn' })) });
  addScore(acc, { tempo: 120, ppq: 1000, musicalDurationSec: 1, tracks: {
    lead: notes([0, 60], [200, 61], [600, 62]), chords: notes([0, 72]), drums: notes([600, 36]) } });
  assert.equal(acc.attacks, 3);
  assert.equal(countEnt([...acc.intervals.values()]), 1);
  assert.equal(countEnt(acc.pitchClass), 1.5);
  assert.equal(acc.pitchClass.reduce((a, b) => a + b), 4);
});

test('ratio uses isolated stereo stems and coherent melodic summation', () => {
  const acc = accumulator(), constant = x => ({ left: [x, x], right: [x, x] });
  addStemEnergy(acc, { lead: constant(1), bass: constant(-.5), chords: constant(.5), drums: constant(.25) }, 2);
  assert.equal(Math.sqrt(acc.drumEnergy / acc.melodicEnergy), .25);
  assert.deepEqual(pcmHealth(constant(1)), { peak: 1, clips: 4 });
  assert.throws(() => pcmHealth(constant(Infinity)), /Non-finite/);
  assert.throws(() => summarize(acc), /Silence/);
});

test('all pairs, including nearest-neighbor failures, survive invariant feature columns', () => {
  const f = { centroidHz: 400, low: .5, mid: .4, high: .1, attacksPerSecond: 4,
    ioiEntropy: 1, pitchClassEntropy: 2, drumMelodicRms: .5 };
  const result = distanceMatrix([{ id: 'a', features: f }, { id: 'b', features: { ...f } },
    { id: 'c', features: { ...f, ioiEntropy: 2 } }]);
  assert.equal(result.pairs.length, 3);
  assert.equal(result.pairs[0].distance, 0);
  assert.equal(result.pairs[0].pass, false);
  assert.ok(result.pairs[1].distance > 0.28);
});

test('panel scoring requires five complete, different sessions with valid answers', () => {
  const sessions = Array.from({ length: 5 }, (_, i) => ({ id: String(i), trials: [
    { id: 't1', options: ['Jazz', 'Blues'], answer: 'Jazz' }, { id: 't2', options: ['Reggae', 'Ska'], answer: 'Ska' }
  ] }));
  const key = { id: 'fixture', sessions };
  const answers = sessions.map(s => ({ panel: key.id, session: s.id, answers: { t1: 'Jazz', t2: 'Ska' } }));
  assert.equal(scorePanel(key, answers.slice(1)).passed, false);
  assert.throws(() => scorePanel(key, [answers[0], answers[0]]), /duplicate/);
  assert.equal(scorePanel(key, answers).passed, true);
  answers[0].answers.t1 = 'Blues';
  answers[1].answers.t2 = 'Reggae';
  assert.equal(scorePanel(key, answers).passed, false);
});
