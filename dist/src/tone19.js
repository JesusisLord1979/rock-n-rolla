import {driveCab} from './amp18.js';
import {garageTank} from './garage.js';

// Post-seat treatment of the existing sample stems only. Preserve fader balance,
// including rests and section dynamics, with one static trim per instrument.
function treat19(stem,process){
 if(!stem?.peak)return;
 const {left:L,right:R}=stem;
 let before=0,after=0,peak=0;
 for(let i=0;i<L.length;i++)before+=L[i]*L[i]+R[i]*R[i];
 process(stem);
 for(let i=0;i<L.length;i++){
   after+=L[i]*L[i]+R[i]*R[i];
   peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
 }
 const k=peak>0?Math.min(2.5,.89/peak,Math.sqrt(before/after)):1;
 for(let i=0;i<L.length;i++){L[i]*=k;R[i]*=k;}
 stem.peak=peak*k;
}

// Two offset delay heads crossfade at wraparound. Flat by about nine cents,
// without changing where the rhythm player enters and leaves each section.
function sagPitch19(x,sr){
 const n=Math.round(sr*.42),span=n*.0052;
 const ring=new Float32Array(Math.ceil(span)+5);
 function read(i,phase){
   const pos=i+ring.length-1-span*phase;
   const j=Math.floor(pos),frac=pos-j;
   return ring[j%ring.length]*(1-frac)+ring[(j+1)%ring.length]*frac;
 }
 for(let i=0;i<x.length;i++){
   ring[i%ring.length]=x[i];
   const phase=i%n/n,w=1-Math.abs(phase*2-1);
   x[i]=w*read(i,phase)+(1-w)*read(i,(phase+.5)%1);
 }
}

export function tone19(bundle,perf,id){
 if(!Number.isInteger(id)||id<0||id>9||perf.studio?.style!=='garage_punk_60s')return bundle;
 const sr=bundle.sampleRate,stems=bundle.stems,patch=perf.resolvedPrograms;
 const p=patch.chords?.program,lead=patch.lead?.program;
 const combo=[0,2,8].includes(id)&&p>=26&&p<=29&&perf.studio.splitFuzz;
 const organ=[1,3,7].includes(id)&&p===18;
 const reed=(id===4&&p>=64&&p<=67)||(id===5&&p===22);
 const banjo=id===9&&p===105;
 if(combo||organ||reed||banjo)treat19(stems.chords,s=>{
   // Sax and harp already have filtered repeats from room18. Drive the
   // repeats along with the direct mic to compress and roughen their attacks.
   const settings=organ?[12,94,6400,290,.09,.18]:
     reed?[id===5?24:17,153,4900,650,.13,.24]:
     banjo?[28,190,5400,500,.06,.33]:
     [id===0?42:22,164,4750,380,.1,.32];
   for(const x of [s.left,s.right]){
     if(id===8)sagPitch19(x,sr);
     driveCab(x,sr,'combo',...settings,id===0);
   }
 });
 if([2,8].includes(id)&&[33,34].includes(patch.bass?.program))treat19(stems.bass,s=>{
   for(const x of [s.left,s.right]){
     // Parallel fuzz. Retain the clean fundamental and compensate the
     // two-sample decimation latency to keep low notes solid.
     const wet=x.slice();
     driveCab(wet,sr,'fuzz',39,75,2400,170,.16,.25,true);
     for(let i=0;i<x.length;i++)x[i]=.63*x[i]+.60*(wet[i+2]||0);
   }
 });
 if(id===3&&lead>=24&&lead<=31)treat19(stems.lead,s=>{
   const intro=perf.sectionTimeline?.find(t=>t.key==='intro');
   if(intro){
     const end=Math.min(s.left.length,Math.round(intro.endSec*sr));
     const rate=(perf.tempo||135)*2/60;
     const smooth=1-Math.exp(-1/(.002*sr));
     let gain=1;
     for(let i=Math.round(intro.startSec*sr);i<end;i++){
       const target=(i*rate/sr)%1<.54||end-i<sr*.012?1:.088;
       gain+=smooth*(target-gain);
       s.left[i]*=gain;s.right[i]*=gain;
     }
   }
   garageTank(s,sr,.99);
 });
 return bundle;
}
