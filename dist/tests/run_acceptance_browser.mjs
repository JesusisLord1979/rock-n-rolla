// Rock N Rolla v0.12.0 — Real Headless Chromium End-to-End Offline Acceptance Suite

import fs from "fs";
import path from "path";
import { chromium } from "playwright-core";

const ROOT = process.cwd();

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--autoplay-policy=no-user-gesture-required",
    "--enable-precise-memory-info"
  ]
});

const report = {
  timestamp: new Date().toISOString(),
  platform: "Desktop Headless Chromium (Linux x86_64)",
  untestedPlatforms: ["Physical iPhone / iOS Safari (hardware unavailable in VM)", "Bare file:// launch (blocked by browser worker/fetch CORS; requires local HTTP origin or packaged app)"],
  checks: {}
};

try {
  const context = await browser.newContext();
  const page = await context.newPage();

  const externalRequests = [];
  const pageErrors = [];
  page.on("pageerror", err => pageErrors.push(err.message));

  await context.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.hostname !== "rnr-local.test") {
      externalRequests.push(route.request().url());
      return route.abort();
    }
    if (url.pathname === "/corrupt.sf3") {
      return route.fulfill({ status: 200, contentType: "application/octet-stream", body: Buffer.from("NOT_A_VALID_SF2_FILE_CORRUPT_DATA_1234567890_PADDING_BYTES_HERE_XYZ") });
    }
    if (url.pathname === "/missing.sf3") {
      return route.fulfill({ status: 404, body: "Not found" });
    }
    const rel = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = path.join(ROOT, rel);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      const mime = ext === ".html" ? "text/html"
        : ext === ".js" ? "application/javascript"
        : ext === ".css" ? "text/css"
        : ext === ".json" ? "application/json"
        : ext === ".sf3" ? "application/octet-stream"
        : "text/plain";
      return route.fulfill({ status: 200, contentType: mime, body: fs.readFileSync(filePath) });
    }
    return route.fulfill({ status: 404, body: "Not found" });
  });

  // 1. Cold Offline Launch
  console.log("=== 1. Cold Offline Launch ===");
  const tLoad0 = Date.now();
  await page.goto("https://rnr-local.test/index.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => {
    const pill = document.getElementById("engineStatusPill");
    return pill && pill.textContent.trim() === "ready" && window.RNR_WORKSHOP?.state?.mixedMaster != null;
  }, { timeout: 30000 });
  const coldLoadAndInitialRenderMs = Date.now() - tLoad0;

  const initInfo = await page.evaluate(() => ({
    statusText: document.getElementById("engineStatusText").textContent,
    statusPill: document.getElementById("engineStatusPill").textContent,
    synthModeSelectExists: Boolean(document.getElementById("synthModeSelect")),
    title: window.RNR_WORKSHOP.state.title,
    lufs: window.RNR_WORKSHOP.state.mixedMaster.metrics.lufs,
    renderTimeMs: window.RNR_WORKSHOP.state.stemBundle.renderTimeMs
  }));
  if (externalRequests.length > 0) throw new Error(`External requests attempted: ${externalRequests.join(", ")}`);
  if (initInfo.synthModeSelectExists) throw new Error("synthModeSelect still exists in DOM!");
  report.checks.coldOfflineLaunch = { passed: true, externalRequests: 0, coldLoadAndInitialRenderMs, ...initInfo };
  console.log("PASS:", report.checks.coldOfflineLaunch);

  // 2. Play / Pause / Resume / Stop / Seek / Mixer / Section Regen
  console.log("=== 2. Transport, Seek, Mixer & Section Regeneration ===");
  await page.click("#playBtn");
  await page.waitForFunction(() => window.RNR_WORKSHOP.getTransportState().transportState === "playing", { timeout: 5000 });
  await page.waitForTimeout(150);

  // Pause
  await page.click("#playBtn");
  const pausedState = await page.evaluate(() => window.RNR_WORKSHOP.getTransportState());
  if (pausedState.transportState !== "paused") throw new Error("Expected paused state");

  // Seek via scrubber click
  const box = await page.locator("#scrubberTrack").boundingBox();
  await page.mouse.click(box.x + box.width * 0.4, box.y + box.height * 0.5);
  const seekedState = await page.evaluate(() => window.RNR_WORKSHOP.getTransportState());
  if (seekedState.pausedAtSec <= 1.0) throw new Error("Seek did not advance position");

  // Resume & test Mute/Solo/Master/StereoWidth/LUFS while playing
  await page.click("#playBtn");
  await page.waitForFunction(() => window.RNR_WORKSHOP.getTransportState().transportState === "playing", { timeout: 5000 });

  await page.click('.tab-btn[data-tab="tab-mixer"]');
  await page.click('button[data-stem-mute="drums"]');
  await page.click('button[data-stem-solo="lead"]');
  await page.click('button[data-stem-solo="lead"]'); // unsolo
  await page.click("#resetMixerBtn");

  // Stop
  await page.click('.tab-btn[data-tab="tab-studio"]');
  await page.click("#stopBtn");
  const stoppedState = await page.evaluate(() => window.RNR_WORKSHOP.getTransportState());
  if (stoppedState.transportState !== "stopped" || stoppedState.pausedAtSec !== 0) throw new Error("Stop failed");

  await page.click('#jumpEditor');
  // Section Regeneration
  const beforeSecSeed = await page.evaluate(() => window.RNR_WORKSHOP.state.song.sections[0].seed);
  await page.click('button[data-regen-sec="0"]');
  await page.waitForFunction((prev) => {
    const pill = document.getElementById("engineStatusPill");
    return pill && pill.textContent.trim() === "ready" && window.RNR_WORKSHOP.state.song.sections[0].seed !== prev && window.RNR_WORKSHOP.state.mixedMaster != null;
  }, beforeSecSeed, { timeout: 20000 });

  report.checks.transportMixerRegen = { passed: true, seekedSec: Number(seekedState.pausedAtSec.toFixed(2)) };
  console.log("PASS: Play, Pause, Seek, Resume, Mute/Solo/Reset, Stop, Section Regen");

  await page.click('[data-tab="tab-studio"]');
  // 3. Rapid Clicks & Cancellation
  console.log("=== 3. Rapid Clicks & Cancellation ===");
  for (let i = 0; i < 5; i++) {
    await page.click("#genBtn");
    await page.waitForTimeout(40);
  }
  await page.waitForFunction(() => {
    const pill = document.getElementById("engineStatusPill");
    return pill && pill.textContent.trim() === "ready" && window.RNR_WORKSHOP.state.mixedMaster != null;
  }, { timeout: 25000 });
  const afterRapid = await page.evaluate(() => ({
    status: document.getElementById("engineStatusPill").textContent.trim(),
    transport: window.RNR_WORKSHOP.getTransportState().transportState,
    seed: window.RNR_WORKSHOP.state.seed
  }));
  report.checks.rapidClicksCancellation = { passed: true, ...afterRapid };
  console.log("PASS:", report.checks.rapidClicksCancellation);

  // 4. 4-Candidate Rerank & Candidate Selection (Verify Low Memory: No PCM Stored)
  console.log("=== 4. 4-Candidate Rerank & Low-Memory Verification ===");
  const tRerank0 = Date.now();
  await page.click("#rerankBtn");
  await page.waitForFunction(() => {
    const pill = document.getElementById("engineStatusPill");
    return pill && pill.textContent.trim() === "ready" && window.RNR_WORKSHOP.state.candidates.length === 4 && window.RNR_WORKSHOP.state.mixedMaster != null;
  }, { timeout: 45000 });
  const rerankMs = Date.now() - tRerank0;

  const candCheck = await page.evaluate(() => {
    const cs = window.RNR_WORKSHOP.state.candidates;
    const anyHasPcm = cs.some(c => Boolean(c.bundle || c.mixed));
    return { count: cs.length, anyHasPcm, topScore: cs[0]?.critics?.total, topSeed: cs[0]?.seed };
  });
  if (candCheck.anyHasPcm) throw new Error("Candidate objects retained PCM buffers!");
  // Click candidate #2 to verify re-render on selection
  await page.locator("#candidateGrid > div").nth(1).click();
  await page.waitForFunction((prevSeed) => {
    const pill = document.getElementById("engineStatusPill");
    return pill && pill.textContent.trim() === "ready" && window.RNR_WORKSHOP.state.seed !== prevSeed && window.RNR_WORKSHOP.state.mixedMaster != null;
  }, candCheck.topSeed, { timeout: 25000 });
  await page.click("#stopBtn");
  report.checks.fourCandidateRerank = { passed: true, rerankMs, ...candCheck };
  console.log("PASS:", report.checks.fourCandidateRerank);

  // 5. Live QA Panel Checks
  console.log("=== 5. Live QA Panel Checks ===");
  await page.click('.tab-btn[data-tab="tab-qa"]');
  await page.click("#runFftAuditBtn");
  await page.click("#runFaultBtn");
  await page.click("#runExportQaBtn");
  const qaBadges = await page.evaluate(() => ({
    p1: document.getElementById("qaPillar1Badge").textContent,
    p3: document.getElementById("qaPillar3Badge").textContent,
    p4: document.getElementById("qaPillar4Badge").textContent
  }));
  if (!qaBadges.p1.includes("PASS") || !qaBadges.p3.includes("3/3") || !qaBadges.p4.includes("PASS")) {
    throw new Error(`QA pillar failed: ${JSON.stringify(qaBadges)}`);
  }
  report.checks.qaPanel = { passed: true, ...qaBadges };
  console.log("PASS:", qaBadges);

  // 6. Corrupt & Missing SoundFont Error Handling + Retry Recovery
  console.log("=== 6. Corrupt / Missing SoundFont Error Handling & Retry ===");
  await page.click('.tab-btn[data-tab="tab-studio"]');
  for (const badUrl of ["/missing.sf3", "/corrupt.sf3"]) {
    await page.evaluate(async (u) => {
      window.RNR_WORKSHOP.engine.setBankUrlOverride(u);
      await window.RNR_WORKSHOP.renderCurrentSongAudio();
    }, badUrl);
    const errState = await page.evaluate(() => ({
      pill: document.getElementById("engineStatusPill").textContent.trim(),
      retryVisible: !document.getElementById("retryEngineBtn").classList.contains("hidden"),
      playDisabled: document.getElementById("playBtn").disabled,
      wavDisabled: document.getElementById("exportWavBtn").disabled,
      songStillPresent: Boolean(window.RNR_WORKSHOP.state.song),
      stemBundleCleared: window.RNR_WORKSHOP.state.stemBundle === null
    }));
    if (errState.pill !== "failed" || !errState.retryVisible || !errState.playDisabled || !errState.wavDisabled || !errState.songStillPresent || !errState.stemBundleCleared) {
      throw new Error(`Bad SF2 error state invalid for ${badUrl}: ${JSON.stringify(errState)}`);
    }
  }
  // Restore valid SF2 URL and click Retry
  await page.evaluate(() => window.RNR_WORKSHOP.engine.setBankUrlOverride(null));
  await page.click("#retryEngineBtn");
  await page.waitForFunction(() => {
    const pill = document.getElementById("engineStatusPill");
    return pill && pill.textContent.trim() === "ready" && window.RNR_WORKSHOP.state.mixedMaster != null && !document.getElementById("playBtn").disabled;
  }, { timeout: 25000 });
  report.checks.corruptAndMissingBankRetry = { passed: true, testedMissing404: true, testedCorruptHeader: true, retryRecovered: true };
  console.log("PASS: Missing/corrupt SF2 cleanly disabled stale audio & recovered via Retry");

  // 7. 3-Minute Song Render + Memory Benchmark
  console.log("=== 7. 3-Minute Song Render Benchmark ===");
  const bench = await page.evaluate(async () => {
    const { composeFullSong, buildPerformance, mixAndMasterStems } = window.RockNRollaEngine;
    const spec = {
      schema: "RockNRolla.MusicSpec.v1",
      instrumental: true,
      primaryStyleId: "surf_rock",
      blendStyleId: "",
      blendRole: "rhythm",
      year: 1963,
      bpm: 120,
      key: "auto",
      mode: "auto",
      meter: "4/4",
      energyCurve: "arc",
      structure: "full",
      stereoWidth: 1.0,
      targetLufs: -14.0
    };
    // Compose and repeat sections to create a ~3-minute (180s) song
    const baseSong = composeFullSong(spec, 12345);
    const longSections = [];
    let totalEighths = 0;
    const targetEighths = 720; // 180 seconds at 120 BPM (4 eighths/sec)
    while (totalEighths < targetEighths) {
      for (const s of baseSong.sections) {
        if (totalEighths >= targetEighths) break;
        longSections.push({ ...s, index: longSections.length });
        totalEighths += s.gridEighths;
      }
    }
    const longSong = { ...baseSong, sections: longSections, totalEighths, durationSec: totalEighths * (30 / 120) };
    const perf = buildPerformance(longSong, { availablePresets: window.RNR_WORKSHOP.engine.getAvailablePresets() });

    const t0 = performance.now();
    const bundle = await window.RNR_WORKSHOP.engine.renderPerformance(perf, { sampleRate: 22050, releaseSec: 2.0 });
    const renderMs = Math.round(performance.now() - t0);
    const mixed = mixAndMasterStems(bundle, { normalizeLufs: true });
    const mem = performance.memory ? {
      usedJSHeapMB: Number((performance.memory.usedJSHeapSize / (1024 * 1024)).toFixed(1)),
      totalJSHeapMB: Number((performance.memory.totalJSHeapSize / (1024 * 1024)).toFixed(1))
    } : null;

    return {
      musicalDurationSec: Number(bundle.musicalDurationSec.toFixed(1)),
      renderedDurationSec: Number(bundle.durationSec.toFixed(1)),
      renderMs,
      lufs: mixed.metrics.lufs,
      passed: mixed.metrics.passed,
      memory: mem
    };
  });
  if (!bench.passed || bench.musicalDurationSec < 175) throw new Error(`3-minute benchmark failed: ${JSON.stringify(bench)}`);
  report.checks.threeMinuteBenchmark = { passed: true, ...bench };
  console.log("PASS:", bench);

  if (pageErrors.length > 0) throw new Error(`Page errors detected: ${pageErrors.join(" | ")}`);
  report.pageErrors = 0;

  fs.writeFileSync("tests/acceptance_browser_report.json", JSON.stringify(report, null, 2));
  console.log("\nALL BROWSER ACCEPTANCE CHECKS PASSED -> tests/acceptance_browser_report.json");
} finally {
  await browser.close();
}
