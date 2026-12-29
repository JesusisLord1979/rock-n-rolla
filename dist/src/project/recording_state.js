import {specialistBanks} from '../banks.js';
import {kitCovers,usesPercussionLane,validateRoutes} from '../routing.js';

export const soundDefaults=Object.freeze({
  soundMode:'auto',library17:'auto',routeChords:'auto',routeBass:'auto',routeDrums:'auto',
  surfChart:'auto',surfVoice:'electric',springSend:'auto',dwell:65,tankTone:70,springMix:36,cabCapture:'auto'
});
export const soundSpecOf=state=>Object.fromEntries(Object.keys(soundDefaults).map(key=>[key,state[key]]));
export function normalizeRecording(spec){
  validateRoutes(spec);
  const role=specialistBanks[spec.library17]?.[6];
  if(role==='bass'||role==='drums'){
    return {...spec,[role==='bass'?'routeBass':'routeDrums']:spec.library17,library17:'auto'};
  }
  return spec;
}
export function manualSpring(state,control,value){
  const mix=control==='springMix'?Number(value):
    state.springSend==='manual'?state.springMix:state.springMix||36;
  return {springMix:mix,springSend:'manual'};
}
export function syncDrumOptions(select,track){
  for(const option of select.options){
    const name=specialistBanks[option.value]?.[3];
    if(!name)continue;
    option.disabled=!kitCovers(option.value,track);
    option.text=option.disabled?name+' · missing percussion':usesPercussionLane(option.value,track)?name+' + GS percussion':name;
  }
}
// Rebase the journal so later undo/redo actions only affect the score.
export function commitSoundSpec(state,editor,patch){
  const spec={...state.song.spec,...patch};
  for(const key of Object.keys(patch))if(patch[key]===undefined)delete spec[key];
  state.song=editor.updateSound(spec);
  state.candidates=[];
  return spec;
}

// A valid manual kit can become incompatible after a change of arrangement.
// Recover only this specific failure. Missing presets and bad IDs are fatal.
export function preparePerformance(song,build){
  try{return {song,performance:build(song)};}
  catch(error){
    if(error.code!=='KIT_RANGE')throw error;
    const spec={...normalizeRecording(song.spec),routeDrums:'auto'};
    const fixed={...song,spec};
    return {song:fixed,performance:build(fixed),notice:error.message+' Using Follow palette.'};
  }
}
