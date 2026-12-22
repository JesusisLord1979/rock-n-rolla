// Each family selects a v0.19 player vocabulary, grid and playing rule. Riffs
// are 16 positions in one bar. A dot in the catalog inherits that family field.
export const families = {
  piano_rag: ['ragtime','stride_piano',1,'Jazz','straight_16th','48ce','grand','stride',.61],
  jazz_combo: ['bebop','swing_combo',1,'Jazz','swung_8th','27a','brass_sax_lead','shell',.56],
  jazz_modal: ['cool_jazz','swing_combo',1,'Jazz','swung_8th','39d','muted_trumpet_cool','shell',.89],
  blues_acoustic: ['delta_blues','blues',1,'Blues','shuffle','02468ace','resonator_biscuit_slide','thumb',.80],
  blues_electric: ['chicago_blues','blues',1,'Blues','shuffle','02468ace','harmonica_chicago_amp','boogie',.79],
  bluegrass: ['bluegrass','string_band',1,'Folk','double_time','48c','banjo_5string_mylar','chop',.40],
  folk: ['appalachian_folk','string_band',1,'Folk','straight_8th','02468ace','acoustic_plucked_string','roll',.86],
  country: ['honky_tonk','country_shuffle',1,'Country','shuffle','048c','pedal_steel_crying','thumb',.70],
  twang: ['bakersfield_country','country_shuffle',1,'Country','straight_8th','26ae','clean_twang_guitar','chop',.66],
  rockabilly: ['rockabilly','country_shuffle',1,'Rock','swung_8th','246ace','clean_twang_guitar','boogie',.69],
  gospel: ['sanctified_gospel','gospel',1,'Gospel','swung_8th','048acf','hammond_b3_organ','response',.91],
  gospel_modern: ['urban_gospel','gospel',4,'Gospel','swung_16th','0369ce','rhodes_electric_piano','shell',.82],
  garage: ['garage_punk_60s','garage_rock',2,'Rock','straight_8th','0368ce','clean_twang_guitar','power',.72],
  surf: ['surf_rock','surf_guitar',2,'Rock','straight_8th','0268ae','fender_jaguar_spring','power',.54],
  rock: ['classic_arena_rock','electric_rock',2,'Rock','straight_8th','048c','electric_guitar_lead','power',.90],
  psych: ['surf_rock','surf_guitar',2,'Rock','straight_8th','039be','chorus_guitar','drone',.96],
  punk: ['punk_77','punk',2,'Punk','straight_8th','02468ace','electric_guitar_lead','power',.77],
  post_punk: ['punk_77','punk',2,'Rock','straight_8th','0269ce','chorus_guitar','dyad',.67],
  indie: ['classic_arena_rock','electric_rock',2,'Rock','straight_8th','02469c','twelve_guitar','roll',.82],
  metal: ['thrash_metal','heavy_metal',3,'Metal','straight_16th','0234678ace','highgain_4x12_metal','chug',.61],
  soul: ['motown_sound','soul',4,'Soul/R&B','straight_8th','46ce','brass_sax_lead','response',.63],
  rnb: ['neo_soul','soul',4,'Soul/R&B','swung_16th','039b','rhodes_electric_piano','shell',.91],
  funk: ['p_funk','funk',4,'Funk','straight_16th','037ad','clavinet_autowah','scratch',.39],
  disco: ['chicago_house','house',4,'Dance/Electronic','straight_16th','26ae','rhodes_electric_piano','octave',.52],
  boom_bap: ['boom_bap','hip_hop',5,'Hip Hop/Rap','swung_16th','059','sp1200_12bit_hit','slice',.66],
  g_funk: ['g_funk','hip_hop',5,'Hip Hop/Rap','swung_16th','037ad','gfunk_whistle_sine','octave',.74],
  trap: ['ny_drill','hip_hop',5,'Hip Hop/Rap','half_time','038b','warm_analog_lead','roll',.79],
  drill: ['ny_drill','hip_hop',5,'Hip Hop/Rap','half_time','069b','pad','slice',.68],
  electro: ['synthpop','synth_pop',5,'Dance/Electronic','straight_16th','0368ace','warm_analog_lead','octave',.52],
  breaks: ['boom_bap','hip_hop',5,'Dance/Electronic','double_time','0369be','sp1200_12bit_hit','slice',.49],
  house: ['chicago_house','house',5,'Dance/Electronic','straight_16th','26ae','rhodes_electric_piano','stab',.44],
  techno: ['chicago_house','house',5,'Dance/Electronic','straight_16th','03478acf','warm_analog_lead','pedal',.52],
  synth_pop: ['synthpop','synth_pop',6,'Pop','straight_16th','02468ace','warm_analog_lead','octave',.74],
  pop: ['yacht_rock','soul',6,'Pop','straight_8th','048c','grand','triad',.88],
  world: ['zydeco','louisiana',6,'Other Notable Genres','swung_8th','26ae','accordion_reed_zydeco','chop',.55]
};
// Shorthand is confined to the editorial grid; expanded profiles contain the
// exact melodic instrument ID and the bank, MSB, LSB and program of its SF3.
export const colors = {
  piano:'grand', tack:'upright_tack_piano', rhodes:'rhodes_electric_piano', fm:'fm',
  organ:'hammond_b3_organ', combo:'vox_combo_organ', clav:'clavinet_autowah',
  string:'acoustic_plucked_string', nylon:'nylon', twelve:'twelve_guitar', clean:'clean_twang_guitar',
  choir:'choir_formant_pad', jazz:'hollow_guitar', crunch:'electric_guitar_lead', fuzz:'germanium_fuzz_guitar',
  muted:'muted', chorus:'chorus_guitar', slide:'resonator_biscuit_slide', steel:'pedal_steel_crying',
  banjo:'banjo_5string_mylar', harp:'harmonica_chicago_amp', sax:'brass_sax_lead', alto:'alto_sax',
  bari:'bari_sax', clar:'clarinet', flute:'flute', brass:'brass_section', tpt:'trumpet', mutedbrass:'muted_trumpet_cool',
  pad:'pad', saw:'warm_analog_lead', sq:'gfunk_whistle_sine', reese:'synth_arp_bass', sub:'sub_808_booming',
  accordion:'accordion_reed_zydeco', horn:'solo_horn', oboe:'oboe'
};
