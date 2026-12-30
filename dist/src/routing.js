import {specialistBanks} from './banks.js';

export const roles=['lead','chords','bass','drums'];
const controls={lead:'library17',chords:'routeChords',bass:'routeBass',drums:'routeDrums'};
export function compatibleVoice(id,role){
  if(!Object.hasOwn(specialistBanks,id))return false;
  const target=specialistBanks[id][6]||'lead';
  return target===role || (role==='chords'&&target==='lead');
}

// Choose by the instrument that actually survived genre inheritance and
// player overrides. Style exceptions below distinguish shared GM programs.
const voices={
 rhodes_electric_piano:'wurlitzer',grand:'livingPiano', nylon:'spanish', acoustic_plucked_string:'archtop',
 banjo_5string_mylar:'membraneBanjo', resonator_biscuit_slide:'coneSlide',
 twelve_guitar:'twelveString', vox_combo_organ:'dividerCombo',
 hollow_guitar:'jazz', clean_twang_guitar:'clean',fender_jaguar_spring:'direct',
 accordion_reed_zydeco:'reedBox', brass_sax_lead:'tenor',clarinet:'clarinet',
 finger_electric_bass:'fingerYR',pick_rock_bass:'pickYR',upright_slap_bass:'slapUpright',
 sub_808_booming:'sineSub',drill_sliding_808:'sineSub',synth_arp_bass:'ladderSaw',
 funk_pocket_kit:'acousticKit',surf_tom_ride:'acousticKit',studio_rock_kit:'acousticKit',double_kick_kit:'acousticKit',
 hiphop_sp1200_kit:'choppedKit',trap_drill_ratchet_kit:'resonantKit',four_on_floor_kit:'punchKit'
};
// Retain the existing brush and gospel kits where those articulations
// matter. These exceptions select recorded sticks or a period keyboard.
export const defaults={
 ragtime:{lead:'livingPiano',chords:'livingPiano',bass:'uprightBass'},
 avant_garde_jazz_2:{drums:'acousticKit'},soul_jazz:{drums:'acousticKit'},
 electric_blues:{drums:'acousticKit'},chicago_blues:{drums:'acousticKit'},
 louisiana_swamp_blues:{drums:'acousticKit'},modern_electric_blues_revival:{drums:'acousticKit'},
 soul_blues:{drums:'acousticKit'},st_louis_blues:{lead:'livingPiano'},
 electro_folk_u_s_acts:{chords:'archtop'},boogie_funk:{drums:'dryKit'},
 urban_gospel_modern:{lead:'cp80'},contemporary_worship_pop:{chords:'livingPiano'},
 go_go:{drums:'latinKit'},
 surf_rock:{lead:'direct',chords:'base',bass:'pickYR',drums:'acousticKit'},
 singer_songwriter_folk:{lead:'archtop',chords:'archtop'},
 singer_songwriter_rock:{lead:'livingPiano',chords:'livingPiano',bass:'fingerYR',drums:'acousticKit'},
 bluegrass:{lead:'membraneBanjo',chords:'mandolin'},
 rockabilly:{bass:'slapUpright'},
 synthwave_retrowave_u_s_scene:{bass:'ladderPulse',drums:'dryKit'},g_funk:{bass:'ladderSaw',drums:'resonantKit'}
};
// Secondary voices are separate MIDI channels within the existing four stems.
// The MIDI program stays 22. The local lead and response use recorded reeds.
export const responses=Object.freeze({
 direct:{owner:'lead',channel:3},
 jazz:{owner:'lead',channel:3}, // RC1 imports
 oohsPad:{owner:'chords',channel:10,instrument:'voice_oohs',gm:true},
 honk:{owner:'lead',channel:4},
 harp:{owner:'lead',channel:7,instrument:'harmonica_chicago_amp'},
 tenor:{owner:'lead',channel:8},
 brassStab:{owner:'chords',channel:5},
 brassSwell:{owner:'chords',channel:6}
});
export const clusterRooms=Object.freeze({
 chicago_blues:'chess_mono_54',jump_blues:'jump_club_52',
 rhythm_and_blues_original:'atlantic_king_52',doo_wop:'doowop_hall_53'
});
function launchPalette(id,spec){
 const west=spec.flavor==='west_side',swamp=spec.flavor==='swamp';
 const palette={bass:'uprightBass',chords:'livingPiano',drums:'acousticKit'};
 switch(id){
   case 'chicago_blues':return {...palette,lead:west?'direct':'harp',chords:west?'livingPiano':'clean',drums:swamp?'brushKit':'acousticKit'};
   case 'jump_blues':return {...palette,lead:'tenor'};
   case 'rhythm_and_blues_original':return {...palette,lead:'clean'};
   case 'doo_wop':return {...palette,lead:['jazz','clean'].includes(spec.topVoice)?spec.topVoice:'clarinet',drums:'brushKit'};
 }
}
// The recorded kits alias 39/54/56/58 to unrelated sounds. Use the
// independently rendered GM hand-percussion lane for those keys too.
export function auxiliaryHit(id,pitch){
 return (id==='acousticKit'||id==='brushKit') &&
   (pitch===39||pitch===54||pitch===56||pitch===58||pitch>59);
}
export function usesPercussionLane(id,track){
 return Boolean((id==='brushKit'||track?.separatePercussion!==false) && track?.events.some(e=>auxiliaryHit(id,e.pitch)));
}
export function kitCovers(id,track){
 if(!track||track.silent||id==='auto'||id==='base'||id==null)return true;
 if(!compatibleVoice(id,'drums'))return false;
 const [,,,,low,high]=specialistBanks[id];
 return !track.events.some(e=>Number.isFinite(e.pitch)&&(e.pitch<low||e.pitch>high)&&
   !((track.separatePercussion!==false || id==='brushKit') && auxiliaryHit(id,e.pitch) && e.pitch<=81));
}
// The full GM sequence remains intact for export and score edits. Each lane
// gets just its own channel or drum pitches when rendering the stem.
export function renderLanes(role,track,route){
 const primary={key:role,track};
 if(role==='drums'&&usesPercussionLane(route?.id,track)){
   if(!track.auxPatch?.resolved)throw Error('Missing independent hand percussion lane');
   const aux=e=>auxiliaryHit(route.id,e.pitch);
   primary.track={...track,events:track.events.filter(e=>!aux(e))};
   const events=track.events.filter(e=>!Number.isFinite(e.pitch)||aux(e));
   return [primary,{key:'percussion',track:{...track,events,patch:track.auxPatch}}];
 }
 if(!track.voices?.length)return [primary];
 const lanes=[primary];
 const channels=new Set(track.voices.map(v=>v.channel));
 primary.track={...track,events:track.events.filter(e=>!channels.has(e.channel))};
 for(const {id,channel,patch} of track.voices){
   const events=track.events.filter(e=>e.channel===channel);
   lanes.push({key:id,track:{name:id,channel,events,patch}});
 }
 return lanes;
}
export function checkKit(id,track){
 if(!kitCovers(id,track)){
   const name=specialistBanks[id]?.[3]||'This kit';
   throw Object.assign(Error(name+' cannot play all the percussion in this arrangement. Choose Follow palette or GeneralUser GS.'),{code:'KIT_RANGE'});
 }
}
export function validateRoutes(spec){
 for(const [role,field] of Object.entries(controls)){
   const id=spec[field];
   if(id===undefined || id==='auto'||id==='base')continue;
   // Old projects stored a single bass or kit override in library17.
   if(role==='bass' && id==='livingPiano' && !(spec.blueprintVersion>=26))continue;
   if(typeof id!=='string'||!Object.hasOwn(specialistBanks,id)||role!=='lead'&&!compatibleVoice(id,role))
     throw Error('Unknown or incompatible '+role+' SoundFont.');
 }
}
export function planBanks(spec,tracks){
 const id=spec.genreId||spec.primaryStyleId;
 const auto=spec.soundMode==='auto';
 const legacyDefault=id==='surf_rock' && ['keys','acoustic'].includes(spec.surfVoice)
    ? {...defaults.surf_rock,lead:spec.surfVoice==='acoustic'?'archtop':'direct',chords:'wurlitzer'}
    :defaults[id];
 const modern=spec.blueprintVersion>=25;
 const latin=['latin_rock_u_s_fusion','freestyle_latin_freestyle','latin_trap_u_s_crossover','moombahton',
   'tejano_tex_mex_pop','afro_gospel_u_s_scene','go_go_funk'].includes(id);
 const preferred=modern&&latin?{...legacyDefault,drums:'latinKit'}:legacyDefault;
 const modern26=spec.blueprintVersion>=26;
 const palette=modern26?launchPalette(id,spec)??preferred:
    id==='ragtime'?{...preferred,bass:'livingPiano'}:id==='synthwave_retrowave_u_s_scene'?undefined:preferred;
 const routes={};
 // Imported v0.21 projects can keep a bass or drum override in library17.
 const legacyRole=specialistBanks[spec.library17]?.[6]||'lead';
 for(const role of roles){
   const track=tracks[role], inst=track.patch.instrumentId;
   let selection=spec[controls[role]]||'auto';
   if(legacyRole!=='lead' && role==='lead')selection='auto';
   if(legacyRole!=='lead' && role===legacyRole)selection=spec.library17;
   if(selection==='auto'){
     const custom=role==='lead'&&spec.leadGear || role==='chords'&&spec.rhythmGear;
     selection=auto && ((!custom && palette?.[role]) || (compatibleVoice(voices[inst],role) && voices[inst])) || 'base';
     if(modern26&&auto&&inst==='alto_sax')selection='alto';
     if(modern26&&auto&&inst==='bari_sax')selection='bari';
     if(modern26&&auto&&inst==='hammond_b3_organ'&&(!palette?.[role]||custom))selection='b3';
     if(modern26&&auto&&inst==='harmonica_chicago_amp'&&(!palette?.[role]||custom))selection='harp';
     if(modern&&auto&&!custom&&inst==='highgain_4x12_metal'&&role==='chords')selection='dampedGain';
     if(role==='bass' && auto && id==='surf_rock' && spec.tempoBand)selection='fingerYR';
     if(auto&&role==='bass'&&track.dropBass)selection='sineSub';
     if(role==='drums'&&!kitCovers(selection,track)){
       selection='base';
     }
   }
   if(selection==='base')continue;
   if(!compatibleVoice(selection,role)&&!(role==='bass'&&selection==='livingPiano'&&!modern26))throw Error('Invalid '+role+' SoundFont: '+selection);
   if(role==='drums')checkKit(selection,track);
   if(!track.silent && track.noteCount)routes[role]=selection;
 }
 if(auto)for(const role of ['lead','chords']){
   for(const voice of tracks[role].voices||[]){
     if(!responses[voice.id]?.gm)routes[voice.id]=voice.id;
   }
 }
 return routes;
}

