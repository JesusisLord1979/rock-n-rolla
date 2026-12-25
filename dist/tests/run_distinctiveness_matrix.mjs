// From the Workshop root: node tests/run_distinctiveness_matrix.mjs --output PATH
// --expect roster.json checks the exact complete release roster (array of IDs).
// --bars N changes diagnostic coverage, --styles id,id restricts a diagnostic run.
// --clips DIR saves neutral-input 30-second WAV clips for preparing listener tests.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import * as engine from '../dist/rnr_engine.esm.js';
const { STYLE_CATALOG, composeFullSong, buildPerformance, processRig, mixAndMasterStems, encodeStereoWAV } = engine;
import { accumulator, addScore, addSpectrum, addStemEnergy, summarize, distanceMatrix, pcmHealth } from './acoustics/features.mjs';

const { values } = parseArgs({ options: {
  output: { type: 'string', default: 'tests/distinctiveness-report.json' },
  bars: { type: 'string', default: '100' }, styles: { type: 'string' }, expect: { type: 'string' },
  study: { type:'boolean' }, clips: { type: 'string' }, cache: { type: 'string' }, legacy: { type: 'boolean' }, seed: { type: 'string', default: '12345' }
} });
const root = fileURLToPath(new URL('../', import.meta.url));
if(values.study && (values.legacy||values.clips))throw Error("Short studies require the catalog and no --clips");
const canonical = !values.legacy && typeof engine.composeGenreSong === 'function' && Array.isArray(engine.GENRE_CATALOG);
if (values.expect && !canonical) throw Error('A release roster must use the compiled genre registry');
const catalog = canonical ? engine.GENRE_CATALOG : STYLE_CATALOG;
const ids = catalog.map(style => style.id);
const selected = values.styles ? values.styles.split(',') : ids;
const targetBars = Number(values.bars), seed = Number(values.seed);
if (!Number.isSafeInteger(targetBars) || targetBars < 1 ||
    !Number.isInteger(seed) || seed < 0 || seed > 0xFFFFFFFF) throw Error('Invalid bars or 32-bit seed');
if (selected.length < 2 || new Set(selected).size !== selected.length || selected.some(id => !ids.includes(id))) {
  throw Error('Select at least two distinct, implemented style IDs');
}
if (values.expect) {
  const raw = JSON.parse(fs.readFileSync(values.expect, 'utf8'));
  if (!Array.isArray(raw)) throw Error('Expected release roster must be an array');
  const expected = raw.map(entry => typeof entry === 'string' ? entry : Array.isArray(entry) ? entry[0] : entry?.id);
  if (!Array.isArray(expected) || expected.some(id => !selected.includes(id)) ||
      selected.some(id => !expected.includes(id)) || new Set(expected).size !== expected.length) {
    throw Error('Playable catalog does not match the required release roster');
  }
}
const sr = 22050;
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/soundfonts/manifest.json')));
const active = manifest.banks.find(b => b.id === manifest.activeBankId);
if (!active) throw Error('Missing active SoundFont');
for (const entry of manifest.banks) {
  const bytes = fs.readFileSync(path.join(root, entry.path));
  if (sha(bytes) !== entry.sha256 || (entry.sizeBytes != null && bytes.length !== entry.sizeBytes)) {
    throw Error('SoundFont manifest mismatch for ' + entry.path);
  }
}
const bytes = fs.readFileSync(path.join(root, active.path));
globalThis.self = globalThis;
globalThis.fetch = async url => {
  const bank=manifest.banks.find(b=>b.path===url);
  if (!bank) throw Error('Unexpected SoundFont fetch ' + url);
  return new Response(url===active.path?bytes:fs.readFileSync(path.join(root,bank.path)));
};
let reply, jobId = 0;
self.postMessage = data => { reply = data; };
await import('../dist/spessa_worker.bundle.js');
async function request(type, args) {
  reply = null;
  await self.onmessage({ data: { type, jobId: ++jobId, ...args } });
  if (reply?.jobId !== jobId || reply?.type !== type + '_ok') throw Error(reply?.error || 'Worker request failed');
  return reply;
}
const { presets } = await request('init', { bankUrl: active.path, bankId: active.id, bankSha256: active.sha256 });
const engineCode = fs.readFileSync(path.join(root, 'dist/rnr_engine.esm.js'), 'utf8');
// Only strip esbuild's declarative genre data modules. All executable DSP and
// renderer code stays in the shared fingerprint. A compact/minified bundle
// without section boundaries falls back to hashing its entire source.
const sharedCode = engineCode.split(/(?=^\/\/ src\/)/m).filter(section =>
  !/^\/\/ src\/genres\/(?:canonical|archetypes\/[\w-]+)\.json\r?\n/.test(section)).join('');
