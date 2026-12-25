// Direct game IDs always win. The CSV remains the source of truth for game saves.
export const GENRE_ALIASES=Object.freeze({
  classic_arena_rock:'arena_rock',sanctified_gospel:'holiness_pentecostal_gospel',
  urban_gospel:'urban_contemporary_gospel',p_funk:'p_funk_parliament_funkadelic',
  bakersfield_country:'bakersfield_sound',ny_drill:'brooklyn_drill_ny_drill',
  punk_77:'punk_rock_u_s_original',chicago_house:'house_chicago_house',
  '60s_garage_rock':'garage_rock','1960s_garage_rock':'garage_rock',
  garage_rock_60s:'garage_rock',garage_rock_1960s:'garage_rock',
  ...Object.fromEntries(Array.from({length:10},(_,i)=>1960+i).flatMap(year=>[
    [year+'_garage_rock','garage_rock'],['garage_rock_'+year,'garage_rock']])),
  '1963_surf_rock':'surf_rock',surf_rock_1963:'surf_rock',instrumental_surf_rock:'surf_rock',
  '1966_garage_fuzz_punk':'garage_punk_60s',garage_fuzz_punk_1966:'garage_punk_60s',
  garage_rock_revival_2000s:'garage_rock_revival','2000s_garage_rock_revival':'garage_rock_revival'
});
export const slug=value=>String(value).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
export function aliasFor(value){
  const key=slug(value);
  return Object.hasOwn(GENRE_ALIASES,key)?GENRE_ALIASES[key]:undefined;
}
export function promptGenre(text){
  const words=' '+slug(text).replaceAll('_',' ')+' ';
  if(words.includes(' garage rock revival '))return 'garage_rock_revival';
  if(words.includes(' garage rock '))return 'garage_rock';
  if(words.includes(' instrumental surf rock '))return 'surf_rock';
  if(words.includes(' garage fuzz punk '))return 'garage_punk_60s';
}
const labels={
  garage_rock:'60s Garage Rock',garage_rock_revival:'Garage rock revival · 2000s',
  surf_rock:'Surf rock · instrumental',avant_garde_jazz:'Avant-garde jazz · alto',avant_garde_jazz_2:'Avant-garde jazz · trumpet',
  g_funk:'G-funk · whistle',g_funk_2:'G-funk · clavinet',no_wave:'No wave · baritone sax',no_wave_2:'No wave · fuzz',
  noise_rock:'Noise rock · fuzz',noise_rock_2:'Noise rock · overdrive',
  soul_blues:'Soul blues · organ',soul_blues_2:'Soul blues · sax',soul_jazz:'Soul jazz · organ',soul_jazz_2:'Soul jazz · sax'
};
export const pickerName=row=>labels[row.id]??row.name;
