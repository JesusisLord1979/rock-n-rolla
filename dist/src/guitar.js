// Fret and articulation planner for one monophonic lead. All bends are MIDI
// channel bends with a two-semitone range, so no unrelated note can overlap.
const styles={
 surf_rock:'surf',garage_punk_60s:'garage',classic_arena_rock:'arena',
 rockabilly:'twang',bakersfield_country:'twang',appalachian_folk:'travis',
 bluegrass:'travis',chicago_blues:'blues',delta_blues:'blues',
 thrash_metal:'metal',punk_77:'punk',p_funk:'staccato',motown_sound:'staccato'
};
const limit=(x,a,b)=>Math.min(b,Math.max(a,x));
const tuning=[40,45,50,55,59,64];
export function position(note,prev,home,connected){
 let best;
 for(let j=0;j<6;j++){
   const fret=note-tuning[j],string=6-j;
   if(fret<0||fret>24)continue;
   const distance=Math.abs(fret-(prev?.fret??home));
   const jump=Math.abs(string-(prev?.string??2));
   const cost=distance+.35*Math.abs(fret-home)+1.7*jump+(fret>15?1:0)
     -(connected&&jump===0&&distance<=2?3.5:0);
   if(!best||best.cost>cost)best={cost,fret,string};
 }
 return best;
}
export function guitarPlan(song,resolved,rows,notes,controls,tps){
 const spec=song.spec,style=spec.primaryStyleId;
 const player=song.players?.lead||{},signature=player.signature??.5;
 const auto=spec.technique==='auto';
 const surfVoice=spec.soundMode==='auto'&&(spec.genreId||style)==='surf_rock';
 const technique=surfVoice&&(auto||!spec.technique)
   ?(spec.surfVoice==='acoustic'?'travis':'surf'):auto?(styles[style]||'normal'):spec.technique;
 const slide=auto&&/steel_crying|biscuit_slide/.test(resolved.lead.instrumentId);
 const finger=technique==='travis',surf=technique==='surf',metal=technique==='metal';
 const spring=!surfVoice&&(surf||style==='surf_rock');
 const lead=resolved.lead.program,driven=lead>=26&&(lead>=29||['stack','combo','fuzz'].includes(spec.amp));
 const electric=lead>=26,hard=['garage','punk','metal','staccato'].includes(technique);
 const home=Math.round(3+signature*6),vibrato=4.35+signature*1.8;
 const actions=[],partners=[];
 const club=!!song.sections[0]?.tempo19;
 const twang=technique==='twang'||style==='honky_tonk'&&auto;
 const roots=twang||style==='garage_punk_60s'||style==='chicago_blues'||technique==='blues'||technique==='arena';
 const companion=spec.session18!=='classic'&&roots;

 let seed=(song.seed^Math.floor(signature*1e8))>>>0;
 const roll=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const bend=(tick,amount,order=25)=>controls.push({tick:Math.round(tick),order,type:'pitchBend',channel:0,
   value:limit(Math.round(8192+amount*4095.5),0,16383)});
 let prev=null,stroke=0;
 rows.sort((a,b)=>a.start-b.start);
 for(let i=0;i<rows.length;i++){
   const {start,duration,ev,velocity,section,end,chord}=rows[i],pitch=ev.midi;
   const room=Math.min(end,rows[i+1]?.start??end)-start;
   if(room<3)continue;
   const span=Math.min(room,duration);
   const connected=prev&&prev.stop>=start-.085*tps;
   const pos=position(pitch,connected?prev:null,home,connected);
   if(!pos){notes.push({pitch,startTick:start,endTick:start+span-1,velocity});prev=null;continue;}
   const {string,fret}=pos;
   const h=roll(),long=span>tps*.28;
   const forceLast=ev.sustained&&i===rows.length-1;
   const lyrical=surfVoice&&spec.blueprintVersion>=24&&spec.tempoBand==='slow';
   const burst=technique==='tremolo'||(metal&&section==='solo')||
    (surf&&!lyrical&&ev.pick!==false&&!forceLast&&(surfVoice||!ev.sustained||section==='solo'||h<.33));
   const count=burst?limit(Math.round(span/240),1,metal?10:surf?(surfVoice?32:6):12):1;
   const ring=auto&&song.study==='fuzz'&&spec.garagePart!=='original';
   const short=!forceLast&&!ring&&(technique==='staccato'||(surf&&!lyrical&&!ev.sustained&&count===1)||
     (hard&&section!=='solo'&&!ev.sustained));
   const amount=twang?(long?.965:h<.3?.81:.915):short?.46:count>1?(surf?.72:.85):technique==='legato'?.995:limit(.95*(ev.gateFactor??1),.6,.98);
   const delta=pitch-(prev?.pitch??pitch);
   const linked=!ev.bend19&&!twang&&connected&&!prev.multi&&!prev.bent&&prev.string===string&&Math.abs(delta)<=2&&
    delta!==0&&!burst&&!short&&!slide&&(technique==='legato'||(!surf&&h<(ev.legato?.63:.23)));
   const shift=prev&&start-prev.stop<tps*.24?Math.abs(prev.fret-fret):0;
   let stop,bent=false;
   for(let k=0;k<count;k++){
     const t=start+Math.round(span*k/count);
     stop=Math.min(start+room-1,t+Math.max(1,Math.floor(span/count*amount)));
     const durationSec=(stop-t)/tps;
     const up=technique!=='punk'&&((stroke++&1)===1);
     const vel=limit(Math.round(velocity*(up?.92:1.05)*(k?.91:1)*(finger?.91:1)),1,127);
     let action=finger?'finger':count>1?'tremolo':short?'staccato':'pick';
     let rise=0;
     if(linked){
       // Retain separate sampled pitches. A quieter second attack implies
       // a left-hand articulation without stretching the previous sample.
       notes.at(-1).endTick=t;
       notes.push({pitch,startTick:t,endTick:stop,velocity:Math.max(1,Math.round(vel*.69))});
       action=delta>0?'hammer':'pull';
       bend(t,0);
     }else{
       notes.push({pitch,startTick:t,endTick:stop,velocity:vel});
       const chance=twang?.11:technique==='blues'?.33:technique==='arena'?.24:
          technique==='legato'?.08:section==='solo'?.19:.055;
       if((!connected||durationSec>.44)&&count===1&&durationSec>.16&&!short&&!finger&&!surf){
         if(slide&&ev.slide!==false&&roll()<(twang?.27:.52)){rise=Math.min(fret,twang?1:2);action='slide';}
         else if(fret>1&&string<=4&&roll()<chance){
           rise=twang?.4:string<=2&&electric&&fret>2&&roll()<.38?2:string>=4?.35:!electric?.6:1;
           action='bend';
         }
       }
       if(auto&&club){rise=ev.bend19||0;action=rise?'bend':'pick';}
       // Attack below the target and bend into tune. Thin strings support
       // wider bends, and open strings cannot bend under the fretting hand.
       bend(t,-rise);
       if(rise){
         const len=Math.min((stop-t)*.42,tps*(slide?.097:.145));
         for(let r=1;r<=10;r++)bend(t+len*r/10,-rise*(1-r/10)**2,26);
       }
       bent=!!rise;
     }
     if(durationSec>(twang?.78:.47)&&!linked&&!finger&&!short){
       for(let dt=twang?.45:.245;dt<durationSec-.01;dt+=.012){
         const depth=(twang?.028:surf?.047:technique==='blues'?.24:.13)*Math.min(1,(dt-.175)*8);
         bend(t+dt*tps,depth*Math.sin(6.283*(club?7.4:vibrato)*(dt-.175)),26);
       }
     }
     bend(stop,0,21);
     if(auto&&ev.drone19&&stop>t+24){
       const n=[40,45,50].filter(x=>x<pitch&&x%12===song.tonic).at(-1);
       if(n)partners.push({pitch:n,startTick:t+12,endTick:stop,velocity:Math.round(vel*.68),kind:'open'});
     }else if(auto&&ev.fifth&&pitch<=76&&stop>t+16){
       partners.push({pitch:pitch+7,startTick:t+Math.round(tps*.007),endTick:stop,velocity:Math.round(vel*.87),kind:'power'});
     }else if(companion&&!song.sections[0]?.calls&&chord&&count===1&&durationSec>.11&&!linked){
       // A second MIDI channel keeps the supporting string steady through bends.
       const unison=rise>=1&&!twang&&string>1&&fret>=4;
       const open=tuning.filter((x,j)=>6-j!==string&&x<pitch-3&&x>=pitch-16&&chord.includes(x%12));
       const choice=(i+song.seed)%7;
       const pedal=choice===0&&open.length&&twang;
       const candidates=[-3,-4,-5,-8,-9,3,4].map(n=>pitch+n).filter(n=>chord.includes(n%12)&&tuning.some((x,j)=>Math.abs(6-j-string)===1&&n>=x&&Math.abs(n-x-fret)<=4));
       if(unison||pedal||candidates.length&&choice<(twang?3:2)){
         const n=unison?pitch:pedal?open.at(-1):candidates[0];
         const when=t+Math.round(tps*(twang?.009:.014));
         if(when+12<stop)partners.push({pitch:n,startTick:when,endTick:stop,velocity:Math.round(vel*(pedal?.59:.76)),kind:unison?'unison':pedal?'open':'double'});
       }
     }
     const feedback=club?!!ev.ring19:driven&&durationSec>.45&&(section==='solo'||forceLast||roll()<.24);
     actions.push({tick:t,stop,pitch,string,fret,action,velocity:vel,up,shift:k?0:shift,feedback,rise});
   }
   prev={pitch,string,fret,stop,bent,multi:count>1};
 }
 return {technique,actions,partners,spring,tps,seed};
}

