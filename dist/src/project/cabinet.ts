import {renderInsert,aborted} from './offline_render.ts'
export interface CabinetImpulse {
  name: string
  sampleRate: number
  channels: number[][]
  gainDb: number
}
export function validateImpulse(ir: CabinetImpulse) {
  if (!ir || typeof ir.name!=='string' || !Number.isInteger(ir.sampleRate) || ir.sampleRate<8000 || ir.sampleRate>192000 ||
      !Number.isFinite(ir.gainDb) || ir.gainDb < -36 || ir.gainDb>12 ||
      !Array.isArray(ir.channels) || ![1,2].includes(ir.channels.length)) throw Error('Invalid cabinet impulse.')
  const length=ir.channels[0]?.length
  if (!length || length>4096 || ir.channels.some(ch=>!Array.isArray(ch) || ch.length!==length ||
      !ch.every(v=>Number.isFinite(v) && Math.abs(v)<=1))) throw Error('Cabinet impulses require up to 4096 finite frames per channel.')
}
export async function readCabinetImpulse(file: File, sampleRate: number): Promise<CabinetImpulse> {
  if (file.size>256*1024) throw Error('Choose a short cabinet impulse WAV (up to 4096 frames).')
  const decoder=new OfflineAudioContext(2,1,sampleRate)
  const audio=await decoder.decodeAudioData(await file.arrayBuffer())
  const ir={name:file.name,sampleRate,channels:Array.from({length:audio.numberOfChannels},(_,i)=>Array.from(audio.getChannelData(i))),gainDb:0}
  validateImpulse(ir)
  return ir
}
export interface StereoStem {left:Float32Array<ArrayBuffer>; right:Float32Array<ArrayBuffer>; peak:number}
export async function applyCabinet(stem:StereoStem, sampleRate:number, ir:CabinetImpulse,signal?:AbortSignal): Promise<StereoStem> {
  if(signal?.aborted)throw aborted()
  validateImpulse(ir)
  const render=new OfflineAudioContext(2,stem.left.length,sampleRate)
  const source=render.createBufferSource()
  source.buffer=render.createBuffer(2,stem.left.length,sampleRate)
  source.buffer.copyToChannel(stem.left,0)
  source.buffer.copyToChannel(stem.right,1)
  const taps=Math.max(1,Math.round(ir.channels[0].length*sampleRate/ir.sampleRate))
  const impulse=render.createBuffer(ir.channels.length,taps,sampleRate)
  ir.channels.forEach((samples,ch)=>{
    const dst=impulse.getChannelData(ch)
    for(let i=0;i<taps;i++){
      const pos=i*ir.sampleRate/sampleRate,k=Math.floor(pos),f=pos-k
      dst[i]=((samples[k]??0)*(1-f)+(samples[k+1]??0)*f)*ir.sampleRate/sampleRate
    }
  })
  const cab=render.createConvolver()
  cab.normalize=false
  cab.buffer=impulse
  const gain=render.createGain()
  gain.gain.value=10**(ir.gainDb/20)
  source.connect(cab).connect(gain).connect(render.destination)
  const buffer=await renderInsert(render,source,[cab,gain],signal)
  const left=buffer.getChannelData(0),right=buffer.getChannelData(1)
  let peak=0
  for(let i=0;i<left.length;i++) peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]))
  return {left,right,peak}
}
