// One pocket per song. The rhythm player IDs bias repeating figures, the section
// seed changes only responses and fills. No dependence on melody or mix controls.
// Pattern positions are hexadecimal sixteenths in 4/4, scaled separately below
// for compound duple and simple triple. Kit, kick choices, bass choices, pitch
// vocabulary, typical sounding length as a proportion of the gap to next note.
const pockets = {
 surf_rock: ['surf','08a 068 038a 08c','048c 02468ac 048ac 028ace','surf',.85],
 garage_punk_60s: ['garage','08 068 08a 028','048c 0248ac 068c 048e','ostinato',.87],
 classic_arena_rock: ['arena','068 08a 03a 068e','068 08ac 0468 068ce','root',.98],
 yacht_rock: ['yacht','079 068b 038a 078c','047b 0368b 047ac 068b','melodic',.86],
 rockabilly: ['slap','08 068 08a 048c','048c 048ce 028c 0468c','boogie',.73],
 ragtime: ['silent','08','08 08e 08 068','stride',.58],
 bebop: ['bop','0a 0 06d 0b','048c 048ce 048c 0468c','walk',.99],
 cool_jazz: ['cool','0 08 0a 06','08 048c 08c 048','walk',.98],
 soul_jazz: ['jazz','08 068 038 08a','048c 0368c 048ce 06ac','boogie',.88],
 sanctified_gospel: ['gospel','08a 068 048c 068e','048ce 068ac 048c 0268a','melodic',.9],
 urban_gospel: ['clap','039 067a 038b 05a','0379 0368b 057ac 069d','slap',.83],
 motown_sound: ['town','048c 068 08a 0468c','0468bc 0368ce 0248ac 048ace','melodic',.95],
 neo_soul: ['rim','078 03a 069 038b','078b 036a 069d 03a','melodic',.9],
 p_funk: ['funk','036a 058b 037a 069','0367ab 0358b 037ad 069be','slap',.67],
 bluegrass: ['chop','08','08 08e 08 068','stride',.8],
 appalachian_folk: ['silent','08','08 048 08c 08','stride',.92],
 honky_tonk: ['country','08 08a 048c 068','08 048c 08e 048','stride',.87],
 bakersfield_country: ['train','048c 08 068 08a','048c 048ce 08a 0468c','boogie',.78],
 delta_blues: ['silent','08','048c 08c 02468ac 048ac','boogie',.85],
 chicago_blues: ['shuffle','048c 08 068 048a','02468ace 048c 0468ac 0248ace','boogie',.87],
 boom_bap: ['break','03a 068 039 02b','08 03a 06a 039','sub',.96],
 g_funk: ['west','068 03a 058b 038e','036a 068d 038e 05a','west',.92],
 ny_drill: ['drill','06b 039e 05a 079d','06b 039e 05a 079d','sub',1],
 thrash_metal: ['metal','02368ab 01389b 025689ae 012389ab','02368ab 01389b 025689ae 012389ab','root',.72],
 punk_77: ['punk','08a 068 028a 0268','02468ace 02468ae 02468ace 0248ace','root',.94],
 synthpop: ['synth','048c 068a 048c 08','02468ace 028a 0468ce 0268ace','oct',.79],
 chicago_house: ['house','048c','26ae 267ae 2a 026ae','oct',.64],
 zydeco: ['rub','08 068 08a 048c','08 048c 028a 068e','stride',.76]
};

function rhythmRng(id){
 let x=2166136261;
 for(const c of id) x=Math.imul(x^c.charCodeAt(0),16777619);
 return ()=>{ x^=x<<13; x^=x>>>17; x^=x<<5; return (x>>>0)/4294967296; };
}

function slots(patterns,index,meter){
 const options=patterns.split(' ');
 const pulse=[...options[index%options.length]].map(d=>parseInt(d,16)/2);
 if(meter==='4/4')return pulse;
 if(meter==='3/4')return pulse.filter(t=>t<6);
 // Beat 3 in common time maps to the second dotted-quarter pulse.
 return [...new Set(pulse.map(t=>Math.min(5.5,Math.round(t*1.5)/2)))];
}
function nearby(pitch,reference){
 while(pitch>reference+6)pitch-=12;
 while(pitch<reference-6)pitch+=12;
 return pitch<29?pitch+12:pitch>54?pitch-12:pitch;
}

