// The two rotors turn independently. Each microphone hears a small variation
// in distance (Doppler delay) and directivity. No oscillator generates audio.
export function rotaryCabinet(stem,rate,fast=false){
  const size=1<<Math.ceil(Math.log2(rate*.004)),mask=size-1;
  const low=new Float32Array(size),high=new Float32Array(size);
  const pole=1-Math.exp(-2*Math.PI*800/rate);
  const slowWheel=2*Math.PI*(fast?5.68:.66)/rate;
  const horn=2*Math.PI*(fast?6.66:.82)/rate;
  function tap(buf,t){
    const idx=Math.floor(t),v=buf[idx&mask];
    return v+(buf[(idx+1)&mask]-v)*(t-idx);
  }
  let bass=0,peak=0;
  for(let i=0;i<stem.left.length;i++){
    const x=(stem.left[i]+stem.right[i])*.5;
    bass+=pole*(x-bass);
    low[i&mask]=bass;
    high[i&mask]=x-bass;
    const woofer=Math.sin(slowWheel*i),treble=Math.sin(horn*i+.86);
    const t=i-rate*.0016;
    const rotor=dir=>{
      const lo=tap(low,t+dir*woofer*rate*.00043);
      const hi=tap(high,t+dir*treble*rate*.00071);
      return .8*(lo*(1+dir*woofer*.18)+hi*(1+dir*treble*.44))+.11*x;
    };
    const l=rotor(1),r=rotor(-1);
    stem.left[i]=l;stem.right[i]=r;
    peak=Math.max(peak,Math.abs(l),Math.abs(r));
  }
  stem.peak=peak;
}
