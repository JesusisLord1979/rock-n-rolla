import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { distanceMatrix } from '../acoustics/features.mjs';

const readReport = name => gunzipSync(readFileSync(new URL('../reports/v021-' + name + '.json.gz', import.meta.url)));

test('Studio Takes incremental matrices recompute from measured features and retain their provenance', () => {
  const catalog = JSON.parse(readReport('acoustic-matrix'));
  const wave1 = JSON.parse(readReport('wave1'));
  assert.equal(catalog.rows.length, 361);
  assert.equal(catalog.rows.filter(r => r.sourceIndex === 0).length, 283);
  assert.equal(catalog.rows.reduce((n,r) => n + r.takes.length, 0), 1011);
  assert.deepEqual(wave1.rows, catalog.rows.filter(r => r.wave === 1));
  for (const report of [catalog, wave1]) {
    assert.equal(report.scope, 'incremental');
    assert.equal(report.certified, false);
    assert.equal(report.errors.length, 0);
    for (const row of report.rows) {
      assert.ok(report.sources[row.sourceIndex]?.rendererSha256);
      assert.ok(row.bars >= 100 && !row.failures.length);
    }
    const matrix = distanceMatrix(report.rows, 0.28);
    assert.equal(matrix.pairs.length, report.matrix.pairs.length);
    for (const [i, pair] of matrix.pairs.entries()) {
      const saved = report.matrix.pairs[i];
      assert.equal(saved.a, pair.a);
      assert.equal(saved.b, pair.b);
      assert.ok(saved.pass && pair.pass && Math.abs(saved.distance - pair.distance) < 1e-10);
    }
  }
  const parity = readReport('parity');
  assert.equal(createHash('sha256').update(parity).digest('hex'), catalog.verified.parityReportSha256);
  for (const row of JSON.parse(parity).rows) {
    const original = catalog.rows.find(r => r.id === row.id);
    assert.equal(original.clipSha256, row.clipSha256);
    assert.deepEqual(original.features, row.features);
  }
});