function bassLine(kind,chord,next,positions,root,pattern,passing,w){
 const fifth=root>43?root-5:root+7;
 const third=chord.length>2?root+(12+chord[1]-chord[0])%12:fifth;
 const octave=root>42?root-12:root+12;
 const seventh=chord.length===4?root+(12+chord[3]-chord[0])%12:root+10;
 const target=nearby(36+next,root);
 const walk=pattern%2?[root,fifth,third,seventh]:[root,third,fifth,seventh];
 const direction=pattern>1?1:-1;
 return positions.map((pos,i)=>{
   const response=i===positions.length-1&&pos>=w-2;
   if(!i)return root;
   if(response&&(kind==='walk'||passing))return target+direction;
   switch(kind){
    case 'root': return response&&pattern===1?fifth:root;
    case 'stride':return i%2?fifth:root;
    case 'boogie':return [root,third,fifth,root+9,seventh,root+9,fifth,third][i%8];
    case 'walk':return nearby(walk[i%4],root+2);
    case 'melodic':return nearby((pattern%2?[root,fifth,octave,third,fifth]:[root,third,fifth,third,root])[i%5],root+3);
    case 'surf':return (pattern%2?[root,fifth,root,third,fifth]:[root,root,fifth,octave,fifth])[i%5];
    case 'slap':return [root,octave,root,fifth,octave][i%5];
    case 'sub':return response&&pattern%2?octave:root;
    case 'oct':return i%2?octave:root;
    case 'west':return [root,octave,fifth,root][i%4];
    default:return i%3?root:fifth;
   }
 });
}

