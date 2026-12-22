// Compare the standalone game export and bundled audio worker with Chromium captures.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import * as game from '../dist/rnr_engine.esm.js';

const fixtures = new URL('./fixtures/v019_baseline/', import.meta.url);
const appRoot = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('manifest.json', fixtures)));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const fileData = name => readFile(new URL(name, fixtures));
const baseBank = 'assets/soundfonts/GeneralUser-GS.sf3';

// Use the same message protocol as the deployed worker, reading the bank from disk.
globalThis.self = globalThis;
globalThis.fetch = async path => new Response(await readFile(new URL(path, appRoot)));
let reply;
globalThis.postMessage = message => { reply = message; };
await import('../dist/spessa_worker.bundle.js');
let jobId = 0;
async function request(type, payload) {
  reply = undefined;
  await self.onmessage({ data: { type, jobId: ++jobId, ...payload } });
  assert.equal(reply?.type, `${type}_ok`, reply?.error || `${type} failed`);
  return reply;
}

const selected = process.argv.slice(2);
for (const id of selected.length ? selected : Object.keys(manifest.sessions)) {
  const expected = manifest.sessions[id];
  assert.ok(expected, `Unknown fixture ${id}`);
  const bytes = gunzipSync(await fileData(`${id}.json.gz`));
  assert.equal(hash(bytes), expected.score_sha256, `${id} score archive`);
  assert.equal(hash(await fileData(`${id}.flac`)), expected.flac_sha256, `${id} audio archive`);
  const score = JSON.parse(bytes);
  const song = game.composeFullSong(score.spec, expected.seed);
  assert.equal(hash(JSON.stringify(song)), expected.score_sha256, `${id} score`);
  const { presets } = await request('init', { bankUrl: baseBank });
  const performance = game.buildPerformance(song, { availablePresets: presets });
  assert.ok(performance.resolvedPrograms.allResolved, `${id} missing preset`);
  const options = { sampleRate: expected.rate, releaseSec: 3.2 };
  const render = async part => game.processRig((await request('render', { performance: part, options })).bundle, part);
  const bundle = await render(performance);
  const bank = score.spec.library17;
  if (game.specialistBanks[bank] && performance.tracks.lead.noteCount) {
    const { presets: specialist } = await request('init', { bankUrl: game.bankPath(bank) });
    const choice = specialist.find(p => p.program === game.specialistBanks[bank][1]);
    assert.ok(choice, `${id} missing specialist preset`);
    const extra = await render(game.specialistPerformance(performance, choice, bank));
    bundle.stems.lead = extra.stems.lead;
    bundle.actualPresets.lead = extra.actualPresets.lead;
  }
  assert.deepEqual(bundle.actualPresets, expected.presets, `${id} instrument mapping`);
  const mix = game.mixAndMasterStems(bundle, { masterVolume: 0.88, stereoWidth: 1, normalizeLufs: true });
  assert.equal(mix.left.length, expected.frames, `${id} frame count`);
  assert.equal(hash(mix.left), expected.float32_left, `${id} left channel`);
  assert.equal(hash(mix.right), expected.float32_right, `${id} right channel`);
  assert.equal(hash(game.encodeStereoWAV(mix.left, mix.right, expected.rate)), expected.wav_sha256, `${id} WAV`);
  console.log(`${id} ${expected.title}: score, presets, Float32 PCM and WAV match`);
}
