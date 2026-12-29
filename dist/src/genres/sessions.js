// The fixed seed and key let the same studio study be recalled from the game or editor.
import {createGenreSpec} from './catalog_361.js';

const waves = [
  [
    ['ragtime','The Ticket Window',0],['honky_tonk','One Empty Booth',2],
    ['bluegrass','Across the Switchback',7],['delta_blues','The Levee Road',4],
    ['chicago_blues','After the Last Train',9],['bebop','Platform Change',5],
    ['cool_jazz','Corner Table',3],['hard_bop','Second Set on Mercer',10],
    ['western_swing','Two Left Boots',2],['stride_piano','Rosewood Steps',0]
  ],[
    ['surf_rock','Point Break at Dawn',4],['garage_punk_60s','Blown Fuse',7],
    ['garage_rock_revival','Load Out at Two',9],['punk_rock_u_s_original','Last Token',4],
    ['hardcore_punk','Forty Seconds Late',2],['post_punk','Vacant Signal',11],
    ['psychedelic_rock','Opal Hour',0],['grunge','Overcast Avenue',6],
    ['noise_pop_u_s_scene','Snow on the Aerial',7],['emo_second_wave','Map in Pencil',2]
  ],[
    ['doom_metal_u_s_scene','The Low Bell',2],['thrash_metal','Switchyard Teeth',4],
    ['blackgaze_u_s_scene','Ice Curtain',3],['groove_metal','Steel Tread',2],
    ['technical_death_metal_u_s_wave','Fault Geometry',1],['power_metal_u_s_style','Signal on the Ridge',9],
    ['nu_metal','Loose Concrete',1],['sludge_metal_u_s_south','River Tar',0],
    ['mathcore','Odd Junction',6],['deathcore','Below Grade',11]
  ],[
    ['motown_sound','Saturday on Woodward',5],['deep_soul','Back Room Brass',10],
    ['p_funk_parliament_funkadelic','Borrowed Satellite',4],['disco','Mirror Tiles',9],
    ['go_go','On the Corner Again',7],['neo_soul','A Little Behind',3],
    ['new_jack_swing','Double Stitch',1],['quiet_storm','Midnight Receiver',8],
    ['ska_punk_u_s_third_wave','Up on Two',2],['southern_soul','Porch Light Blue',5]
  ],[
    ['boom_bap','Milk Crate Tuesday',5],['trap_southern_trap','Three Lanes South',1],
    ['brooklyn_drill_ny_drill','Beneath the El',6],['g_funk','Westbound Ramp',4],
    ['lo_fi_hip_hop','Window Seat',3],['chicago_house_original','Basement Address',9],
    ['detroit_techno','Assembly Hours',0],['electro_breaks_florida','Causeway Loop',2],
    ['footwork_chicago','Cross-Step',10],['dubstep_u_s_brostep','Half-Speed Crossing',5]
  ],[
    ['yacht_rock','Channel Markers',2],['tejano_tex_mex_pop','Southbound Two-Step',7],
    ['norte_o_u_s_crossover','Accordion Postcard',0],['latin_rock_u_s_fusion','The Plaza at Dusk',9],
    ['chiptune_u_s_scene','Five Extra Lives',4],['baroque_pop_u_s_wave','Paper Crown',5],
    ['tin_pan_alley_pop_u_s','Matinee on Forty-Third',10],['sunshine_pop','Blinds Up',2],
    ['zydeco','Bayou Crossing',7],['power_pop','Letters From Summer',9]
  ]
];
// Each study fixes a performance, while Generate goes back to seeded variants.
const studies=[
  ['chicago_blues','South Side · Bullet Mic',9,100,'south_side',1954],
  ['chicago_blues','Cypress Road · Swamp Shuffle',4,105,'swamp',1955],
  ['chicago_blues','West Side · Minor Blues',2,82,'west_side',1955],
  ['chicago_blues','After Hours · Slow Slide',7,88,'south_side',1954],
  ['jump_blues','Boogie at the Regent',5,150,'boogie',1953],
  ['jump_blues','Tenor on the Bandstand',10,166,'honk',1951],
  ['jump_blues','Piano at Closing Time',0,136,'boogie',1954],
  ['jump_blues','Last Call · Horn Shout',3,157,'honk',1952],
  ['rhythm_and_blues_original','King Street · Gospel Shout',5,97,'gospel_club',1952],
  ['rhythm_and_blues_original','Atlantic Avenue · Guitar Sting',9,127,'guitar_sting',1953],
  ['rhythm_and_blues_original','Meet Me Downstairs · Club Sway',3,111,'gospel_club',1951],
  ['rhythm_and_blues_original','Answer the Bell · Stop Time',7,116,'guitar_sting',1952],
  ['doo_wop','Church Basement · Clarinet Ballad',10,67,'ballad',1953,'clarinet'],
  ['doo_wop','Corner Store · Bass Break',0,133,'bounce',1954,'jazz'],
  ['doo_wop','One Porch Light · Guitar Ballad',5,78,'ballad',1951,'jazz'],
  ['doo_wop','Sidewalk Serenade · Street Bounce',7,120,'bounce',1952,'clarinet']
].map(([genreId,title,key,bpm,flavor,year,topVoice],i)=>Object.freeze({
  number:90+i,wave:7,genreId,title,key:String(key),bpm,flavor,year,topVoice,seed:260783+(i+1)*421
}));
export const STUDIO_SESSIONS = Object.freeze(waves.flatMap((rows,wave)=>rows.map(([genreId,title,key],i)=>{
  const number=30+wave*10+i;
  return Object.freeze({number,wave:wave+1,genreId,title,key:String(key),seed:2000003+number*1009});
})).concat(studies));
export function studioSessionSpec(number) {
  const row=STUDIO_SESSIONS.find(s=>s.number===number);
  if (!row) throw new RangeError('Unknown workshop session '+number);
  const {flavor,bpm,year,topVoice}=row;
  const spec=createGenreSpec(row.genreId,{key:row.key,tempoFeel:'manual',
    ...(flavor?{seed:row.seed,flavor,bpm,year,topVoice,tightness:'working'}:{})});
  return {...spec,title:row.title,seed:row.seed,style:spec.primaryStyleId,mode17:'era',level17:'match',wear17:spec.surface?'on':'off'};
}
