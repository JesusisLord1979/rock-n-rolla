import {sides19} from './set18.js';
import {drums19} from './drums19.js';
import {answers19} from './answers19.js';
// Original strain and riff generators. All times in eighth notes.
const pc=n=>(n+120)%12;
const names='C Db D Eb E F Gb G Ab A Bb B'.split(' ');
const nearest=(pitch,target)=>pitch+12*Math.round((target-pitch)/12);
const choose=(r,a)=>a[Math.floor(r()*a.length)];
const intervals={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],dim:[0,3,6,9],6:[0,4,7,9]};
function harmony(s,root,type=''){
 const notes=intervals[type].map(i=>pc(root+i));
 s.chords.push(notes);s.chordNames.push(names[pc(root)]+type);
 return notes;
}
function note(s,t,m,d,v=.29){
 const a=s.leadEvents,prev=a.at(-1);
 if(prev&&prev.step8+prev.duration8>t)prev.duration8=Math.min(prev.duration8,t-prev.step8);
 a.push({step8:t,midi:m,duration8:Math.min(d,s.gridEighths-t),velocity:v,prevMidi:prev?.midi,legato:!!prev&&Math.abs(prev.midi-m)<=2,sustained:d>=2});
}
function comp(s,t,notes,d,v=.2,strumMs=1){
 s.compEvents.push({step8:t,chordMidis:notes,duration8:Math.min(d,s.gridEighths-t),velocity:v,strumMs,upstroke:t%2!==0});
}
function bass(s,t,m,d,v=.3){s.bassEvents.push({step8:t,midi:m,duration8:Math.min(d,s.gridEighths-t),velocity:v});}
function hit(s,t,type,velocity){s.drumEvents.push({step8:t,type,velocity});}
const cards={
 I:[0,''],i:[0,'m'],one:[0,'6'],I7:[0,'7'],ii:[2,'m7'],II:[2,'7'],III:[4,'7'],IV:[5,''],iv:[5,'m'],V:[7,'7'],VI:[9,'7'],vi:[9,'m'],dim:[6,'dim'],lift:[1,'dim'],flat:[10,'7'],bVI:[8,''],bIII:[3,''],vii:[11,'dim']
};
const charts={
 A:['I I7 IV dim I VI II V','I lift ii V I III vi V','I VI II V I I7 IV V'],
 B:['vi III vi I7 IV iv II V','IV dim I VI ii VI II V','III vi II V I VI ii V'],
 C:['one I7 IV iv I VI ii V','I V I I7 IV dim I V','one lift ii V I vi II V'],
 D:['IV dim I VI II V I V','I III vi I7 IV iv I V','I VI II V IV dim I V'],
 M:['i V i I7 iv i bVI V','i vii i III iv bVI II V','i iv V i bIII bVI iv V']
};
const patterns=[
 [0,1.5,3,4,5.5,7],[0,.5,1.5,2.5,3,4.5,6,7],[.5,1,2.5,3,4.5,5,6.5,7],
 [0,1,1.5,3,4,5,5.5,7],[0,1.5,2,3.5,4,5.5,6,7.5],[0,.5,1,2,3.5,4,5,6.5],
 [.5,2,3.5,5,6,7],[0,1.5,3,4.5,6,7.5],[0,1,2.5,4,5,6.5]
];
function piano(s,key,section,repeat,last,kind,theme,r,spec,h,g){
 const dark=kind==='wistful'&&'IAB'.includes(section);
 const tender=dark||section==='C';
 const center=pc(key+('CD'.includes(section)?5:0)+(kind==='wistful'&&section==='B'?3:0));
 const minor=dark&&section!=='B',home=minor?'i':'I';
 const chart=section==='I'?['II','V']:choose(h,charts[minor?'M':section]).split(' ');
 if(section!=='I'){chart[6]='V';chart[7]=home;}
 const motif=choose(theme,[[0,2,1,0,1,2,1,0],[2,1,0,1,2,0,1,2],[1,2,1,2,0,1,0,2],[0,1,0,2,1,0,1,2],[2,0,1,2,2,1,0,1]]);
 const contour=choose(theme,[[0,3,0,-3,4,1,-2,0],[2,-1,3,0,5,2,0,-3],[-2,2,5,3,0,4,1,0]]);
 const detail=(spec.complexity??55)/100;
 const grid=[choose(g,patterns.slice(tender?5:0)),choose(g,patterns),choose(g,patterns)];
 const register=choose(theme,[69,71,73,75])+(section==='D'?2:0);
 const lift=kind==='brisk'?1.05:tender?.87:1;
 for(let b=0;b<s.bars;b++){
   const start=b*8,[delta,type]=cards[chart[b]],root=pc(center+delta),c=harmony(s,root,type);
   const ending=b===s.bars-1&&section!=='I';
   const lo=nearest(root,39),mid=c.map(x=>nearest(x,56)).sort((a,b)=>a-b);
   const punch=mid.length===4?mid.filter(x=>pc(x)!==c[2]):mid;
   const heel=(b%2===0||r()<.6)?nearest(c[2],42):lo+12;
   bass(s,start,lo,1.38,.32*lift);
   if(!ending||!last){
     bass(s,start+4,heel,1.25,.284*lift);
     comp(s,start+2,punch,1.03,.199*lift);
     if(!ending||repeat===0)comp(s,start+6,punch,.88,.183*lift);
   }
   if(ending&&last){
     comp(s,start,[lo+12,...punch],2.4,.24);
     bass(s,start+4,lo,3.6,.39);comp(s,start+4,punch,3.8,.26);
     note(s,start,nearest(c[2],74),1.48,.34);note(s,start+2,nearest(c[1],70),1.25);
     note(s,start+4,nearest(root,78),3.8,.36);continue;
   }
   if(ending){
     note(s,start,nearest(root,73),2.5,.34);
     note(s,start+3,nearest(c[2],70),1.1,.25);
     const next=nearest(center,73);
     [next-3,next-2,next-1].forEach((m,j)=>note(s,start+5+j,m,.89,.245));continue;
   }
   let times=grid[b%4===3?2:b%2];
   if(section==='I')times=b===0?[0,1,2,3,4,5,6,7]:[0,1,2,4,5.5,6,6.5,7,7.5];
   if(b===6)times=[0,1,1.5,2.5,3.5,4.5,5,5.5,6,6.5,7,7.5];
   if((b===3||b===5)&&detail>.35&&(!tender||repeat))times=[0,1.5,3,4,4.5,5,5.5,6,6.5,7,7.5];
   if(spec.arrangementFlavor==='sparse')times=times.filter((_,i)=>i%2===0);
   const top=register+contour[b]+(repeat&&b===5?4:0);
   for(let j=0;j<times.length;j++){
     const t=times[j],step=start+t,gap=(times[j+1]??8)-t;
     const idx=motif[(j+(b%4===3?2:0))%motif.length];
     let pitch=nearest(c[idx],top);
     if(b===6&&t>=5)pitch=nearest(center,74)-Math.round((8-t)*2);
     else if(b===3&&t>=4)pitch=nearest(c[(j+1)%3],top+4-Math.floor(t-4)*2);
     else if(t%1&&r()<.33)pitch=nearest(c[motif[(j+1)%8]],top)-1;
     if(repeat&&b%2&&t===0&&pitch<74)pitch+=12;
     const previous=s.leadEvents.at(-1)?.midi;
     if(previous&&j&&b!==6){
       const alt=nearest(pc(pitch),previous);
       if(Math.abs(pitch-previous)>7&&alt>=62&&alt<=84)pitch=alt;
       if(pitch===previous&&gap<1.6)pitch+=minor?-1:2;
       if(j===1&&gap<=1.5&&Math.abs(pitch-previous)>3)pitch=previous+Math.sign(pitch-previous)*(minor?1:2);
     }
     const emphasized=t%2!==0&&gap>=1;
     const v=lift*(emphasized?.334:t%1?.238:.285)*(1+.05*(b%4));
     if(gap>1&&r()<detail*.36&&t>=1&&times[j-1]<=t-1){
       const prev=s.leadEvents.at(-1);
       if(prev)prev.duration8=Math.min(prev.duration8,step-.25-prev.step8);
       note(s,step-.25,pitch-1,.23,v*.65);
     }
     note(s,step,pitch,gap*(emphasized||tender?1:.87),v);
     if(t%2!==0&&r()<detail*(repeat?.9:.48)){
       const below=Math.max(...c.map(x=>nearest(x,pitch-6)).filter(x=>x<=pitch-3));
       if(below>=61)comp(s,step,[below],gap*.89,.149);
     }
   }
 }
}
function cellar(s,key,part,repeat,last,kind,theme,r,spec,h,g){
 const chorus=part==='C',breakdown=part==='X',instrumental=part==='S',organ=kind==='organ',harp=kind==='harp',sax=kind==='sax';
 const chant=choose(theme,[[7,7,10,7,5,3,0],[12,12,10,7,10,5,3],[3,4,7,7,10,7,5],[10,7,5,7,3,0,0],[7,10,12,10,12,7,3]]);
 const riff=choose(theme,[[0,0,3,5,3,0,-2,0],[0,7,5,3,0,3,4,7],[0,3,0,5,6,7,5,3],[0,0,-2,3,0,5,3,0],[0,3,4,7,0,10,7,5]]);
 const pulses=choose(g,[[0,1,2.5,3,4,6,7],[0,1.5,3,4,5,6.5],[0,2,3,4,4.5,6,7],[0,.5,2,3.5,4,5.5,7]]);
 const cycle=chorus?choose(h,[[5,10,0,0,5,5,7,7],[0,10,5,0,3,5,7,7],[5,3,0,0,10,5,0,7]]):
   part==='V'||instrumental?choose(h,[[0,0,0,0,5,5,0,0,7,5,0,7],[0,0,10,0,5,5,0,0,3,5,0,7],[0,5,0,0,5,5,0,0,7,10,5,7]]):[0,0,0,0,0,5,0,7];
 const hook=choose(g,[[0,1,2,3.5,4,5.5,6],[.5,1.5,2,3,4,5,6.5],[0,1,1.5,3,4.5,5,6]]);
 const low=nearest(key,42),home=nearest(key,organ?69:sax?60:65);
 const busy=spec.arrangementFlavor==='drive',lean=spec.arrangementFlavor==='sparse';
 for(let b=0;b<s.bars;b++){
   const at=b*8,stop=last&&b===s.bars-1,turn=b%4===3;
   const d=stop?0:cycle[b%cycle.length],root=pc(key+d);
   const fifth=nearest(root,48),bottom=nearest(root,40);
   harmony(s,root,d===3||d===10?'':'7');
   if(stop){
     hit(s,at,'kick',.53);hit(s,at,'crash',.41);hit(s,at,'snare',.45);
     bass(s,at,low,5,.39);comp(s,at,[fifth,fifth+7,fifth+12],6.5,.24,11);
     note(s,at,home+12,7.25,.36);continue;
   }
   const thin=breakdown&&b<s.bars-2;
   const cut=turn&&(part==='V'||chorus||breakdown);
   const edge=cut?5:8;
   const fill=(instrumental||breakdown||turn)&&b%2===1;
   if(!thin||b%2===0)hit(s,at,'kick',.48);
   if(!thin){
     for(const t of [2,6])if(t<edge){
       hit(s,at+t,'snare',.445);
       if(chorus||organ||busy)hit(s,at+t,'tambourine',.205);
     }
     for(const t of (busy||chorus?[3,4,5.5]:[4,6.5]))if(t<edge)hit(s,at+t,'kick',.365);
     if(b===0&&part!=='V')hit(s,at,'crash',.32);
     for(let j=0;j<edge;j++)if(!(fill&&j>=6))hit(s,at+j,instrumental?'ride':'hihat_closed',j%2?.135:.22);
     if(fill&&!cut)[6,6.5,7,7.5].forEach((t,i)=>hit(s,at+t,['snare','snare','midtom','lowtom'][i],.28+.034*i));
     if(cut&&b===s.bars-1)hit(s,at+7.5,'snare',.255);
   }else for(const t of [2,6])hit(s,at+t,'tambourine',.16);
   const line=organ?[0,0,7,10,0,0,3,5]:[0,0,7,7,0,3,4,7];
   for(let j=0;j<edge;j++){
     if((thin||lean)&&j%2)continue;
     const n=thin?0:(!chorus&&!instrumental&&b%2===0?riff[j]:line[j]);
     bass(s,at+j,bottom+n,thin?1.58:.91,j%2?.255:.318);
   }
   const strokes=thin?[0,4]:organ||harp||sax?pulses:[0,2.5,4,6.5];
   for(let i=0;i<strokes.length;i++){
     const t=strokes[i];if(t>=edge||lean&&i%2)continue;
     const n=fifth+(chorus||thin?0:riff[i%8]);
     const chord=kind==='fuzz'?[fifth+12,fifth+16,fifth+22]:chorus||thin?[fifth,fifth+7]:i%3===0?[n,n+7]:[n];
     comp(s,at+t,chord,Math.min(edge-t,thin?3.4:kind==='fuzz'?1.13:.89),kind==='fuzz'?.157:.217,kind==='fuzz'?1:8);
   }
   // Hooks stay fixed. Verse answers leave room for the repeated guitar figure.
   let times=chorus?hook:organ?[0,1,2.5,3,4,5,6.5,7]:pulses;
   let pitches=chorus?chant:riff;
   if(!chorus&&!organ&&b%2===0&&part==='V'){times=[0,1.5,3,4];pitches=chant;}
   if(organ&&b%2&&!chorus)pitches=[7,5,3,5,7,10,7,5];
   if(thin){times=[0,3.5,5];pitches=[7,10,12];}
   if(instrumental||(!chorus&&turn)){
     times=turn?[0,1,2,3,4,5.5,6,7]:[0,.5,1,2,2.5,3.5,4,5,6,6.5,7];
     pitches=choose(r,[[0,3,4,7,10,12,10,7,6,5,3],[7,7,10,12,15,12,10,7,5,3,0],[12,10,7,10,7,5,6,7,5,3,0]]);
   }
   if(chorus&&b%2){times=[0,2,3,4];pitches=[7,5,3,0];}
   if(part==='I'&&b===0&&kind!=='fuzz')continue;
   const answer=part==='V'&&b%2===1&&!organ;
   if(answer&&!turn)times=harp?[2.5,3,4,5.5]:[1,2,3.5,4,6];
   for(let j=0;j<times.length;j++){
     const t=times[j];
     let n=pitches[j%pitches.length];
     if(j===times.length-1&&b%2&&!chorus)n=r()<.5?0:7;
     if(repeat&&turn&&j===2)n+=3;
     const transpose=chorus?0:(d===10?-2:d);
     let m=home+n+transpose;
     if(m>83)m-=12;
     if(organ&&j&&Math.abs(m-s.leadEvents.at(-1).midi)>7)m=nearest(pc(m),s.leadEvents.at(-1).midi);
     if(m<57&&organ)m+=12;
     const lowFuzz=kind==='fuzz'&&spec.garagePart!=='original';
     if(lowFuzz&&!instrumental)m-=12;
     const gap=(times[j+1]??8)-t;
     const gate=lowFuzz&&!instrumental?.965:thin||gap>1.5?.97:organ?.73:harp?.92:.77;
     note(s,at+t,m,gap*gate,(chorus?.32:.289)*(j%2?.89:1)*(sax?1.09:1));
   }
 }
}
export function study(spec,seed,dna,tonic,hash,rng){
 const rag=spec.primaryStyleId==='ragtime',garage=spec.primaryStyleId==='garage_punk_60s';
 if(!spec.session18||spec.session18==='classic'||!rag&&!garage||spec.structure!=='auto'||spec.meter!=='4/4'||spec.blendStyleId||spec.mode&&spec.mode!=='auto')return;
 if(garage&&/^cuts[0-9]$/.test(spec.session18)){
   const id=Number(spec.session18.slice(-1));
   return cuts19(spec,id,seed,dna,spec.key!=null&&spec.key!=='auto'?tonic:sides19[id][2],hash,rng);
 }
 if(garage&&['trash','bounce','minorDrop','twoChord'].includes(spec.session18)){
   const k=spec.key!=null&&spec.key!=='auto'?tonic:choose(rng(hash(seed+'/rawKey')),[4,9,7,2]);
   return basement185(spec,seed,dna,k,hash,rng);
 }
 const kinds=rag?['brisk','concert','wistful']:['harp','organ','sax','fuzz'];
 const single=garage&&["stomp","sneer","haze"].includes(spec.session18);
 const duo=garage&&["keysFirst","trade","axeFirst"].includes(spec.session18);
 const kind=single?'fuzz':duo?"organ":kinds.includes(spec.session18)?spec.session18:choose(rng(hash(seed+'/seat')),kinds);
 const key=spec.key!=null&&spec.key!=='auto'?tonic:choose(rng(hash(seed+'/key')),rag?[0,5,7,10,3,8]:[4,9,2,7,0]);
 if(rag){
   dna.lead=dna.comp=dna.bass=kind==='brisk'?'upright_tack_piano':'grand';
   dna.swing=kind==='brisk'?.065:.022;dna.room='none';
 }else{
   dna.lead=({harp:'harmonica_chicago_amp',organ:'vox_combo_organ',sax:'brass_sax_lead',fuzz:'clean_twang_guitar'})[kind];
   dna.comp=kind==='fuzz'?'vox_combo_organ':'clean_twang_guitar';dna.gesture='plain';
   dna.swing=kind==='sax'?.16:kind==='harp'?.095:.024;
 }
 if(single)dna.swing=({stomp:.023,sneer:.16,haze:.065})[spec.session18];
 const form=single?({stomp:'IVCVCSICF',sneer:'IVCVCISCF',haze:'IVCVXSCF'})[spec.session18]:rag?choose(rng(hash(seed+'/form')),kind==='concert'?['IAABBACCDD','IAABBACDD']:kind==='brisk'?['IAABBACC','IAABACCD']:['IAABBACCA','IAABACCA']):
  choose(rng(hash(seed+'/form')),['IVCVCXSCF','IVCVCXCF','IVCVCSXCF']);
 const title=rag?{I:'Introduction',A:'A strain',B:'B strain',C:'Trio',D:'Final strain'}:{I:'Riff',V:'Verse',C:'Hook',X:'Feedback break',S:'Blues solo',F:'Tag'};
 const seen={},sections=[];
 for(const [index,part] of [...form].entries()){
   const bars=single?({I:index>0?2:4,V:spec.session18==='sneer'?12:8,C:8,S:8,X:8,F:4})[part]:rag?(part==='I'?2:8):({I:4,V:12,C:8,X:4,S:8,F:4})[part];
   const repeat=seen[part]||0;seen[part]=repeat+1;
   const sectionSeed=spec.sectionSeeds?.[index]??hash(seed+'/study/'+index);
   const s={name:title[part]+(repeat?' · '+(repeat+1):''),index,key:rag?part:({I:'intro',V:'verse',C:'chorus',X:'bridge',S:'solo',F:'outro'})[part],seed:sectionSeed,bars,eighthsPerBar:8,gridEighths:bars*8,texture:kind,energy:part==='X'?.4:part==='C'?.96:.78,figure:rag?'Alternating piano stride':'Blues riff and response',chords:[],chordNames:[],leadEvents:[],bassEvents:[],drumEvents:[],compEvents:[]};
   const group=seed+'/'+kind+'/'+part;
   const gen=(label)=>rng(hash(group+'/'+label));
   const reroll=sectionSeed!==hash(seed+'/study/'+index)?sectionSeed:'';
   if(single)single184(s,key,part,repeat,spec.session18,seed,spec,hash,rng,reroll);
   else (rag?piano:cellar)(s,key,part,repeat,index===form.length-1,kind,gen('notes'+spec.melodyVariation+reroll),rng(sectionSeed),spec,gen('chords'+spec.harmonyVariation),gen('groove'+spec.grooveVariation));
   if(duo)duo183(s,spec.session18,repeat);
   s.compEvents.sort((a,b)=>a.step8-b.step8);s.drumEvents.sort((a,b)=>a.step8-b.step8);
   sections.push(s);
 }
 if(duo){dna.lead='clean_twang_guitar';dna.comp='vox_combo_organ';}
 return {kind:duo?'fuzz':kind,sections,key};
}

