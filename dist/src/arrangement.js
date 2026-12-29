import {fitChord,applyChart} from './modal.js';
// Compact chart notation. Each token lasts one measure. Roots are scale degrees
// in the parallel major, with flats explicit. The bank plays the actual tones.
const charts={
 twoStep:"1 1 5:7 1|1 4 5:7 1|1 1 4 1|1:7 4 1 5:7|1 5:7 1 1|1 4 1 1",
 surf:"1 4 1 5|1m b7 b6 5|1 6m 4 5|1 b7 4 1|1m 4m 5 1m|1 2m 5 1",
 garage:"1m b7 4 5|1 b7 4 1|1m b3 4 b7|1 4 b7 4|1m b6 b7 1m|1 b3 4 5",
 country:"1 1 4 5|1 4 5 1|1 6m 4 5|1 5 4 1|1 4 1 5|1 2:7 5:7 1",
 pop:"1 5 6m 4|6m 4 1 5|1 4 2m 5|4 5 3m 6m|1 6m 2m 5|1 3m 4 5",
 rock:"1 b7 4 1|1 5 4 5|1 4 6m 5|1m b6 b3 b7|1 4 b7 1|1m b7 4 1m",
 jazz:"2m7 5:7 1M7 6:7|1M7 6m7 2m7 5:7|3m7 6:7 2m7 5:7|1M7 4M7 2m7 5:7|1M7 3m7 6m7 2m7|2m7 5:7 3m7 6:7",
 modal:"1m7 4:7 1m7 4:7|1m7 b7M7 4:7 1m7|1m7 b3M7 2m7 5:7|1m7 4:7 b7M7 1m7|1m7 b6M7 2m7 5:7",
 soul:"1M7 6m7 2m7 5:7|1 4 6m 5|1 3m7 4 5:7|4M7 3m7 2m7 5:7|1 4 1 5:7|1 6m7 4 5:7",
 stride:"1 6:7 2m 5:7|1 3:7 6m 2:7|1 1:7 4 4m|1 2:7 5:7 1|1 6:7 2:7 5:7",
 funk:"1:7 1:7 4:7 1:7|1m7 4:7 1m7 b7|1m7 1m7 b7 4:7|1:7 b3:7 4:7 1:7|1m7 b7 1m7 4:7",
 blues:"1:7 1:7 4:7 5:7|1:7 4:7 1:7 5:7|1:7 4:7 5:7 1:7|1:7 1:7 4:7 1:7",
 minor:"1m b6 b3 b7|1m b7 b6 5|1m 4m b7 b3|1m b3 b7 4m|1m b6 4m 5|1m b7 1m b6",
 dark:"1m b2 1m b7|1m 1m b6 5|1m b6 b2 1m|1m b7 b6 b2|1m b2 b6 5",
 metal:"1p b2p b7p b6p|1p b3p b2p 1p|1p 1p b5p 4p|1p b6p b7p b2p|1p 4p b3p b2p",
 punk:"1p b6p b7p 5p|1p 4p 5p 4p|1p b3p b7p 4p|1p 5p 4p 1p|1p b7p 4p 5p|1p 4p b7p 1p"
};
// Harmonic vocabulary and rhythm family are independently blendable.
const profiles={
 surf_rock:'surf drive',garage_punk_60s:'garage rock',classic_arena_rock:'rock rock',yacht_rock:'jazz soul',
 rockabilly:'country train',ragtime:'stride stride',bebop:'jazz walk',cool_jazz:'modal walk',soul_jazz:'funk walk',
 sanctified_gospel:'soul gospel',urban_gospel:'soul soul',motown_sound:'soul motown',neo_soul:'modal soul',p_funk:'funk funk',
 bluegrass:'country train',appalachian_folk:'country pick',honky_tonk:'country train',bakersfield_country:'country drive',
 delta_blues:'blues pick',chicago_blues:'blues shuffle',boom_bap:'minor breaks',g_funk:'modal funk',ny_drill:'dark drill',
 thrash_metal:'metal metal',punk_77:'punk punk',synthpop:'pop dance',chicago_house:'modal house',zydeco:'twoStep shuffle'
};
const intervals={sus:[0,5,7],add9:[0,4,7,14],':6':[0,4,7,9],m6:[0,3,7,9],dim:[0,3,6,9],m9:[0,3,10,14],':9':[0,4,10,14],'':[0,4,7],m:[0,3,7],p:[0,7],':7':[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11]};
const names='C C# D Eb E F F# G Ab A Bb B'.split(' ');
function chord(token,tonic){
 const [,alteration,d,q,under]=/^([b#]?)([1-7])([^/]*)(?:\/([1-7]))?$/.exec(token);
 const degree=n=>[0,2,4,5,7,9,11][n-1];
 const root=(tonic+degree(d)+({'#':1,'b':-1}[alteration]??0)+12)%12;
 if(under)return {notes:intervals[q].map(i=>(root+i)%12),name:names[root]+'/'+names[(tonic+degree(under))%12]};
 return {notes:intervals[q].map(i=>(root+i)%12),name:names[root]+(q==='p'?'5':q==='M7'?'maj7':q==='dim'?'dim7':q.replace(':',''))};
}
// Additional idioms, especially for styles sharing a parent family.
// Use four pitches at most, so a ninth omits its fifth.
const idioms={
 surf_rock:"1m b7 b6 5:7|1 1 b7 4|1m b2 1m 5|1 4 4m 1",
 garage_punk_60s:"1 b7 b3 4|1m 1m b7 4|1 1 b3 4|1m 4 b3 1m",
 classic_arena_rock:"1 4add9 1 5sus|1 b7 4 5|1 5 6m 4add9|1m b3 b7 4",
 yacht_rock:"1M7 3m7 4M7 5sus|4M7 3m7 2m9 5:9|1M7 6:7 2m9 b2:7|2m9 5:9 1M7 4M7",
 rockabilly:"1 1:7 4 5:7|1 4:7 1 5:7|1:6 1:6 4 5:7|1 4 2:7 5:7",
 ragtime:"1 6:7 2:7 5:7|4 4m 1 5:7|1 2dim 3m 6:7|1 3:7 6m 5:7",
 bebop:"1M7 b3dim 2m7 5:7|2m7 5:9 1:6 6:7|3m7 b3:7 2m7 b2:7|3:7 6:7 2:7 5:7",
 cool_jazz:"1m7 1m7 b2m7 b2m7|1m9 1m9 4:9 4:9|1m7 4:9 1m7 1m7|1m7 2m7 b3M7 2m7",
 soul_jazz:"1:9 4:9 1:9 5:7|1m7 1m7 4:9 b7:7|1:7 4:7 1:7 b7:7|1m7 4:9 b7M7 5:7",
 sanctified_gospel:"1 1:7 4 4m|1 4 1 5sus|1 6:7 2m7 5:7|4 4dim 1 5:7",
 urban_gospel:"1M7 3:7 6m7 5sus|4M7 3m7 6m7 2m9|1M7 6:7 2m9 5:9|1 4M7 2m7 5sus",
 motown_sound:"1 2m 3m 4|1 6m 4 5:7|1 2m 4 5|1 4 2m 5:7",
 neo_soul:"1m9 4:9 b7M7 b3M7|1m7 b3M7 b6M7 5:7|1m9 4:9 1m9 b2:7|1m9 b7M7 4:9 4m6",
 p_funk:"1:9 1:9 1:9 b7:9|1m7 b3:7 4:7 1m7|1:9 1:9 1:9 1:9|1m7 1m7 4:9 4:9",
 bluegrass:"1 4 1 1|1 b7 4 1|1 1 5:7 1|1 4 1 5:7",
 appalachian_folk:"1 1 b7 1|1 4 1 b7|1 1 5 1|1 b7 4 1",
 honky_tonk:"1 1:7 4 4|1 6:7 2:7 5:7|1 4 4m 1|1 1 2:7 5:7",
 bakersfield_country:"1 1 5:7 1|1 4 5:7 1|1 b7 4 1|1 1:7 4 1",
 delta_blues:"1 1 1:7 1|1 4 1 1|1 1 4 1",
 chicago_blues:"1:9 4:9 1:7 1:7|1:7 4:7 1:7 1:9|1:9 1:9 1:7 1:7",
 boom_bap:"1m7 b3M7 1m7 b7|1m7 1m7 b6M7 b6M7|1m 1m b3 4m|1m7 b6M7 4m7 5:7",
 g_funk:"1m7 4:9 1m7 4:9|1m7 1m7 b7 4|1m9 b7 1m9 b7|1m7 b3 4 4",
 ny_drill:"1m 1m 1m b2|1m b2 1m b2|1m 1m b2 b2|1m b7 b2 1m",
 thrash_metal:"1p 1p b2p b5p|1p b2p 1p b3p|1p b5p b2p 1p|1p b6p b5p 4p",
 punk_77:"1p 1p 4p 5p|1p b7p 4p 1p|1p 4p 1p 5p|1p b3p 4p b7p",
 synthpop:"6m 5 4add9 1|1 5sus 4 6m|1add9 6m 4 5|4 1 5 6m",
 chicago_house:"1m7 1m7 4m7 4m7|1m7 b7 1m7 b7|1m7 1m7 1m7 b7|1m7 b6M7 b3M7 b7",
 zydeco:"1 1 5 5|1 5 1 5|1 4:7 1 5:7|1 5:7 1 1"
};
const forms={
 pop:['ivcvcbco','vvcvcco','ivcvsc','ivcvcbc','vcvcsco','ivvcsbc'],
 jazz:['ivvbvssvo','vvbvsvbv','ivsvbvo','vvbvsv','ivbvsvvo'],
 dance:['ivcvcbcco','ivbcbcco','ivcvbcvo','ivcvbcco','vcvcbco'],
 roots:['vvcvsco','ivcvscvo','vsvcvco','ivsvsvo','vscvco'],
 loud:['ivcvcso','vcvcbc','ivvcsco','vcvcsco','ivcvcbco'],
 blues:['vsv','ivsv','vsvs','ivvsvo','vvsvo'],
 riff:['ivcvscvo','ivvbvso','vcvsc','ivsvbvo','ivcsco'],
 beats:['ivcvcvo','cvccvo','ivcvco','ivbvcvo','vcvcbo']
};
const labels={i:'intro',v:'verse',c:'chorus',b:'bridge',s:'solo',o:'outro'};
function bluesChorus(delta,pick,solo){
 // Three four-bar lines. Preserve I / IV / V landmarks. The changes at
 // bars 2 and 6, the turnaround and the final resolution vary independently.
 const lines=delta?[
  ['1 1 1 1:7','1 4 1 1','1:7 1 1 1','1 4:7 1 1:7','1:7 4 1 1','1:7 1:7 1:7 1:7'],
  ['4 4 1 1','4:7 4 1:7 1','4 4:7 1 1:7'],
  ['5 4 1 5','5:7 4:7 1 5:7','5 5 1 1']
 ]:[
  ['1:7 1:7 1:7 1:7','1:7 4:7 1:7 1:7','1:9 4:9 1:9 1:7','1:9 1:9 1:7 1:7','1:7 4:9 1:9 1:7','1:9 4:7 1:7 1:9'],
  ['4:7 4:7 1:7 1:7','4:9 4:9 1:9 1:7','4:7 b5dim 1:7 6:7'],
  ['5:7 4:7 1:7 5:7','5:9 4:9 1:9 5:9','2m7 5:7 1:7 5:7']
 ];
 return lines.map((line,i)=>line[(pick('line'+i,line.length)+(solo&&i?1:0))%line.length]).join(' ').split(' ');
}
export function architecture(spec,dna,seed,rand,manual){
 const id=dna.primaryStyle.id;
 const color=dna.blendRole==='harmony'&&dna.blendStyle?dna.blendStyle.id:id;
 const family=profiles[color].split(' ')[0];
 const g=profiles[id].split(' ')[1];
 const feel=dna.blendRole==='rhythm'&&dna.blendStyle?profiles[dna.blendStyle.id].split(' ')[1]:g;
 const group=/blues/.test(id)?'blues':/surf_rock|p_funk/.test(id)?'riff':
   /boom_bap|ny_drill|g_funk/.test(id)?'beats':/walk|stride/.test(g)?'jazz':
   /dance|house/.test(g)?'dance':/train|pick|shuffle/.test(g)?'roots':/metal|punk|rock/.test(g)?'loud':'pop';
 const auto=!spec.structure||spec.structure==='auto';
 const choose=(tag,n)=>Math.floor(rand(seed+'/'+id+'/'+tag)*n);
 const pick=(tag,n)=>(choose(color+'/'+tag,n)+(spec.harmonyVariation||0))%n;
 const keys=auto?[...forms[group][choose('form',forms[group].length)]].map(k=>labels[k]):manual;
 if(auto && dna.surfChart==='interchange' && !keys.includes('bridge')){
   const spotlight=keys.indexOf('solo');
   if(spotlight>=0)keys[spotlight]='bridge';
   else keys.splice(keys.length-1,0,'bridge');
 }
 const pool=[...new Set((idioms[color]+'|'+charts[family]).split('|'))];
 const base=pick('verse',pool.length);
 const signature=spec.bandId==null?0:Math.floor(rand('band/'+spec.bandId+'/'+feel)*4);
 const groove=(choose('groove/'+feel,4)+signature+(spec.grooveVariation||0))%4;
 const power=family==='metal'||family==='punk';
 let home=power?'1p':family==='blues'?'1:7':/modal|minor|dark/.test(family)?'1m7':
   ['jazz','soul'].includes(family)?'1M7':pool[base].split(' ').find(x=>x.startsWith('1'))||'1';
 if(!power&&family!=='blues'&&['ionian','aeolian'].includes(spec.mode))home=spec.mode==='ionian'?'1':'1m';
 const isMinor=home.startsWith('1m');
 const dominant=power?'5p':/jazz|soul|stride|country|blues/.test(family)?'5:7':'5';
 const lengths={verse:choose('verse-bars',3)===0?4:8,chorus:choose('chorus-bars',2)?8:4,
   bridge:group==='jazz'?8:4,solo:choose('solo-bars',3)?8:4,intro:choose('intro-bars',2)?4:2,outro:choose('tag-bars',2)?2:4};
 if(group==='blues')lengths.verse=lengths.solo=12;
 if(group==='jazz')lengths.verse=8;
 // Cap long songs on slow devices. Keep repetitions the same length and
 // preserve twelve-bar cycles even when dropping an optional repeat.
 const budget=Math.min(64,Math.max(24,Math.floor((dna.primaryStyle.bpm||120)*.52)));
 const barsTotal=()=>keys.reduce((s,k)=>s+lengths[k],0);
 if(auto){
   for(const k of ['intro','outro','bridge','solo','verse','chorus']){
     if(barsTotal()<=budget)break;
     if(lengths[k]===12)continue;
     lengths[k]=Math.min(lengths[k],k==='intro'||k==='outro'?2:4);
   }
   if(group==='blues'&&barsTotal()>budget&&keys.length>=4&&keys.filter(k=>k==='verse'||k==='solo').length>3)
      keys.splice(keys.indexOf('verse'),1);
 }
 const head=pool[base].split(' ');
 const chorus=pool[(base+1+choose('lift',pool.length-1))%pool.length].split(' ');
 const vamp=/house|drill|boom_bap|g_funk|p_funk/.test(color);
 const decorate=token=>{
   if(/^1(m|m7|m9|M7)?$/.test(token)&&family!=='blues'&&family!=='funk'){
     if(token.startsWith('1m')!==isMinor)return home;
   }
   if(isMinor&&['garage','surf','rock'].includes(family)){
     if(token==='6m')return 'b6';
     if(token==='2m')return '4m';
   }
   return token;
 };
 return keys.map((key,i)=>{
   const final=i===keys.length-1&&spec.structure!=='simple';
   const short=key==='intro'||key==='outro';
   const bars=auto?lengths[key]:4;
   const blues=bars===12&&family==='blues';
   const role=key==='intro'?'chorus':key==='outro'?'verse':key;
   const a=role==='verse'?head:role==='chorus'?chorus:
     role==='solo'&&choose('solo-back',3)?head:pool[pick(role,pool.length)].split(' ');
   const b=pool[pick(role+'-response',pool.length)].split(' ');
   let tokens=Array.from({length:bars},(_,j)=>j<4||vamp?a[j%4]:j%4<2?a[j%4]:b[j%4]);
   if(blues)tokens=bluesChorus(color==='delta_blues',pick,key==='solo');
   else {
     if(role==='verse'&&!short){
       const turn=choose('turn',6);
       if(turn===1)tokens[1]=tokens[0];
       if(turn===2)tokens[2]=b[2];
       if(turn===3)tokens[1]=b[1];
       if(turn===4)tokens[3]=b[3];
     }
     if(key==='bridge'&&!vamp){
       tokens[0]=power?'4p':isMinor?'b6':'4';
       tokens[bars-1]=dominant;
     }
     if(bars===2&&key==='intro'&&!vamp)tokens[1]=dominant;
     if(!vamp&&bars>=4&&key==='verse'&&keys[i+1]==='chorus'&&choose('lead-in',2))tokens[bars-1]=dominant;
     tokens=tokens.map(decorate);
   }
   if(final)tokens[bars-1]=home;
   const texture=short?(key==='intro'?['pickup','build','full'][choose('entry',3)]:'release'):
    key==='bridge'?'breakdown':key==='solo'?'spotlight':key==='chorus'?'lift':
    keys.slice(0,i).includes('verse')?'answer':'pocket';
   return applyChart({key,bars,final,tokens,feel,family,groove,texture},dna);
 });
}
function voice(notes,prior){
 let v=notes.map(p=>48+p).sort((a,b)=>a-b), best,cost=Infinity;
 for(let i=0;i<notes.length;i++){
   for(const shift of [-12,0,12]){
     const option=v.map(n=>n+shift);
     if(option[0]<44||option.at(-1)>72)continue;
     const score=option.reduce((s,n,j)=>s+Math.abs(n-(prior?.[j]??(52+4*j))),0);
     if(score<cost){cost=score;best=option;}
   }
   v.push(v.shift()+12);
 }
 return best;
}
export function chartFor(plan,tonic,scale){
 const data=plan.tokens.map(t=>scale?fitChord(t,tonic,scale,names):chord(t,tonic));
 return {chords:data.map(x=>x.notes),chordNames:data.map(x=>x.name)};
}
// Each string is a set of eighth-note positions. Comping, bass and kick
// share a variation index, so their accents change together.
const grids={
 drive:['0346 0246 04','0247 0346 035','01346 02457 045','036 0247 03'],
 rock:['0346 0246 04','0257 0245 05','014 0146 014','0367 0347 034'],
 punk:['01234567 01234567 045','012456 01234567 034','023467 023467 0145','0123456 0124567 035'],
 metal:['013457 013457 013457','012346 012346 0134','01456 01456 0145','0124567 0124567 01457'],
 train:['26 04 04','1367 0246 04','26 0347 045','236 046 04'],
 stride:['26 04 04','267 04 04','236 04 04','126 04 04'],
 pick:['0246 04 04','036 046 04','1357 04 04','0347 0246 04'],
 walk:['16 0246 04','035 0246 05','37 0246 04','0257 0246 03'],
 funk:['136 0356 035','257 0147 014','1347 0346 034','356 0257 05'],
 soul:['05 035 05','037 0347 034','16 0457 045','046 036 03'],
 gospel:['0246 0246 04','034 0346 034','025 0247 05','146 0146 014'],
 motown:['26 02467 04','236 01346 034','1267 02457 045','246 03467 04'],
 shuffle:['0246 0246 04','0347 0247 04','136 0246 045','0256 02456 04'],
 breaks:['05 05 035','03 036 036','16 047 047','047 035 035'],
 drill:['0 036 036','06 037 037','03 035 035','15 057 057'],
 dance:['0246 0246 0246','1357 0357 0246','034 01234567 0246','0257 0145 0246'],
 house:['1357 1357 0246','136 0357 0246','357 0347 0246','1257 0157 0246']
};
export function arrange(plan,chords,energy,dna,meter,random,nextRoot){
 const {feel,texture,bars,groove,final}=plan;
 const w=meter==='4/4'?8:6;
 const compEvents=[],bassEvents=[],drumEvents=[];
 let prior;
 const brisk=['punk','metal','drive'].includes(feel), jazz=feel==='walk';
 for(let bar=0;bar<bars;bar++){
   const start=bar*w, notes=chords[bar], ending=final&&bar===bars-1;
   const sparse=bar<bars/2&&['pickup','build','breakdown'].includes(texture);
   const lift=texture==='lift'||texture==='answer';
   const variant=(groove+Number(lift)+Number(bar%4===3))%4;
   let [comp,bass,kick]=grids[feel][variant].split(' ').map(p=>[...p].map(Number));
   if(w===6){
     [comp,bass,kick]=meter==='6/8'?[[[0,3],[0,2,3,5],[1,3,5],[0,3,5]][variant],variant%2?[0,2,3,5]:[0,3],[0,variant%2?4:3]]:
       [[[2,4],[0,2,4],[0,4],[1,2,4]][variant],variant%2?[0,2,4]:[0,4],[0]];
   }
   if(sparse){comp=texture==='breakdown'?[]:[0];bass=texture==='pickup'?[]:[0];kick=[0];}
   if(ending){comp=[0];bass=[0];kick=[0];}
   const voiced=voice(notes,prior);prior=voiced;
   const keys=/organ|piano|pad|clavinet/.test(dna.comp);
   comp.forEach((s,i)=>{
     const gap=(comp[i+1]??w)-s;
     const short=/funk|train|stride|motown|house/.test(feel);
     const pitches=feel==='pick'&&!ending?[voiced[(i+bar)%voiced.length]]:voiced;
     compEvents.push({step8:start+s,duration8:ending?w-.35:short?Math.min(.72,gap):gap*(brisk ? .79:.92),
       chordMidis:pitches,velocity:(i ? .18:.23)*energy*(texture==='spotlight' ? .78:1),
       strumMs:keys?2:brisk?9:15,upstroke:!!(s%2)});
   });
   const root=36+notes[0],next=chords[bar+1]?.[0]??nextRoot??chords[0][0];
   bass.forEach((s,i)=>{
     const fifth=root>43?root-5:root+7;
     const third=root+(notes.includes((root+3)%12)?3:4);
     const gap=(bass[i+1]??w)-s;
     let midi=i===0?root:brisk?(i%4===3?fifth:root):
       jazz||feel==='shuffle'?[root,third,fifth,third][i%4]:i%2?fifth:root;
     if(i&&s>=w-2&&(jazz||bar%2&&random()<.6))midi=36+next-1;
     if(feel==='drill')midi=i?root+(i===1?1:12):root;
     bassEvents.push({step8:start+s,midi,duration8:gap*.91,velocity:(i ? .32:.39)*(.72+.28*energy),
       legato:feel==='drill'&&i===1,prevMidi:root});
   });
   if(dna.drums==='zero_kit_solo'||sparse&&texture==='pickup')continue;
   const hits=new Map();
   function hit(s,type,v){
     const id=s+'/'+type;
     if(!hits.has(id))hits.set(id,{step8:start+s,type,velocity:v*energy*(.945+.1*random())});
   }
   if(ending||bar===0&&(texture==='lift'||texture==='spotlight'))hit(0,'crash',.35);
   kick.forEach(s=>hit(s,'kick',.48));
   if(!ending){
     const back=w===6?(meter==='6/8'?[3]:[2,4]):feel==='drill'||sparse?[4]:[2,6];
     back.forEach(s=>hit(s,'snare',.41));
     if(feel==='motown'&&!sparse&&w===8)[0,4].forEach(s=>hit(s,'snare',.22));
     for(let s=0;s<w;s++){
       if(sparse&&s%2)continue;
       const ride=jazz||dna.drums==='surf_tom_ride'||(lift&&brisk&&variant%2);
       hit(s,ride?'ride':'hihat_closed',s%(meter==='6/8'?3:2) ? .14:.22);
       if(feel==='drill'&&s%4===3)hit(s+.5,'hihat_closed',.17);
     }
     if(bar===bars-1||bar%4===3){
       const pattern=[[w-1],[w-1,w-.5],[w-2,w-1],[]][Math.floor(random()*4)];
       pattern.forEach(s=>hit(s,'snare',.31));
     }
   }
   drumEvents.push(...[...hits.values()].sort((x,y)=>x.step8-y.step8));
 }
 return {compEvents,bassEvents,drumEvents};
}
