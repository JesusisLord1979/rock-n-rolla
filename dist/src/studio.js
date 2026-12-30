import {bulletDrive} from './project/lane_dsp.js';
import {tone19} from './tone19.js';
import {splitFuzz,garageTank} from "./garage.js";
import {driveCab,room18,seatPlayers} from "./amp18.js";
import {processGuitar} from "./guitar.js";
// These are creative starting points, not measurements of specific hardware.
export const media={
 chess_mono_54:['Chess · South Side 1954',62,9600,0,6,.00028,.48],
 jump_club_52:['Jump club · 1952',65,11900,0,5,.00019,.4],
 atlantic_king_52:['Atlantic / King · 1952',85,11100,0,5,.00017,.36],
 doowop_hall_53:['Church hall · 1953',48,12300,0,2,.00012,.32],
 basement:['Basement tape · mono',65,9200,0,8,.00085,.3],
 horn:['Acoustic horn · mono',330,2380,0,9,.0016,1.6],
 disc:['Electric 78 · mono',155,4550,0,6,.001,1],
 mono:['Mono tape',65,8700,0,5,.00022,.46],
 early:['Twin-track tape',48,10400,.57,4,.00013,.31],
 tape:['Multitrack tape',32,14800,.88,3,.00006,.17],
 glass:['Glassy stereo',38,20000,1.15,1,0,0],
 war:['Loudness war',25,20000,1,1,0,0],
 modern:['Hyper-compressed',20,20000,1.2,1,0,0],
 digital:['Digital stereo',0,0,1,0,0,0]
};
export function medium(year,eraMode=true){
 if(eraMode)return year<1925?'horn':year<1949?'disc':year<1959?'mono':year<1967?'early':year<1980?'tape':year<1995?'glass':year<2010?'war':'modern';
 return year<1925?'horn':year<1949?'disc':year<1959?'mono':year<1969?'early':year<1988?'tape':'digital';
}
export function printRecord(L,R,sr,id,peak){
 if(!peak||!media[id]||id==='digital')return;
 const [,lo,hi,width,drive,noise,wow]=media[id];
 const a=1-Math.exp(-6.283*lo/sr),b=1-Math.exp(-6.283*Math.min(sr*.41,hi)/sr);
 const length=Math.ceil(sr*.005),buf=new Float32Array(length);
 for(const data of [L,R]){
   buf.fill(0);
   let low=0,high=0,high2=0,random=1431,pop=0,last=0;
   for(let i=0;i<data.length;i++){
     const x=data[i],t=i/sr;
     buf[i%length]=x;
     const delay=sr*.001*wow*(1.3+.82*Math.sin(8.15*t)+.13*Math.sin(39*t));
     const j=Math.floor(delay),frac=delay-j,k=(i+length-j)%length;
     const input=buf[k]*(1-frac)+buf[(k+length-1)%length]*frac;
     low+=a*(input-low);
     random=(Math.imul(random,1664525)+1013904223)>>>0;
     const n=random/2147483648-1;
     if(noise>=.001&&n>.99942)pop=12*last;
     pop*=.68;
     const hiss=(n-last*.6+pop)*noise*Math.min(1,i/(sr*.08),(data.length-i)/(sr*.15),peak*12);
     last=n;
     const v=(input-low)*drive;
     high+=b*(v/(1+Math.abs(v))/drive+hiss-high);
     high2+=b*(high-high2);
     data[i]=high2;
   }
 }
 for(let i=0;i<L.length;i++){
   const m=(L[i]+R[i])*.5,s=(L[i]-R[i])*.5*width;
   L[i]=m+s;R[i]=m-s;
 }
}
export function bulletHarp(perf){
 const s=perf.studio;
 return perf.resolvedPrograms.lead?.program===22 && !s.bypassLeadAmp && s.amp!=='direct' && !s.legacyDrive &&
   (['harp_tweed','bullet_harp','tweed_harp'].includes(s.amp) || s.genreId==='chicago_blues');
}
export const amps={clean:[2,65,6100,.26],combo:[10,104,4070,.05],stack:[35,90,3450,-.15],fuzz:[80,165,2800,.38]};
export function processRig(bundle,perf,deferSeat=false){
 if(!perf.studio||bundle.rigApplied)return bundle;
 bundle.rigApplied=true;
 const {amp,cab,recording}=perf.studio;
 // Round off the recorded finger attack and damp pick noise. This is
 // a tone treatment, not a claim about the strings on the source bass.
 if(perf.studio.mutedBass){
   const alpha=1-Math.exp(-2*Math.PI*1250/bundle.sampleRate);
   const bass=bundle.stems.bass;
   let peak=0;
   for(const samples of [bass.left,bass.right]){
     let lp=0;
     for(let i=0;i<samples.length;i++){
       lp+=alpha*(samples[i]-lp);
       samples[i]=lp;
       peak=Math.max(peak,Math.abs(lp));
     }
   }
   bass.peak=peak;
 }
 bundle.recording=recording;
 bundle.eraMode=!!perf.studio.eraMode;
 bundle.matchLevel=!!perf.studio.matchLevel;
 bundle.surface=!!perf.studio.surface;
 for(const role of ['lead','chords']){
   if(!bundle.stems[role]?.peak)continue;
   const p=perf.resolvedPrograms[role].program;
   if(role==='lead' && perf.studio.bypassLeadAmp)continue;
   // Cluster backing guitars already have their recorded tone. In particular
   // a lead mic or amp must never process the keyboard or brass replies.
   if(role==='chords' && (perf.studio.genreId||perf.studio.ensemble||perf.routes?.chords==='dampedGain'))continue;
   if(role==='lead'&&bulletHarp(perf)){
     const capture=perf.studio.capture;
     bulletDrive(bundle.stems.lead,bundle.sampleRate,!!capture&&capture!=='off');
     bundle.harpTweed=true;
     continue;
   }
   if(p<24||p>31||amp==='direct'||(amp==='auto'&&p<26))continue;
   if(perf.studio.splitFuzz&&role==='lead'&&p>=26){
     splitFuzz(bundle.stems.lead,bundle.sampleRate,perf.studio.garageDepth,cab,perf.studio.garageCircuit);
     bundle.garagePedal=true;
     continue;
   }
   if(perf.studio.splitFuzz&&role==='chords')continue;
   const model=perf.studio.session18&&amp==="auto"&&perf.studio.style==="garage_punk_60s"?"fuzz":amp==='auto'?(p===30?'stack':p===29?'combo':'clean'):amp;
   const [gain,hp,lp,bite]=amps[model]||amps.clean;
   const stem=bundle.stems[role], sr=bundle.sampleRate;
   const [cut,body,depth]=({small:[4900,190,.12],open:[6200,140,.2],closed:[3150,95,.45]})[cab]||[lp,125,.24];
   const pole=f=>1-Math.exp(-6.283*f/sr);
   const a=pole(hp),b=pole(cut),c=pole(body),d=pole(1550);
   let peak=0;
   for(const data of [stem.left,stem.right]){
     if(!perf.studio.legacyDrive){
       const garage=model==='fuzz'&&perf.studio.style==='garage_punk_60s';
       peak=Math.max(peak,driveCab(data,sr,model,gain,hp,cut,body,depth,bite,garage,role==='lead'&&perf.studio.capture && perf.studio.capture!=='off'));continue;
     }
     let bass=0,box=0,mid=0,y=0,z=0,prev=0;
     for(let i=0;i<data.length;i++){
       const x=data[i];bass+=a*(x-bass);mid+=d*(x-mid);
       const u=(x-bass+bite*(x-mid))*gain;
       const sat=q=>q/(1+Math.abs(q));
       const clipped=(sat((prev+u)*.5)+sat(u))*.5;
       prev=u;
       y+=b*(clipped-y);z+=b*(y-z);box+=c*(z-box);
       data[i]=(z+depth*box)*(1/gain+.063);
       peak=Math.max(peak,Math.abs(data[i]));
     }
   }
   stem.peak=peak;
 }
 // Sax honks only hit the tube's knee at high velocities.
 if(perf.studio.genreId==='jump_blues'&&perf.resolvedPrograms.lead.program===66){
   const stem=bundle.stems.lead;
   if(stem?.peak){
     const k=2.15/stem.peak;
     let peak=0;
     // Keep the low body. Push the reed band into a soft, asymmetric knee.
     const pole=hz=>1-Math.exp(-2*Math.PI*hz/bundle.sampleRate);
     const a=pole(810),b=pole(2850),c=pole(45);
     for(const samples of new Set([stem.left,stem.right])){
       let lo=0,hi=0,dc=0;
       for(let i=0;i<samples.length;i++){
         const x=samples[i];
         lo+=a*(x-lo);hi+=b*(x-hi);
         const q=(x+.63*(hi-lo))*k;
         const wet=(q+.19*q*q/(1+q*q))/(k*Math.sqrt(1+.47*q*q));
         dc+=c*(wet-dc);
         samples[i]=.27*x+1.03*(wet-dc);
         peak=Math.max(peak,Math.abs(samples[i]));
       }
     }
     stem.peak=peak;
   }
 }
 processGuitar(bundle,perf);
 room18(bundle,perf);
 if(perf.studio.style==='garage_punk_60s'){
   for(const role of ['lead','chords']){
     if(role==='lead'||perf.resolvedPrograms[role]?.program===18)
       garageTank(bundle.stems[role],bundle.sampleRate,role==='lead'&&['trash','bounce','minorDrop','twoChord'].includes(perf.studio.duo)?.75:.34);
   }
 }
 if(!deferSeat)seatPlayers(bundle,perf);
 if(/^cuts[0-9]$/.test(perf.studio.duo))tone19(bundle,perf,Number(perf.studio.duo.slice(-1)));
 return bundle;
}

