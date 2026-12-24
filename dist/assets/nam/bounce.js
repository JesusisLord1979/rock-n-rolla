// Off-thread NAM inference for full-length exports. The worklet and this worker
// share the same Emscripten loader and wasm binary. No playback clock is needed.
import {createLeadAmp} from './lstm.js';

self.onmessage = async ({data:{samples,rate,model,drive,runtime}}) => {
  let dsp, id;
  try {
    if (!runtime) {
      const parsed=JSON.parse(model);
      const file=parsed.config.num_layers===3?'./deluxe-lstm.wasm':'./lead-lstm.wasm';
      const response=await fetch(new URL(file,import.meta.url));
      if (!response.ok) throw Error('Lead amp unavailable ('+response.status+').');
      const module=await WebAssembly.compile(await response.arrayBuffer());
      const render=createLeadAmp(module,parsed,drive);
      for(let i=0;i<samples.length;i+=128)render(samples,samples,i,Math.min(128,samples.length-i));
      self.postMessage({samples},[samples.buffer]);
      return;
    }
    const {default:createNamEngine}=await import('./engine.js');
    dsp = await createNamEngine({ wasmBinary: runtime });
    const block = 128;
    id = dsp._nam_createInstance(rate,block);
    if (!(id>0)) throw Error('Cannot allocate NAM instance.');
    const bytes = dsp.lengthBytesUTF8(model)+1;
    const ptr = dsp._malloc(bytes);
    try {
      dsp.stringToUTF8(model,ptr,bytes);
      if (!dsp._nam_loadModel(id,ptr,0.5)) {
        throw Error(dsp.UTF8ToString(dsp._nam_getLastError()) || 'Unsupported NAM model.');
      }
    } finally { dsp._free(ptr); }
    if (dsp._nam_getExpectedSampleRate(id)!==rate) throw Error('NAM sample rate mismatch.');
    const offset = dsp._nam_getBuffer(id)>>>2;
    for (let i=0; i<samples.length; i+=block) {
      const count=Math.min(block,samples.length-i);
      const src=dsp.HEAPF32;
      for (let j=0;j<count;j++) src[offset+j]=samples[i+j]*drive;
      dsp._nam_process(id,count);
      const dst=dsp.HEAPF32;
      for (let j=0;j<count;j++) samples[i+j]=dst[offset+j];
    }
    self.postMessage({samples},[samples.buffer]);
  } catch (err) {
    self.postMessage({error:err.message || 'NAM bounce failed.'});
  } finally {
    if (id>0) dsp._nam_destroyInstance(id);
    self.close();
  }
};
