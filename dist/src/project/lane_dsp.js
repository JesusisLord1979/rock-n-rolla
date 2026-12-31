// Mono inserts operate on isolated, rendered SoundFont lanes. All delay
// lines belong to this one render and continue across 128-frame blocks.
import {driveCab} from '../amp18.js';

function biquad(rate,kind,hz,q=Math.SQRT1_2,db=0){
  const w=2*Math.PI*hz/rate,c=Math.cos(w),s=Math.sin(w),a=s/(2*q);
  const g=10**(db/40);
  let a0=1+a,a1=-2*c,a2=1-a,b0,b1,b2;
  if(kind==='bell'){
    b0=1+a*g;b1=-2*c;b2=1-a*g;
    a0=1+a/g;a2=1-a/g;
  }else if(kind==='shelf'){
    const k=2*Math.sqrt(g)*a;
    b0=g*((g+1)+(g-1)*c+k);b1=-2*g*((g-1)+(g+1)*c);b2=g*((g+1)+(g-1)*c-k);
    a0=(g+1)-(g-1)*c+k;a1=2*((g-1)-(g+1)*c);a2=(g+1)-(g-1)*c-k;
  }else{
    const hp=kind==='hp';
    b0=b2=(hp?1+c:1-c)*.5;b1=hp?-2*b0:2*b0;
  }
  b0/=a0;b1/=a0;b2/=a0;a1/=a0;a2/=a0;
  let z1=0,z2=0;
  return x=>{
    const y=x*b0+z1;
    z1=x*b1-y*a1+z2;z2=x*b2-y*a2;
    return y;
  };
}

// A four-delay feedback network with an orthogonal scattering matrix.
// Each delay loses 60 dB in 2.3 s at low frequencies. The fourth pole
// rolls off recirculating highs, independent of the room on the master.
function ribbonHall(rate){
  const hp=biquad(rate,'hp',220),lp=biquad(rate,'lp',2900);
  const lines=[.0411,.0469,.0571,.0677].map(s=>new Float32Array(Math.round(s*rate)|1));
  const gains=lines.map(line=>10**(-3*line.length/(2.3*rate)));
  const damp=1-Math.exp(-2*Math.PI*4000/rate),out=new Float64Array(4);
  const cursor=new Uint32Array(4);
  return x=>{
    const dry=lp(hp(x));
    let sum=0;
    for(let i=0;i<4;i++){
      out[i]+=damp*(lines[i][cursor[i]]-out[i]);
      sum+=out[i];
    }
    for(let i=0;i<4;i++){
      lines[i][cursor[i]]=dry*.5+gains[i]*(out[i]-.5*sum);
      if(++cursor[i]===lines[i].length)cursor[i]=0;
    }
    return .45*(dry+.17*(out[0]+out[1]-out[2]-out[3]));
  };
}

export function createRibbonReturn(rate,sections=[]){
  const windows=sections.filter(s=>s.key==='bridge').map(s=>[Math.round(s.startSec*rate),Math.round(s.endSec*rate)]);
  const fade=Math.round(rate*.04);
  let room=ribbonHall(rate),index=0;
  return (x,frame)=>{
    let gap=windows[index];
    if(!gap)return room(x);
    if(frame>=gap[1]){
      room=ribbonHall(rate);
      gap=windows[++index];
    }
    if(!gap||frame<gap[0]-fade)return room(x);
    if(frame>=gap[0])return 0;
    return room(x)*(gap[0]-frame)/fade;
  };
}

export function guitarEQ(stem,rate,kind){
  let peak=0;
  for(const samples of new Set([stem.left,stem.right])){
    const filter=kind==='presence'?biquad(rate,'shelf',2450,Math.SQRT1_2,2.7):biquad(rate,'lp',5000);
    for(let i=0;i<samples.length;i++){
      const y=filter(samples[i]);samples[i]=y;
      peak=Math.max(peak,Math.abs(y));
    }
  }
  stem.peak=peak;
}

// Tight microphone low cut and resonant cup before the oversampled
// asymmetric stage. Follow the speaker with a subdued mono hallway echo.
export function bulletDrive(stem,rate,externalCab){
  const mono=stem.left,other=stem.right;
  const cut=biquad(rate,'hp',195),cup=biquad(rate,'bell',1350,1.13,3.6);
  const attack=1-Math.exp(-1/(rate*.007)),release=1-Math.exp(-1/(rate*.08));
  let level=0;
  for(let i=0;i<mono.length;i++){
    const dry=cut((mono[i]+other[i])*.5),mid=cup(dry)-dry;
    const diff=Math.abs(mid)-level;
    level+=diff*(diff>0?attack:release);
    mono[i]=dry+mid/(1+5*level);
  }
  driveCab(mono,rate,'harp_tweed',6.5,80,4850,125,.20,.09,false,externalCab);
  const roll=biquad(rate,'lp',4000);
  let peak=0;
  for(let i=0;i<mono.length;i++){
    const v=roll(mono[i]);
    mono[i]=other[i]=v;
    peak=Math.max(peak,Math.abs(v));
  }
  stem.peak=peak;
}

export function harpSlapback(stem,rate){
  const echo=new Float32Array(Math.round(rate*.079)),lp=biquad(rate,'lp',2500);
  let peak=0;
  for(let j=0,i=0;i<stem.left.length;i++){
    const center=(stem.left[i]+stem.right[i])*.5;
    const sample=center+.15*echo[j];
    echo[j]=lp(center);
    if(++j===echo.length)j=0;
    stem.left[i]=stem.right[i]=sample;
    peak=Math.max(peak,Math.abs(sample));
  }
  stem.peak=peak;
}
