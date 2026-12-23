// An incremental check can compare different builds. It cannot certify a
// release. Use run_distinctiveness_matrix.mjs for a fresh full-catalog render.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parseArgs, isDeepStrictEqual } from 'node:util';
import { gunzipSync, gzipSync } from 'node:zlib';
import { GENRE_CATALOG, composeGenreSong, buildPerformance } from '../../dist/rnr_engine.esm.js';
import { distanceMatrix } from './features.mjs';

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
  clips: { type: 'string', multiple: true }, parity: { type: 'string' }, output: { type: 'string' }
} });
if (!positionals.length || !values.clips || !values.parity || !values.output) {
  throw Error('Usage: recheck.mjs --clips DIR [--clips DIR] --parity FRESH_REPORT --output PREFIX BASELINE [NEWER_REPORT ...]');
}

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const bytes = name => fs.readFileSync(new URL('../../' + name, import.meta.url));
const current = {
  engineSha256: sha(bytes('dist/rnr_engine.esm.js')),
  rendererSha256: sha(bytes('dist/spessa_worker.bundle.js')),
  featuresSha256: sha(bytes('tests/acoustics/features.mjs'))
};
const manifest = JSON.parse(bytes('assets/soundfonts/manifest.json'));
const active = manifest.banks.find(b => b.id === manifest.activeBankId);
for (const bank of manifest.banks) {
  const data = bytes(bank.path);
  if (sha(data) !== bank.sha256 || (bank.sizeBytes != null && bank.sizeBytes !== data.length)) {
    throw Error('Manifest mismatch for ' + bank.path);
  }
}

const settings = { seed: 12345, targetBars: 100, registry: 'genre-dna', sampleRate: 22050,
  bank: { id: active.id, sha256: active.sha256 } };
const catalog = new Map(GENRE_CATALOG.map(style => [style.id, style]));
const canonical = JSON.parse(bytes('src/genres/canonical.json'));
if (canonical.length !== 361 || catalog.size !== 361 ||
    canonical.some(([id, name]) => catalog.get(id)?.name !== name) || new Set(canonical.map(r => r[0])).size !== 361) {
  throw Error('The built roster is not the canonical 361');
}

function readSource(filename) {
  const input = fs.readFileSync(filename);
  const data = filename.endsWith('.gz') ? gunzipSync(input) : input;
  const report = JSON.parse(data);
  const { engineSha256, rendererSha256, rows, errors } = report;
  if (!engineSha256 || !rendererSha256 || errors.length || !rows.length ||
      new Set(rows.map(row => row.id)).size !== rows.length ||
      Object.keys(settings).some(key => !isDeepStrictEqual(report[key], settings[key]))) {
    throw Error('Different settings, missing metadata or incomplete render in ' + filename);
  }
  for (const row of rows) {
    const style = catalog.get(row.id);
    if (!style || ['name', 'wave', 'parent', 'group'].some(k => style[k] !== row[k]) ||
        row.failures.length || !row.features || !row.clipSha256 || !row.takes.length ||
        row.bars < settings.targetBars || row.takes.reduce((n, take) => n + take.bars, 0) !== row.bars ||
        row.takes.some(t => t.clips !== 0 || !(t.peak > 0 && t.peak < 1) ||
          !Number.isFinite(t.lufs) || Math.abs(t.lufs + 14) > 0.5)) {
      throw Error('Incomplete or unhealthy PCM evidence for ' + row.id + ' in ' + filename);
    }
  }
  return { rows, source: { reportSha256: sha(data), engineSha256, rendererSha256 } };
}

// The last input for a style wins, even if it is less distinct than its predecessor.
const merged = new Map(), sources = [];
for (const filename of positionals) {
  const { rows, source } = readSource(filename);
  const sourceIndex = sources.push(source) - 1;
  for (const row of rows) merged.set(row.id, { ...row, sourceIndex });
}
if (merged.size !== catalog.size) throw Error('Missing input genres');
const rows = [...merged.values()].sort((a,b) => a.id.localeCompare(b.id, 'en'));

const sf = bytes(active.path);
globalThis.self = globalThis;
globalThis.fetch = async url => {
  if (url !== active.path) throw Error('Unexpected fetch ' + url);
  return new Response(sf);
};
let reply;
self.postMessage = data => { reply = data; };
await import('../../dist/spessa_worker.bundle.js');
await self.onmessage({ data: { type: 'init', jobId: 1, bankUrl: active.path, bankId: active.id, bankSha256: active.sha256 } });
if (reply?.type !== 'init_ok') throw Error(reply?.error || 'Worker initialization failed');

const mismatches = new Set();
for (const row of rows) {
  const file = values.clips.map(dir => path.join(dir, row.id + '.wav')).find(filename =>
    fs.existsSync(filename) && sha(fs.readFileSync(filename)) === row.clipSha256);
  if (!file) throw Error('No matching 30-second WAV for ' + row.id);
  let bars = 0;
  for (const [index, take] of row.takes.entries()) {
    const seed = (settings.seed + Math.imul(0x9e3779b9, index)) >>> 0;
    const song = composeGenreSong(row.id, seed);
    const perf = buildPerformance(song, { availablePresets: reply.presets });
    if (bars >= settings.targetBars || take.seed !== seed || take.bars !== song.totalBars ||
        !perf.resolvedPrograms.allResolved || sha(JSON.stringify(perf)) !== take.performanceSha256) {
      mismatches.add(row.id);
    }
    bars += song.totalBars;
  }
}
if (mismatches.size) throw Error('Render current performances for ' + [...mismatches].join(','));

const parity = readSource(values.parity);
if (parity.source.engineSha256 !== current.engineSha256 || parity.source.rendererSha256 !== current.rendererSha256 ||
    new Set(parity.rows.map(r => r.wave)).size !== 6) throw Error('Run a current parity sample spanning all six waves');
const measurements = row => ({ features: row.features, clip: row.clipSha256,
  takes: row.takes.map(({ rendererMs, ...take }) => take) });
for (const sample of parity.rows) {
  if (!isDeepStrictEqual(measurements(sample), measurements(merged.get(sample.id)))) {
    throw Error('Current PCM parity mismatch for ' + sample.id);
  }
}
const verified = { ...current, parityReportSha256: parity.source.reportSha256,
  parityGenres: parity.rows.map(r => r.id) };
for (const wave of [1, 6]) {
  const cohort = rows.filter(row => row.wave <= wave);
  const matrix = distanceMatrix(cohort);
  const passed = matrix.pairs.every(pair => pair.pass);
  const report = { ...settings, scope: 'incremental', wave, rosterChecked: true, expectedGenres: cohort.length,
    certified: false, sources, verified, rows: cohort, errors: [], matrix, passed };
  const output = values.output + (wave === 1 ? '-wave1' : '-acoustic-matrix') + '.json.gz';
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, gzipSync(JSON.stringify(report) + '\n', { level: 9 }));
  console.log(passed ? 'PASS' : 'FAIL', output, cohort.length, 'genres', matrix.pairs.length, 'pairs',
    matrix.pairs.filter(p => !p.pass).length, 'collisions', 'nearest', matrix.pairs[0].distance,
    cohort.reduce((n, row) => n + row.takes.length, 0), 'performances');
  if (!passed) process.exitCode = 1;
}