export function performRhythm(song,profiles){
 const {effDNA:dna,sections}=song;
 const id=(dna.blendRole==='rhythm'&&dna.blendStyle||dna.primaryStyle).id;
 const [kit,kicks,basses,kind,gate]=pockets[id]||pockets.classic_arena_rock;
 const {drums:d,bass:b}=profiles;
 const roll=rhythmRng([song.seed,id,d.id,song.spec.grooveVariation||0].join('/'));
 const kickChoice=Math.floor(roll()*4), hatChoice=roll(), snareChoice=roll();
 const bassRoll=rhythmRng([song.seed,id,b.id,song.spec.grooveVariation||0].join('/'));
 const pitchChoice=Math.floor(bassRoll()*4), bassChoice=Math.floor(bassRoll()*4);
 const airy=kit==='cool'||kit==='bop', fast=kit==='metal'||kit==='punk';
 const walk=kind==='walk', pair=kit==='drill'||kit==='metal';
 const meter=song.meter||'4/4', compound=meter==='6/8';
 sections.forEach((sec,index)=>{
   const w=sec.eighthsPerBar, strength=sec.energy;
   const lifted=sec.texture==='lift'||sec.texture==='answer';
   const key=sec.seed+'/'+id+'/'+sec.groove;
   const dr=rhythmRng(key+'/'+d.id+'/drums'), br=rhythmRng(key+'/'+b.id+'/bass');
   sec.bassEvents=[];sec.drumEvents=[];
   for(let j=0;j<sec.bars;j++){
     const start=j*w, notes=sec.chords[j];
     const next=sec.chords[j+1]?.[0]??sections[index+1]?.chords[0][0]??sec.chords[0][0];
     const ending=index===sections.length-1&&song.spec.structure!=='simple'&&j===sec.bars-1;
     const quiet=j<sec.bars/2&&['build','pickup','breakdown'].includes(sec.texture);
     if(quiet&&sec.texture==='pickup')continue;
     const turn=j===sec.bars-1||j%4===3;
     const variation=sec.groove+Number(lifted)+Number(turn);
     const kp=slots(kicks,kickChoice+variation,meter);
     const bp=slots(basses,bassChoice+variation,meter);
     const pattern=(pitchChoice+Number(turn)+Number(lifted))%4;
     const root=36+notes[0];
     let positions=ending||quiet?[0]:pair?[...kp]:bp;
     if(!quiet&&!ending&&!walk&&!pair){
       // Anticipate a chord change or reinforce an isolated kick.
       const pickup=turn&&br()<b.activity*.6?w-.5:kp.at(-1);
       if(br()<b.activity*.55&&positions.every(s=>Math.abs(s-pickup)>=.5))
         positions=[...positions,pickup].sort((x,y)=>x-y);
     }
     const passing=turn&&br()<.15+.65*b.activity*b.skill/100&&kind!=='sub';
     const pitches=bassLine(kind,notes,next,positions,root,pattern,passing,w);
     positions.forEach((s,i)=>{
       const gap=(positions[i+1]??w)-s;
       const midi=pitches[i];
       const slide=kit==='drill'&&i>0&&pitches[i-1]!==midi;
       const velocity=(kp.includes(s) ? .38:s%1 ? .255:.32)*(.72+.28*strength);
       sec.bassEvents.push({step8:start+s,duration8:gap*(ending||quiet ? .96:gate),velocity,midi,
         ...(slide?{legato:true,prevMidi:pitches[i-1]}:{})});
     });

     if(kit==='silent'||dna.drums==='zero_kit_solo')continue;
     const hits=new Map();
     const add=(t,type,v)=>{
       if(t<0||t>=w)return;
       const name=t+'/'+type;
       const velocity=v*strength;
       if((hits.get(name)?.velocity||0)<velocity)hits.set(name,{step8:start+t,type,velocity});
     };
     const accent=(lifted||sec.texture==='spotlight')&&j===0;
     if(kit==='chop'){
       (compound?[1.5,4.5]:w===6?[2,4]:[2,6]).forEach(t=>{if(!ending&&!quiet)add(t,'rim',.21);});
     }else{
       const jazz=airy||kit==='jazz';
       if((ending||accent)&&!airy&&kit!=='drill')add(0,'crash',.31);
       for(const s of ending||quiet?[0]:kp)add(s,'kick',airy ? .22:s%1 ? .35:.47);
       if(!ending){
         const back=compound?[3]:w===6?[2,4]:kit==='drill'||quiet?[4]:[2,6];
         if(airy){
           back.forEach(t=>add(t,'pedal_hat',.25));
           if(dr()<.32+d.activity*.5)add(dr()<.5?1:3,kit==='cool'?'rim':'snare',.22);
         } else for(const t of back){
           const type=kit==='rim'||kit==='country'&&snareChoice<.5?'rim':
             ['gospel','house','clap'].includes(kit)?'clap':'snare';
           add(t,type,.41);
         }
         for(let t=0;t<w;t++){
           if(quiet&&t%2)continue;
           const on=t%(compound?3:2)===0;
           if(jazz||kit==='shuffle'){
             if(on||back.includes(t-1))add(t,lifted&&j%4===0&&t===0?'ride_bell':'ride',on ? .24:.16);
           }else if(kit==='house'){
             if(!on)add(t,'hihat_closed',.24);
           }else if(kit==='train'){
             add(t,'snare',on ? .14:.21);
             if(on)add(t,'hihat_closed',.17);
           }else if(kit==='surf'){
             if(on||hatChoice>.27)add(t,'ride',on ? .25:.14);
           }else{
             const ride=lifted&&['arena','garage','punk'].includes(kit);
             if(!(hatChoice<.25&&fast&&!on))add(t,ride?'ride':'hihat_closed',on ? .20:.14);
             if(kit==='drill'&&t%4===3||kit==='funk'&&dr()<d.activity*.55)add(t+.5,'hihat_closed',.13);
           }
           if(['garage','town','rub','gospel'].includes(kit)&&!quiet&&(lifted||on&&hatChoice>.45))
             add(t,'tambourine',back.includes(t) ? .22:.135);
           if(kit==='town'&&on)add(t,'snare',.24);
         }
         if(!quiet&&!airy&&!fast&&dr()<d.activity*.65)add(back[0]-.5,'snare',.14);
         if(turn&&!quiet&&dr()<.32+.56*d.activity){
           const fill=kit==='surf'||fast||kit==='arena'||kit==='garage';
           if(fill){
             // Free both hands for the tom descent.
             for(const [name,h] of hits)if(h.step8>=start+w-1.5&&h.type!=='kick')hits.delete(name);
             if(d.skill>45)add(w-1.5,'hightom',.32);
             add(w-1,'midtom',.37);add(w-.5,'lowtom',.4);
           }else if(kit==='drill'||kit==='house')add(w-.5,'hihat_closed',.25);
           else {add(w-1,'snare',.23);if(d.skill>50)add(w-.5,'snare',.32);}
         }
       }
     }
     sec.drumEvents.push(...Array.from(hits.values()).sort((x,y)=>x.step8-y.step8));
   }
 });
 return song;
}
