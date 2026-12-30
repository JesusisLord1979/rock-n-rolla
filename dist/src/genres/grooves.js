import {playMeter} from './meter.js';
// Kit and bass figures share a sixteen-slot bar, independent of tempo. The
// drummer's fourth-bar answer and bass pickups are part of the written score.
// kick, backbeat, timekeeper, bass pulses, bass articulations, auxiliary voice,
// optional hat subdivisions (slot + count) and dynamic scale.
const grids = {
  bowery:['08a','4c','02468ace','02468ace','RRRFRRRF','snare','',1.02],
  ram:['0268a','4c','02468ace','02468ace','RRRRRRRF','crash','',1.13],
  motor:['048c','4c','26ae','02468ace','RROFRROF','snare','',1.04],
  skank:['08','4c','26ae','048c','R3FS','snare','',1],
  polka:['08','4c','48c','08','RF','rim','',.88],
  tex:['06a','4c','26ae','068d','RFRO','rim','',.96],
  clave:['06b','4c','02468ace','36b','FRF','rim','',.97],
  interlock:['078b','4c','02568ade','078b','R3FO','rim','',.91],
  dembow:['08','6c','02468ace','068c','RFRF','rim','',1.11],
  motown:['068b','4c','02468ace','0368ace','R3FFOSR','tambourine','',1.01],
  iron:['0278a','4c','02468ace','0278a','RRFRR','crash','',1.11],
  doom:['0a','8','048c','08','RF','crash','',1.01],
  southern:['06b','8','02468ace','06be','RROs','clap','e3',1.07],
  mist:['0b','8','26ae','0b','RF','rim','',.74],
  crooked:['037d','8','0257ad','037','ROS','snare','73',.89],
  plugg:['05ae','8','02469bce','05ae','R3FO','clap','c4',.83],
  phonk:['038b','4c','02468ace','038b','RFFO','ride_bell','',1.11],
  crunk:['046ac','8','048c','048c','RROR','clap','',1.22],
  tresillo:['0368b','38b','02468ace','0368b','RFFRO','rim','',.97],
  street:['057ae','8','02468ace','057ae','RRsRO','snare','64',1.14],
  half:['06','8','048c','06c','R3F','rim','',.84],
  highway:['038a','4c','02468ace','048c','RFRF','clap','e3',.96],
  sing:['0ad','8','02468ace','0ad','RFO','clap','e4',.9],
  sliding:['059e','8','02468ace','059de','ROsFS','snare','a3',1.18],
  chop:['037a','4c','0268ad','037a','R3FO','snare','',.89],
  crate:['06a','4c','02468ace','06ab','RFF3','snare','',1.12],
  rim:['09','4c','26ae','049c','R3FS','rim','',.78],
  brush:['03a','4c','0468ce','048c','R3FS','ride','',.82],
  verse:['029b','4c','02468ace','029','RRF','snare','',.97],
  breaks:['0379e','4c','023568acef','039e','ROFR','snare','',1.05],
  club:['048be','4c','26ae','08b','RRF','clap','',1.13],
  jersey:['048ad','4c','26ade','08ad','RROS','clap','',1.04],
  skip:['048ad','4c','26a','04ad','R3OF','rim','d3',.85],
  stutter:['0368bde','4c','0369ce','0368bd','RRFOFR','clap','93',1.04],
  flight:['038b','8','0269ce','038','RFO','clap','64',.85],
  pulse:['048c','4c','26ae','26ae','RORO','clap','',1.05],
  jack:['048c','4c','02468ace','0369be','R3ROFO','clap','',.9],
  gospel:['048c','4c','26ae','04689c','R3FROS','tambourine','',.96],
  stomp:['048c','4c','48c','08','RR','clap','',1.18],
  go:['0378ac','4c','02468ace','0378ac','R3ORFS','lowtom','',.98],
  pop:['068','4c','02468ace','068b','RFRO','clap','',.93],
  drag:['07a','4c','02689e','036a','R3FS','rim','',.83],
  church:['08','4c','048c','048c','R3FS','tambourine','',.82],
  pew:['0','4c','4c','08','RF','clap','',.74],
  revival:['068a','4c','02468ace','0468ace','R3FRFOS','tambourine','',1.09],
  slow:['08','c','26ae','08c','R3F','rim','',.71],
  gallop:['0234678abcef','4c','02468ace','0234678abcef','RRRFRRROFRRR','crash','',1.08],
  blast:['0123456789abcdef','13579bdf','02468ace','02468ace','RRRFRRRO','ride','',.92],
  lurch:['039b','8','048c','039b','RRFR','crash','',1.01],
  train:['08','4c','02468ace','08','RF','snare','',.88],
  porch:['08','4c','48c','08','RF','rim','',.73],
  country:['08a','4c','0468ce','048ce','RFFOS','ride','',.9],
  second:['036a','4c','26ae','036a','RFO3','tambourine','',1.12]
};
export const hasGrid=key=>Object.hasOwn(grids,key);
const slots = s => [...s].map(c=>parseInt(c,16));
export function playPocket(sec,name,energy,meter) {
  if (!Object.hasOwn(grids,name)) throw Error('Unknown rhythm section '+name);
  if(playMeter(sec,meter,grids[name],energy,name))return;
  const [kick,snare,hats,bass,notes,color,roll,gain]=grids[name];
  const step = sec.eighthsPerBar / 16;
  const drums=[], line=[];
  const dynamic = gain*(.7+.36*energy);
  for(let bar=0;bar<sec.bars;bar++){
    const start=bar*sec.eighthsPerBar;
    const at=i=>start+i*step;
    const last=bar===sec.bars-1, fill=(bar%4===3||last);
    const thin=sec.texture==='breakdown' && !bar;
    const hit=(i,type,v,ghost=false)=>drums.push({step8:at(i),type,velocity:v*dynamic,ghost});
    for(const i of slots(kick)) if(!thin||!i)hit(i,'kick',i%4?.315:.406);
    for(const i of slots(snare)) {
      hit(i,['rim','clap'].includes(color)?color:'snare',name==='blast'?.29:.365);
      if(color==='tambourine')hit(i,'tambourine',.25);
    }
    if(!thin){
      for(const i of slots(hats)) {
        if (roll && fill && i>=parseInt(roll[0],16) && i<parseInt(roll[0],16)+2) continue;
        hit(i,color==='ride'?'ride':'hihat_closed',i%4?.177:.264);
      }
      if (roll && fill) {
        const pos=parseInt(roll[0],16), count=Number(roll[1]);
        for(let n=0;n<count;n++) hit(pos+n*2/count,'hihat_closed',.26-.11*n/count);
      }
      if(color==='lowtom'||color==='ride_bell')for(const i of [3,6,10,13])hit(i,color,.282);
      if(color==='crash' && !bar)hit(0,color,.31);
      if(name==='train')for(const i of [0,2,6,8,10,14])hit(i,'snare',i%4?.17:.21,true);
      if(fill && !roll && name!=='blast' && name!=='train' && !snare.includes('f'))hit(15,'snare',.18,true);
    }
    const chord=sec.chords[bar], next=sec.chords[(bar+1)%sec.bars][0];
    const root=29+((chord[0]-29)%12+12)%12;
    const positions=slots(bass);
    for(const [j,i] of positions.entries()){
      if(thin && j)continue;
      const degree=notes[j];
      const pitch={R:root,F:root+7,O:root+12,'3':root+((chord[1]??(root+3))-root+48)%12,
        S:29+(next-29+36)%12-1,s:root+12}[degree];
      if(!Number.isInteger(pitch))throw Error('Unvoiced bass pulse: '+name);
      const glide=degree==='s'||(name==='sliding'&&j>0);
      line.push({step8:at(i),duration8:((positions[j+1]??16)-i)*step*(glide?.98:name==='jack'?.54:.85),
        velocity:!j?.345:degree==='O'?.243:.29,midi:pitch,legato:glide,prevMidi:line.at(-1)?.midi??pitch});
    }
  }
  sec.drumEvents=drums.sort((a,b)=>a.step8-b.step8);
  sec.bassEvents=line;
}

