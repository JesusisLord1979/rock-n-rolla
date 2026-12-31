// Performance-time expression for Cluster 1A. Channel controls and the extra
// string/reed notes enter the same MIDI timeline used by the offline renderer.
import {position} from './guitar.js';
import {pitchFlexible} from './constants.js';

const limit=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
const cc=(events,channel,tick,controller,value,order=24)=>
  events.push({tick:Math.round(tick),order,type:'cc',channel,controller,value:Math.round(value)});

export function backingTrio(event,start,gate,tps,notes,controls,channel) {
  const offsets=event.staggerMs??[0,14,28];
  const stop=start+gate;
  for(const [i,pitch] of event.chordMidis.entries()){
    const when=start+Math.round((offsets[i]??14*i)*tps/1000);
    if(when>=stop)continue;
    notes.push({pitch,velocity:78+2*i,startTick:Math.max(0,when),endTick:stop});
  }
  const peak=event.finalBloom?104:105, tail=event.finalBloom?52:78;
  for(let i=0;i<=20;i++){
    const u=i<=9?i/9:(i-9)/11;
    const a=i<=9?45:peak,b=i<=9?peak:tail;
    cc(controls,channel,start+gate*i/20,11,a+(b-a)*(.5-.5*Math.cos(Math.PI*u)));
  }
}

function guitarTouch(plan,note,previous,tps,extras){
  const t=note.startTick;
  const connected=previous&&t-previous.stop<tps*.084;
  const pos=position(note.pitch,connected?previous:null,plan.home,connected);
  if(!pos)return;
  const move=note.pitch-(previous?.pitch??note.pitch);
  const linked=connected&&previous.string===pos.string&&move&&Math.abs(move)<=2&&
    !note.bendShape&&!note.bendFrom&&!note.dyad?.length;
  const up=(plan.actions.length%2)===1;
  note.velocity=limit(Math.round(note.velocity*(linked?.74:up?.94:1.04)),1,127);
  if(note.rake){
    // A dead string is brushed before the pitched attack, never on top of
    // the previous bend or before a section's first tick.
    const when=t-Math.round(.047*tps);
    if(when>=(previous?.stop??0)&&when>=note.sectionStart){
      extras.push({startTick:when,endTick:t-Math.round(.012*tps),
        pitch:Math.max(40,note.pitch-5),velocity:Math.round(note.velocity*.32)});
    }
  }
  const action=linked?(move>0?'hammer':'pull'):note.bendShape==='slide'?'slide':
    note.bendFrom?'bend':'pick';
  plan.actions.push({tick:t,stop:note.endTick,pitch:note.pitch,string:pos.string,
    fret:pos.fret,action,velocity:note.velocity,up,shift:connected?Math.abs(previous.fret-pos.fret):0,
    rise:Math.abs(note.bendFrom),feedback:false});
}

function wheel(controls,channel,tick,semitones,order=25){
  controls.push({tick,order,type:'pitchBend',channel,value:limit(Math.round(8192+semitones*4095.5),0,16383)});
}
export function chordSlide(controls,channel,start,gate,amount,ms,tps){
  const ticks=Math.min(Math.floor(gate*.7),Math.round((ms??72)*tps/1000));
  for(let i=0;i<=8;i++)wheel(controls,channel,start+Math.round(i*ticks/8),amount*(1-i/8)**2);
}

export function chordCurl(controls,channel,start,gate,amount){
  for(let i=0;i<=12;i++){
    wheel(controls,channel,start+Math.round((gate-1)*i/12),limit(amount,0,.35)*Math.sin(Math.PI*i/12));
  }
}

// CC11 is per channel. Always restore the next attack, even for a short
// answer following a long fade. Finish before the next note-on.
function breath(controls,channel,start,span,harp,sustain){
  cc(controls,channel,start,11,harp?105:74);
  if(harp&&!sustain)return;
  for(let i=0;i<=16;i++){
    const u=i/16,t=harp?.63+.37*u:u;
    const value=harp?80+25*Math.cos(Math.PI*u):74+31*Math.sin(Math.PI*u);
    cc(controls,channel,start+(span-1)*t,11,value);
  }
}

