// Tone, balance and register constraints on existing parts. No independent
// melody track is introduced. Keep edited and archived scores immutable.
export function ensemble(spec){
  if(spec.soundMode!=='auto')return null;
  switch(spec.genreId||spec.primaryStyleId){
    case 'surf_rock':return ['keys','acoustic'].includes(spec.surfVoice)?spec.surfVoice:'electric';
    case 'singer_songwriter_folk':return 'fingerstyle';
    case 'singer_songwriter_rock':return 'piano';
    default:return null;
  }
}
export const surfModes=new Set(['electric','keys','acoustic']);
export function setupParts(gear,dna,studio){
  const mode=ensemble(gear);
  if(!mode)return;
  studio.ensemble=mode;
  dna.room='none';
  if(surfModes.has(mode)){
    if(gear.tempoBand)dna.bass='finger_electric_bass';
    dna.comp=mode==='electric'?'muted':'rhodes_electric_piano';
    if(mode==='acoustic')dna.lead='acoustic_plucked_string';
    if(mode==='acoustic' && (!gear.amp||gear.amp==='auto'))studio.amp='direct';
    if(mode!=='acoustic' && !gear.amp)studio.amp='clean';
  }else{
    dna.comp=dna.lead=mode==='fingerstyle'?'acoustic_plucked_string':'grand';
    dna.gesture='plain';
    studio.amp='direct';
  }
}
export function shapeParts(sec,mode){
  if(!mode)return sec;
  const folk=mode==='fingerstyle',piano=mode==='piano',acoustic=mode==='acoustic';
  const intimate=folk||piano;
  const quiet=sec.key!=='chorus'&&sec.key!=='solo';
  const velocity=(e,scale)=>Math.max(.01,Math.min(1,(e.velocity??.22)*scale));
  const leadEvents=sec.leadEvents.map(e=>({
    ...e,velocity:velocity(e,intimate?(quiet?.76:.92):acoustic?.82:1),
    ...(intimate||acoustic?{pick:false,legato:false,gateFactor:1}:{}),
  }));
  const compEvents=sec.compEvents.map(e=>{
    const active=leadEvents.find(n=>n.step8<=e.step8+.08&&n.step8+n.duration8>e.step8);
    const chordMidis=[...new Set(e.chordMidis.map(p=>{
      // Keep the lower hand and the thumb underneath the existing melody.
      const min=piano?34:40;
      if(intimate && active)while(p>=active.midi-2 && p-12>=min)p-=12;
      return p;
    }))].filter(p=>!intimate||!active||p!==active.midi);
    return {...e,chordMidis,muted:mode==='electric',upstroke:false,
      duration8:intimate?e.duration8*(quiet?1.45:1.18):Math.min(e.duration8,mode==='electric'?.46:.86),
      strumMs:folk?46:piano?4:mode==='electric'?10:2,
      velocity:velocity(e,(intimate?.93:acoustic?.60:.78)*(active?.83:1))};
  }).filter(e=>e.chordMidis.length);
  const bassEvents=sec.bassEvents.filter(e=>!intimate||(!folk&&!quiet&&e.step8%sec.eighthsPerBar<.2))
    .map(e=>intimate||acoustic?{...e,velocity:velocity(e,.72)}:e);
  const drumEvents=sec.drumEvents.filter(e=>{
    if(folk)return false;
    if(piano)return !quiet&&['kick','snare'].includes(e.type);
    return !acoustic||!['crash','ride_bell'].includes(e.type);
  }).map(e=>{
    const type=piano&&e.type==='snare'?'rim':!sec.surfPocket&&!acoustic&&!intimate&&e.type==='ride'?'lowtom':e.type;
    return {...e,type,velocity:velocity(e,piano?.52:acoustic?.6:type==='lowtom'?1.1:1)};
  });
  return {...sec,leadEvents,compEvents,bassEvents,drumEvents};
}