// In a band take, the bassist follows the drummer on shared attacks. The
// rhythm player listens to the backbeat, avoiding a loud strum over the lead.
// Preserve each player's target offset, including a deliberately late snare.
export function listenToBand(sec, profile, chemistry) {
  if (!Number.isFinite(chemistry) || !sec.drumEvents.length) return;
  const mix = Math.max(0,Math.min(1,chemistry/100));
  const pocket = profile.groove.timingMs;
  const drums=new Map(), lead=new Set();
  for(const e of sec.drumEvents) if(!e.ghost && ['kick','snare','clap','rim'].includes(e.type)){
    const key=Math.round(e.step8*96);
    if(e.type==='kick'||!drums.has(key))drums.set(key,e);
  }
  for(const e of sec.leadEvents)lead.add(Math.round(e.step8*96));
  for(const [role,events,scale] of [['bass',sec.bassEvents,290],['comp',sec.compEvents,460]]){
    const [lo,hi]=profile.instrumentation[role].velocity;
    for(const note of events){
      if(note.responseVoice==='oohsPad'||note.targetVelocity!=null)continue;
      const key=Math.round(note.step8*96), hit=drums.get(key);
      const partnered=hit && (role==='bass')===(hit.type==='kick');
      let accent=1;
      if(partnered){
        const target=pocket[role]+hit.offsetMs-pocket.drums;
        note.offsetMs=+(note.offsetMs+(target-note.offsetMs)*mix*(role==='bass'?.88:.55)).toFixed(2);
        accent+=mix*(hit.velocity-.23)*.5;
      }
      if(role==='comp' && lead.has(key))accent-=mix*.14;
      note.velocity=Math.max(lo,Math.min(hi,note.velocity*scale*accent))/scale;
    }
  }
}