const report = {
  study:!!values.study, processing:'Specialist stems and console, before browser convolution and optional neural amp',
  releaseCertified:false,
  seed, registry: canonical ? 'genre-dna' : 'v019-styles', rendererSha256: sha(fs.readFileSync(path.join(root, 'dist/spessa_worker.bundle.js'))),
  engineSha256: sha(fs.readFileSync(path.join(root, 'dist/rnr_engine.esm.js'))),
  bank: { id: active.id, sha256: active.sha256 }, sampleRate: sr, targetBars,
  rosterChecked: Boolean(values.expect), allPlayable: selected.length === ids.length,
  rows: [], errors: []
};
if (values.clips) fs.mkdirSync(values.clips, { recursive: true });
const cacheFingerprint = sha(JSON.stringify({
  engine: sha(sharedCode), renderer: report.rendererSha256, manifest,
  analysis: sha(fs.readFileSync(new URL('./acoustics/features.mjs', import.meta.url))),
  runner: sha(fs.readFileSync(fileURLToPath(import.meta.url))),
  seed, sr, targetBars, canonical, study:!!values.study
}));
report.analysisFingerprint = cacheFingerprint;
const cacheDir = values.cache && path.join(values.cache, cacheFingerprint);
if (cacheDir) fs.mkdirSync(cacheDir, { recursive: true });
for (const id of selected) {
  const style = catalog.find(s => s.id === id);
  const row = { id, name: style.name, group: style.group || style.major, parent: style.parent, wave: style.wave, bars: 0, takes: [], failures: [] };
  let cacheFile;
  const stats = accumulator();
  try {
    const takes = [];
    let plannedBars = 0;
    while (plannedBars < targetBars) {
      const takeSeed = (seed + Math.imul(0x9e3779b9, takes.length)) >>> 0;
      const spec = { primaryStyleId: id, bpm: style.bpm, year: style.year, meter: style.meter || '4/4',
        structure: 'auto', recording: 'auto', eraMode: true, matchLevel: true, surface: true };
      const song = canonical ? engine.composeGenreSong(id, takeSeed, values.study ? {structure:'simple'} : {}) : composeFullSong(spec, takeSeed);
      const renderedId = song.spec.genreId ?? song.spec.primaryStyleId;
      if (renderedId !== id || !(song.totalBars > 0)) throw Error('Unrecognized or empty genre');
      const perf = buildPerformance(song, { availablePresets: presets });
      if (!perf.resolvedPrograms.allResolved || perf.diagnostics.some(d =>
        d.severity === 'error' || d.code === 'DRUM_KIT_STANDARD_APPROXIMATION')) throw Error('Preset resolution: ' + JSON.stringify(perf.diagnostics));
      takes.push({ takeSeed, bars: song.totalBars, perf, performanceSha256: sha(JSON.stringify(perf)) });
      plannedBars += song.totalBars;
    }
    const takeFingerprint = sha(JSON.stringify([style, takes.map(t => [t.bars, t.performanceSha256])]));
    cacheFile = cacheDir && path.join(cacheDir, takeFingerprint + '.json');
    if (cacheFile && fs.existsSync(cacheFile)) {
      const saved = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
      const clip = values.clips && path.join(values.clips, id + '.wav');
      if (saved.id === id && saved.bars === plannedBars && saved.features &&
          (!clip || (fs.existsSync(clip) && saved.clipSha256 === sha(fs.readFileSync(clip))))) {
        report.rows.push(saved);
        console.log(id, saved.bars, 'bars (verified performances)');
        continue;
      }
    }
    for (const { takeSeed, perf, bars, performanceSha256 } of takes) {
      const routes=engine.bindRoutes(perf.routes,manifest);
      const raw = (await request('render', { performance: perf, options: { routes, sampleRate: sr, releaseSec: 2, terminateOnCancel: true } })).bundle;
      const bundle = processRig(raw, perf);
      const master = mixAndMasterStems(bundle, { matchLevel: true, targetLufs: -14, normalizeLufs: true });
      const health = pcmHealth(master);
      const take = { seed: takeSeed, bars, performanceSha256, seconds: perf.musicalDurationSec, lufs: master.metrics.lufs,
        peak: health.peak, clips: health.clips, routes:perf.routes, actualPresets: raw.actualPresets, rendererMs: raw.renderTimeMs };
      for (const [role, track] of Object.entries(perf.tracks)) {
        const h = pcmHealth(bundle.stems[role]);
        if (h.clips) row.failures.push(role + ' contains clipped PCM');
        if (canonical) {
          const lane = style.profile.instrumentation[role === 'chords' ? 'comp' : role];
          if (!lane || (lane.silent && !track.silent)) throw Error('Invalid ' + role + ' allocation');
          if (!lane.silent && !perf.studio?.ensemble && !routes[role]) {
            const address = lane.patch;
            const msb = role === 'drums' ? 128 : track.patch.bankMSB;
            if (address.bank !== active.id || address.msb !== msb || address.lsb !== track.patch.bankLSB ||
                address.program !== track.patch.program) throw Error('Rendered ' + role + ' differs from declared SoundFont address');
          }
        }
        if (track.silent) continue;
        if (!(h.peak > 1e-7)) throw Error('Silent active ' + role);
        // The worker validates the exact preset and peak against the
        // assigned bank. The GM address refers to the portable MIDI export.
        if(routes[role]){
          if(!raw.actualPresets[role])throw Error('Unresolved specialist '+role);
          continue;
        }
        const patch = track.patch;
        if (!presets.some(p => p.bankMSB === patch.bankMSB && p.bankLSB === patch.bankLSB &&
          p.program === patch.program && p.isGMGSDrum === (role === 'drums') && p.name === patch.presetName)) {
          throw Error('Bank lacks exact preset for ' + role + ': ' + patch.presetName);
        }
        if (raw.actualPresets[role] !== patch.presetName) throw Error('Rendered preset mismatch: ' + role);
      }
      if (health.clips || master.metrics.nanCount) row.failures.push('Master contains invalid PCM');
      if (Math.abs(take.lufs + 14) > 0.5) row.failures.push('Master outside -14 ±0.5 LUFS');
      const frames = Math.min(master.left.length, Math.floor(sr * perf.musicalDurationSec));
      addSpectrum(stats, master, frames);
      addStemEnergy(stats, bundle.stems, frames);
      addScore(stats, perf);
      if (values.clips && !row.takes.length) {
        if (frames < 30 * sr) throw Error('Song too short for 30-second audition');
        const start = Math.floor((frames - 30 * sr) / 2), end = start + 30 * sr;
        const wav = encodeStereoWAV(master.left.subarray(start, end), master.right.subarray(start, end), sr);
        fs.writeFileSync(path.join(values.clips, id + '.wav'), wav);
        row.clipSha256 = sha(wav);
      }
      row.bars += bars;
      row.takes.push(take);
    }
    row.features = summarize(stats);
  } catch (err) {
    report.errors.push({ id, message: err.message });
  }
  row.failures = [...new Set(row.failures)];
  if (cacheFile && row.features && !row.failures.length) {
    const temp = cacheFile + '.' + process.pid + '.tmp';
    fs.writeFileSync(temp, JSON.stringify(row));
    fs.renameSync(temp, cacheFile);
  }
  report.rows.push(row);
  console.log(id, row.bars, 'bars', row.failures.join(', '), report.errors.find(e => e.id === id)?.message || '');
}
if (!report.errors.length) report.matrix = distanceMatrix(report.rows);
report.passed = Boolean(report.matrix) && report.rows.every(r => !r.failures.length && r.bars >= targetBars) &&
  report.matrix.pairs.every(p => p.pass);
report.scope = values.study?'short-verse-diagnostic':report.allPlayable && targetBars >= 100 ? 'pre-capture-catalog' : 'diagnostic-subset';
fs.mkdirSync(path.dirname(values.output), { recursive: true });
fs.writeFileSync(values.output, JSON.stringify(report, null, 2) + '\n');
console.log(report.passed ? 'PASS' : 'FAIL', report.scope, report.matrix?.pairs.length || 0, 'pairs', values.output);
process.exitCode = report.passed ? 0 : 1;
