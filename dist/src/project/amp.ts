// Optional insert after SpessaSynth. Only PCM enters the DSP branch.
import { applyCabinet, type CabinetImpulse, type StereoStem } from './cabinet.ts'

export const ampPresets = Object.freeze({glass:'Glass combo', copper:'Copper drive', iron:'Iron stack', deluxe:'Deluxe Reverb · captured'})
export const cabinetPresets = Object.freeze({none:'Direct', open:'Open 1 × 12', closed:'Closed 4 × 12'})
export interface NeuralAmp {
  preset: keyof typeof ampPresets | 'custom'
  driveDb: number
  cabinet: keyof typeof cabinetPresets
  capture?: { name: string; json: string }
}

// Compact original LSTMs with analytically designed gates. The first cell is
// the asymmetrical clipping stage. The second stores a low-frequency contour.
// NAM packs row-major IFGO matrices, biases, initial h/c, then a linear head.
function circuit(preset: Exclude<keyof typeof ampPresets,'deluxe'>) {
  const [gain, bias, feedback, bass, output] = {
    glass:  [1.9, .28, .12, .12, .57],
    copper: [5.4, 2.1, .26, .26, .33],
    iron:   [17, -.7, .43, .42, .23]
  }[preset]
  return JSON.stringify({
    version:'0.5.4', architecture:'LSTM', sample_rate:44100,
    metadata:{name:ampPresets[preset]}, config:{num_layers:1, input_size:1, hidden_size:2},
    weights:[
      bias,0,0, 0,0,0,  0,0,0, 0,0,0,
      gain,feedback,-bass, gain,0,0,  0,0,0, 0,0,0,
      2,-3.5, -3.5,3.5, 0,0, 7,7,
      0,0, 0,0,
      output,-bass*output,0
    ]
  })
}

const positive = (v:number, max:number) => Number.isInteger(v) && v>0 && v<=max
// Limit imports to small mono models before crossing the wasm boundary.
function inspect(json:string) {
  if (typeof json!=='string' || json.length>1024*1024) throw Error('Choose a NAM model of at most 1 MiB.')
  const m=JSON.parse(json)
  if (![44100,48000].includes(m?.sample_rate)) throw Error('Use a 44.1 or 48 kHz NAM model.')
  const a2=m.architecture==='SlimmableContainer'
  const variants=a2?m.config?.submodels:[{model:m}]
  if (!Array.isArray(variants)||!positive(variants.length,4)) throw Error('Invalid NAM container.')
  for (const entry of variants) {
    const {architecture, weights, config:c, sample_rate:rate}=entry?.model??{}
    if (!Array.isArray(weights)||!positive(weights.length,65536)||!weights.every(Number.isFinite)||
        rate!==m.sample_rate || (c?.in_channels??1)!==1 || (c?.out_channels??1)!==1)
      throw Error('Invalid mono NAM weights or sample rate.')
    if (architecture==='LSTM' && !a2) {
      const h=c?.hidden_size, n=c?.num_layers
      const count=4*h*(h+2)+2*h+(n-1)*(4*h*(2*h+1)+2*h)+h+1
      if (c?.input_size!==1||!positive(n,4)||!positive(h,32)||count!==weights.length)
        throw Error('Unsupported LSTM dimensions.')
    } else if (architecture==='WaveNet') {
      if (!Array.isArray(c?.layers)||!positive(c.layers.length,4)) throw Error('Invalid WaveNet.')
      for (const l of c.layers) {
        if (!positive(l?.channels,32)||!positive(l.input_size,32)||l.condition_size!==1||
            !Array.isArray(l.dilations)||!positive(l.dilations.length,48)||
            !l.dilations.every((d:number)=>positive(d,4096))||
            !(Array.isArray(l.kernel_sizes)?l.kernel_sizes:[l.kernel_size]).every((k:number)=>positive(k,32)))
          throw Error('Unsupported WaveNet dimensions.')
      }
    } else throw Error('Choose a compact mono LSTM, WaveNet or A2 model.')
  }
  return m.sample_rate as number
}

