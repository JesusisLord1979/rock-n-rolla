import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createLeadAmp} from '../../assets/nam/lstm.js';
import {validateAmp} from '../../src/project/amp.ts';

const raw=await readFile(new URL('../../assets/nam/deluxe.nam',import.meta.url));
const model=JSON.parse(raw);
const bytes=await readFile(new URL('../../assets/nam/deluxe-lstm.wasm',import.meta.url));
const module=await WebAssembly.compile(bytes);
const sigmoid=x=>1/(1+Math.exp(-x));

function reference(weights){
  let offset=0;
  const layers=[];
  for(const cols of [25,48,48]){
    const matrix=weights.slice(offset,offset+96*cols);
    offset+=96*cols;
    const bias=weights.slice(offset,offset+96);
    const state=weights.slice(offset+96,offset+120);
    const cells=weights.slice(offset+120,offset+144);
    offset+=144;
    layers.push(input=>{
      const x=[...input,...state];
      const gates=bias.map((b,r)=>x.reduce((s,v,i)=>s+matrix[r*cols+i]*v,b));
      for(let k=0;k<24;k++){
        cells[k]=cells[k]*sigmoid(gates[k+24])+sigmoid(gates[k])*Math.tanh(gates[k+48]);
        state[k]=Math.tanh(cells[k])*sigmoid(gates[k+72]);
      }
      return state;
    });
  }
  return sample=>layers.reduce((x,layer)=>layer(x),[sample])
    .reduce((s,v,i)=>s+weights[offset+i]*v,weights.at(-1));
}

test('Deluxe capture integrity and dimensions',()=>{
  validateAmp({preset:'deluxe',cabinet:'none',driveDb:0});
  validateAmp({preset:'custom',capture:{name:'Deluxe',json:raw.toString()},cabinet:'none',driveDb:0});
  assert.equal(createHash('sha256').update(raw).digest('hex'),'511c57a783d65363cb46bc6898681bd94dc7ba8c3e95fdccb18b00d0e39d5b5d');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),'300c55b410a592c7d5fb5b145c01fc046fc4311e730aed66f189b8dc23e011db');
  assert.equal(model.weights.length,12073);
  assert.equal(model.sample_rate,48000);
});

test('Deluxe impulse response agrees with scalar IFGO reference across block boundaries',()=>{
  const run=createLeadAmp(module,model,1);
  const step=reference(model.weights);
  const input=new Float32Array(401);
  input[0]=.1;
  input[128]=-.05;
  input[253]=.2;
  const output=input.slice();
  for(let i=0;i<input.length;i+=128)run(output,output,i,Math.min(128,input.length-i));
  const peak=Math.max(...output.map(Math.abs));
  assert(peak>.01 && peak<1);
  const error=Math.max(...Array.from(input,(v,i)=>Math.abs(output[i]-step(v))));
  assert(error<.00001,'maximum scalar/SIMD deviation '+error);
  const replay=createLeadAmp(module,model,1);
  const copy=input.slice();
  for(let i=0;i<input.length;i+=39)replay(copy,copy,i,Math.min(39,input.length-i));
  assert.deepEqual(copy,output);
});
