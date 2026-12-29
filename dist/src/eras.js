// Recording-chain simulations. Controls describe production choices, not archival noise.
// hp, lp, reverb RT60, reverb bandwidth, return, wow rate deviation,
// optional surface texture, then EQ bells/shelves (frequency, dB, Q, kind).
export const rootsRooms={
 chess_mono_54:'Chess · warm mono, chest resonance and tape grit.',
 jump_club_52:'Jump club · bright piano and sax presence, short live room.',
 atlantic_king_52:'Atlantic / King · tight bass, forward guitar and mono punch.',
 doowop_hall_53:'Church hall · long, warm reflections and gentle dynamics.'
};
const models={
 chess_mono_54:[55,9600,.74,3650,.21,.00084,.00092,[[180,2.8,.96],[1170,1.8,1],[3900,-1,.8]]],
 jump_club_52:[60,11600,.91,5300,.24,.00061,.0007,[[245,-1,.8],[2500,2,.9],[4330,1.5,1.3]]],
 atlantic_king_52:[85,11900,.61,4700,.19,.00053,.0006,[[120,3,.8],[520,-1,.9],[1970,1.9,1]]],
 doowop_hall_53:[55,12900,2.28,4100,.29,.00036,.00036,[[270,1.4,.75],[4300,-1,.6]]],
 basement:[62,9200,.39,3700,.205,.00085,.0003,[[290,-2,1],[1550,2.5,1.15],[3200,1,.9]]],
 horn:[200,2750,.23,2400,.35,.010,.052,[[1180,5.4,2.8]]],
 disc:[90,5500,.78,3500,.32,.003,.015,[[215,4,.78],[3600,-3,.7,'shelf']]],
 mono:[40,13000,1.95,4500,.31,.0008,.0015,[[105,2.8,.74],[300,2.6,.87],[11000,-3,.7,'shelf']]],
 early:[40,16000,1.55,5900,.34,.0006,.0009,[[300,-1.5,.8],[3900,2.4,1]]],
 tape:[35,17000,1.65,4800,.23,.0004,.00055,[[90,3,.85],[580,1.9,1],[14300,-3,.7,'shelf']]],
 glass:[38,20000,2.85,9800,.36,0,.00008,[[245,-2.3,.8],[8600,3.6,.7,'shelf']]],
 war:[25,20000,.76,4900,.14,0,0,[[70,4,.9],[320,-3,.78],[3550,3,1],[10500,2,.7,'shelf']]],
 modern:[20,21000,1.5,10500,.32,0,0,[[48,6,.95],[345,-3,4],[2850,-2,3.5],[10800,3.5,.7,'shelf']]]
};
export function eraTarget(id){return id==='modern'?-6.55:id==='war'?-8.2:-14;}
const limit=(x,a,b)=>x<a?a:x>b?b:x;
const pole=(sr,hz)=>1-Math.exp(-2*Math.PI*hz/sr);
const decay=(sr,seconds)=>Math.exp(-1/(sr*seconds));
const clip=x=>limit(x,-1,1);
const saturate=x=>x/Math.sqrt(1+x*x);
function filter(x,sr,hz,db=0,q=.707,kind='bell'){
 if(hz>=.49*sr&&kind==='lp')return;
 const w=2*Math.PI*Math.min(hz/sr,.43),c=Math.cos(w),a=Math.sin(w)/(2*q),A=10**(db/40);
 let b0,b1,b2,a0,a1,a2;
 if(kind==='hp'||kind==='lp'){
   const s=kind==='hp'?1:-1;
   b0=b2=(1+s*c)/2;b1=-2*s*b0;a0=1+a;a1=-2*c;a2=1-a;
 }else if(kind==='shelf'){
   const p=A+1,m=A-1,t=2*Math.sqrt(A)*a;
   b0=A*(p+m*c+t);b1=-2*A*(m+p*c);b2=A*(p+m*c-t);
   a0=p-m*c+t;a1=2*(m-p*c);a2=p-m*c-t;
 }else{
   b0=1+a*A;b1=a1=-2*c;b2=1-a*A;a0=1+a/A;a2=1-a/A;
 }
 b0/=a0;b1/=a0;b2/=a0;a1/=a0;a2/=a0;
 let z=0,v=0;
 for(let i=0;i<x.length;i++){
   const y=x[i]*b0+z;
   z=x[i]*b1-a1*y+v;v=x[i]*b2-a2*y;x[i]=y;
 }
}
// Four delay lines mixed with a normalized Hadamard transform.
// Independent room size, band limiting, high-frequency damping and RT60.
function room(sr,seconds,low,high,size=1){
 const line=ms=>new Float32Array(Math.round(sr*size*ms*.001));
 const a=line(31.7),b=line(37.3),c=line(41.1),d=line(47.9);
 const g=x=>Math.pow(.001,x.length/(sr*seconds));
 const ga=g(a),gb=g(b),gc=g(c),gd=g(d),hp=pole(sr,low),lp=pole(sr,high);
 let j=0,k=0,m=0,n=0,base=0,top=0;
 return function tick(x){
   base+=hp*(x-base);top+=lp*(x-base-top);
   const u=a[j],v=b[k],w=c[m],z=d[n];
   a[j]=top+(u+v+w+z)*.5*ga;
   b[k]=top+(u-v+w-z)*.5*gb;
   c[m]=top+(u+v-w-z)*.5*gc;
   d[n]=-top+(u-v-w+z)*.5*gd;
   if(++j===a.length)j=0;if(++k===b.length)k=0;
   if(++m===c.length)m=0;if(++n===d.length)n=0;
   return (u+v-w+z)*.37;
 };
}
// Stereo-linked compressor. Update the soft knee curve in small blocks,
// then smooth gain at sample rate. Input detector takes linear peak values.
function compressor(sr,threshold,ratio,attack,release,up=0){
 const att=1-decay(sr,attack),rel=1-decay(sr,release),slope=1-1/ratio;
 let gain=1,desired=1,i=0,peak=0;
 return function follow(x){
   if(x>peak)peak=x;
   if((++i&15)===0){
     const d=20*Math.log10(peak/threshold+1e-9);
     const reduction=slope*(d<=-4?0:d>=4?d:(d+4)*(d+4)/16);
     const boost=up?limit((-d-4)*.62,0,up)*limit((d+60)/20,0,1):0;
     desired=10**((boost-reduction)/20);peak=0;
   }
   gain+=(desired-gain)*(desired<gain?att:rel);
   return gain;
 };
}
function echo(sr){
 const data=new Float32Array(Math.ceil(.035*sr));let head=0;
 return function read(x,ms){
   data[head]=x;
   const f=head+data.length-ms*.001*sr,j=Math.floor(f);
   const a=data[j%data.length],b=data[(j+1)%data.length];
   if(++head===data.length)head=0;
   return a+(b-a)*(f-j);
 };
}
function color(x,sr,id,p,level,surface,seed){
 const [hp,lp,,, ,wow,noise,bells]=p;
 filter(x,sr,hp,0,id==='horn'?.541:.707,'hp');
 if(id==='horn')filter(x,sr,hp,0,1.306,'hp');
 for(const b of bells)filter(x,sr,...b);
 const drive={chess_mono_54:1.29,jump_club_52:.91,atlantic_king_52:.83,doowop_hall_53:.22,basement:1.68,horn:1.75,disc:1.05,mono:.85,early:.57,tape:.97}[id];
 const asym={chess_mono_54:.36,jump_club_52:.24,atlantic_king_52:.3,doowop_hall_53:.07,basement:.27,disc:.44,mono:.35,early:.19,tape:.11}[id]||0;
 if(drive){
   const gain=drive/level;
   for(let i=0;i<x.length;i++){
     const y=x[i]*gain;
     // Biased transfer gives a second harmonic. Remove DC after saturation.
     x[i]=(id==='horn'?clip(y):saturate(y+asym*y*y/(1+.45*y*y)))/gain;
   }
   filter(x,sr,hp*.67,0,.707,'hp');
 }
 filter(x,sr,lp,0,id==='horn'?.541:.707,'lp');
 if(id==='horn')filter(x,sr,lp,0,1.306,'lp');
 if(wow||surface&&noise){
   const read=echo(sr),alpha=pole(sr,Math.min(lp,4200)),rum=pole(sr,55);
   let hiss=0,click=0,bottom=0;
   for(let i=0;i<x.length;i++){
     const t=i/sr;
     if(wow)x[i]=read(x[i],1000*wow*(.12+.093*Math.sin(8.1*t)+.006*Math.sin(39.3*t)));
     if(surface&&noise){
       seed=(Math.imul(seed,1664525)+1013904223)>>>0;
       const a=seed/2147483648-1;
       hiss+=alpha*(a-hiss);bottom+=rum*(a-bottom);
       if(id==='horn'||id==='disc')click=Math.abs(a)>(id==='horn'?.9995:.99994)?a*5:click*.66;
       x[i]+=level*noise*(hiss+click+(id==='horn'?bottom*3:0))*Math.min(1,t*25,(x.length-i)*10/sr);
     }
   }
 }
}
// Sum complementary three-way splits. Each band has its own linked detector,
// upward gain floor and nonlinear excitation before the clipped master bus.
function multiband(L,R,sr,level){
 const a=pole(sr,108),b=pole(sr,2850);
 const low=compressor(sr,level*.24,6,.004,.078,10);
 const mid=compressor(sr,level*.24,8,.0015,.045,13);
 const high=compressor(sr,level*.095,5,.0006,.035,11);
 let ll=0,lr=0,ml=0,mr=0;
 const boost=x=>x+.28*saturate(x*3);
 const peak=(a,b)=>Math.max(Math.abs(a),Math.abs(b));
 for(let i=0;i<L.length;i++){
   const l=L[i]/level,r=R[i]/level;
   ll+=a*(l-ll);lr+=a*(r-lr);ml+=b*(l-ml);mr+=b*(r-mr);
   const u=low(level*peak(ll,lr)),v=mid(level*peak(ml-ll,mr-lr)),w=high(level*peak(l-ml,r-mr));
   const bass=(ll+lr)*.5*u;
   L[i]=level*clip(1.98*(boost(bass)+boost(v*(ml-ll))+boost(w*(l-ml))));
   R[i]=level*clip(1.98*(boost(bass)+boost(v*(mr-lr))+boost(w*(r-mr))));
 }
}
export function eraMix(bundle,L,R,gains,width,id,surface){
 const p=models[id];
 if(!p)return null;
 const sr=bundle.sampleRate,{lead:a,chords:b,bass:c,drums:d}=bundle.stems;
 const [ga,gb,gc,gd]=gains;
 const mono=Object.hasOwn(rootsRooms,id)||id==='basement'||id==='horn'||id==='disc'||id==='mono';
 const early=id==='early',tape=id==='tape',glass=id==='glass',war=id==='war',modern=id==='modern';
 // Calibrate the analog headroom to the source session, independent of solo/mute.
 let energy=0;
 for(let i=0;i<L.length;i+=16){
   const v=a.left[i]**2+b.left[i]**2+c.left[i]**2+d.left[i]**2;
   if(Number.isFinite(v))energy+=v;
 }
 const level=limit(Math.sqrt(16*energy/Math.max(1,L.length))*2,.008,.75);
 const sendL=room(sr,p[2],id==='mono'?250:150,p[3],id==='doowop_hall_53'?1.52:id==='horn'?.3:mono?.76:1);
 const sendR=room(sr,p[2],170,p[3],1.12);
 const drumRoom=room(sr,glass?2.5:.31,180,glass?8500:4100,glass?.93:.43);
 const chorusL=echo(sr),chorusR=echo(sr);
 const channel=compressor(sr,level*.51,3.8,.003,.072);
 const rhythm=compressor(sr,level*.39,4,.004,.064);
 const [threshold,ratio,atk,rel]=({
   chess_mono_54:[.47,2.4,.013,.13],jump_club_52:[.39,4,.005,.086],
   atlantic_king_52:[.44,3.1,.01,.105],doowop_hall_53:[.95,1.38,.034,.22],
   basement:[.62,2.3,.012,.095],horn:[.21,6,.003,.11],disc:[.42,2.6,.03,.15],mono:[.37,3,.021,.18],
   early:[.8,1.7,.012,.12],tape:[.56,2.5,.009,.116],glass:[1,1.25,.018,.11],
   war:[.34,5,.002,.1],modern:[.5,4,.002,.056]
 })[id];
 const bus=compressor(sr,level*threshold,ratio,atk,rel);
 const kickHz=pole(sr,115),release=decay(sr,.095),duckRelease=decay(sr,.045);
 const cellar=id==='basement',thud=pole(sr,590);
 let dull=0,wall=0;
 const bleed=new Float32Array(Math.round(.0123*sr));
 let kick=0,pulse=0,gate=0,duck=0,nanCount=0,peak=0;
 for(let i=0;i<L.length;i++){
   let lead=(a.left[i]+a.right[i])*.5*ga,chord=(b.left[i]+b.right[i])*.5*gb;
   let bass=(c.left[i]+c.right[i])*.5*gc,drum=(d.left[i]+d.right[i])*.5*gd;
   if(!Number.isFinite(lead+chord+bass+drum)){nanCount++;L[i]=R[i]=0;continue;}
   kick+=kickHz*(drum-kick);
   const attack=Math.abs(drum-kick);
   if(early||glass){
     drum*=rhythm(Math.abs(drum));
     if(early)lead*=channel(Math.abs(lead));
     else bass*=channel(Math.abs(bass));
   }
   if(modern||war){
     pulse=Math.max(pulse*release,Math.abs(kick)/level);
     duck=Math.max(duck*duckRelease,(Math.abs(lead)+attack)/level);
     const pump=1/(1+pulse*(modern?1.25:.54));
     lead*=pump;chord*=pump;bass*=pump;
     if(modern)drum=level*clip(drum*1.55/level);
   }
   let l,r;
   if(cellar){
     dull+=thud*(bass-dull);
     const mix=lead+chord+(.88*dull+.12*bass)*1.18+drum;
     const j=i%bleed.length;
     wall+=.4*(bleed[j]-wall);bleed[j]=mix;
     l=r=mix+.135*wall+p[4]*sendL(mix)+.18*drumRoom(drum-kick);
   }else if(mono){
     const mix=lead+chord+bass+drum;
     l=r=mix+p[4]*sendL(mix);
   }else if(early){
     l=1.41*chord+bass+drum+p[4]*sendL(lead);
     r=1.41*lead+bass+drum+p[4]*sendR(chord);
   }else{
     const pan=tape?.39:glass?.57:modern?.77:.67;
     let side=pan*chord+(a.left[i]-a.right[i])*.5*ga+(b.left[i]-b.right[i])*.5*gb;
     if(tape)side-=lead*.26;
     if(glass||modern)side*=1.2;
     const direct=lead+chord+bass+drum,fx=lead+.66*chord;
     const wet=p[4]/(1+(modern?duck*11:0));
     l=direct+side+wet*sendL(fx);
     r=direct-side+wet*sendR(fx);
     if(tape||glass){
       const roomHit=drumRoom(drum-kick);
       if(glass){
         if(attack>level*.51)gate=Math.floor(sr*.216);
         const tail=gate>0?.56*roomHit:0;
         if(gate>0)gate--;
         l+=tail+.38*chorusL(fx,15+2.4*Math.sin(2.13*i/sr));
         r+=tail+.38*chorusR(fx,23+2.8*Math.sin(2.71*i/sr));
       }else{l+=roomHit*.24;r+=roomHit*.24;}
     }
   }
   const gain=bus(Math.max(Math.abs(l),Math.abs(r)));
   L[i]=l*gain;R[i]=r*gain;
   peak=Math.max(peak,Math.abs(l),Math.abs(r));
 }
 if(!peak)return nanCount;
 color(L,sr,id,p,level,surface,677);
 if(mono)R.set(L);
 else{
   color(R,sr,id,p,level,surface,778);
   if(modern)multiband(L,R,sr,level);
   if(war){
     for(let i=0;i<L.length;i++){
       L[i]=level*clip(L[i]*2.34/level);
       R[i]=level*clip(R[i]*2.34/level);
     }
   }
   if(width!==1)for(let i=0;i<L.length;i++){
     const mid=(L[i]+R[i])*.5,side=(L[i]-R[i])*.5*width;
     L[i]=mid+side;R[i]=mid-side;
   }
 }
 return nanCount;
}