// Keep the organ song's section seeds and hook. The guitar uses channel 1
// (lead) for the pedal while the organ gets the independent keys stem.
function duo183(s,mode,repeat){
 const melody=s.leadEvents,stabs=s.compEvents;
 s.leadEvents=[];s.compEvents=[];
 const keys=mode==='keysFirst',trade=mode==='trade';
 const hook=s.key==='chorus',solo=s.key==='solo',breakdown=s.key==='bridge';
 for(let b=0;b<s.bars;b++){
   const at=b*8,here=e=>e.step8>=at&&e.step8<at+8;
   const line=melody.filter(here),back=stabs.filter(here);
   const root=nearest(s.chords[b][0],47);
   const guitarTurn=!line.length||breakdown||solo&&b<4||(!hook&&(
     trade?(b+repeat)%2===0:keys?b%4===3:b%4!==2));
   if(guitarTurn){
     // Let the guitarist finish a phrase before the organ answers.
     const phrase=breakdown?[[0,0,3.6],[4,10,1],[5,12,2.8]]:
       b%2?[[0,0,1.4],[1.5,3,.48],[2,4,1.8],[4,7,1.3],[5.5,5,.48],[6,3,1.6]]:
       [[0,0,1.8],[2,0,.6],[3,7,.8],[4,10,1.35],[5.5,7,.48],[6,0,1.7]];
     if(solo&&line.length)for(const e of line)note(s,e.step8,e.midi,e.duration8,.29);
     else for(const [t,n,d] of phrase)note(s,at+t,root+n,d,.29);
     if(line.length&&!breakdown&&!solo){
       for(const e of line)if(e.step8>=at+4)comp(s,e.step8,[e.midi],e.duration8,.244);
     }else if(b%2||!breakdown)comp(s,at+2,[root+16,root+22],breakdown?5.7:1.7,.176);
   }else{
     for(const e of line)comp(s,e.step8,[e.midi],e.duration8,.248);
     if(keys&&!hook){
       for(const e of back)if(e.step8<at+3||e.step8>=at+6)note(s,e.step8,e.chordMidis[0],e.duration8,.24);
     }else{
       note(s,at,root,hook?2.65:1.6,.274);
       if(!trade||hook)note(s,at+3.5,root+7,.48,.238);
       note(s,at+4,root+(b%2?3:0),b%2?1.25:2.85,.262);
       if(b%2)note(s,at+6,root,1.75,.273);
     }
   }
 }
}

