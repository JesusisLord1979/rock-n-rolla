// Articulations act on the common symbolic parts, before the single player
// pass, dropouts and note editing. No render-only notes or time offsets.
import {sections} from './archetypes/sections.js';
const at=(n,low)=>low+((n-low)%12+12)%12;
const sort=(a,b)=>a.step8-b.step8;
const bassNotes=(sec,bar,slots,intervals,gate=.84)=>{
  const w=sec.eighthsPerBar,root=at(sec.chords[bar][0],29);
  for(const [j,t] of slots.entries()){
    const duration8=((slots[j+1]??w)-t)*gate;
    sec.bassEvents.push({step8:bar*w+t,duration8,midi:root+intervals[j%intervals.length],velocity:j?.254:.324});
  }
};
function chordShape(chord,rule){
  const root=at(chord[0],40);
  // Borrowed punk charts can contain only 1 and 5. Jazz charts can omit
  // the fifth and include a ninth. Look up intervals by pitch, not index.
  const degrees=chord.map(n=>(n-chord[0]+12)%12);
  const third=degrees.includes(3)?3:4;
  const fifth=degrees.includes(6)?6:degrees.includes(8)&&!degrees.includes(7)?8:7;
  const seventh=degrees.includes(11)?11:10;
  if(rule==='quartal')return [root+12,root+17,root+22];
  if(rule==='drone')return [root,root+7,root+12];
  if(rule==='extensions')return [root+third+12,root+seventh,root+14,root+21].sort((a,b)=>a-b);
  return [root,root+third,root+fifth,root+12];
}
function compFigure(sec,rule,bar){
  const chord=sec.chords[bar],c=chordShape(chord,rule),w=sec.eighthsPerBar;
  const send=(t,notes,len,v,mute=false,up=false)=>{
    sec.compEvents.push({step8:bar*w+t,chordMidis:notes,duration8:Math.min(w-t,len),velocity:v,
      strumMs:rule==='strum'?17:3,muted:mute,upstroke:up});
  };
  const treble=c.slice(1).map(n=>n+12);
  // Dotted beats have three native eighths. 3/4 shares a width with
  // 6/8, so enter this writer only after checking the time signature.
  if(w===12||w===6){
    const third=c[1]-c[0];
    for(let beat=0;beat<w/3;beat++){
      const t=beat*3;
      if(rule==='barrelhouse'){
        const n=c[0]+[0,third,7,9][beat];
        send(t,[n,n+12],1.6,.196);
        send(t+2,treble.slice(0,2),.76,.158);
      }else if(rule==='slow_blues_12_8'||rule==='boogie'){
        send(t,[c[0],c[2]],1.8,.197,true);
        send(t+2,[c[0],c[0]+(beat%2?10:9)],.69,.161,true);
      }else if(rule==='gospel_sway'){
        send(t,c.slice(1),1.72,.16);
        send(t+2,treble.slice(0,2),.71,.135);
      }else{
        for(let i=0;i<3;i++)send(t+i,c.slice(1),.81,i?.11:.167);
      }
    }
    return;
  }
  switch(rule){
    case 'skank':
      for(const t of [1,3,5,7])send(t,treble,.46,.22,true,true);
      break;
    case 'polka':case 'tejano':
      for(const t of rule==='polka'?[2,6]:[1,3,4.5,7])send(t,c.slice(1),.63,.21,false,true);
      break;
    case 'montuno':
      for(const [j,t] of (bar%2?[0,1.5,3,5,7]:[0,2,3,4.5,6.5]).entries())
        send(t,j%2?[c[1]+12,c[2]+12]:[c[0]+12,c[0]+24],.8,.2);
      break;
    case 'triplets':
      for(let i=0;i<12;i++)send(i*2/3,c.slice(1),.55,i%3?.121:.18);
      break;
    case 'barrelhouse':
      for(let i=0;i<8;i++){
        const low=c[0]+[0,4,7,9,10,9,7,4][i];send(i,[low,low+12],.69,i%2?.15:.202);
      }break;
    case 'fingerstyle':case 'twoHands':
      for(let i=0;i<4;i++){
        send(i*2,[i%2?c[2]:c[0]],1.45,i%2?.145:.204);
        if(rule==='twoHands')send(i*2+(i%2?.5:0),treble.slice(0,2),1.45,.139);
        else send(i*2+(bar%2&&i===1?.5:1),[treble[(i+bar)%3]],.96,.169);
      }break;
    case 'breakdown':
      for(const t of [0,1.5,4,7])send(t,[c[0]-5,c[0]+2],t===4?1.55:.59,.264,true);
      break;
  }
}
const fixed=new Set(['polka','tejano','skank','montuno','triplets','barrelhouse','fingerstyle','twoHands']);
export function phraseParts(sec,spec,profile,family){
  const id=spec.genreId,config=sections[family],w=sec.eighthsPerBar;
  const verse=sec.key==='verse',rise=sec.key==='chorus',bridge=sec.key==='bridge';
  let rule=profile.gestures.comp;
  const breakdown=rule==='breakdown'&&(bridge||sec.key==='solo'||sec.texture==='breakdown');
  if(rule==='breakdown'&&!breakdown)rule='chug';
  if(rule==='contrast')rule=verse?'jangle':'power';
  const current=!(spec.blueprintVersion<=25);
  const compound=current && (spec.meter==='6/8'||spec.meter==='12/8')
    && ['triplets','gospel_sway','slow_blues_12_8','boogie','barrelhouse'].includes(rule);
  if(compound||w===8&&(fixed.has(rule)||breakdown)){
    sec.preserveComp=true;
    sec.compEvents=[];
    for(let b=0;b<sec.bars;b++)compFigure(sec,rule,b);
  }
  if(compound){
    sec.bassEvents=[];
    const beats=Array.from({length:w/3},(_,i)=>i*3);
    for(let b=0;b<sec.bars;b++){
      const [root,third]=chordShape(sec.chords[b],rule);
      const walk=rule==='barrelhouse'||rule==='boogie'||rule==='slow_blues_12_8';
      bassNotes(sec,b,beats,walk?[0,third-root,7,9]:[0,7],.85);
    }
    for(const e of [...sec.bassEvents,...sec.compEvents])e.unswung=true;
  }
  if(w===8&&(rule==='skank'||rule==='polka'||rule==='tejano'||breakdown)){
    sec.bassEvents=[];
    for(let b=0;b<sec.bars;b++){
      if(rule==='skank'){
        const chord=sec.chords[b],shape=chordShape(chord,rule),third=shape[1]-shape[0];
        const next=sec.chords[(b+1)%sec.bars][0];
        const target=at(next,29)-at(chord[0],29);
        const approach=target+(target<=0?1:-1);
        bassNotes(sec,b,[0,2,4,6],[0,third,7,[0,third,7].includes(approach)?target+1:approach]);
      }else if(rule==='polka')bassNotes(sec,b,[0,4],[0,7],.6);
      else if(rule==='tejano')bassNotes(sec,b,[0,3,4,6.5],[0,7,0,12]);
      else bassNotes(sec,b,[0,1.5,4,7],[-5],.69);
    }
  }
  if(rule==='scratch'){
    const occupied=new Set(sec.compEvents.map(e=>e.step8));
    for(let t=.5;t<sec.gridEighths;t+=2){
      if(occupied.has(t)||spec.tempoBand==='slow'&&t%4>2)continue;
      const c=chordShape(sec.chords[Math.floor(t/w)],rule);
      sec.compEvents.push({step8:t,chordMidis:[c[2]+12],duration8:.16,velocity:.083,
        strumMs:1,muted:true,ghost:true,upstroke:true});
    }
    sec.compEvents.sort(sort);
  }
  for(const [i,e] of sec.compEvents.entries()){
    const c=chordShape(sec.chords[Math.floor(e.step8/w)],rule);
    if(rule==='extensions'||rule==='quartal'||rule==='drone')e.chordMidis=c;
    if(rule==='power')e.chordMidis=[c[0],c[0]+7,c[0]+12];
    if(rule==='jangle'){
      const note=[0,2,1,3,2,1][i%6];e.chordMidis=[c[note]+(note===0?0:12)];
      e.duration8=Math.min(w-e.step8%w,Math.max(1.31,e.duration8));e.strumMs=2;
    }
    if(rule==='chug'){
      const root=c[0]-(/death|nu_metal|groove_metal|sludge|metalcore/.test(id)?5:0);
      e.muted=e.step8%4!==0;e.chordMidis=e.muted?[root]:[root,root+7];
      e.upstroke=false;e.strumMs=2;e.duration8*=e.muted?.82:1.08;
    }
    if(rule==='swells'){
      e.chordMidis=c.slice(1);e.swell=true;e.strumMs=4;
      e.duration8=Math.min(sec.gridEighths-e.step8,(sec.compEvents[i+1]?.step8??sec.gridEighths)-e.step8)*.96;
    }
    if(rule==='scratch'||rule==='slice'){e.muted=true;e.duration8=Math.min(.47,e.duration8);}
    if(rule==='strum'){e.chordMidis=c;e.strumMs=16;e.upstroke=!!(i%2);}
  }
  if(rule==='tremolo'){
    sec.tremolo=true;
    sec.leadEvents=sec.leadEvents.flatMap(e=>{
      const n=Math.max(1,Math.round(e.duration8*2));
      return Array.from({length:n},(_,j)=>({...e,step8:e.step8+j*e.duration8/n,
        duration8:e.duration8*.84/n,velocity:e.velocity*(j%2?.79:1),pick:false}));
    });
  }
  if(current){
    const floor=family==='metal'&&breakdown?24:28;
    for(const e of sec.bassEvents){
      e.midi=Math.max(floor,e.midi);
      if(e.prevMidi!=null)e.prevMidi=Math.max(floor,e.prevMidi);
    }
  }
  if(config.straightBass)for(const e of sec.bassEvents)e.unswung=true;
  if(rule==='triplets')for(const e of sec.compEvents)e.unswung=true;
  if(config.snare)for(const e of sec.drumEvents)if(['snare','rim','clap'].includes(e.type))e.pocketMs=config.snare;
  // Bodies stay separate in a verse. The full voicing and louder kit
  // return with the hook. Breakdowns further reduce the melodic foreground.
  if(profile.gestures.comp==='contrast'){
    for(const field of ['bassEvents','drumEvents','compEvents','leadEvents'])
      for(const e of sec[field])e.velocity*=verse?(field==='compEvents'?.48:.71):rise?1.19:1;
    if(verse)sec.drumEvents=sec.drumEvents.filter(e=>!e.ghost&&e.type!=='crash'&&e.step8%1===0);
  }
  const electronic=['house','breaks','techno','electro'].includes(family);
  if(electronic&&bridge){
    sec.texture='build';
    const entry=sec.gridEighths/2;
    sec.bassEvents=sec.bassEvents.filter(e=>e.step8>=entry);
    sec.drumEvents=sec.drumEvents.filter(e=>e.type!=='kick'||e.step8>=entry);
    for(let t=sec.gridEighths-w;t<sec.gridEighths;t+=.5)
      sec.drumEvents.push({step8:t,type:'snare',velocity:.12+.2*(t-sec.gridEighths+w)/w});
    sec.drumEvents.sort(sort);
  }
  if(electronic&&rise){
    sec.texture='drop';
    for(const e of sec.compEvents)if(e.step8%2===0)e.velocity*=.68;
  }
  if(breakdown){
    sec.texture='breakdown';
    sec.leadEvents=sec.leadEvents.filter(e=>e.step8%w<w/2);
  }
  if(['clave','tex','interlock','dembow'].includes(profile.gestures.drums)&&w===8){
    const interlock=profile.gestures.drums==='interlock';
    for(let b=0;b<sec.bars;b++){
      const row=b%2?[2,4]:[0,3,6];
      for(const t of row)sec.drumEvents.push({step8:b*w+t,type:'claves',velocity:.22});
      for(const t of interlock?[.5,2.5,5,7]:[1.5,4.5,7])
        sec.drumEvents.push({step8:b*w+t,type:t<4?'conga_high':'conga_low',velocity:.239});
    }
    sec.drumEvents.sort(sort);
  }
  if(w===8&&['garage','rock','country','punk','twang','indie'].includes(family)&&
    !['skank','montuno','barrelhouse'].includes(rule)&&spec.tempoBand==='slow'){
    // Take a longer breath between the two main bass accents. Keep the
    // player's own pitches and the last phrase's turnaround pickup.
    sec.bassEvents=sec.bassEvents.filter(e=>e.step8%4===0||e.step8%w===3||e.step8%32>=30);
    for(const [j,e] of sec.bassEvents.entries())e.duration8=Math.min(3.4,(sec.bassEvents[j+1]?.step8??sec.gridEighths)-e.step8)*.88;
  }
}