export function validateAmp(rig:NeuralAmp) {
  if (!rig || typeof rig.cabinet!=='string'||!Object.hasOwn(cabinetPresets,rig.cabinet)||
      !Number.isFinite(rig.driveDb)||rig.driveDb< -18||rig.driveDb>18) throw Error('Invalid cabinet or input trim.')
  if (rig.preset==='custom') {
    if (!rig.capture||typeof rig.capture.name!=='string'||rig.capture.name.length>255) throw Error('Missing NAM capture.')
    inspect(rig.capture.json)
  } else if (typeof rig.preset!=='string'||!Object.hasOwn(ampPresets,rig.preset)||rig.capture!==undefined)
    throw Error('Unknown amp model.')
}
// The larger SIMD engine is a local user option. Only the audited upstream
// binary is accepted, never arbitrary executable content from a project file.
let namRuntime:ArrayBuffer|undefined
export async function setNAMRuntime(bytes:ArrayBuffer) {
  if (bytes.byteLength>1024*1024) throw Error('Choose nam-engine.wasm version 4.1.0.')
  const copy=bytes.slice(0)
  const digest=await crypto.subtle.digest('SHA-256',copy)
  const hex=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')
  if (hex!=='1b287eda16341998b39c17c060080c7d4c4a9cbdcbbab5c767b61581e5e626d1')
    throw Error('Expected the unmodified nam-engine.wasm from neural-amp-modeler-wasm 4.1.0.')
  namRuntime=copy
}
// Minimal v128.const module. Validate the actual instruction set, not a UA name.
export function supportsSimd():boolean {
  try{
    return WebAssembly.validate(Uint8Array.of(0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,
      3,2,1,0,10,22,1,20,0,253,12,...Array(16).fill(0),11))
  }catch{return false}
}
async function getDeluxe(base?:string,signal?:AbortSignal) {
  if(!supportsSimd())throw Error('Deluxe Reverb requires WebAssembly SIMD.')
  const response=await fetch(new URL('deluxe.nam',assetRoot(base)),{signal})
  if (!response.ok) throw Error('Deluxe model unavailable.')
  const bytes=await response.arrayBuffer()
  const digest=await crypto.subtle.digest('SHA-256',bytes)
  const hash=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')
  if(hash!=='511c57a783d65363cb46bc6898681bd94dc7ba8c3e95fdccb18b00d0e39d5b5d')
    throw Error('Deluxe model integrity failure.')
  return new TextDecoder().decode(bytes)
}
async function prepare(rig:NeuralAmp, base?:string, signal?:AbortSignal) {
  validateAmp(rig)
  const model=rig.preset==='custom'?rig.capture!.json:
    rig.preset==='deluxe'?await getDeluxe(base,signal):circuit(rig.preset)
  const {architecture,config}=JSON.parse(model)
  const stacked=architecture==='LSTM'&&config.num_layers===3&&config.hidden_size===24
  const builtin=architecture==='LSTM'&&(config.num_layers===1||stacked)
  if(!builtin&&!namRuntime) throw Error('Import nam-engine.wasm 4.1.0 first for A2, WaveNet or multi-layer models.')
  return {model,stacked,rate:inspect(model),drive:10**(rig.driveDb/20),runtime:builtin?undefined:namRuntime}
}