function envelope(shape,t,duration,attack,amount){
  const ease=u=>1-(1-limit(u,0,1))**2.2;
  switch(shape){
    case 'blue3':return limit(Math.abs(amount),.25,.35)*ease(t/attack);
    case 'hold':return -2*(1-ease(t/attack));
    default:return amount*(1-ease(t/attack));
  }
}

export function phraseBends(notes,controls,channel,tps,program,song){
  const guitar=program>=24&&program<=31;
  const harp=program===22,flexible=pitchFlexible(program);
  const plan=guitar?{technique:'blues',actions:[],partners:[],home:Math.round(3+6*(song.players?.lead?.signature??.5)),
    spring:false,tps,seed:song.seed}:null;
  const extras=[];
  notes.sort((a,b)=>a.startTick-b.startTick);
  for(const [i,n] of notes.entries()){
    const start=n.startTick,next=notes[i+1];
    if(next)n.endTick=Math.max(start+1,Math.min(n.endTick,next.startTick-1));
    const span=n.endTick-start,duration=span/tps;
    if(!flexible)continue;
    if(guitar)guitarTouch(plan,n,plan.actions.at(-1),tps,extras);
    if(harp||(program>=56&&program<=71))n.detune=limit(n.detune||0,-.025,.025);
    if(program===66&&n.breathSwell)breath(controls,channel,start,span,false,true);
    if(harp){
      n.pitch=limit(n.pitch,60,79);
      n.bendShape='scoop';
      n.bendFrom=n.bendFrom&&n.pitch>60?limit(n.bendFrom,-.5,-.35):0;
      n.bendMs=limit(n.bendMs??86,65,110);
      breath(controls,channel,start,span,true,duration>=.5);
      // Layer 97+ contains a real vibrato. Keep the wheel still after its
      // initial approach. A quick reed change should never trigger this layer.
      const sustained=n.harpVib&&span>=960;
      n.velocity=sustained?limit(n.velocity,100,120):limit(n.velocity,60,90);
    }
    for(const [j,pitch] of (n.dyad||[]).entries()){
      if(pitch===n.pitch||!Number.isInteger(pitch)||pitch<0||pitch>127)continue;
      const when=start+(guitar?Math.round((j+1)*tps*.008):0);
      const end=Math.min(n.endTick,start+Math.round(tps*(n.dyadMs??duration*1000)/1000));
      if(end>when)extras.push({pitch,velocity:Math.round(n.velocity*(harp?.65:.81)),startTick:when,endTick:end});
    }
    const shape=n.bendShape||'scoop';
    const attack=Math.min(duration*.78,(n.bendMs??(shape==='hold'?216:harp?94:122))/1000);
    const delay=Math.max(.17,attack+.048);
    const rate=n.vibratoHz??(guitar?6.16:5.25);
    const depth=harp||n.modulate?0:n.vibrato;
    const continuous=!!depth;
    const secs=continuous?duration:attack;
    const steps=continuous?Math.ceil(secs/.012):n.bendFrom?10:1;
    for(let j=0;j<=steps;j++){
      const t=secs*j/steps, tick=start+Math.round(t*tps);
      if(tick>=n.endTick)break;
      const vib=depth*Math.sin(2*Math.PI*rate*(t-delay))*limit((t-delay)*7,0,1);
      wheel(controls,channel,tick,envelope(shape,t,duration,attack,n.bendFrom)+vib+n.detune);
      if(!continuous&&!n.bendFrom)break;
    }
    if(n.modulate&&duration>.75&&!harp){
      // CC1 ramps never overlap the following note's attack.
      const curve=[[0,0],[.35,32],[duration*.70,48],[duration,0]];
      for(let j=1;j<curve.length;j++){
        const [a,x]=curve[j-1],[b,y]=curve[j];
        for(let k=0;k<6;k++)cc(controls,channel,start+(a+(b-a)*k/6)*tps,1,x+(y-x)*k/6);
      }
      cc(controls,channel,n.endTick,1,0,21);
    }
    wheel(controls,channel,n.endTick,0,21);
  }
  notes.push(...extras);
  return plan;
}
