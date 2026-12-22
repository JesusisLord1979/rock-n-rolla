// Load only the selected specialist. Patch numbers refer to the SF2 file, not GM.
export const specialistBanks={
 direct:['direct',0,'clean_twang_guitar','Direct electric',35,86],
 clean:['clean',0,'clean_twang_guitar','Clean electric',35,86],
 jazz:['jazz',0,'hollow_guitar','Jazz electric',35,86],
 tenor:['tenor',0,'brass_sax_lead','Tenor sax',43,89],
 clarinet:['clarinet',0,'clarinet','Clarinet',45,91],
 steel:['Workshop',25,'acoustic_plucked_string','Modeled steel'],
 coil:['Workshop',27,'clean_twang_guitar','Modeled single coil'],
 reed:['Workshop',66,'brass_sax_lead','Modeled tenor'],
 air:['Workshop',73,'flute','Modeled flute']
};
export function bankPath(id){
 const name=specialistBanks[id][0];
 return 'assets/soundfonts/'+(name==='Workshop'?'':'free/')+name+'.sf3';
}
export function specialistPerformance(perf,choice,id){
 const tracks=structuredClone(perf.tracks);
 for(const role of ['bass','chords','drums'])tracks[role].silent=true;
 Object.assign(tracks.lead.patch,choice,{presetName:choice.name});
 const limits=specialistBanks[id];
 for(const e of tracks.lead.events){
   if(e.type==='program')e.program=choice.program;
   if(e.type==='cc'&&e.controller===0)e.value=choice.bankMSB;
   if(e.type==='cc'&&e.controller===32)e.value=choice.bankLSB;
   if(limits&&Number.isFinite(e.pitch)){
     while(e.pitch<limits[4])e.pitch+=12;
     while(e.pitch>limits[5])e.pitch-=12;
   }
 }
 return {...perf,tracks};
}
