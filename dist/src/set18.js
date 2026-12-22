export const set18=[
 ['Tin Roof Cakewalk','ragtime','brisk',137,183701],
 ['A Letter from Sedalia','ragtime','concert',106,187055],
 ['The Empty Ballroom','ragtime','wistful',89,187218],
 ['Get Your Coat','garage_punk_60s','harp',142,188117],
 ['Busy Signal','garage_punk_60s','organ',132,182462],
 ['No Good After Midnight','garage_punk_60s','sax',158,186008],
 ['Cheap Red Plastic','garage_punk_60s','fuzz',147,184924,null,'fuzz'],
 ['Loose Change in the Dash','rockabilly','auto',154,183313,'direct','clean'],
 ['Second Shift in Kern County','bakersfield_country','auto',128,185711,'direct','clean'],
 ['Last Booth by the Bandstand','honky_tonk','auto',112,185546],
 ['West Side Slow Burn','chicago_blues','auto',104,188226],
 ['Saturday on the Bayou','zydeco','auto',139,184746]
];
export function sessionRecipe(i,style){
 const [title,primaryStyleId,session18,bpm,seed,bank,amp]=set18[i];
 return {title,style:primaryStyleId,primaryStyleId,session18,bpm,seed,year:style.year,library17:bank||'base',leadGear:bank?'clean_twang_guitar':'',amp:amp||'auto',cab:'auto',meter:'4/4',mode:'auto',key:'auto',structure:'auto',surface:false,level17:'match',matchLevel:true,recording:'auto',eraMode:true,technique:'auto',interplay:'auto',arrangementFlavor:'auto',fingering:'fretted',performance:78,complexity:primaryStyleId==='ragtime'?90:50,songwriting:70};
}
export function singleRecipe(i){
 const [session18,seed,bpm,title]=[['stomp',196610,164,'Take Your Quarter Back'],['sneer',196627,141,'Who Let You In'],['haze',196652,126,'Wallpaper Eyes']][i];
 return {...sessionRecipe(6,{year:1966}),session18,seed,bpm,title,garageCircuit:'starve',garageDepth:100,garagePart:'low'};
}

export const rawSets=[
 ['trash',196421,158,'Get Off My Step','E',4],
 ['bounce',196532,148,'You Can Walk','A',9],
 ['minorDrop',196643,131,'Keep Your Lies','A minor',9],
 ['twoChord',196754,171,'Shut That Door','G',7]
];
export function rawRecipe(i){
 const [session18,seed,bpm,title,,key]=rawSets[i];
 return {...sessionRecipe(6,{year:1964+i}),session18,seed,bpm,title,key:String(key),recording:'basement',garageCircuit:'starve',garageDepth:100,garagePart:'low'};
}

export const sides19=[
 ['Red Light Running',168,4,196605,'Twin guitars','clean_twang_guitar','fuzz'],
 ['Busy Being Gone',133,9,196528,'Organ hook','vox_combo_organ','combo'],
 ['The Cellar Shakes',147,4,196611,'Floor toms','muted','fuzz'],
 ['Last Car over the Bridge',154,9,196506,'Surf noir','vox_combo_organ','clean'],
 ['Big Mouth Friday',162,7,196421,'Tenor sax','brass_sax_lead','combo'],
 ['Bottle Full of Rain',127,4,196525,'Harp and fuzz','harmonica_chicago_amp','fuzz'],
 ['Borrowed Boots',139,2,196619,'Acoustic strut','acoustic_plucked_string','combo'],
 ['Your Porch Light',112,9,196616,'Minor lament','vox_combo_organ','clean'],
 ['No Time to Knock',184,4,196627,'Runaway riff','clean_twang_guitar','fuzz'],
 ['Tin Roof Army',150,2,196629,'Electric banjo','banjo_5string_mylar','combo']
];
export function sideRecipe(i){
 const [title,bpm,key,seed,,,amp]=sides19[i];
 return {...rawRecipe(0),title,bpm,key:String(key),seed,year:Math.floor(seed/100),amp,session18:'cuts'+i,cab:'small',performance:60};
}
