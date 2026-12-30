import test from 'node:test';
import assert from 'node:assert/strict';
import {createRibbonReturn,guitarEQ,harpSlapback,bulletDrive} from '../../src/project/lane_dsp.js';

// Impulse tests avoid dependence on any particular recorded note.
const sr=48000;
function impulse(count=sr){
  const left=new Float32Array(count);
  left[0]=.01;
  return {left,right:left.slice(),peak:left[0]};
}
function magnitude(samples,hz){
  let x=0,y=0;
  for(let i=0;i<samples.length;i++){
    const phi=2*Math.PI*i*hz/sr;
    x+=samples[i]*Math.cos(phi);
    y+=samples[i]*Math.sin(phi);
  }
  return Math.hypot(x,y);
}

test('The ribbon takes the weight out of the lows and the edge off the top, then clears before the bridge',()=>{
  const filter=createRibbonReturn(sr,[{key:'bridge',startSec:.5,endSec:1}]);
  const response=Float64Array.from({length:sr*1.5},(_,i)=>filter(i===0||i===sr*.75?1:0,i));
  // Dry response ends before the first hall reflection at 41.1 ms.
  const direct=response.subarray(0,1900),mid=magnitude(direct,800);
  assert(mid>.42&&mid<.47);
  assert(magnitude(direct,55)<mid*.08);
  assert(magnitude(direct,10000)<mid*.09);
  assert(response.subarray(2000,sr*.46).some(x=>Math.abs(x)>1e-6));
  assert(response.subarray(sr*.5).every(x=>x===0));
});
test('Chicago bullet mic and guitar presence have different responses, with a single 79 ms harp reflection',()=>{
  const reed=impulse();
  bulletDrive(reed,sr,true);
  const center=magnitude(reed.left,1350);
  assert(center>0&&center>magnitude(reed.left,60)*4);
  assert(center>magnitude(reed.left,10000)*4);
  assert.deepEqual(reed.left,reed.right);
  const reply=impulse();
  harpSlapback(reply,sr);
  const start=Math.round(sr*.079);
  assert(reply.left.subarray(1,start).every(x=>x===0));
  assert(reply.left[start]>0);
  const tail=reply.left.subarray(start);
  assert(Math.abs(magnitude(tail,0)/reply.left[0]-.15)<.0001);
  assert(magnitude(tail,8000)<magnitude(tail,500)*.16);
  assert.deepEqual(reply.left,reply.right);
  const direct=impulse(),early=impulse();
  guitarEQ(direct,sr,'presence');guitarEQ(early,sr,'lowpass');
  assert(magnitude(direct.left,8000)>magnitude(direct.left,400)*1.3);
  assert(magnitude(early.left,10000)<magnitude(early.left,400)*.22);
});
