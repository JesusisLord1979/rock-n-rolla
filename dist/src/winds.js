// A single wind player shares one breath and one pitch-bend wheel.
// [register low, high, preferred octave shift, vibrato cents, entrance scoop
// cents, breath length in seconds, tongue attack in seconds, terminal fall]
const voices = {
  22: [55,86,0,27,74,3.2,.042,60],  // harmonica
  56: [55,82,0,13,27,4.3,.022,39],  // open trumpet
  57: [40,72,-12,14,38,3.9,.046,51],
  59: [55,82,0,17,35,4.5,.036,45],
  60: [41,74,-12,6,12,4,.065,8],
  61: [47,83,0,5,18,4.1,.024,25],
  64: [56,87,0,16,36,4.3,.038,36],
  65: [49,80,0,18,38,4.2,.043,43],
  66: [44,77,0,19,45,3.9,.045,55],
  67: [36,68,-12,17,43,3.7,.052,39],
  68: [58,89,0,12,8,5.6,.054,6],
  71: [50,87,0,5,7,4.9,.046,5],
  73: [60,95,12,12,9,3.2,.065,9]
};
const limit = (n,a,b)=>Math.max(a,Math.min(b,n));

// Find a playable octave for each note. Shifting a whole run costs less
// than folding the highest note down in the middle of a rising line.
function fitRegister(notes,lo,hi,shift,rest){
  let paths=[{score:0,octave:shift,prev:null}];
  for(let i=0;i<notes.length;i++){
    const note=notes[i];
    const connected=i&&note.startTick-notes[i-1].endTick<rest;
    const candidates=[];
    for(let pitch=lo+((note.pitch-lo)%12+12)%12;pitch<=hi;pitch+=12){
      const octave=pitch-note.pitch;
      let best=null;
      for(const prev of paths){
        const score=prev.score+Math.abs(octave-shift)+(connected?10:.2)*Math.abs(octave-prev.octave);
        if(!best||score<best.score)best={score,octave,prev};
      }
      candidates.push(best);
    }
    if(!candidates.length)return;
    paths=candidates;
  }
  let path=paths.reduce((a,b)=>a.score<=b.score?a:b);
  for(let i=notes.length-1;i>=0;i--){
    notes[i].pitch+=path.octave;
    path=path.prev;
  }
}

export function performWinds(song,resolved,leadNotes,leadCtrl,ticksPerSec){
  const voice=voices[resolved.lead.program], mode=song.spec.technique;
  if(!voice || !leadNotes.length || !mode || mode==='classic')return;
  const [lo,hi,shift,depth,scoop,capacity,tongue,fall]=voice;
  const player=song.players?.lead||{}, signature=player.signature??.45;
  const skill=limit((player.skill??78)/100,0,1),rate=4.55+signature*1.33;
  const phraseLimit=capacity*(.68+.41*skill+.14*signature)*ticksPerSec;
  const detached=mode==='staccato'||['p_funk','motown_sound'].includes(song.spec.primaryStyleId);
  const slur=mode==='legato'||song.spec.primaryStyleId==='cool_jazz';
  const blues=mode==='blues'||/blues|soul/.test(song.spec.primaryStyleId);
  const tick=s=>Math.round(s*ticksPerSec);
  const expr=(at,v)=>leadCtrl.push({tick:at,channel:0,type:'cc',controller:11,order:27,value:limit(Math.round(v),1,127)});
  const bend=(at,cents)=>leadCtrl.push({tick:at,channel:0,type:'pitchBend',order:28,value:limit(Math.round(8192+cents*40.96),0,16383)});
  const slides=new Set(leadCtrl.filter(e=>e.type==='pitchBend'&&e.order===25&&e.value!==8192).map(e=>e.tick));
  const notes=leadNotes.slice().sort((a,b)=>a.startTick-b.startTick);
  fitRegister(notes,lo,hi,shift,tick(.22));
  let phraseStart=notes[0].startTick;
  let seed=((song.seed||0) ^ Math.round(signature*0x7fffffff) ^ (song.spec.takeSeed||0))>>>0;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  for(let i=0;i<notes.length;i++){
    const n=notes[i],prev=notes[i-1],next=notes[i+1],start=n.startTick;
    const entrance=!prev||start-prev.endTick>=tick(.118);
    if(entrance)phraseStart=start;
    const due=next && next.startTick-phraseStart>phraseLimit;
    let end=n.endTick;
    if(detached&&end-start<tick(.5))end=start+Math.round((end-start)*.76);
    if(next){
      const gap=due ? tick(.16+random()*.042) : tick(slur ? .006 : next.pitch===n.pitch ? .032 : .017);
      if(slur&&!due&&next.startTick-end<tick(.072))end=next.startTick-gap;
      end=Math.min(end,next.startTick-gap);
    }
    end=Math.max(start+1,end>start+tick(.048)?end:Math.min(n.endTick,start+tick(.048),next?next.startTick-1:Infinity));
    n.endTick=end;
    const tail=!next||next.startTick-end>=tick(.118);
    const dur=(end-start)/ticksPerSec;
    const strength=limit((start-phraseStart)/phraseLimit,0,1);
    n.velocity=limit(Math.round(n.velocity*(entrance?1.10:slur ? .96 : 1.04)*(1-strength*.07)),1,127);
    // CC11 follows the air column. Rearticulation is gentler within a phrase.
    const top=127-strength*6,attack=Math.min(tongue*(entrance?1:.6),dur*.23);
    const bendIn=entrance&&dur>.134&&!slides.has(start)?scoop*(blues?1.42:1)*(.5+.5*random()):0;
    const bendOut=tail&&dur>.28&&random()<(blues ? .78 : .43)?fall:0;
    const vibrato=depth*(.75+random()*.45)*(blues?1.22:1);
    const onset=.17+random()*.11;
    const steps=Math.max(1,Math.ceil(dur/.018));
    for(let j=0;j<steps;j++){
      const at=start+Math.floor((end-start)*j/steps), t=(at-start)/ticksPerSec;
      const drift=Math.sin((rate*t+.1*t*t)*Math.PI*2)*limit((t-onset)*5,0,1);
      const attackDip=(entrance?26:slur?8:13)*Math.max(0,1-t/attack);
      const release=limit(1-(dur-t)/Math.min(.17,dur*.3),0,1);
      const swell=dur>.32 ? 10*(1-Math.sin(Math.PI*t/dur)) : 0;
      expr(at,top-attackDip-(tail?28:6)*release-swell+2.4*drift);
      if(slides.has(start)&&t<.09)continue;
      const lip=-bendIn*Math.pow(Math.max(0,1-t/.093),2)-bendOut*release*release;
      if(bendIn||lip!==0||t>onset)bend(at,lip+drift*vibrato);
    }
    // Reset before any new articulation using the same tick.
    leadCtrl.push({tick:end,order:22,type:'pitchBend',channel:0,value:8192});
    if(!next)expr(end,127);
  }
}
