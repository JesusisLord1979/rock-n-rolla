import fs from 'node:fs';
import assert from 'node:assert/strict';
import {Worker as NodeWorker} from 'node:worker_threads';
import {setTimeout as delay} from 'node:timers/promises';
globalThis.window=globalThis;
globalThis.addEventListener=globalThis.cancelAnimationFrame=()=>{};
globalThis.fetch=async url=>new Response(fs.readFileSync(url));
const workers=[];
globalThis.Worker=class extends EventTarget{
 constructor(path){
  super();
  workers.push(this);
  this.calls=[];
  this.w=new NodeWorker(`
   const {parentPort}=require("node:worker_threads");
   globalThis.self=globalThis;
   globalThis.fetch=async url=>new Response(require("fs").readFileSync(url));
   self.postMessage=(msg,transfer)=>parentPort.postMessage(msg,transfer);
   import(process.cwd()+'/${path}').then(()=>parentPort.on("message",data=>self.onmessage({data})));
  `,{eval:true});
  this.w.on('message',data=>this.dispatchEvent(new MessageEvent('message',{data})));
 }
 postMessage(data){this.calls.push(data.type);this.w.postMessage(data)}
 terminate(){this.disposed=true;this.w.terminate()}
};
const ref={};function el(){return {events:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(k,fn){this.events[k]=fn},style:{},value:'',querySelectorAll(){return []},getContext(){return null}}}
const buttons=['melodyVariation','grooveVariation','harmonyVariation'].map(v=>({dataset:{vary:v}}));
globalThis.document={createElement:el,getElementById:id=>/canvas/i.test(id)?null:(ref[id]??=el()),querySelectorAll:k=>k==='[data-vary]'?buttons:[]};
async function until(check){
 const start=Date.now();
 while(!check()){
  if(Date.now()-start>30000)throw Error('timeout '+check);
  await delay(20)
 }
}
try{
await import(process.cwd()+'/'+(process.argv[2]??'src/app.js'));
const s=window.RNR_WORKSHOP.state;
await until(()=>s.engineStatus==='rendering');
const run=ref.runDistinctivenessBtn.events.click();
await ref.runDistinctivenessBtn.events.click();
await run;
await until(()=>s.engineStatus==='ready'&&s.mixedMaster);
assert.equal(workers.length,2);
assert.equal(workers[1].disposed,true);
assert.equal(workers[1].calls.filter(x=>x==='render').length,6);
assert(!workers[0].calls.includes('cancel'));
assert.equal(s.lastQaReport.pilotFingerprints.length,6);
for (const [k,start] of [['yearRange',1964],['tempoRange',140]]){
 for(let i=0;i<20;i++){
  ref[k].value=start+i;
  ref[k].events.input();
 }
}
assert.equal(workers[0].calls.filter(x=>x==='render').length,1);
ref.tempoRange.events.change();
await until(()=>s.engineStatus==='ready'&&s.mixedMaster&&s.song.bpm===159);
assert.equal(s.song.spec.year,1983);
await delay(280);
assert.equal(workers[0].calls.filter(x=>x==='render').length,2);
ref.tempoRange.value=132;ref.tempoRange.events.input();
await until(()=>s.engineStatus==='rendering');
ref.tempoRange.value=142;ref.tempoRange.events.input();
await until(()=>s.engineStatus==='ready'&&s.mixedMaster&&s.song.bpm===142);
assert.equal(workers[0].calls.filter(x=>x==='render').length,4);
console.log('PASS',workers.map(w=>w.calls),ref.qaPillar2Badge.textContent,s.engineStatus,s.mixedMaster.metrics.lufs)
}finally{workers.forEach(w=>w.terminate())}