// Bank identity and relative location come only from the audited manifest.
// Imported projects can select IDs but cannot supply a download URL.
export function bindRoutes(routes,manifest,base){
 const entries={};
 for(const [role,id] of Object.entries(routes||{})){
   const secondary=Object.hasOwn(responses,role)&&role===id&&compatibleVoice(id,'lead');
   const archived=role==='bass'&&id==='livingPiano';
   if(!secondary&&!archived&&(!roles.includes(role)||!compatibleVoice(id,role)))throw Error('Invalid specialist '+role+': '+id);
   const bankId=specialistBanks[id][0].toLowerCase();
   const row=manifest?.banks.find(b=>b.id===bankId);
   if(!row?.path || !/^[a-f0-9]{64}$/i.test(row.sha256))throw Error('Missing registered SoundFont or checksum for '+bankId);
   entries[role]={id,bankId,sha256:row.sha256,url:base?new URL(row.path,base).href:row.path};
 }
 return entries;
}

// Assign whole banks, with independent GM stems free to balance either
// worker. The main bank is already resident on both workers.
export function routedKeys(entries,selectedRoles){
 return Object.keys(entries).filter(k=>!selectedRoles||selectedRoles.includes(responses[k]?.owner??k));
}
export function partitionRoutes(entries){
 const groups=new Map();
 const weights={lead:3,chords:3,drums:2,bass:1};
 for(const role of ['lead','chords','drums','bass']){
   const keys=routedKeys(entries,[role]).map(k=>entries[k].bankId);
   // Union stems transitively if one owns a response on another stem's bank.
   const joined={roles:[role],weight:weights[role],banks:new Set(keys)};
   for(const [k,g] of groups){
     if(!keys.some(key=>g.banks.has(key)))continue;
     joined.roles.push(...g.roles);joined.weight+=g.weight;
     for(const bank of g.banks)joined.banks.add(bank);
     groups.delete(k);
   }
   groups.set(role,joined);
 }
 const result=[[],[]],cost=[0,0];
 for(const group of [...groups.values()].sort((a,b)=>b.weight-a.weight)){
   const index=cost[0]<=cost[1]?0:1;
   result[index].push(...group.roles);cost[index]+=group.weight;
 }
 return result;
}
