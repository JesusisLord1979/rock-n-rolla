// Three-minute render and four synchronized stems, measured in real Chromium.
// Usage: node tests/acoustics/render_budget.mjs [report.json]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('../../', import.meta.url));
const dest = process.argv[2] || path.join(root, 'tests/render-budget.json');
const browser = await chromium.launch({
  executablePath: process.env.CHROME17 || '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--enable-precise-memory-info', '--autoplay-policy=no-user-gesture-required']
});
try {
  const context = await browser.newContext();
  await context.route('**/*', async route => {
    const u = new URL(route.request().url());
    if (u.origin !== 'https://workshop.test') return route.abort();
    if (u.pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Workshop render benchmark</title>' });
    if (!/^\/(assets\/soundfonts\/[a-zA-Z0-9_.-]+|dist\/[a-zA-Z0-9_.-]+)$/.test(u.pathname)) return route.abort();
    const contentType = u.pathname.endsWith('.js') ? 'application/javascript' :
      u.pathname.endsWith('.json') ? 'application/json' : 'application/octet-stream';
    return route.fulfill({ contentType, body: fs.readFileSync(path.join(root, u.pathname)) });
  });
  const page = await context.newPage();
  await page.goto('https://workshop.test/');
  const measured = await page.evaluate(async () => {
    const e = await import('./dist/rnr_engine.esm.js');
    const engine = e.createSpessaAudioEngine();
    const { presets } = await engine.initBank();
    const start = performance.now();
    // This v0.19 form and seed yield a 46-bar composition with no section repeats inserted by the test.
    const spec = { primaryStyleId: 'surf_rock', bpm: 46 * 4 / 3, year: 1963,
      structure: 'auto', meter: '4/4', recording: 'auto', eraMode: true, matchLevel: true };
    const song = e.composeFullSong(spec, 10);
    if (Math.abs(song.durationSec - 180) > 0.01) throw Error('Benchmark duration changed: ' + song.durationSec);
    const perf = e.buildPerformance(song, { availablePresets: presets });
    const compositionMs = performance.now() - start;
    const b = await engine.renderPerformance(perf, { sampleRate: 22050, releaseSec: 2 });
    const master = e.mixAndMasterStems(b, { matchLevel: true, targetLufs: -14 });
    const totalMs = performance.now() - start;
    const audio = new AudioContext({ sampleRate: b.sampleRate });
    await audio.resume();
    const sources = Object.values(b.stems).map(stem => {
      const buffer = audio.createBuffer(2, b.length, b.sampleRate);
      buffer.copyToChannel(stem.left, 0); buffer.copyToChannel(stem.right, 1);
      const source = audio.createBufferSource();
      source.buffer = buffer; source.connect(audio.destination);
      return source;
    });
    const at = audio.currentTime + .1;
    for (const source of sources) source.start(at);
    const samples = [];
    for (let i = 0; i < 20; i++) {
      await new Promise(resolve => setTimeout(resolve, 250));
      samples.push(performance.memory.usedJSHeapSize);
    }
    const playingSeconds = audio.currentTime - at;
    for (const source of sources) source.stop();
    await audio.close();
    engine.dispose();
    return { composedSeconds: song.durationSec, bars: song.totalBars, sampleRate: b.sampleRate, compositionMs,
      workerRenderMs: b.renderTimeMs, totalMs, masterLufs: master.metrics.lufs, masterPassed: master.metrics.passed,
      simultaneousPlayingStems: sources.length, playingSeconds, peakMainContextJSHeapBytes: Math.max(...samples) };
  });
  const report = { ...measured, cpu: os.cpus()[0].model, logicalCPUsAvailable: os.availableParallelism(),
    chromium: browser.version(), timeLimitMs: 1500, heapLimitBytes: 180_000_000,
    renderWithinBudget: measured.totalMs <= 1500, sampledMainHeapWithinBudget: measured.peakMainContextJSHeapBytes < 180_000_000 };
  report.passed = report.renderWithinBudget && report.sampledMainHeapWithinBudget && report.masterPassed &&
    Math.abs(report.masterLufs + 14) <= .5 && report.playingSeconds > 4.5;
  fs.writeFileSync(dest, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report));
  process.exitCode = report.passed ? 0 : 1;
} finally { await browser.close(); }
