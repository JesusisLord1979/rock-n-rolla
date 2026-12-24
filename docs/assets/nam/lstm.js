// SPDX-License-Identifier: MIT
// Repack the contiguous NAM row-major matrices for the 3x24 SIMD kernel.
// For each four-cell block, emit bias then every column in IFGO order.
function packStack(heap,w) {
  let read=0, write=320;
  for(let layer=0;layer<3;layer++){
    const columns=layer===0?25:48;
    const bias=read+96*columns;
    for(let row=0;row<24;row+=4){
      for(let col=-1;col<columns;col++){
        for(let gate=0;gate<4;gate++){
          for(let lane=0;lane<4;lane++){
            const r=row+24*gate+lane;
            heap[write++]=w[col<0 ? bias+r : read+r*columns+col];
          }
        }
      }
    }
    const state=bias+96;
    heap.set(w.slice(state,state+24),129+24*layer);
    heap.set(w.slice(state+24,state+48),201+24*layer);
    read=state+48;
  }
  heap.set(w.slice(read),write);
}

// Each insert owns its recurrent state. The API takes one mono render quantum.
export function createLeadAmp(module, model, drive) {
  const h=model.config.hidden_size;
  const biasEnd=4*h*(h+2);
  const w=model.weights;
  const stack=h===24 && model.config.num_layers===3;
  if(!Number.isInteger(h)||h<1||h>32||(!stack&&model.config.num_layers!==1)||
      w.length!==(stack?12073:biasEnd+3*h+1)||!w.every(Number.isFinite)) throw Error('Invalid LSTM');
  const {memory,run}=new WebAssembly.Instance(module).exports;
  if((run.length===1)!==stack) throw Error('Wrong amp module for this model.');
  const heap=new Float32Array(memory.buffer);
  if(stack)packStack(heap,w);
  else{
    heap.set(w.slice(biasEnd,biasEnd+h),129);
    heap.set(w.slice(biasEnd+h,biasEnd+2*h),161);
    heap.set(w.slice(0,biasEnd),321);
    heap.set(w.slice(biasEnd+2*h),321+biasEnd);
  }
  const loudness=model.metadata?.loudness;
  const level=Number.isFinite(loudness)?10**(Math.min(24,-18-loudness)/20):1;
  return (src,dst,offset=0,count=128)=>{
    if(!Number.isInteger(count)||count<1||count>128)throw Error('Unsupported render block length.');
    for(let i=0;i<count;i++)heap[i]=src?src[offset+i]*drive:0;
    run(count,h);
    for(let i=0;i<count;i++)dst[offset+i]=heap[i]*level;
  };
}