// Original cabinet impulse. A high-pass resonance, cone break-up peak,
// presence notch and two low-pass poles feed delayed baffle reflections.
function speaker(kind:NeuralAmp['cabinet'],rate:number):CabinetImpulse|null {
  if (kind==='none') return null
  const closed=kind==='closed'
  let taps=Array<number>(Math.round(rate*.023)).fill(0)
  taps[0]=.72
  taps[Math.round(rate*.00052)]=closed?.14:-.17
  taps[Math.round(rate*.00147)]=closed?-.085:.10
  function band(type:'high'|'low'|'bell', hz:number, q:number, db=0) {
    const w=2*Math.PI*hz/rate, c=Math.cos(w), a=Math.sin(w)/(2*q), g=10**(db/40)
    const b=type==='high'?(1+c)/2:(1-c)/2
    const [b0,b1,b2]=type==='bell'?[1+a*g,-2*c,1-a*g]:[b,type==='high'?-2*b:2*b,b]
    let x1=0,x2=0,y1=0,y2=0
    taps=taps.map(x=>{
      const y=(x*b0+x1*b1+x2*b2+2*c*y1-(1-a/g)*y2)/(1+a/g)
      x2=x1;x1=x;y2=y1;y1=y
      return y
    })
  }
  band('high',closed?83:109,closed?1.43:.96)
  band('bell',closed?550:840,1.55,closed?-3:1.8)
  band('bell',closed?2310:3200,1.6,4)
  band('bell',closed?3380:4100,2.8,-4)
  band('low',closed?4050:5530,.71)
  band('low',closed?5300:6800,.86)
  return {name:cabinetPresets[kind],sampleRate:rate,channels:[taps],gainDb:0}
}

const assetRoot = (base?:string) => new URL(base??'assets/nam/', location.href)
const cancelled = () => Object.assign(Error('Amp render cancelled.'),{code:'RENDER_CANCELED'})

function bounce(samples: Float32Array<ArrayBuffer>, settings:Awaited<ReturnType<typeof prepare>>, base?:string, signal?:AbortSignal) {
  return new Promise<Float32Array<ArrayBuffer>>((resolve,reject)=>{
    const worker=new Worker(new URL('bounce.js',assetRoot(base)),{type:'module'})
    const timer=setTimeout(()=>fail(Error('NAM render timed out. Try a smaller model.')),180000)
    function stop(){clearTimeout(timer);signal?.removeEventListener('abort',abort);worker.terminate()}
    function fail(e:Error){stop();reject(e)}
    function abort(){fail(cancelled())}
    signal?.addEventListener('abort',abort,{once:true})
    worker.onerror=e=>fail(Error(e.message||'Cannot load local NAM engine.'))
    worker.onmessage=({data})=>{
      stop()
      if (data.error) reject(Error(data.error))
      else resolve(data.samples)
    }
    worker.postMessage({...settings,samples},[samples.buffer])
  })
}

async function convert(samples:Float32Array<ArrayBuffer>,from:number,to:number,length:number) {
  if (from===to) return samples
  const ctx=new OfflineAudioContext(1,length,to)
  const source=ctx.createBufferSource()
  source.buffer=ctx.createBuffer(1,samples.length,from)
  source.buffer.copyToChannel(samples,0)
  source.connect(ctx.destination)
  source.start()
  return (await ctx.startRendering()).getChannelData(0)
}

