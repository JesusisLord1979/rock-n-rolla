// Rock N Rolla Song Workshop v0.12.0 — Browser Web Worker for SpessaSynth Offline Rendering

import { parseSoundBankFromBuffer, renderPerformanceCore } from "./spessa_core_renderer.js";

let cachedBank = null;
let cachedPresets = null;
let cachedBankMeta = null;
let activeJobId = null;

self.onmessage = async (event) => {
  const msg = event.data || {};
  const { type, jobId } = msg;

  try {
    if (type === "init") {
      const bankUrl = msg.bankUrl;
      if (!bankUrl) throw new Error("Missing bankUrl in worker init.");
      const resp = await fetch(bankUrl);
      if (!resp.ok) {
        throw new Error(`Failed to fetch SoundFont (${resp.status} ${resp.statusText}) from ${bankUrl}`);
      }
      const ab = await resp.arrayBuffer();
      if (msg.bankSha256) {
        const hash = await crypto.subtle.digest("SHA-256", ab);
        const hex = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
        if (hex !== msg.bankSha256) throw new Error("SoundFont checksum mismatch: " + msg.bankId);
      }
      const parsed = parseSoundBankFromBuffer(ab);
      cachedBank = parsed.bank;
      cachedPresets = parsed.presets;
      cachedBankMeta = {
        ...parsed.bankInfo,
        id: msg.bankId || "generaluser-gs-2.0.3",
        sha256: msg.bankSha256 || null,
        url: bankUrl,
        sizeBytes: ab.byteLength
      };
      self.postMessage({
        type: "init_ok",
        jobId,
        bankInfo: cachedBankMeta,
        presets: cachedPresets
      });
      return;
    }

    if (type === "cancel") {
      if (activeJobId === jobId || !jobId) {
        activeJobId = null;
      }
      return;
    }

    if (type === "render") {
      if (!cachedBank) {
        throw new Error("SoundFont bank is not loaded in worker.");
      }
      activeJobId = jobId;
      const progress = {};
      const bundle = await renderPerformanceCore(cachedBank, msg.performance, {
        progress,
        sampleRate: msg.options?.sampleRate,
        releaseSec: msg.options?.releaseSec,
        isCanceled: msg.options?.terminateOnCancel ? null : () => activeJobId !== jobId
      });

      if (!bundle || activeJobId !== jobId) {
        self.postMessage({ type: "render_canceled", jobId, progress });
        return;
      }

      // Transfer fresh Float32Array buffers to main thread (none are retained in worker)
      const transfer = [
        bundle.stems.lead.left.buffer,
        bundle.stems.lead.right.buffer,
        bundle.stems.chords.left.buffer,
        bundle.stems.chords.right.buffer,
        bundle.stems.bass.left.buffer,
        bundle.stems.bass.right.buffer,
        bundle.stems.drums.left.buffer,
        bundle.stems.drums.right.buffer
      ];

      activeJobId = null;
      self.postMessage({ type: "render_ok", jobId, bundle }, transfer);
      return;
    }

    if (type === "dispose") {
      activeJobId = null;
      cachedBank = null;
      cachedPresets = null;
      cachedBankMeta = null;
      self.postMessage({ type: "disposed", jobId });
      self.close();
    }
  } catch (err) {
    self.postMessage({
      type: "error",
      jobId,
      error: err && err.message ? err.message : String(err)
    });
  }
};