// Garage singles. The hook and the guitar's answer recur across sections.
// All positions are eighth notes. Stops cut off every written part together.
function single184(s,key,part,repeat,design,seed,spec,hash,rng,reroll){
 const fast=design==='stomp',psych=design==='haze',keys=design==='sneer';
 const stream=(id,n)=>rng(hash([seed,design,id,n||0,reroll].join('/')));
 const melody=stream('riff',spec.melodyVariation),pocket=stream('time',spec.grooveVariation);
 const chords=stream('changes',spec.harmonyVariation),roll=rng(s.seed);
 const riff=choose(melody,fast?[[0,0,3,4,7,6,5,3],[0,7,0,10,7,3,4,0],[0,3,5,6,7,5,3,0]]:
   keys?[[0,0,3,5,3,0,-2,0],[0,3,4,7,0,10,7,5],[0,7,5,3,0,3,4,7]]:
   [[0,0,10,7,6,5,3,0],[0,3,0,6,5,3,0,-2],[0,7,10,12,10,7,6,5]]);
 const chant=choose(melody,[[7,7,10,7,3,0],[12,12,10,7,5,3],[3,4,7,10,7,0],[10,10,12,10,7,3]]);
 const hits=choose(pocket,fast?[[0,1,2.5,3,4,6,7],[0,1.5,2,3,4.5,6]]:keys?[[0,1.5,3,4,6.5],[0,2,3,4.5,6,7]]:[[0,2.5,3,4,5.5,7],[0,1,3,4.5,6]]);
 const changes=choose(chords,fast?[[0,0,3,5,0,0,10,5],[0,0,5,3,0,0,10,7]]:
   keys?[[0,0,0,0,5,5,0,0,7,5,0,7],[0,0,10,0,5,5,0,0,3,5,0,7]]:
   [[0,0,10,0,0,3,5,0],[0,10,0,10,0,5,3,0]]);
 const refrain=choose(chords,[[5,10,0,0,5,3,7,7],[0,10,5,0,3,5,0,7],[0,3,5,0,10,5,7,7]]);
 const chorus=part==='C',intro=part==='I',solo=part==='S',trip=part==='X';
 const rootBass=nearest(key,39);
 s.stops=[];s.fills=[];
 for(let b=0;b<s.bars;b++){
   const at=b*8,end=b===s.bars-1,last=part==='F'&&end;
   const change=last?0:trip?[0,0,3,0,0,10,5,7][b]:chorus?refrain[b%8]:intro||part==='F'?0:changes[b%changes.length];
   const root=pc(key+change),g=nearest(root,49),o=nearest(root,67),lo=nearest(root,39);
   harmony(s,root,trip?'m7':[3,10].includes(change)?'':'7');
   const drum=(t,name,v)=>hit(s,at+t,name,v);
   if(last){
     drum(0,'kick',.55);drum(0,'crash',.4);drum(0,'snare',.48);
     bass(s,at,rootBass,6,.39);note(s,at,g,6.8,.35);comp(s,at,[o,o+4,o+10],5.7,.22);continue;
   }
   const stop=(part==='V'&&end)||(fast&&intro&&end)||(chorus&&b===3)||(trip&&end);
   const cut=stop?(trip?1:chorus?3:fast?2:4):8;
   if(stop)s.stops.push({from:at+cut,to:at+8});
   const fill=!stop&&(end||((b+1)%4===0&&roll()<.8)||solo&&b%2===1);
   const lead=(t,n,d,v=.3)=>{if(t<cut)note(s,at+t,n,Math.min(cut-t,d),v)};
   const organ=(t,ns,d,v=.236)=>{if(t<cut)comp(s,at+t,ns,Math.min(cut-t,d),v)};
   const low=(t,n,d)=>{if(t<cut)bass(s,at+t,n,Math.min(cut-t,d),.32)};
   if(trip){
     // Pedal bass, parallel minor colours and a descending semitone line.
     low(0,rootBass,6.9);lead(0,g+(b%2?12:7),6.8);
     organ(0,[o,o+3],3.6,.175);organ(4,[o+7,nearest(key,72)+7-b],3.5,.17);
     drum(0,'kick',.41);if(!end){drum(2,'lowtom',.32);drum(4,'tambourine',.23);if(b>2)drum(6,'snare',.4);}
   }else{
     const launch=intro&&b===0;
     const accent=fast?[0,1,4,5.5]:keys?[0,3,4,6.5]:[0,3.5,5];
     if(!launch||fast){
       for(const t of accent)if(t<cut)drum(t,'kick',t===0?.5:.36);
       for(const t of [2,6])if(t<cut&&(!fill||t<5))drum(t,'snare',.45);
       for(let t=0;t<cut&&(!fill||t<5);t++)if(!psych||t%2===0||chorus)
         drum(t,solo?'ride':'hihat_closed',t%2?.13:.205);
       if(chorus||keys)for(const t of [2,6])if(t<cut)drum(t,'tambourine',.21);
       if(b===0||chorus&&b===4)drum(0,'crash',.31);
       const path=fast?[0,0,7,0,0,3,4,7]:keys?[0,0,7,10,0,0,3,5]:[0,0,7,10,0,0,3,0];
       for(let t=0;t<cut;t++)if(fast||chorus||t%2===0||t===7)low(t,lo+path[t],fast||chorus?.84:t===6?.82:1.45);
     }
     if(chorus){
       // Short shouted contour, then a lower guitar answer in the gap.
       if(b%2===0){
         [0,1,2.5,3.5,4,6].forEach((t,j)=>organ(t,[o+chant[j]],j===5?1.7:.78));
         lead(0,g,2.15);lead(4,g+7,1.55);
       }else{
         organ(0,[o,o+7],1.32,.195);
         [0,1.5,2,3,4,6].forEach((t,j)=>lead(t,g+[7,5,3,4,0,b===7?7:0][j],j===4?1.7:.94));
       }
     }else if(solo){
       const run=choose(roll,[[0,3,4,7,10,12,10,7,5,3],[12,10,7,6,5,3,0,3,5,7],[7,10,12,15,12,10,7,5,3,0]]);
       [0,.5,1,1.5,2,3.5,4,5,6,7].forEach((t,j)=>lead(t,g+12+run[j],j===4?1.4:.87));
       organ(1,[o,o+4,o+10],.85,.18);organ(5,[o,o+7],1.6,.19);
     }else if(keys&&(intro||b%2===0)){
       const answer=b%2?[7,5,3,5,7,10,7,5]:riff;
       [0,1,2.5,3,4,5,6.5,7].forEach((t,j)=>organ(t,[o+answer[j]],.73));
       if(!launch){lead(0,g,1.6);lead(4,g+3,1.4);lead(6,g,1.55);}
     }else{
       const reply=!intro&&b%2===1;
       const times=reply&&!fast?[0,1.5,2.5,3]:hits;
       times.forEach((t,j)=>lead(t,g+riff[(j+(reply?2:0))%8],((times[j+1]??(reply&&!fast?4:8))-t)*.93));
       if(!launch&&reply){
         const ans=repeat?[10,7,5,3]:[3,4,7,10];
         [4,5,6,7].forEach((t,j)=>organ(t,[o+ans[j]],.77));
       }else if(!launch){organ(2,[o,o+7],.72,.189);organ(6,[o+4,o+10],.85,.19);}
     }
   }
   if(fill){
     const pattern=choose(roll,['sshmll','shhmls','s-ms-l','hmmlss','s-s-hl']);
     s.fills.push({bar:b,pattern});
     [...pattern].forEach((c,j)=>{if(c!=='-')drum(5+j*.5,({s:'snare',h:'hightom',m:'midtom',l:'lowtom'})[c],.26+.035*j)});
   }
 }
}

