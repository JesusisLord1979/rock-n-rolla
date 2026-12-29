// Events are expressed in eighths. These are native accents, never a
// stretched 4/4 backbeat. Odd bars group 5/4 as 3+2 and 7/8 as 2+2+3.
const pulses={
  '2/4': {beats:[0,2],kicks:[0],snare:[2]},
  '3/4': {beats:[0,2,4],kicks:[0],snare:[2,4]},
  '6/8': {beats:[0,3],kicks:[0],snare:[3]},
  '5/4': {beats:[0,2,4,6,8],kicks:[0,4,6],snare:[2,8]},
  '7/8': {beats:[0,2,4],kicks:[0,4],snare:[2,6]},
  '12/8':{beats:[0,3,6,9],kicks:[0,6],snare:[3,9]}
};
export const meters = Object.freeze(['4/4',...Object.keys(pulses)]);
export function compGrid(pattern,meter,rule,width){
  const pulse=pulses[meter];
  if(!pulse)return [...pattern].map(c=>parseInt(c,16)*width/16);
  if(['roll','scratch','chug'].includes(rule))
    return Array.from({length:width*(rule==='chug'?2:1)},(_,i)=>i/(rule==='chug'?2:1));
  if(['chop','stab'].includes(rule))return pulse.beats.map(t=>t+1);
  return pulse.beats;
}
export function playMeter(sec,meter,grid,energy,name){
  const pulse=pulses[meter];
  if(!pulse)return false;
  const [, , hats, ,notes,color,roll,gain]=grid,w=sec.eighthsPerBar;
  const drums=[],bass=[],power=gain*(.7+.36*energy);
  for(let bar=0;bar<sec.bars;bar++){
    const start=w*bar,chord=sec.chords[bar];
    const hit=(t,type,v)=>drums.push({step8:start+t,type,velocity:power*v});
    const thin=sec.texture==='breakdown'&&!bar;
    for(const t of pulse.kicks)if(!thin||!t)hit(t,'kick',t?.335:.398);
    for(const t of pulse.snare)hit(t,['clap','rim'].includes(color)?color:'snare',.344);
    const fill=!thin&&roll&&(bar%4===3||bar===sec.bars-1);
    if(!thin){
      const cymbal=color==='ride'?'ride':'hihat_closed';
      for(let t=0;t<w-(fill?1:0);t+=hats.length<=4?2:1)
        hit(t,cymbal,pulse.beats.includes(t)?.249:.162);
      if(fill)for(let i=0,n=+roll[1];i<n;i++)hit(w-1+i/n,cymbal,.242-i*.02);
    }
    const root=29+((chord[0]-29)%12+12)%12;
    const line=thin?[0]:notes.length<=2?pulse.kicks:pulse.beats;
    for(const [j,t] of line.entries()){
      const letter=notes[j%notes.length],glide=letter==='s'||name==='sliding'&&j>0;
      const offset=letter==='F'?7:/[sO]/.test(letter)?12:letter==='3'?((chord[1]??(root+3))-root+60)%12:0;
      bass.push({step8:start+t,duration8:((line[j+1]??w)-t)*.84,midi:root+offset,velocity:j?.28:.345,
        prevMidi:bass.at(-1)?.midi??root,legato:glide});
    }
  }
  sec.drumEvents=drums.sort((a,b)=>a.step8-b.step8);
  sec.bassEvents=bass;
  return true;
}
