// [filename, preset, arranging instrument, display label, low, high, stem, SF3 MSB].
// The first nine entries preserve the original v0.19 lead overrides.
const roots='roots_acoustic', guitar='heavy_vintage_guitars', world='world_brass_keys';
const synth='electronic_bass_synths', machines='vintage_drum_machines';
export const specialistBanks={
 direct:['direct',0,'clean_twang_guitar','Direct electric',35,86],
 clean:['clean',0,'clean_twang_guitar','Clean electric',35,86],
 jazz:['jazz',0,'hollow_guitar','Jazz electric',35,86],
 tenor:['tenor',0,'brass_sax_lead','Tenor sax',43,89],
 clarinet:['clarinet',0,'clarinet','Clarinet',45,91],
 steel:['Workshop',25,'acoustic_plucked_string','Modeled steel'],
 coil:['Workshop',27,'clean_twang_guitar','Modeled single coil'],
 reed:['Workshop',66,'brass_sax_lead','Modeled tenor'],
 air:['Workshop',73,'flute','Modeled flute'],
 membraneBanjo:[roots,105,'banjo_5string_mylar','Membrane Banjo',50,84,'lead',64],
 mandolin:[roots,25,'acoustic_plucked_string','Paired Mandolin',55,88,'lead',64],
 coneSlide:[roots,26,'resonator_biscuit_slide','Cone Resonator',38,82,'lead',64],
 slapUpright:[roots,32,null,'Slap Upright',28,62,'bass',64],
 dampedGain:[guitar,30,'highgain_4x12_metal','Damped High Gain',33,80,'lead',64],
 twelveString:[guitar,27,'clean_twang_guitar','Twelve String',40,84,'lead',64],
 dividerCombo:[guitar,18,'vox_combo_organ','Divider Combo',41,88,'lead',64],
 reedBox:[world,21,'accordion_reed_zydeco','Double Reed Box',43,85,'lead',64],
 brassStab:[world,61,'brass_section','Brass Stab',43,83,'lead',64],
 brassSwell:[world,62,'brass_section','Brass Swell',43,83,'lead',64],
 latinKit:[world,29,null,'Latin Hand Kit',35,81,'drums',128],
 ladderSaw:[synth,38,null,'Ladder Saw',24,72,'bass',64],
 ladderPulse:[synth,39,null,'Ladder Pulse',24,72,'bass',64],
 acidSaw:[synth,40,null,'Acid Saw',24,72,'bass',64],
 acidPulse:[synth,41,null,'Acid Pulse',24,72,'bass',64],
 sineSub:[synth,42,null,'Sine Sub',24,72,'bass',64],
 resonantKit:[machines,25,null,'Resonant Analog',35,81,'drums',128],
 punchKit:[machines,26,null,'Punch Analog',35,81,'drums',128],
 dryKit:[machines,27,null,'Dry Digital',35,81,'drums',128],
 choppedKit:[machines,28,null,'12-bit Chopped',35,81,'drums',128]
};
export function bankPath(id){
 const [name,,,,,,,msb]=specialistBanks[id];
 return 'assets/soundfonts/'+(msb?'specialist/':name==='Workshop'?'':'free/')+name+'.sf3';
}
export function selectSpecialist(presets,id){
 const [,program,,name,,,,msb=0]=specialistBanks[id];
 // SpessaSynth represents an SF3 bank 128 kit as a drum preset at MIDI MSB 0.
 const choice=presets.find(p=>p.isGMGSDrum===(msb===128) && p.program===program &&
   p.bankMSB===(msb===128?0:msb) && p.bankLSB===0 && (!msb || p.name===name));
 if(!choice)throw Error('Missing specialist preset '+name+' ('+msb+'/0/'+program+')');
 return choice;
}
export function specialistPerformance(perf,choice,id){
 const tracks=structuredClone(perf.tracks);
 const limits=specialistBanks[id];
 const stem=limits?.[6]||'lead';
 for(const role of Object.keys(tracks))if(role!==stem)tracks[role].silent=true;
 Object.assign(tracks[stem].patch,choice,{presetName:choice.name});
 for(const e of tracks[stem].events){
   if(e.type==='program')e.program=choice.program;
   if(e.type==='cc'&&e.controller===0)e.value=choice.bankMSB;
   if(e.type==='cc'&&e.controller===32)e.value=choice.bankLSB;
   if(limits&&Number.isFinite(e.pitch)){
     if(stem==='drums'){
       if(e.pitch<limits[4]||e.pitch>limits[5])throw Error('Kit does not cover drum key '+e.pitch);
       continue;
     }
     while(e.pitch<limits[4])e.pitch+=12;
     while(e.pitch>limits[5])e.pitch-=12;
   }
 }
 return {...perf,tracks};
}
