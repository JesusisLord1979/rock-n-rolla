// One mono pedal per lead, before the room and era bus. Process only sample audio.
export function splitFuzz(stem,sr,depth=.84,cab='auto',circuit='reverse'){
 const {left:L,right:R}=stem;
 const mix=Number.isFinite(depth)?Math.max(0,Math.min(1,depth)):.84;
 const pole=f=>1-Math.exp(-2*Math.PI*f/(4*sr));
 const high=pole(246),dc=pole(56),sag=pole(5),release=pole(23);
 const cutoff=({small:4070,open:4200,closed:3520})[cab]||3800;
 // Two cascaded Butterworth sections at 4x. Low-pass before decimation.
 function lowpass(q){
   const k=Math.tan(Math.PI*cutoff/(sr*4)),a=1/(1+k/q+k*k);
   const b=k*k*a,c=2*(k*k-1)*a,d=(1-k/q+k*k)*a;
   let z=0,w=0;
   return x=>{const y=x*b+z;z=2*x*b-c*y+w;w=x*b-d*y;return y;};
 }
 const lp1=lowpass(.541196),lp2=lowpass(1.306563);
 const w=2*Math.PI*1370/(sr*4),alpha=Math.sin(w)/1.9;
 const a=1/(1+alpha),b=2*Math.cos(w)*a,c=(1-alpha)*a;
 // Model opposite collector polarity. Q2 sees the AC component of Q1.
 // A small output coupling capacitor leaves a brighter, thinner second path.
 const vintage=circuit!=='original',starved=circuit==='starve';
 const coupling=pole(115),bright=pole(starved?1120:780),inputLP=pole(2900);
 let dc1=0,dc2=0,pick=0,gateEnv=0;
 const attack=pole(430),fall=pole(starved?95:36);
 let last=0,lo=0,env=0,load=0,offset=0,y=0,x1=0,x2=0,r1=0,r2=0,peak=0;
 for(let i=0;i<L.length;i++){
   const input=(L[i]+R[i])*.5;
   for(let j=1;j<=4;j++){
     const x=last+(input-last)*(.25*j);
     lo+=high*(x-lo);
     const v=x-lo,abs=Math.abs(v);
     env=Math.max(abs,env*(1-release));load+=sag*(env-load);
     let fuzz;
     if(vintage){
       pick+=inputLP*(v-pick);
       const threshold=starved?.009:.0017;
       const open=Math.min(1,Math.max(0,(env-threshold)/(starved?.004:.003)));
       gateEnv+=(open-gateEnv)*(open>gateEnv?attack:fall);
       const first=Math.max(-.81,Math.min(1.05,-pick*132/(1+3*load)));
       dc1+=coupling*(first-dc1);
       const ac=first-dc1;
       const bias=(starved?.38:.14)+Math.min(.16,load*1.6);
       const second=Math.max(-.93,Math.min(.72,-12*(ac-bias)));
       dc2+=bright*(second-dc2);
       const output=(1-mix)*first+mix*(second-dc2)*1.17;
       fuzz=output*gateEnv*(.88+.32*mix*(1-mix));
     }else{
     const gate=Math.max(0,Math.min(1,(env-.00075)/.0034));
     const first=Math.max(-.84,Math.min(1.04,85*v/(1+6*load)));
     const bias=.11*(1-gate);
     const second=Math.max(-.54,Math.min(.94,3.75*(first+.48*Math.abs(first))-bias));
     fuzz=(first+mix*(second-first))*gate*gate*(3-2*gate);
     }
     offset+=dc*(fuzz-offset);
     const u=fuzz-offset;
     const r=alpha*a*(u-x2)+b*r1-c*r2;
     x2=x1;x1=u;r2=r1;r1=r;
     y=lp2(lp1(u+(vintage?.32:.67)*r));
   }
   last=input;
   L[i]=R[i]=y*(vintage?.064:.045);peak=Math.max(peak,Math.abs(L[i]));
 }
 stem.peak=peak;
}

// Two diffusers feeding a dark, short, recirculating mono spring return.
// Separate returns keep stem solos and fader changes independent.
export function garageTank(stem,sr,sendLevel=.34){
 if(!stem?.peak)return;
 const {left:L,right:R}=stem;
 const delay=ms=>new Float32Array(Math.round(sr*ms/1000));
 const d=delay(32.3),e=delay(47.7),a=delay(2.7),b=delay(5.1);
 const lp=1-Math.exp(-2*Math.PI*3200/sr),hp=1-Math.exp(-2*Math.PI*210/sr);
 let hi=0,lo=0,peak=0;
 for(let i=0;i<L.length;i++){
   const x=.5*(L[i]+R[i]),j=i%d.length,k=i%e.length;
   const ret=.59*d[j]+.41*e[k];
   hi+=lp*(ret-hi);lo+=hp*(hi-lo);
   const wet=hi-lo,send=x+.6*wet;
   const u=a[i%a.length]-.63*send;a[i%a.length]=send+.63*u;
   const v=b[i%b.length]-.52*u;b[i%b.length]=u+.52*v;
   d[j]=v;e[k]=.73*u+.27*v;
   const out=x+sendLevel*wet/(1+2*Math.abs(wet));
   L[i]=R[i]=out;peak=Math.max(peak,Math.abs(out));
 }
 stem.peak=peak;
}
