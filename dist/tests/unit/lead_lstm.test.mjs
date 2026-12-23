import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createLeadAmp} from '../../assets/nam/lstm.js';

const bytes=await readFile(new URL('../../assets/nam/lead-lstm.wasm',import.meta.url));
const module=await WebAssembly.compile(bytes);
const sigmoid=x=>1/(1+Math.exp(-x));

test('Checked kernel matches WABT build',()=>{
  assert.equal(createHash('sha256').update(bytes).digest('hex'),'6b93137c14757d283f3839843fc3d2dca90a288f9b94c0a31407838b7f5d230a');
});

for(const h of [1,2,8,32])test('Native IFGO reference at '+h+' hidden units, across block boundaries',()=>{
  const rows=h*4, cols=h+1, bias=rows*cols, init=bias+rows;
  const weights=Array.from({length:init+h*3+1},(_,i)=>Math.cos(7.25*i)*.07);
  const model={config:{num_layers:1,hidden_size:h},weights};
  const kernel=createLeadAmp(module,model,1.3);
  const input=Float32Array.from({length:277},(_,i)=>Math.sin(i*.29)*.6);
  const out=new Float32Array(input.length);
  for(let n=0;n<input.length;n+=128)kernel(input,out,n,Math.min(128,input.length-n));
  const y=weights.slice(init,init+h),c=weights.slice(init+h,init+2*h);
  for(let t=0;t<input.length;t++){
    const x=[input[t]*1.3,...y];
    const gates=Array.from({length:rows},(_,r)=>x.reduce((v,u,k)=>v+weights[r*cols+k]*u,weights[bias+r]));
    for(let i=0;i<h;i++){
      c[i]=c[i]*sigmoid(gates[h+i])+sigmoid(gates[i])*Math.tanh(gates[2*h+i]);
      y[i]=Math.tanh(c[i])*sigmoid(gates[3*h+i]);
    }
    const sample=y.reduce((sum,v,i)=>sum+v*weights[init+2*h+i],weights.at(-1));
    assert(Math.abs(sample-out[t])<1e-6,'Mismatch at frame '+t);
  }
});
