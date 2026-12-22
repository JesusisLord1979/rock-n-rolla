import assert from 'node:assert/strict';
import {mixAndMasterStems} from '../src/dsp.js';
for(const sr of [22050,44100]){
 const length=sr*4;
 const tone=f=>{
   const x=Float32Array.from({length},(_,i)=>f(i/sr));
   return {left:x,right:x};
 };
 const sin=(t,h)=>Math.sin(2*Math.PI*t*h);
 const stems={
  lead:tone(t=>.075*(sin(t,440)+.25*sin(t,1320))*Math.exp(-4*(t%.33))),
  chords:tone(t=>.045*(sin(t,220)+sin(t,830))*(1+.68*sin(t,1.25))),
  bass:tone(t=>.09*sin(t,55)*Math.exp(-5*(t%.5))),
  drums:tone(t=>.24*Math.exp(-33*(t%.25))*(sin(t,91)+.7*sin(t,3109)))
 };
 const bundle={length,stems,sampleRate:sr,eraMode:true};
 for(const recording of ['horn','disc','mono','early','tape','glass','war','modern','digital']){
   const a=mixAndMasterStems(bundle,{recording});
   const m=a.metrics;
   console.log(sr,recording,m.lufs,m.peakDbfs,m.crestDb);
   assert(m.passed&&!m.nanCount&&!m.clippingRatio);
   assert.equal(a.left.every((x,i)=>x===a.right[i]),['horn','disc','mono','digital'].includes(recording));
   if(['war','modern'].includes(recording)){
     const b=mixAndMasterStems(bundle,{recording,matchLevel:true});
     assert(Math.abs(b.metrics.lufs+14)<.2);
     assert(Math.abs(m.crestDb-b.metrics.crestDb)<.03);
   }
   if(recording==='horn'){
     const b=mixAndMasterStems(bundle,{recording,surface:true});
     assert.notDeepEqual(a.left,b.left);
   }
 }
}
