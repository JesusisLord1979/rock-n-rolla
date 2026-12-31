// A separate seed stream keeps a song's tempo stable across edits and retakes.
// The decimal input retains the high bits of game seeds, including uint64.
export function draw(id,seed,lane){
  let h=2166136261;
  for(const ch of id+'/'+String(seed)+'/'+lane)h=Math.imul(h^ch.charCodeAt(0),16777619);
  h=Math.imul(h^(h>>>16),0x7feb352d);
  h=Math.imul(h^(h>>>15),0x846ca68b);
  return ((h^(h>>>16))>>>0)/4294967296;
}
export const feels=['auto','slow','mid','fast','manual'];
export function tempoBands(id,range){
  if(id==='chicago_blues'&&range.min===82&&range.max===134)
    return {slow:[82,94],mid:[104,116],fast:[124,134]};
  if(id==='doo_wop'&&range.min===62&&range.max===138)
    return {slow:[62,82],mid:[118,127],fast:[128,138]};
  if(id==='surf_rock')return range.archived?
    {slow:[80,102],mid:[112,132],fast:[145,168]}:{slow:[88,112],mid:[115,140],fast:[145,168]};
  const {min,max}=range;
  const third=Math.floor((max-min+1)/3);
  return {slow:[min,min+third-1],mid:[min+third,max-third],fast:[max-third+1,max]};
}
export function workshopTempo(style){
  if(style.id==='surf_rock')return {min:72,max:168,default:style.bpm};
  const min=Math.max(60,style.bpm-30),max=Math.min(210,style.bpm+24);
  return {min,max,default:style.bpm};
}
export function tempoChoice(id,range,seed,feel='auto',bpm=range.default){
  if(!feels.includes(feel))throw RangeError('Unknown tempo feel');
  const bands=tempoBands(id,range);
  if(feel==='manual'){
    const band=bpm<=bands.slow[1]?'slow':bpm>=bands.fast[0]?'fast':'mid';
    return {tempoFeel:feel,tempoBand:band,bpm};
  }
  const r=draw(id,seed,'feel');
  const band=feel==='auto'?(r<.25?'slow':r<.70?'mid':'fast'):feel;
  const [lo,hi]=id==='surf_rock'&&!range.archived&&band==='mid'&&draw(id,seed,'chart')>=.40?
    [118,138]:bands[band];
  return {tempoFeel:feel,tempoBand:band,bpm:lo+Math.floor(draw(id,seed,'bpm')*(hi-lo+1))};
}

// Shape the written parts once, before edits. Leave the beat and signature
// accents intact. Insert space at slow tempos and let existing notes ring.
export function phraseByTempo(sec,spec){
  const band=spec.tempoBand;
  if(!band||band==='fast')return;
  const slow=band==='slow';
  const space=(events,spacing)=>{
    let last=-Infinity;
    return events.filter(e=>{
      const onBeat=Math.abs(e.step8%2)<.001;
      if(!onBeat&&e.step8-last<spacing)return false;
      last=e.step8;
      return true;
    });
  };
  const coastal=sec.surfPocket && spec.blueprintVersion>=24;
  if(!sec.tremolo)sec.leadEvents=space(sec.leadEvents,slow?1.5:1);
  if(coastal&&slow){
    let next=0;
    sec.leadEvents=sec.leadEvents.filter(e=>{
      if(e.step8<next && !e.sustained)return false;
      next=e.step8+2;
      return true;
    });
  }
  sec.leadEvents.forEach((ev,i,events)=>{
    const next=events[i+1]?.step8??sec.gridEighths;
    const limit=sec.spotlight && ev.step8<sec.spotlight.start8?Math.min(next,sec.spotlight.start8):next;
    const available=limit-ev.step8;
    if(available>ev.duration8)ev.duration8=Math.min(available*.98,ev.duration8*(slow?1.65:1.2));
    if(available>=1)ev.gateFactor=Math.max(ev.gateFactor??0,slow?.98:.9);
    if(coastal && slow){
      ev.pick=false;ev.sustained=true;
      ev.duration8=Math.min(available,Math.max(ev.duration8,Math.min(3.9,available*.94)));
    }
    if(i)ev.prevMidi=events[i-1].midi;
    if(sec.surfPocket&&(slow||sec.key!=='solo'||i%3))ev.pick=false;
  });
  if(!sec.preserveComp)sec.compEvents=space(sec.compEvents,slow?1.6:1);
  if(!sec.surfPocket){
    // Keep the final fill of every phrase, including trap and drill rolls.
    // Away from fills, thin short hat subdivisions and soft passing bass hits.
    const w=sec.eighthsPerBar;
    const fill=e=>Math.floor(e.step8/w)%4===3 || e.step8>=sec.gridEighths-w;
    sec.drumEvents=sec.drumEvents.filter((e,i)=>{
      if(e.ghost)return !slow&&i%2===0;
      if(e.type!=='hihat_closed'||fill(e))return true;
      const slot=spec.blueprintVersion>=24?e.step8*2:e.step8*16/w;
      return slot%2===0 || !slow&&slot%4===1;
    });
    if(!sec.spotlight && sec.bassEvents.length>sec.bars*5){
      sec.bassEvents=space(sec.bassEvents,slow?1:.75);
    }
  }
}
