// Shared attacks in eighth-note units. Each stroke can put three players
// on one accent before performance timing is applied.
export function lockPocket(song){
 const {spec,effDNA,sections}=song;
 const id=(effDNA.blendRole==='rhythm'&&effDNA.blendStyle||effDNA.primaryStyle).id;
 const zy=id==='zydeco',slap=id==='rockabilly',blues=id==='chicago_blues',train=['honky_tonk','bakersfield_country'].includes(id);
 if(!zy&&!slap&&!train&&!blues||spec.session18==='classic')return;
 song.lockedPocket=id;
 effDNA.swing=song.meter==='6/8'?0:blues?2/3:slap?.47:zy?.14:id==='honky_tonk'?.3:.16;
 if(zy){
  effDNA.room='dance_hall';effDNA.gesture='bellows';
 }else if(slap||train)effDNA.room='short_single';
 for(const [index,s] of sections.entries()){
   const w=s.eighthsPerBar,compound=song.meter==='6/8',step=compound?3:2;
   s.figure=zy?'Rubboard two-step':slap?'Upright slap':blues?'Chicago shuffle':'Brush train';
   const keep=s.spotlight,inside=e=>keep&&e.step8>=keep.start8&&e.step8<keep.start8+keep.duration8;
   const next={bassEvents:[],compEvents:[],drumEvents:[]};
   const add=(field,e)=>{if(!inside(e))next[field].push(e)};
   for(let b=0;b<s.bars;b++){
     const at=b*w,c=s.chords[b],root=33+(c[0]+3)%12,fifth=root+7;
     const target=s.chords[b+1]?.[0]??sections[index+1]?.chords[0][0]??c[0];
     const upper=c.map(n=>48+n).sort((x,y)=>x-y);
     const strength=(s.texture==='breakdown'?.72:.95)*(.82+.25*s.energy);
     const turn=b===s.bars-1||b%4===3;
     const push=(s.seed+b+song.seed+(spec.grooveVariation||0))%3;
     const drum=(t,type,v)=>{if(t<w)add('drumEvents',{step8:at+t,type,velocity:v*strength})};
     const low=(t,midi,d,v=.33)=>add('bassEvents',{step8:at+t,midi,duration8:Math.min(w-t,d),velocity:v*strength});
     const chop=(t,notes=upper,d=.68,v=.215,mute=true)=>{if(t<w)add('compEvents',{step8:at+t,chordMidis:notes,duration8:Math.min(d,w-t),velocity:v*strength,muted:mute,upstroke:t%step!==0,strumMs:mute?6:11})};
     if(b===s.bars-1&&index===sections.length-1&&spec.structure!=='simple'){
       low(0,root,w-.3);drum(0,'kick',.41);chop(0,upper,w-.4,.235,false);continue;
     }
     for(let t=0;t<w;t+=step){
       const beat=t/step,back=beat%2===1,down=beat===0,last=t+step===w;
       const off=t+step-1;
       if(zy){
         if(!back){low(t,down?root:fifth,1.37,.37);drum(t,'kick',.44);}
         else{drum(t,'snare',.37);chop(t,upper,.63,.207);}
         drum(t,back?'guiro_short':'guiro_long',back?.237:.186);
         drum(off,back?'cabasa':'maracas',back?.235:.172);
         if(!back||push===1)drum(off+.5,'guiro_short',.128);
         if(back||last){low(off,turn&&last?33+(target+2)%12:down||last?root+12:fifth,.8,.272);drum(off,'kick',.297);}
         else chop(off,upper.slice(-2),.46,.164);
       }else if(blues){
         const degree=[0,4,7,9][beat];
         low(t,root+degree,1.35);low(off,last&&turn?33+(target+2)%12:root+degree,.68,.242);
         drum(t,'kick',back?.239:.39);drum(t,'ride',.233);drum(off,'ride',.145);
         if(back)drum(t,'snare',.385);
         const dyad=[root+12,root+12+[7,9,10,9][beat]];
         chop(t,dyad,1.19,.183,false);chop(off,dyad,.58,.157);
       }else{
         const boom=!back&&(beat<2||w===8)||last&&w===6&&!back&&compound;
         if(boom){
           low(t,down?root:fifth,slap?1.01:1.65,.37);drum(t,'kick',.438);
           if(train)chop(t,[down?root+12:fifth+12],1,.15,false);
           if(slap&&push===1)low(off,root+12,.46,.2);
         }else{
           drum(t,slap?'rim':'snare',slap?.398:.331);
           chop(t,upper,slap?.49:.81,slap?.243:.214);
           if(slap){low(t,root+12,.18,.24);drum(t+.04,'clack',.243);}
         }
         if(train){
           drum(off,'snare',back?.115:.17);
           if(!back)drum(t+.5,'snare',.087);
           if(back)drum(t,'pedal_hat',.18);
           if(push===2&&back)chop(off,upper.slice(-2),.43,.129);
         }else if(back||push===0)drum(off,'hihat_closed',.168);
         if(last&&turn){low(off,33+(target+2)%12,.78,.29);drum(off,'kick',.29);}
       }
     }
   }
   for(const field of Object.keys(next)){
     const retained=s[field].filter(inside);
     if(field==='compEvents'&&spec.technique==='travis'&&s.compEvents.some(x=>x.finger))continue;
     s[field]=[...retained,...next[field]].sort((a,b)=>a.step8-b.step8);
   }
   if(zy&&effDNA.lead==='accordion_reed_zydeco'&&!spec.leadGear){
     const notes=[];
     for(const e of s.leadEvents){
       const t=e.step8;
       notes.push({...e,legato:false,duration8:Math.min(e.duration8,t%step===0?1.21:.78)});
       if(e.duration8>=2&&t+1<s.gridEighths){
         const pitches=s.chords[Math.floor(t/w)].map(x=>x+12*Math.round((e.midi-x)/12)).filter(x=>x!==e.midi);
         notes.push({...e,step8:t+1,midi:pitches[0]??e.midi,duration8:.68,velocity:e.velocity*.81,legato:false});
       }
     }
     s.leadEvents=notes.sort((a,b)=>a.step8-b.step8);
   }
 }
}
export function accordion(notes,ctrl,tps){
 for(const n of notes){
   const len=n.endTick-n.startTick,beat=Math.floor(n.startTick/(tps*.55));
   const push=beat%4<2;
   n.endTick=n.startTick+Math.max(1,Math.round(len*(push?.86:.79)));
   for(const [f,v] of [[0,push?106:84],[.29,push?124:107],[.82,push?104:81]]){
     ctrl.push({type:'cc',controller:11,channel:0,order:23,tick:n.startTick+Math.floor(f*(n.endTick-n.startTick)),value:v});
   }
 }
}
