// OfflineAudioContext has no close()/cancel() API. Detach expensive nodes
// immediately on supersession, and never publish a stale render or its error.
export function aborted(){
  return Object.assign(Error('Superseded offline insert'),{code:'RENDER_CANCELED'})
}
export function renderInsert(ctx:OfflineAudioContext,source:AudioBufferSourceNode,nodes:AudioNode[],signal?:AbortSignal):Promise<AudioBuffer>{
  if(signal?.aborted)return Promise.reject(aborted())
  return new Promise((resolve,reject)=>{
    const cleanup=()=>{
      signal?.removeEventListener('abort',cancel)
      for(const node of [source,...nodes])node.disconnect()
    }
    const cancel=()=>{
      try{source.stop(0)}catch{/* The source has already stopped. */}
      cleanup()
      reject(aborted())
    }
    signal?.addEventListener('abort',cancel,{once:true})
    source.start()
    ctx.startRendering().then(resolve,reject).finally(cleanup)
  })
}
