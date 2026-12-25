// Run with node tests/worker_cancel.mjs from the project root.
import { Worker, parentPort, isMainThread } from 'node:worker_threads';
import { once } from 'node:events';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { composeFullSong, buildPerformance } from '../src/engine.js';

if (!isMainThread) {
  globalThis.self = globalThis;
  globalThis.fetch = async url => new Response(fs.readFileSync(url));
  self.postMessage = (msg, transfer) => parentPort.postMessage(msg, transfer);
  await import('../dist/spessa_worker.bundle.js');
  parentPort.on('message', data => self.onmessage({data}));
} else {
  const w = new Worker(new URL(import.meta.url));
  const timeout = setTimeout(() => { w.terminate(); throw Error("Worker timeout"); },15000);
  try {
    w.postMessage({ type:'init', jobId:1, bankUrl:'assets/soundfonts/GeneralUser-GS.sf3' });
    const [init] = await once(w, 'message');
    assert.equal(init.type,'init_ok');
    const small = composeFullSong({primaryStyleId:'surf_rock',meter:'4/4',bpm:130,structure:'simple'},12345);
    const long = { ...small, sections: Array(30).fill(small.sections[0]) };
    const send = (song, jobId) => w.postMessage({ type:'render', jobId, performance:buildPerformance(song,{availablePresets:init.presets}) });
    const waiting = once(w,'message');
    send(long,2);
    await new Promise(r=>setTimeout(r,35));
    const t = performance.now();
    w.postMessage({type:'cancel',jobId:2});
    const [cancel] = await waiting;
    const ms = Math.round(performance.now()-t);
    assert.equal(cancel.type,'render_canceled');
    const { channel,filled,totalSamples } = cancel.progress;
    assert(channel===0 && filled>0 && filled<totalSamples);
    send(small,3);
    const [done] = await once(w,'message');
    assert(done.type==='render_ok' && done.jobId===3 && done.bundle.stems.lead.peak>0);
    console.log({channel,filled,totalSamples,cancelAckMs:ms,subsequentRender:done.type});
  } finally { clearTimeout(timeout); await w.terminate(); }
}

// Two requests can be made while one bank fetch is in flight. The first
// promise must explicitly reject, not remain stranded by a listener overwrite.
if (isMainThread) {
  const {createSpessaAudioEngine} = await import('../src/engine.js');
  globalThis.Worker = class extends EventTarget {
    constructor(){
      super();
      this.thread=new Worker(new URL(import.meta.url));
      this.thread.on('message',data=>this.dispatchEvent(new MessageEvent('message',{data})));
    }
    postMessage(data){this.thread.postMessage(data)}
    terminate(){this.thread.terminate()}
  };
  const engine=createSpessaAudioEngine({bankUrl:'assets/soundfonts/GeneralUser-GS.sf3'});
  const timeLimit=setTimeout(()=>{engine.dispose(); throw Error('Cold startup left an unresolved request')},15000);
  try {
    const requests=[12,31].map(seed=>engine.renderPerformance(composeFullSong({primaryStyleId:'surf_rock',structure:'simple',bpm:142,meter:'4/4'},seed)));
    const [a,b]=await Promise.allSettled(requests);
    assert(a.status==='rejected' && a.reason.code==='RENDER_CANCELED');
    assert(b.status==='fulfilled' && b.value.stems.lead.peak>0);
    console.log('Cold startup replaced prior request and settled both promises.');
  } finally {clearTimeout(timeLimit); engine.dispose()}
}

// Exercise the real bundled browser API against the deployed worker. An explicit
// bank URL selects single-worker mode, so this test uses the verified manifest.
if (isMainThread) {
  const game = await import('../dist/rnr_engine.esm.js');
  const manifest = JSON.parse(fs.readFileSync('assets/soundfonts/manifest.json'));
  const bank = manifest.banks.find(b => b.id === manifest.activeBankId);
  const browserWorker = globalThis.Worker;
  const savedFetch = globalThis.fetch;
  const live = new Set(), stopped = [], requests = [];
  let bankReads = 0;
  globalThis.fetch = async url => {
    if (url === bank.path) ++bankReads;
    return new Response(fs.readFileSync(url));
  };
  globalThis.Worker = class extends browserWorker {
    constructor(url) {
      super(url);
      live.add(this);
    }
    postMessage(msg) {
      if (msg.type === 'render') requests.push(msg.options.roles);
      super.postMessage(msg);
    }
    terminate() {
      live.delete(this);
      stopped.push(this.thread.terminate());
    }
  };
  const song = game.composeGenreSong('hard_bop', 52, {structure:'simple', bandChemistry:82});
  const options = {sampleRate:22050, releaseSec:.25};
  const serial = game.createSpessaAudioEngine({parallel:false});
  const parallel = game.createSpessaAudioEngine({parallel:true});
  const timeout = setTimeout(() => {
    serial.dispose();
    parallel.dispose();
    throw Error('Paired render did not settle');
  }, 30000);
  try {
    const baseline = await serial.renderPerformance(song, options);
    assert.equal(live.size, 1);
    serial.dispose();
    assert.equal(live.size, 0);
    const init = await parallel.initBank();
    assert.equal(init.bankInfo.sha256, bank.sha256);
    assert.equal(bankReads, 1, 'share one fetch of the compressed bank');
    assert.equal(live.size, 2);
    const canceled = parallel.renderPerformance(song, options);
    // Wait for both worker tasks to be submitted, before either replies.
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(parallel.getStatus().status, 'rendering');
    parallel.cancelActiveRender();
    await assert.rejects(canceled, {code:'RENDER_CANCELED'});
    assert.equal(live.size, 2,'cancel should keep both decoded banks');
    const result = await parallel.renderPerformance(song, options);
    assert.equal(live.size, 2);
    assert.equal(bankReads,1,'the main bank was re-fetched');
    assert.equal(requests.length,5);
    assert.equal(requests[0],undefined);
    assert.deepEqual(requests.slice(1,3),requests.slice(3,5));
    assert.deepEqual(requests.slice(3,5).flat().sort(),['bass','chords','drums','lead']);
    assert.deepEqual(result.actualPresets, baseline.actualPresets);
    assert.deepEqual(result.sectionTimeline, baseline.sectionTimeline);
    assert.deepEqual(result.stems, baseline.stems);
    const mixed = game.mixAndMasterStems(result);
    const reference = game.mixAndMasterStems(baseline);
    for (const channel of ['left','right']) assert.deepEqual(mixed[channel], reference[channel]);
    console.log('Both parallel workers canceled, then reproduced all serial stems and the stereo master bit-for-bit.');
  } finally {
    clearTimeout(timeout);
    serial.dispose();
    parallel.dispose();
    await Promise.all(stopped);
    globalThis.Worker = browserWorker;
    globalThis.fetch = savedFetch;
  }
}
