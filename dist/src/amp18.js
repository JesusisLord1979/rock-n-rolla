// 2x drive. Interpolate before the nonlinear stages and low-pass at 2x
// with a nine-tap half-band FIR before returning to the session rate.
export function driveCab(data,sr,model,gain,hp,cut,body,depth,bite,garage,externalCab=false){
 const pole=f=>1-Math.exp(-Math.PI*f/sr);
 const a=pole(garage?78:hp),b=pole(cut),c=pole(body),d=pole(1550);
 let bass=0,box=0,mid=0,y=0,z=0,prev=0,sag=0,peak=0;
 const harp=model==='harp_tweed';
 const lower=pole(650),upper=pole(2400);
 let chest=0,edge=0,dc=0;
 const delay=new Float64Array(16);
 let head=0;
 function sample(x){
   bass+=a*(x-bass);mid+=d*(x-mid);
   let u=(x-bass+bite*(x-mid))*gain;
   if(harp){
     chest+=lower*(x-bass-chest);
     edge+=upper*(x-bass-edge);
     u+=gain*1.65*(edge-chest);
   }
   sag+=.00062*(Math.abs(u)-sag);
   const q=u/(1+.17*sag);
   let v=q/Math.sqrt(1+q*q);
   if(harp){
     const biased=q+.23*q*q/(1+.5*q*q);
     v=biased/Math.sqrt(1+biased*biased);
     dc+=a*.54*(v-dc);
     v-=dc;
   }
   if(garage){
     const skew=v*(1+.21*v)+.04*q;
     v=2.9*skew/Math.sqrt(1+8.41*skew*skew);
   }
   y+=b*(v-y);z+=b*(y-z);box+=c*(z-box);
   delay[head]=(externalCab?v:z+depth*box)*(1/gain+.045);
   head=(head+1)&15;
 }
 for(let i=0;i<data.length;i++){
   const x=data[i];sample((x+prev)*.5);sample(x);prev=x;
   const v=.5*delay[(head-5)&15]+.295*(delay[(head-4)&15]+delay[(head-6)&15])-.045*(delay[(head-2)&15]+delay[(head-8)&15]);
   data[i]=v;peak=Math.max(peak,Math.abs(v));
 }
 return peak;
}
export function room18(bundle,perf){
 const {style,session18:kind}=perf.studio;
 const sr=bundle.sampleRate;
 const rock=style==='rockabilly',country=style==='bakersfield_country',steel=style==='honky_tonk';
 const garage=['harp','sax','fuzz','organ'].includes(kind);
 for(const role of ['lead','chords']){
   const stem=bundle.stems[role];
   if(!stem?.peak)continue;
   const p=perf.resolvedPrograms[role]?.program;
   const guitar=p>=24&&p<=31,slap=(rock||country||steel)&&role==='lead'&&guitar;
   if(!garage&&!slap)continue;
   const harp=p===22,sax=p>=64&&p<=67,organ=p===18;
   const echoes=harp||sax||organ||garage&&guitar;
   if(!slap&&!echoes)continue;
   const ms=slap?(rock?112:country?87:99):harp?45000/perf.tempo:organ?130:103;
   const length=Math.round(ms*sr*.001),memory=new Float32Array(length);
   const feedback=slap?0:harp?.49:organ?.21:.13;
   const wet=slap?(rock?.32:.2):harp?.47:organ?.16:.125;
   const cut=1-Math.exp(-6.283*3300/sr),low=1-Math.exp(-6.283*230/sr);
   const breakPoint=perf.sectionTimeline.find(s=>s.key==='bridge');
   let peak=0;
   for(const data of [stem.left,stem.right]){
     memory.fill(0);
     const ring=new Float32Array(Math.round(sr*.033));
     let hi=0,lo=0,last=0,box=0,air=0;
     for(let i=0;i<data.length;i++){
       let x=data[i];
       if(slap){air+=cut*(x-air);x+=.31*(x-air);}
       if(harp||sax){
         const q=x*(sax?9:6);
         x=.54*x+.086*(q+.16*q*q)/Math.sqrt(1+q*q);
       }
       const old=memory[i%length];
       hi+=cut*(old-hi);lo+=low*(hi-lo);
       memory[i%length]=x+feedback*(hi-lo);
       let v=x+wet*(hi-lo);
       if(garage&&guitar&&breakPoint){
         const t=i/sr,env=Math.max(0,Math.min(1,(t-breakPoint.startSec)*3,(breakPoint.endSec+.5-t)*2));
         const j=i%ring.length;
         last+=cut*(ring[j]-last);box+=low*(last-box);
         ring[j]=.13*Math.tanh(7.2*(x+(.39+.77*env)*(last-box)));
         v+=env*.53*(last-box);
       }
       data[i]=v;peak=Math.max(peak,Math.abs(v));
     }
   }
   stem.peak=peak;
 }
}
// Trim the rendered stems before the era bus. Set a ceiling for loud banks.
export function seatPlayers(bundle,perf){
 const {style,session18:kind}=perf.studio;
 const settings={
   brisk:[1.26,.91,1,1],concert:[1.22,.92,1,1],wistful:[1.23,.89,1,1],
   harp:[1.78,.83,1,.76],sax:[1.47,.87,1,.75],organ:[1.88,.84,1,.76],fuzz:[1.29,1.85,1,.77],
   rockabilly:[.91,2.04,.98,.87],bakersfield_country:[.94,1.26,1,.86],
   honky_tonk:[1.31,1.66,.96,.92],chicago_blues:[1.71,1.06,.81,.9],zydeco:[3.47,2.14,.89,.74]
 };
 const trim=({cuts0:[1.36,1.1,1,.83],cuts1:[1.65,1.45,1,.78],cuts2:[1.58,1.74,1.29,.64],cuts3:[1.9,1.35,1,.79],cuts4:[1.69,1.46,1,.8],cuts5:[1.3,1.68,1,.78],cuts6:[1.62,1.4,1,.77],cuts7:[1.91,1.55,1,.79],cuts8:[1.34,1.08,1,.78],cuts9:[1.79,1.05,1.11,.68],trash:[1.42,1.5,1,.84],bounce:[1.4,1.34,1,.83],minorDrop:[1.39,1.36,1,.84],twoChord:[1.45,1.45,1,.8],stomp:[1.58,1.48,1,.76],sneer:[1.47,1.4,1,.78],haze:[1.51,1.43,1,.75],keysFirst:[1.45,1.34,1,.77],trade:[1.51,1.29,1,.77],axeFirst:[1.67,1.08,1,.77]})[perf.studio.duo]||settings[kind||style];if(!trim)return;
 for(const [i,role] of ['lead','chords','bass','drums'].entries()){
   const s=bundle.stems[role];
   if(!s?.peak||trim[i]===1)continue;
   const gain=Math.min(trim[i],.92/s.peak);
   for(const data of [s.left,s.right])for(let j=0;j<data.length;j++)data[j]*=gain;
   s.peak*=gain;
 }
}