// Compact two-track singles. One repeated progression per record.
// Durations are in eighth notes. The rave doubles attacks, not the clock.
function basement185(spec,seed,dna,key,hash,rng){
 const mode=spec.session18,minor=mode==='minorDrop',vamp=mode==='twoChord',bounce=mode==='bounce';
 const swing=bounce?.19:minor?.066:.025;
 Object.assign(dna,{lead:'clean_twang_guitar',comp:'vox_combo_organ',bass:'fuzz_garage_bass',gesture:'plain',swing});
 const pick=(salt,choices)=>choose(rng(hash([seed,mode,salt].join('/'))),choices);
 const cycles={trash:[0,10,5,0],bounce:[0,5,7,5],minorDrop:[0,10,8,7],twoChord:[0,10,0,10]};
 const cycle=cycles[mode],motif=pick('riff'+spec.melodyVariation,[[0,0,3,4,5,6,7],[0,7,6,5,3,0,0],[0,0,10,7,6,5,3],[0,3,0,5,6,7,0]]);
 const times=pick('hits'+spec.grooveVariation,[[0,1,2.5,3,4,5.5,6],[0,1.5,2,3.5,4,6,7],[0,2,3,4,5,6,7]]);
 const shout=pick('yell'+spec.melodyVariation,[[0,0,7,5],[7,7,3,0],[10,7,5,0]]);
 const titleHits=bounce?[0,2.5,4]:minor?[0,1.5,4]:[0,1.5,3,4];
 const v=spec.bpm>=145?16:12,rave=Math.max(8,Math.round(spec.bpm/32)*4);
 const layout=[['intro',vamp?8:4,'Cold open'],['verse',v,'Verse'],['chorus',8,'Title chant'],['verse',v,'Verse 2'],['chorus',8,'Title chant 2'],['solo',vamp?12:8,vamp?'Handclaps and drums':minor?'Organ break':'One-string break'],['chorus',8,'Last chant'],['rave',rave,'Double time'],['outro',1,'Hard stop']];
 const sections=[];
 for(const [index,[part,bars,name]] of layout.entries()){
   const origin=hash(seed+'/cellar/'+index),sectionSeed=spec.sectionSeeds?.[index]??origin,roll=rng(sectionSeed);
   const s={name,index,key:part,seed:sectionSeed,bars,eighthsPerBar:8,gridEighths:bars*8,texture:mode,energy:part==='rave'?1:.83,figure:'Basement take',chords:[],chordNames:[],leadEvents:[],bassEvents:[],drumEvents:[],compEvents:[],calls:[]};
   const intro=part==='intro',hook=part==='chorus',breaktime=part==='solo',fast=part==='rave',end=part==='outro';
   for(let b=0;b<bars;b++){
     const at=b*8,turn=b%4===3,delta=end?0:cycle[b%4],root=pc(key+delta);
     const g=nearest(root,47),o=nearest(root,68),l=nearest(root,36);
     const flat=minor&&delta===0;
     harmony(s,root,flat?'m':'');
     const slam=hook&&turn,space=part==='verse'&&b===bars-1;
     const cut=space?3:slam?5:8;
     const drum=(t,kind,v)=>{if(t<cut)hit(s,at+t,kind,v)};
     const axe=(t,n,d,power=false)=>{
       if(t>=cut)return;
       note(s,at+t,n,Math.min(cut-t,d),.285+roll()*.054);
       if(power)s.leadEvents.at(-1).fifth=true;
     };
     const vox=(t,n,d,v=.247)=>{if(t<cut)comp(s,at+t,Array.isArray(n)?n:[n],Math.min(d,cut-t),v)};
     const thud=(t,d)=>{if(t<cut)bass(s,at+t,l,Math.min(d,cut-t),.36)};
     if(end){
       axe(0,g,vamp?.7:4.6,true);thud(0,vamp?.62:2);vox(0,[o,o+7],.77,.19);
       drum(0,'snare',.53);drum(0,'crash',.44);drum(0,'kick',.52);continue;
     }
     if(breaktime&&vamp&&b<8){
       for(const t of [2,6])drum(t,'clap',.48);
       for(let t=0;t<8;t++)drum(t,'tambourine',t%2?.225:.32);
       if(b>=4)for(const t of [0,3,4,5,6])drum(t,t===6?'snare':'lowtom',.42);
       continue;
     }
     const alone=intro&&b<2;
     if(!alone||bounce){
       const fill=!slam&&!space&&(b===bars-1||turn&&roll()<(fast?.87:.53));
       if(!alone)for(let t=0;t<8;t+=fast||hook||vamp?1:2)thud(t,fast?.69:hook||vamp?.81:1.35);
       for(const t of fast?[0,2,4,6]:bounce?[0,3,4,7]:[0,4,5.5])drum(t,'kick',.46);
       for(const t of fast?[1,3,5,7]:[2,6])if(!fill||t<5)drum(t,'snare',.51);
       for(let t=0;t<8;t++){
         if(!fill||t<5)drum(t,fast||hook||breaktime?'ride':'hihat_closed',t%2?.16:.227);
         if(hook||fast||vamp||t%4===2)drum(t,'tambourine',t%2?.17:.266);
         if(fast&&t%2===0)drum(t+.5,'tambourine',.147);
       }
       if((b===0&&!intro)||fast&&b%4===0)drum(0,'crash',.358);
       if(fill){
         const shape=choose(roll,['ssshml','hmsmll','sssssl','smshls']);
         [...shape].forEach((c,j)=>drum(5+j/2,({s:'snare',h:'hightom',m:'midtom',l:'lowtom'})[c],.33+roll()*.18));
       }
     }
     if(alone&&bounce)continue;
     if(alone&&minor){for(let t=0;t<8;t++)vox(t,o+[7,8,7,3,0,3,2,0][t],.79);continue;}
     if(breaktime){
       if(minor){
         axe(0,g,3.5,true);axe(4,g,2.8,true);
         for(let t=0;t<16;t++)vox(t*.5,o+[0,3,6,7,6,7,10,7][t%8],.4);
       }else{
         const n=nearest(key,63)+(b%4===3?7:5);
         for(let t=0;t<16;t++)axe(t*.5,n+(t>11?1:0),.425);
         vox(0,[o,o+7],6,.17);
       }
     }else if(fast){
       for(let t=0;t<16;t++)if(t%4!==3||b>=bars-4)axe(t/2,g+(t>=12?motif[t-10]:0),.43,t%4===0);
       for(let t=0;t<8;t++)vox(t,o+(t%4===3?7:0),.57,.218);
     }else if(hook){
       if(b%2===0){
         s.calls.push(at);titleHits.forEach((t,j)=>{axe(t,g,.89,true);vox(t,o+shout[j],j===titleHits.length-1?2.2:.69)});
       }else{
         [0,1,2,3,4,6].forEach((t,j)=>axe(t,g+[7,6,5,3,0,0][j],.89,j===4));
         vox(0,[o,o+7],1.75,.194);vox(4,o,.77);
       }
     }else if(intro||vamp||b%2===1){
       times.forEach((t,j)=>axe(t,g+motif[j],((times[j+1]??8)-t)*.9,j===0&&!alone));
       if(!alone){
         if(minor)vox(0,[o,o+(flat?3:4)],7.6,.17);
         else for(const t of [2,3.5,6,7])vox(t,o+(t===7?7:0),.59);
       }
     }else{
       for(const t of bounce?[0,1.5,3,4.5,6]:[0,2,4,6])axe(t,g,.98,true);
       if(minor)for(let t=0;t<8;t++)vox(t,o+[7,8,7,3,0,3,2,0][t],.74);
       else if(bounce)for(let t=0;t<8;t++)vox(t,o+[0,0,7,5,3,4,7,5][t],.68);
       else vox(1,[o,o+7],5.6,.169);
     }
   }
   s.drumEvents.sort((a,b)=>a.step8-b.step8);sections.push(s);
 }
 return {kind:'fuzz',sections,key};
}

