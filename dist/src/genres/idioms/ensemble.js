// Writers use beats. Only this boundary converts them to the editor's eighths.
// Half-beats in 4/4 stay straight on paper and receive swing in performance.js.
// In compound time the late offbeat is the third eighth, never swung twice.
import {chartFor} from '../../arrangement.js';
import {draw} from '../../tempo.js';
import {hashStr,mulberry32} from '../../composer.js';
import {chicago} from './chicago_blues.js';
import {jump} from './jump_blues.js';
import {early} from './early_rnb.js';
import {doo} from './paleo_doowop.js';
const writers={chicago_blues:chicago,jump_blues:jump,rhythm_and_blues_original:early,doo_wop:doo};
const energy={verse:.83,chorus:.98,bridge:.89,solo:1,intro:.74,outro:.77};
const fields=['leadEvents','compEvents','bassEvents','drumEvents'];
const at=(pitch,min)=>min+((pitch-min)%12+12)%12;
const clamp=(m,lo,hi)=>Math.max(lo,Math.min(hi,m));
function measure(section,bar,spec,random,motif,tonic) {
  const sec=section,w=sec.eighthsPerBar,start=bar*w,u=spec.beatUnit;
  const beats=w/u,off=u===3?2/3:.5;
  const chord=sec.chords[bar],root=chord[0];
  const triad=chord.slice(0,3).map(n=>at(n,52)).sort((a,b)=>a-b);
  const body=chord.map(n=>at(n,52)).sort((a,b)=>a-b);
  const degree=n=>(chord[n]-root+12)%12;
  const base=at(root,29),third=degree(1),fifth=degree(2);
  const row=(field,t,len,v,data)=>{
    const step=t*u;
    if(t<0||step>=w-.0001)return;
    const note={step8:start+step,velocity:v*(.4+.65*sec.energy),...data};
    // A phrase can sing across the barline. Section edits still own the note.
    if(len!=null)note.duration8=Math.min(len*u,sec.gridEighths-note.step8);
    if(u===3)note.unswung=true;
    sec[field].push(note);
  };
  const hit=(t,type,v,detail={})=>row('drumEvents',t,null,v,{type,...detail});
  const bass=(t,pitch,len=.94,v=.321,detail={})=>row('bassEvents',t,len,v,{midi:clamp(pitch,28,67),...detail});
  const comp=(t,notes,len,v,detail={})=>row('compEvents',t,len,v,{chordMidis:notes,strumMs:1,...detail});
  // Keep the backing trio on the comp staff so edits and stem mutes follow it.
  const oohs=(t,notes,len,final=false)=>{
    if(spec.backingVoices===false||sec.key==='bridge'||spec.soundMode==='base')return;
    comp(t,notes,len,.174,{responseVoice:'oohsPad',finalBloom:final,unswung:true,
      staggerMs:notes.map((_,i)=>14*i+10*draw(spec.genreId,sec.seed,'backing/'+bar+'/'+i)-5),laybackMs:0,jitterMs:0});
  };
  const lead=(t,midi,len,v,bendFrom=0,vibrato=0,voice,detail={})=>{
    if(voice&&spec.soundMode==='base')voice=null;
    // The Special 20 in C speaks from the lower bend range upward.
    const harp=spec.genreId==='chicago_blues'&&(voice==='harp'||!voice);
    const note={midi:clamp(midi,harp?60:voice==='livingPiano'?40:45,harp?79:83),bendFrom:clamp(bendFrom,-2,2),vibrato,pick:false,gateFactor:1.12,...detail};
    if(voice)note.responseVoice=voice;
    row('leadEvents',t,len,v,note);
  };
  const pulse=fn=>{for(let j=0;j<beats;j++)fn(j);};
  const next=at(sec.chords[(bar+1)%sec.bars][0],29);
  return {sec,bar,spec,random,motif,tonic,chord,root,triad,body,base,next,third,fifth,beats,off,pulse,
    hit,bass,comp,lead,oohs,at,answer:bar%2===1,last:bar===sec.bars-1};
}

function phraseBreak(sec){
  const start8=sec.eighthsPerBar*Math.floor(sec.bars/2);
  sec.spotlight={role:'bass',start8,duration8:sec.eighthsPerBar};
  for(const field of ['leadEvents','compEvents'])sec[field]=sec[field].filter(e=>e.step8<start8||e.step8>=start8+sec.eighthsPerBar);
}

// Clip notes against the next attack on the same physical instrument. Different
// voices have independent breath, gate, pitch and articulation histories.
export function finishVoices(sec){
  const last=new Map();
  for(const event of sec.leadEvents){
    const voice=event.responseVoice==='honk'?'main':event.responseVoice||'main',prev=last.get(voice);
    if(prev)prev.duration8=Math.min(prev.duration8,event.step8-prev.step8);
    event.prevMidi=prev?.midi??event.midi;
    last.set(voice,event);
  }
  sec.leadEvents=sec.leadEvents.filter(e=>e.duration8>.001);
}

export function writeEnsemble(spec,seed,tonic,profile,custom) {
  const writer=writers[spec.genreId],{form,bars}=profile.arrangement;
  const phraseSeed=[seed,spec.melodyVariation||0,spec.bandId||''].join('/');
  const roll=lane=>draw(spec.genreId,phraseSeed,lane);
  const design=writer(spec,roll);
  const keys=custom||design.keys||form;
  const [num,den]=spec.meter.split('/').map(Number);
  const w=num*8/den;
  const song=keys.map((key,index)=>{
    const count=custom?(spec.structure==='simple'?4:key==='intro'||key==='outro'?2:8):(design.bars||bars)[index];
    const final=index===keys.length-1&&spec.structure!=='simple';
    const sectionSeed=spec.sectionSeeds?.[index]??hashStr(seed+'::sec::'+index+'::'+key);
    const random=mulberry32(hashStr(sectionSeed+'/responses/'+spec.grooveVariation));
    const changes=design.chart(key,index);
    const tokens=Array.from({length:count},(_,i)=>changes[i%changes.length]);
    if(final)tokens[count-1]=design.home??'1';
    const harmony=chartFor({tokens},tonic);
    const sec={key,index,seed:sectionSeed,name:key[0].toUpperCase()+key.slice(1),
      bars:count,eighthsPerBar:w,gridEighths:w*count,energy:energy[key],
      texture:key==='chorus'?'lift':key==='solo'?'spotlight':'pocket',groove:spec.grooveVariation??0,feel:spec.flavor,
      ...harmony,tokens,leadEvents:[],compEvents:[],bassEvents:[],drumEvents:[]};
    for(let bar=0;bar<count;bar++){
      // Repeat the opening idea of each four-bar sentence. Vary the reply.
      const motif=lane=>roll(key+'/'+(bar%4)+'/'+lane);
      const args=measure(sec,bar,spec,random,motif,tonic);
      design.play({...args,final:final&&args.last,nextKey:keys[index+1]});
    }
    for(const field of fields)sec[field].sort((a,b)=>a.step8-b.step8);
    finishVoices(sec);
    return sec;
  });
  if(spec.arrangementFlavor==='break'){
    const candidate=song.find(s=>s.bars>=4&&s.key==='solo')??song.find(s=>s.bars>=4);
    if(candidate)phraseBreak(candidate);
  }
  return song;
}
