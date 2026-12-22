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
globalThis.localStorage=new class extends Map{getItem(k){return this.get(k)}setItem(k,v){this.set(k,v)}};
globalThis.Option=class{constructor(text,value){Object.assign(this,{text,value})}};
URL.createObjectURL=()=> 'assets/soundfonts/GeneralUser-GS.sf3';
URL.revokeObjectURL=()=>{};
try{
 await import('../dist/app.bundle.js');
 const s=RNR_WORKSHOP.state;
 const wait=async(fn)=>await until(()=>s.engineStatus==='ready'&&s.mixedMaster&&fn());
 await wait(()=>true);
 ref.save16.onclick();
 assert(ref.memory16.textContent.includes('at 100%'));
 const seed=s.seed;
 ref.find16.onclick();
 await wait(()=>s.seed!==seed&&s.stemBundle.performance===s.performance);
 assert(!ref.memory16.textContent.includes('at 100%'));
 console.log(ref.memory16.textContent);
 async function change(id,value){
   let prev=s.stemBundle,previousMix=s.mixedMaster;
   ref[id].value=value;ref[id].events.change();
   await wait(()=>id==='recording'?s.mixedMaster!==previousMix:s.stemBundle!==prev);
 }
 await change('bandId','Other band');
 assert(ref.memory16.textContent.includes('0 saved'));
 await change('bandId','');
 assert(ref.memory16.textContent.includes('1 saved'));
 await change('recording','horn');
 assert(s.mixedMaster.left.every((x,i)=>x===s.mixedMaster.right[i]));
 await change('rhythmGear','pad');
 assert.equal(s.performance.resolvedPrograms.chords.program,89);
 ref.sf16.files=[{name:'fixture.sf3'}];
 const opts=[];
 ref.patch16.replaceChildren=()=>{};ref.patch16.add=x=>opts.push(x);
 await ref.sf16.onchange();
 assert(opts.length);
 await wait(()=>s.stemBundle.performance===s.performance);
 const n=opts.find(o=>o.text.includes('Grand Piano'));
 ref.patch16.value=n.value;
 ref.patch16.onchange();
 await wait(()=>s.stemBundle.actualPresets.lead.includes('Grand Piano'));
 console.log('PASS · catalog, search, band isolation, mono mix, synth pad, specialist worker',s.stemBundle.actualPresets);
}finally{workers.forEach(w=>w.terminate())}