// Each lineup has a preferred way to build a song. Letters share a motif
// across repeats. Independent player streams leave the other parts stable.
function cuts19(spec,id,seed,dna,key,hash,rng){
 const random=tag=>rng(hash(seed+'|'+id+'|'+tag));
 const player=role=>spec.players?.[role]?.id||spec.bandId||'';
 const author=[1,4,7,9].includes(id)?'chords':[2,8].includes(id)?'bass':'lead';
 const music=random('music'+spec.melodyVariation+player(author)),band=random('form'+spec.harmonyVariation+player('lead'));
 const forms=[
 ['IVCVCSSCF','IVCVSCVF'],['IVVCVSCCF','IVCVICSCF'],['IVCVDVSCF','IVVCSDCF'],
 ['IVCIVCSVCF','IVCVSCICF'],['IVCVSCCF','IVSCVCVF'],['IVCVRVCF','IVCVCRCF'],
 ['IVCVSCVF','IVCVCISCF'],['IVCVCSDCF','IVCVSVCF'],['ICVCSVCF','IVCVSCF'],['IVDIVCSCF','IVCVDSVCF']];
 const draft=choose(band,forms[id]).replace('SS','S');
 const reprise=['VC','VC','IVC','VC','VC','C','VC','VC','VCVC','VC'];
 const form=draft.slice(0,-1)+reprise[id]+'F';
 const sizes=[ [2,12,8,8],[4,8,8,8],[4,12,6,6],[4,12,8,8],[2,12,8,8],[4,12,6,8],[4,12,8,8],[4,8,6,8],[2,10,6,6],[4,8,8,8] ][id];
 const cycles=[
 [[0,0,5,0],[0,3,5,0]],[[0,5],[0,0,5,5]],[[0,0,0,10],[0,0,5,0]],[[0,10,8,7],[0,5,8,7]],
 [[0,0,0,0,5,5,0,0,7,5,0,7],[0,5,0,0,5,5,0,0,7,5,0,7]],[[0,0,10,0],[0,5,0,0]],
 [[0,10,5,0],[0,0,10,5]],[[0,10,8,7],[0,0,5,7]],[[0,3,5,0],[0,10,5,0]],[[0,0,0,0],[0,0,0,5]]];
 const changes=choose(band,cycles[id]);
 const chorusChanges=[[5,3,0,0],[0,5],[0,0,10,0],[5,0,8,7],[5,0,7,0],[5,0,10,0],[5,10,0,0],[3,10,5,7],[5,7,0,0],[0,0,0,0]][id];
 const riffs=[
 [0,0,3,5,6,5,3,0],[0,7,5,3,0,7,0,3],[0,0,3,5,0,0,3,6],[12,10,8,7,5,3,2,0],[0,3,4,7,10,7,4,3],
 [0,3,0,6,5,3,0,7],[0,4,7,9,10,9,7,4],[12,7,3,2,0,3,5,7],[0,1,2,3,0,6,5,4],[0,0,1,0,0,6,0,1]];
 const riff=riffs[id].slice();
 if(music()<.5)riff.splice(4,4,...riff.slice(4).reverse());
 const hook=choose(music,[[7,7,3,0],[0,3,5,0],[10,7,5,3],[7,10,7,0],[0,0,3,5]]);
 const patterns=[[0,1,2,3.5,4,6,7],[0,2,4.5,6],[0,1.5,4,5],[0,1.5,2,3,4,5.5,6,7],[0,1.5,3,4,6],[0,2,3.5,4,5,6.5],[0,1.5,3,4.5,6,7],[0,3,4,6.5],[0,.5,1,2,3,4,5,6],[0,2,3,4,6]];
 const pulse=patterns[id].slice();if(music()<.47)pulse[1]+=pulse[2]-pulse[1]>.5?.5:-.125;
 Object.assign(dna,{lead:'clean_twang_guitar',comp:sides19[id][5],bass:'pick_rock_bass',gesture:'plain',swing:[.04,.105,.02,.03,.26,.22,.34,.12,0,.015][id]});
 const sections=[],seen={},drummer=random('drum'+spec.grooveVariation+player('drums'));
 const stop=choose(drummer,[1,2,2,0]),drive=5+Math.floor(drummer()*5);
 // A shorter reply can cut a later verse in half. Instrumental breaks stay short.
 const compact=spec.players?.lead?.activity!=null?spec.players.lead.activity>.72:random('cut'+player('lead'))()<.32;
 for(const [i,letter] of [...form].entries()){
   const again=seen[letter]||0;seen[letter]=again+1;
   const part=({I:'intro',V:'verse',C:'chorus',S:'solo',R:'rave',D:'bridge',F:'outro'})[letter];
   const bars=({I:sizes[0],V:again&&compact?Math.ceil(sizes[1]/4)*2:sizes[1],C:sizes[2],S:sizes[3],R:12,D:4,F:1})[letter];
   const solo=letter==='S',rush=letter==='R',hookBar=letter==='C',start=letter==='I',finish=letter==='F';
   const sectionSeed=spec.sectionSeeds?.[i]??hash(seed+'/club/'+i),roll=rng(sectionSeed);
   const bpm=spec.bpm+(id===8?Math.round(i*10/(form.length-1)):rush||solo?drive:hookBar?drive-1:start?-1:again?2:0);
   const s={index:i,key:part,name:({I:'Opening riff',V:'Verse',C:'Hook',S:'Break',R:'Rave-up',D:'Drum break',F:'Last hit'})[letter]+(again?' '+(again+1):''),seed:sectionSeed,bars,eighthsPerBar:8,gridEighths:bars*8,texture:'cuts'+id,energy:solo||rush?1:hookBar?.91:.73,figure:sides19[id][4],chords:[],chordNames:[],leadEvents:[],bassEvents:[],compEvents:[],drumEvents:[],calls:[],hook,tempo19:bpm,breakOnly:letter==='D',muteUntil:0,stopAt:bars*8};
   if(letter==='V'&&again+1===stop&&![2,9].includes(id))s.stopAt-=6;
   if(finish)s.stopAt=5;
   const pickup=start&&!again;
   for(let b=0;b<bars;b++){
     const at=b*8,odd=b%2!==0,cycle=hookBar?chorusChanges:changes;
     const delta=finish?0:cycle[b%cycle.length],root=pc(key+delta);
     const g=nearest(root,48),l=nearest(root,36);
     harmony(s,root,([0,2,3,7,8].includes(id)&&delta===0||[3,7].includes(id)&&delta===5)?'m':'');
     if(s.breakOnly||pickup&&id===0&&b===0)continue;
     const cap=Math.min(8,s.stopAt-at);
     function guitar(t,n,length,power=false,bend=0){
       if(t>=cap)return;
       note(s,at+t,n,Math.min(length,cap-t),.27+.076*roll());
       Object.assign(s.leadEvents.at(-1),{fifth:power,bend19:bend,drone19:!power&&[0,2,9].includes(id)&&t===0&&n>key+39,ring19:finish&&[0,8].includes(id)});
     }
     function thump(t,n,d){if(t<cap)bass(s,at+t,n,Math.min(d,cap-t),.32+roll()*.052);}
     if(finish){guitar(0,g,[0,3,7,8].includes(id)?4.7:.84,true);thump(0,l,1);continue;}
     if([2,8].includes(id)&&!solo){
       pulse.forEach((t,j)=>{const n=riff[j],d=((pulse[j+1]??8)-t)*.79;
         thump(t,g+n-12,d);if(!(pickup&&b<2))guitar(t,g+n,d,j===0&&hookBar);});
       continue;
     }
     if(!(pickup&&b===0&&[1,3,5,7,9].includes(id))){
       const lowTimes=rush||id===0||id===9?[0,1,2,3,4,5,6,7]:id===7?[0,3,4,6.5]:id===6?[0,2,3,4,6,7]:[0,2,4,6];
       lowTimes.forEach((t,j)=>thump(t,l+(id===6?[0,7,9,0,5,4][j]:id===4?[0,4,7,9][j]:id===3&&t===6?7:0),((lowTimes[j+1]??8)-t)*.76));
     }
     if(pickup&&b<2&&[1,7,9].includes(id))continue;
     if(solo||rush){
       if(id===4||id===7||id===1||id===5&&odd){
         for(const t of id===7?[0,4.5]:[1,3,5,7])guitar(t,g,id===7?1.1:.46,true);
       }else if(id===3){
         for(let j=0;j<16;j++)guitar(j/2,g+12+riff[Math.floor(j/2)],.415,false,j===15?-.55:0);
       }else if(id===0||id===8||rush){
         const n=g+12+choose(roll,[5,7,10,12]);
         for(let j=0;j<8;j++)guitar(j,n+(j>5?1:0),j===7?.97:.68,false,j===6?.44:0);
       }else if(id===9||id===2){
         for(const t of [0,3,6])guitar(t,g+(t===0?0:6),t===0?2.8:1.2,t===0);
       }else{
         [0,1,1.5,2.5,4,6].forEach((t,j)=>guitar(t,g+12+[7,10,12,10,7,3][j],j===4?1.7:.67,false,j===4?.4:0));
       }
     }else if(hookBar&&id!==9){
       if(!odd){s.calls.push(at);guitar(0,g,2.7,true);guitar(3,g+5,.77,true);guitar(4,g,3.6,true);}
       else [0,1.5,3,4].forEach((t,j)=>guitar(t,g+hook[j],j===3?3.36:.96,j===3));
     }else if(id===1||id===9){
       for(const t of id===1?[1,3,5,7]:[0,3,4,6])guitar(t,g,id===1?.39:.81,true);
     }else if(id===7){
       guitar(0,g,3.2,true);guitar(4.5,g+7,2.7,false,odd?-.46:0);
     }else if([4,5].includes(id)&&odd){
       guitar(0,g,1.34,true);guitar(4,g,.75,true);
     }else{
       pulse.forEach((t,j)=>guitar(t,g+riff[(j+(odd?3:0))%8],((pulse[j+1]??8)-t)*.84,j===0&&id!==3,j===4&&odd?.38:0));
     }
   }
   s.muteUntil=pickup&&id===0?8:0;answers19(s,id,rng(sectionSeed^14378));
   s.muteUntil=pickup&&[1,2,3,5,7].includes(id)?8:0;drums19(s,id,rng(sectionSeed^hash('kit'+spec.grooveVariation+player('drums'))));
   s.compEvents.sort((a,b)=>a.step8-b.step8);sections.push(s);
 }
 return {kind:'fuzz',sections,key};
}
