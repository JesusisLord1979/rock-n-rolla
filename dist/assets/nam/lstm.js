// SPDX-License-Identifier: MIT
// Each insert owns its recurrent state. The API takes one mono render quantum.
export function createLeadAmp(module, model, drive) {
  const h=model.config.hidden_size;
  const biasEnd=4*h*(h+2);
  const w=model.weights;
  if(!Number.isInteger(h)||h<1||h>32||model.config.num_layers!==1||
      w.length!==biasEnd+3*h+1||!w.every(Number.isFinite)) throw Error('Invalid LSTM');
  const {memory,run}=new WebAssembly.Instance(module).exports;
  const heap=new Float32Array(memory.buffer);
  heap.set(w.slice(biasEnd,biasEnd+h),129);
  heap.set(w.slice(biasEnd+h,biasEnd+2*h),161);
  heap.set(w.slice(0,biasEnd),321);
  heap.set(w.slice(biasEnd+2*h),321+biasEnd);
  const loudness=model.metadata?.loudness;
  const level=Number.isFinite(loudness)?10**(Math.min(24,-18-loudness)/20):1;
  return (src,dst,offset=0,count=128)=>{
    for(let i=0;i<count;i++)heap[i]=src?src[offset+i]*drive:0;
    run(count,h);
    for(let i=0;i<count;i++)dst[offset+i]=heap[i]*level;
  };
}
