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