export async function applyNeuralAmp(stem:StereoStem,sampleRate:number,rig:NeuralAmp,
    options:{signal?:AbortSignal;assetBaseUrl?:string}={}):Promise<StereoStem> {
  const {signal,assetBaseUrl}=options
  const frames=stem.left.length
  if (![22050,44100,48000].includes(sampleRate)||!frames||frames!==stem.right.length)
    throw Error('Invalid amp source.')
  function guard(){if(signal?.aborted) throw cancelled()}
  guard()
  const settings=await prepare(rig,assetBaseUrl,signal).catch(error=>{guard();throw error})
  guard()
  const mono=new Float32Array(frames)
  for(let i=0;i<frames;i++) mono[i]=(stem.left[i]+stem.right[i])*.5
  const atRate=await convert(mono,sampleRate,settings.rate,Math.ceil(frames*settings.rate/sampleRate))
  guard()
  const processed=await bounce(atRate,settings,assetBaseUrl,signal)
  guard()
  const samples=await convert(processed,settings.rate,sampleRate,frames)
  guard()
  let dc=0,peak=0
  const alpha=1-Math.exp(-2*Math.PI*28/sampleRate)
  for(let i=0;i<frames;i++){
    const x=samples[i]
    if (!Number.isFinite(x)) throw Error('Non-finite NAM signal. Bypass this model.')
    dc+=alpha*(x-dc)
    samples[i]=x-dc
    peak=Math.max(peak,Math.abs(samples[i]))
  }
  if (peak<1e-8&&stem.peak>1e-5) throw Error('The loaded amp model returned silence.')
  const cabinet=speaker(rig.cabinet,sampleRate)
  const wet={left:samples,right:samples,peak}
  const result=cabinet?await applyCabinet(wet,sampleRate,cabinet,signal):wet
  guard()
  if (!Number.isFinite(result.peak)) throw Error('Invalid cabinet output.')
  if (result.peak>.88){
    const scale=.88/result.peak
    for(let i=0;i<frames;i++){
      result.left[i]*=scale
      if (result.right!==result.left) result.right[i]*=scale
    }
    result.peak=.88
  }
  if (result.left===result.right) result.right=result.left.slice()
  return result
}

// Real-time insert for a game host. Use a context at the model sample rate.
// The Workshop uses the cancellable worker above for repeatable exports.
const worklets=new WeakMap<AudioContext, Promise<unknown>>()
export async function attachLiveAmp(context:AudioContext,rig:NeuralAmp,assetBaseUrl?:string) {
  const {model,drive,rate,runtime,stacked}=await prepare(rig,assetBaseUrl)
  if (context.sampleRate!==rate) throw Error('Use an AudioContext at '+rate+' Hz for this amp.')
  const root=assetRoot(assetBaseUrl)
  if (!context.audioWorklet) throw Error('AudioWorklet requires HTTPS or localhost.')
  let amp
  if (runtime){
    const {NamEngine}=await import(new URL('index.js',root).href)
    await context.audioWorklet.addModule(new URL('nam-worklet.js',root))
    const engine=new NamEngine(context,runtime)
    amp=await engine.createNode()
    try {
      await amp.loadModel(model,{slimSize:.5})
      amp.inputGain.value=drive
    } catch(e){await amp.dispose();throw e}
  } else {
    if (!worklets.has(context)){
      const setup=context.audioWorklet.addModule(new URL('lead-worklet.js',root))
      worklets.set(context,setup)
      setup.catch(()=>worklets.delete(context))
    }
    await worklets.get(context)
    const response=await fetch(new URL(stacked?'deluxe-lstm.wasm':'lead-lstm.wasm',root))
    if(!response.ok) throw Error('Lead amp module unavailable.')
    const module=await WebAssembly.compile(await response.arrayBuffer())
    const node=new AudioWorkletNode(context,'workshop-lead',{
      outputChannelCount:[1],channelCount:1,channelCountMode:'explicit',
      processorOptions:{module,model:JSON.parse(model),drive}
    })
    amp=Object.assign(node,{dispose:()=>{node.port.postMessage('stop');node.disconnect()}})
  }
  try {
    const filter=context.createBiquadFilter()
    filter.type='highpass';filter.frequency.value=28
    amp.connect(filter)
    const cab=speaker(rig.cabinet,rate)
    let output:AudioNode=filter
    if (cab){
      const conv=context.createConvolver()
      conv.normalize=false
      const impulse=context.createBuffer(1,cab.channels[0].length,rate)
      impulse.copyToChannel(Float32Array.from(cab.channels[0]),0)
      conv.buffer=impulse
      output=filter.connect(conv)
    }
    return {input:amp as AudioWorkletNode, output, dispose:async()=>{
      output.disconnect();filter.disconnect();await amp.dispose()
    }}
  } catch(error){await amp.dispose();throw error}
}
