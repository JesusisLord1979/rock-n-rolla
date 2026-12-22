// Recompute cohort-specific z-scores from completed shards. Use --wave N for a
// cumulative wave release. Never normalize a partial shard as a release.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { distanceMatrix } from './features.mjs';
import { GENRE_CATALOG } from '../../dist/rnr_engine.esm.js';
const { values, positionals } = parseArgs({ allowPositionals: true, options: {
  output: { type: 'string' }, wave: { type: 'string', default: '6' }
} });
if (!values.output || !positionals.length) throw Error('Usage: combine.mjs --output REPORT [--wave 1..6] SHARD...');
const wave = Number(values.wave);
if (!Number.isInteger(wave) || wave < 1 || wave > 6) throw Error('Wave must be 1..6');
const catalog = GENRE_CATALOG.filter(entry => entry.wave <= wave);
const ids = new Set(catalog.map(e => e.id));
const seen = new Set(), rows = [], problems = [];
let reference;
for (const filename of positionals) {
  const report = JSON.parse(fs.readFileSync(filename, 'utf8'));
  if (report.registry !== 'genre-dna' || report.targetBars < 100) throw Error('Shard does not meet release coverage');
  const settings = { seed: report.seed, registry: report.registry, targetBars: report.targetBars, sampleRate: report.sampleRate,
    bank: report.bank, rendererSha256: report.rendererSha256, engineSha256: report.engineSha256 };
  if (reference && JSON.stringify(reference) !== JSON.stringify(settings)) throw Error('Shards used different build or analysis inputs');
  reference = settings;
  for (const row of report.rows.filter(row => ids.has(row.id))) {
    if (seen.has(row.id)) throw Error('Duplicate result ' + row.id);
    seen.add(row.id);
    rows.push(row);
    if (row.bars < reference.targetBars || !row.takes.length || !row.features) problems.push(row.id + ': incomplete PCM');
    problems.push(...row.failures.map(message => row.id + ': ' + message));
  }
  problems.push(...report.errors.filter(error => ids.has(error.id)).map(error => error.id + ': ' + error.message));
}
for (const id of ids) if (!seen.has(id)) problems.push('Missing ' + id);
rows.sort((a, b) => a.id.localeCompare(b.id, 'en'));
const matrix = rows.length === ids.size && rows.every(r => r.features) ? distanceMatrix(rows) : null;
const passed = !problems.length && !!matrix && matrix.pairs.every(pair => pair.pass);
const out = { ...reference, wave, scope: 'cumulative-wave', rosterChecked: true,
  expectedGenres: ids.size, rows, errors: problems, matrix, passed };
fs.mkdirSync(path.dirname(values.output), { recursive: true });
fs.writeFileSync(values.output, JSON.stringify(out) + '\n');
console.log(passed ? 'PASS' : 'FAIL', 'through wave', wave, rows.length, 'genres', matrix?.pairs.length ?? 0, 'pairs',
  matrix?.pairs.filter(p => !p.pass).length ?? 0, 'collisions');
process.exitCode = passed ? 0 : 1;