// Search contiguous strings in standard tuning. Rank shape continuity,
// register, bass inversion and hand stretch, retaining distinct chord tones.
export function fretboard(notes,previous=4){
 const tuning=[40,45,50,55,59,64],pcs=[...new Set(notes.map(n=>n%12))];
 const count=Math.min(6,pcs.length);
 let best=null;
 for(let start=0;start<=6-count;start++)for(let pos=1;pos<=17;pos++){
   const walk=(shape,left)=>{
     if(shape.length===count){
       const pitches=shape.map((f,i)=>tuning[start+i]+f);
       const fingers=shape.filter(Boolean),hand=fingers.length?Math.min(...fingers):1;
       const cost=Math.abs(hand-previous)*1.6+hand*.18+(pitches[0]%12===pcs[0]?0:5)+
         pitches.reduce((v,n,i)=>v+Math.abs(n-notes[i]),0)+Math.max(0,...fingers)- (fingers.length?hand:0);
       if(!best||cost<best.cost)best={pitches,hand,cost,start,shape};
       return;
     }
     const open=tuning[start+shape.length];
     for(const pc of left){
       let f=(pc-open%12+12)%12;
       if(f&&f<pos)f+=12;
       if(!f||(f>=pos&&f<=pos+3))walk([...shape,f],left.filter(x=>x!==pc));
     }
   };
   walk([],pcs);
 }
 return best||(notes.length>1?fretboard(notes.slice(0,-1),previous):{pitches:notes,hand:previous});
}
