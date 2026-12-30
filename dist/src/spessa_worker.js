// Rock N Rolla Song Workshop v0.12.0 — Browser Web Worker for SpessaSynth Offline Rendering

import { parseSoundBankFromBuffer, renderPerformanceCore } from "./spessa_core_renderer.js";

import {routedKeys} from './routing.js';

let cachedBank = null;
let cachedPresets = null;
let cachedBankMeta = null;
let activeJobId = null;
// Each worker keeps only the banks assigned to its current set of stems.
const activeBanks=new Map();
async function specialist(route){
  const key=route.sha256;
  if(activeBanks.has(key))return activeBanks.get(key);
  // The next job may need this same bank before its fetch has finished.
  const pending=fetchSpecialist(route);
  activeBanks.set(key,pending);
  try{return await pending;}
  catch(error){if(activeBanks.get(key)===pending)activeBanks.delete(key);throw error;}
}
async function fetchSpecialist(route){
  const key=route.sha256;
  const resp=await fetch(route.url);
  if(!resp.ok)throw Error('Cannot load '+route.bankId+' ('+resp.status+')');
  const bytes=await resp.arrayBuffer();
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  if(hex!==key)throw Error('SoundFont checksum mismatch: '+route.bankId);
  return parseSoundBankFromBuffer(bytes);
}

// Control messages must reach an in-flight render immediately. Serialize
// synth jobs so a superseded render can unwind before allocating the next one.
let queue=Promise.resolve(),latest;
self.onmessage=event=>{
  const msg=event.data;
  if(msg.type!=='render'){
    if(msg.type==='dispose'||(msg.type==='cancel'&&(!msg.jobId||msg.jobId===latest)))latest=null;
    return handle(event);
  }
  latest=msg.jobId;
  activeJobId=null;
  queue=queue.then(()=>latest===msg.jobId?handle(event):
    self.postMessage({type:'render_canceled',jobId:msg.jobId,progress:{}}));
  return queue;
};
async function handle(event) {
  const msg = event.data || {};
  const { type, jobId } = msg;

  try {
    if (type === "init") {
      activeBanks.clear();
      const bankUrl = msg.bankUrl;
      if (!bankUrl) throw new Error("Missing bankUrl in worker init.");
      const resp = msg.bankBytes ? new Response(msg.bankBytes) : await fetch(bankUrl);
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
      const routes=msg.options?.routes||{};
      const used=new Set(routedKeys(routes,msg.options?.roles).map(k=>routes[k]?.sha256));
      for(const key of activeBanks.keys())if(!used.has(key))activeBanks.delete(key);
      const bundle = await renderPerformanceCore(cachedBank, msg.performance, {
        progress,
        roles: msg.options?.roles, routes, loadSpecialist:specialist,
        isolateLead:msg.options?.isolateLead,
        sampleRate: msg.options?.sampleRate,
        releaseSec: msg.options?.releaseSec,
        isCanceled: msg.options?.terminateOnCancel ? null : () => activeJobId !== jobId
      });

      if (!bundle || activeJobId !== jobId) {
        self.postMessage({ type: "render_canceled", jobId, progress });
        return;
      }

      // Transfer fresh Float32Array buffers to main thread (none are retained in worker)
      const transfer = Object.values(bundle.stems).flatMap(s=>[s.left.buffer,s.right.buffer]);

      for(const reply of Object.values(bundle.leadReplies||{}))transfer.push(reply.samples.buffer);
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