// Dispersive spring approximation. Two short all-pass stages scatter the pick
// transient into a damped network of unequal delay lines with a long tail.
function tank(data,sr,offset,wet){
 const arr=seconds=>new Float32Array(Math.max(1,Math.round(seconds*sr)));
 const a=arr(.00171+offset),b=arr(.00387-offset),c=arr(.0337+offset),d=arr(.0493-offset),e=arr(.0681+offset);
 const hp=1-Math.exp(-6.283*230/sr),damp=1-Math.exp(-6.283*3900/sr);
 let low=0,l=0,m=0,n=0;
 for(let i=0;i<data.length;i++){
   low+=hp*(data[i]-low);
   const x=data[i]-low,ia=i%a.length,ib=i%b.length,ic=i%c.length,id=i%d.length,ie=i%e.length;
   const y=a[ia]-.72*x;a[ia]=x+.72*y;
   const z=b[ib]-.67*y;b[ib]=y+.67*z;
   l+=damp*(c[ic]-l);m+=damp*(d[id]-m);n+=damp*(e[ie]-n);
   const sum=(l+m+n)*2/3;
   c[ic]=z+.84*(l-sum);d[id]=z+.80*(m-sum);e[ie]=-z+.74*(n-sum);
   data[i]+=wet*(l+m-n)*.36;
 }
}
export function processGuitar(bundle,perf){
 const plan=perf.guitar;
 if(!plan||bundle.guitarProcessed)return bundle;
 bundle.guitarProcessed=true;
 const {actions,tps,spring}=plan,sr=bundle.sampleRate;
 const stem=bundle.stems.lead;
 const peak=Math.min(.5,stem.peak||0);
 for(const hand of ['left','right']){
   const data=stem[hand];
   for(const act of actions){
     const start=Math.round(act.tick*sr/tps),end=Math.min(data.length,Math.round(act.stop*sr/tps));
     const strength=peak*act.velocity/127;
     const f=440*2**((act.pitch-69)/12);
     // Shape the recorded pick itself. No synthesized attack, tap or squeak.
     const size=Math.min(end-start,Math.round(sr*.011));
     const snap=plan.technique==='twang'?.32:act.action==='pull'||act.action==='hammer'?-.26:.08;
     for(let j=0;j<size;j++)data[start+j]*=1+snap*(1-j/size)**2;
     if(act.feedback){
       // Bounded second harmonic resonance, excited by the actual string.
       const w=6.283*2*f/sr,r=Math.exp(-15/sr),coef=2*r*Math.cos(w);
       let v=0,u=0;
       for(let i=start;i<end;i++){
         const sample=data[i],next=coef*v-r*r*u+(1-r)*sample;
         u=v;v=next;
         const env=Math.min(1,(i-start)/(.4*sr),(end-i)/(.065*sr));
         data[i]+=strength*.12*env*env*Math.tanh(180*v);
       }
     }
   }
 }
 for(const role of ['lead','chords']){
   const track=bundle.stems[role],p=perf.resolvedPrograms[role].program;
   if(p<24||p>31||!track?.peak)continue;
   if(spring){tank(track.left,sr,0,role==='lead'?.84:.56);tank(track.right,sr,.00091,role==='lead'?.84:.56);}
   let pk=0;
   for(let i=0;i<track.left.length;i++)pk=Math.max(pk,Math.abs(track.left[i]),Math.abs(track.right[i]));
   track.peak=pk;
 }
 return bundle;
}
