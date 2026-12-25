import {autoKey,openPlan,playEntrance} from './genres/feel.js';
import {APP_VERSION} from './constants.js';
import {workshopTempo,tempoChoice,phraseByTempo} from './tempo.js';
import {promptGenre} from './genres/aliases.js';
import {surfScale,fitSection,surfSettings,sectionMode} from './modal.js';
import {study} from "./studies.js";
import {leadDesign,performBand} from "./players.js";
import {architecture,chartFor,arrange} from "./arrangement.js";
// Song Workshop v0.15 song architecture


  export const PMG = {};
  PMG.VERSION = APP_VERSION;
  // The original session JSON is also a byte-level reference fixture.
  const scoreVersion=spec=>spec.schema&&!spec.tempoFeel&&!spec.soundMode?'0.19.0':APP_VERSION;

  // ==========================================================================
  // 0. CORE MATH, PRNG & MUSIC THEORY UTILITIES
  // ==========================================================================
  const PC_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const NOTE_TO_PC = {
    C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5,
    "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11
  };

  const SCALES = {
    ionian:         { name: "Major (Ionian)",     degrees: [0, 2, 4, 5, 7, 9, 11] },
    harmonic_minor: { name: "Harmonic minor", degrees: [0,2,3,5,7,8,11] },
    aeolian:        { name: "Natural Minor",      degrees: [0, 2, 3, 5, 7, 8, 10] },
    mixolydian:     { name: "Mixolydian",         degrees: [0, 2, 4, 5, 7, 9, 10] },
    dorian:         { name: "Dorian",             degrees: [0, 2, 3, 5, 7, 9, 10] },
    double_harmonic_major: { name: "Double harmonic major", degrees: [0,1,4,5,7,8,11] },
    phrygian_dominant: { name: "Phrygian dominant", degrees: [0,1,4,5,7,8,10] },
    phrygian:       { name: "Phrygian",           degrees: [0, 1, 3, 5, 7, 8, 10] },
    blues_hex:      { name: "Blues Hexatonic",    degrees: [0, 3, 5, 6, 7, 10] },
    bebop_dom:      { name: "Bebop Dominant",     degrees: [0, 2, 4, 5, 7, 9, 10, 11] },
    gospel_oct:     { name: "Gospel Octatonic",   degrees: [0, 2, 3, 4, 5, 7, 9, 10] },
    maj_pentatonic: { name: "Major Pentatonic",   degrees: [0, 2, 4, 7, 9] },
    min_pentatonic: { name: "Minor Pentatonic",   degrees: [0, 3, 5, 7, 10] }
  };

  function pc(n) { return ((Math.round(Number(n) || 0) % 12) + 12) % 12; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = (seed >>> 0) || 0x6D2B79F5;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function nearestMidiWithPc(targetMidi, targetPc, minM, maxM) {
    const t = pc(targetPc);
    let best = clamp(Math.round(targetMidi), minM, maxM);
    let bestD = 999;
    for (let m = minM; m <= maxM; m++) {
      if (pc(m) === t) {
        const d = Math.abs(m - targetMidi);
        if (d < bestD) { bestD = d; best = m; }
      }
    }
    return best;
  }

  // ==========================================================================
  // 1. 4-AXIS GENRE DNA CATALOG (WAVE 1 + WAVE 2 JAZZ/GOSPEL/SOUL/FUNK LIVE)
  // ==========================================================================
  const MAJOR_GENRES = [
    "Rock", "Jazz", "Blues", "Country", "Folk", "Gospel", "Soul/R&B",
    "Funk", "Hip Hop/Rap", "Metal", "Punk", "Pop", "Dance/Electronic", "Other Notable Genres"
  ];

  // Rich 4-axis style catalog covering Wave 1 (v0.10) + Wave 2 (v0.11) + Core Modern Styles
  const STYLE_CATALOG = [
    // --- ROCK ---
    { id: "surf_rock", name: "Surf Rock (1963)", major: "Rock", year: 1963, bpm: 152, tonic: 4, scale: "mixolydian", swing: 0.08, wave: "v0.10",
      dna: { lead: "fender_jaguar_spring", comp: "fender_jaguar_spring", bass: "pick_rock_bass", gesture: "surf_double_pick", drums: "surf_tom_ride", room: "surf_spring_tank" },
      chords: [[0,4,7],[5,9,0],[0,4,7],[7,11,2]] },
    { id: "garage_punk_60s", name: "Garage Fuzz Punk (1966)", major: "Rock", year: 1966, bpm: 148, tonic: 9, scale: "blues_hex", swing: 0.04, wave: "v0.10",
      dna: { lead: "germanium_fuzz_guitar", comp: "vox_combo_organ", bass: "fuzz_garage_bass", gesture: "garage_fuzz_dyad", drums: "garage_tambourine", room: "garage_pre_cab_fuzz" },
      chords: [[0,3,7],[10,2,5],[5,9,0],[7,11,2]] },
    { id: "classic_arena_rock", name: "Classic Arena Rock (1975)", major: "Rock", year: 1975, bpm: 130, tonic: 7, scale: "mixolydian", swing: 0.03, wave: "v0.11",
      dna: { lead: "electric_guitar_lead", comp: "electric_guitar_lead", bass: "pick_rock_bass", gesture: "rock_riff_pocket", drums: "studio_rock_kit", room: "analog_tape_room" },
      chords: [[0,4,7],[10,2,5],[5,9,0],[0,4,7]] },
    { id: "yacht_rock", name: "Yacht Rock (1978)", major: "Rock", year: 1978, bpm: 110, tonic: 2, scale: "dorian", swing: 0.12, wave: "v0.11",
      dna: { lead: "rhodes_electric_piano", comp: "rhodes_electric_piano", bass: "finger_electric_bass", gesture: "rhodes_jazz_comp", drums: "studio_rock_kit", room: "analog_tape_room" },
      chords: [[2,5,9,0],[7,11,2,5],[0,4,7,11],[9,0,4,7]] },
    { id: "rockabilly", name: "Sun Rockabilly (1955)", major: "Rock", year: 1955, bpm: 158, tonic: 4, scale: "mixolydian", swing: 0.18, wave: "v0.10",
      dna: { lead: "clean_twang_guitar", comp: "clean_twang_guitar", bass: "upright_slap_bass", gesture: "country_carter_glide", drums: "country_train_kit", room: "sun_slapback_tape" },
      chords: [[0,4,7],[0,4,7],[5,9,0],[7,11,2]] },

    // --- JAZZ (v0.11 WAVE 2 UPGRADE) ---
    { id: "ragtime", name: "Ragtime Parlor Piano (1912)", major: "Jazz", year: 1912, bpm: 108, tonic: 0, scale: "ionian", swing: 0.06, wave: "v0.10",
      dna: { lead: "upright_tack_piano", comp: "upright_tack_piano", bass: "stride_left_hand", gesture: "ragtime_stride", drums: "zero_kit_solo", room: "parlor_1910_horn" },
      chords: [[0,4,7],[9,1,4],[2,5,9],[7,11,2]] },
    { id: "bebop", name: "Bebop Quintet (1947)", major: "Jazz", year: 1947, bpm: 156, tonic: 10, scale: "bebop_dom", swing: 0.24, wave: "v0.11",
      dna: { lead: "brass_sax_lead", comp: "rhodes_electric_piano", bass: "upright_acoustic_bass", gesture: "jazz_bebop_walk", drums: "jazz_ride_brush_kit", room: "wood_hall_acoustic" },
      chords: [[2,5,9,0],[7,11,2,5],[0,4,7,11],[9,1,4,7]] },
    { id: "cool_jazz", name: "Cool Jazz Quartet (1959)", major: "Jazz", year: 1959, bpm: 112, tonic: 5, scale: "dorian", swing: 0.20, wave: "v0.11",
      dna: { lead: "muted_trumpet_cool", comp: "rhodes_electric_piano", bass: "upright_acoustic_bass", gesture: "rhodes_jazz_comp", drums: "jazz_ride_brush_kit", room: "wood_hall_acoustic" },
      chords: [[0,3,7,10],[5,9,0,3],[2,5,9,0],[7,11,2,5]] },
    { id: "soul_jazz", name: "Soul Jazz Organ Trio (1964)", major: "Jazz", year: 1964, bpm: 122, tonic: 0, scale: "blues_hex", swing: 0.22, wave: "v0.11",
      dna: { lead: "hammond_b3_organ", comp: "hammond_b3_organ", bass: "finger_electric_bass", gesture: "gospel_b3_swell", drums: "jazz_ride_brush_kit", room: "analog_tape_room" },
      chords: [[0,4,7,10],[5,9,0,3],[2,5,9,0],[7,11,2,5]] },

    // --- GOSPEL (v0.11 WAVE 2 UPGRADE) ---
    { id: "sanctified_gospel", name: "Sanctified Choir & B3 Gospel (1968)", major: "Gospel", year: 1968, bpm: 114, tonic: 5, scale: "gospel_oct", swing: 0.16, wave: "v0.11",
      dna: { lead: "hammond_b3_organ", comp: "choir_formant_pad", bass: "finger_electric_bass", gesture: "gospel_b3_swell", drums: "gospel_clap_kit", room: "wood_hall_acoustic" },
      chords: [[0,4,7],[5,9,0],[0,4,7],[7,11,2]] },
    { id: "urban_gospel", name: "Urban Contemporary Gospel (1996)", major: "Gospel", year: 1996, bpm: 102, tonic: 3, scale: "gospel_oct", swing: 0.14, wave: "v0.11",
      dna: { lead: "choir_formant_pad", comp: "rhodes_electric_piano", bass: "slap_funk_bass", gesture: "gospel_b3_swell", drums: "gospel_clap_kit", room: "clean_studio_master" },
      chords: [[0,4,7,11],[9,0,4,7],[2,5,9,0],[7,11,2,5]] },

    // --- SOUL / R&B (v0.11 WAVE 2 UPGRADE) ---
    { id: "motown_sound", name: "Motown Hitsville Soul (1965)", major: "Soul/R&B", year: 1965, bpm: 122, tonic: 0, scale: "ionian", swing: 0.12, wave: "v0.11",
      dna: { lead: "brass_sax_lead", comp: "rhodes_electric_piano", bass: "finger_electric_bass", gesture: "motown_pocket", drums: "motown_tamb_kit", room: "analog_tape_room" },
      chords: [[0,4,7],[5,9,0],[9,0,4],[7,11,2]] },
    { id: "neo_soul", name: "Neo-Soul Rhodes Pocket (1998)", major: "Soul/R&B", year: 1998, bpm: 88, tonic: 3, scale: "dorian", swing: 0.18, wave: "v0.11",
      dna: { lead: "rhodes_electric_piano", comp: "rhodes_electric_piano", bass: "finger_electric_bass", gesture: "rhodes_jazz_comp", drums: "hiphop_sp1200_kit", room: "analog_tape_room" },
      chords: [[0,3,7,10],[5,9,0,2],[8,0,3,7],[7,10,2,5]] },

    // --- FUNK (v0.11 WAVE 2 UPGRADE) ---
    { id: "p_funk", name: "P-Funk Clavinet & Slap (1974)", major: "Funk", year: 1974, bpm: 108, tonic: 4, scale: "dorian", swing: 0.14, wave: "v0.11",
      dna: { lead: "clavinet_autowah", comp: "brass_sax_lead", bass: "slap_funk_bass", gesture: "funk_16th_skank", drums: "funk_pocket_kit", room: "analog_tape_room" },
      chords: [[0,3,7,10],[5,9,0,2],[0,3,7,10],[10,2,5,9]] },

    // --- FOLK & BLUEGRASS (v0.10 WAVE 1) ---
    { id: "bluegrass", name: "Bluegrass Scruggs Banjo (1954)", major: "Folk", year: 1954, bpm: 154, tonic: 7, scale: "maj_pentatonic", swing: 0.10, wave: "v0.10",
      dna: { lead: "banjo_5string_mylar", comp: "acoustic_plucked_string", bass: "upright_slap_bass", gesture: "bluegrass_scruggs_roll", drums: "bluegrass_mandolin_chop", room: "wood_hall_acoustic" },
      chords: [[0,4,7],[0,4,7],[5,9,0],[7,11,2]] },
    { id: "appalachian_folk", name: "Appalachian Acoustic Folk (1938)", major: "Folk", year: 1938, bpm: 108, tonic: 2, scale: "maj_pentatonic", swing: 0.06, wave: "v0.10",
      dna: { lead: "acoustic_plucked_string", comp: "acoustic_plucked_string", bass: "upright_acoustic_bass", gesture: "travis_fingerpick", drums: "zero_kit_solo", room: "wood_hall_acoustic" },
      chords: [[0,4,7],[9,0,4],[5,9,0],[7,11,2]] },

    // --- COUNTRY (v0.10 WAVE 1) ---
    { id: "honky_tonk", name: "Honky-Tonk Pedal Steel (1955)", major: "Country", year: 1955, bpm: 118, tonic: 7, scale: "mixolydian", swing: 0.12, wave: "v0.10",
      dna: { lead: "pedal_steel_crying", comp: "clean_twang_guitar", bass: "upright_slap_bass", gesture: "country_carter_glide", drums: "country_train_kit", room: "sun_slapback_tape" },
      chords: [[0,4,7],[5,9,0],[7,11,2],[0,4,7]] },
    { id: "bakersfield_country", name: "Bakersfield Telecaster Twang (1962)", major: "Country", year: 1962, bpm: 132, tonic: 9, scale: "mixolydian", swing: 0.10, wave: "v0.10",
      dna: { lead: "clean_twang_guitar", comp: "pedal_steel_crying", bass: "pick_rock_bass", gesture: "country_carter_glide", drums: "country_train_kit", room: "sun_slapback_tape" },
      chords: [[0,4,7],[5,9,0],[0,4,7],[7,11,2]] },

    // --- BLUES (v0.10 WAVE 1) ---
    { id: "delta_blues", name: "Delta Resonator Slide Blues (1928)", major: "Blues", year: 1928, bpm: 92, tonic: 9, scale: "blues_hex", swing: 0.22, wave: "v0.10",
      dna: { lead: "resonator_biscuit_slide", comp: "acoustic_plucked_string", bass: "upright_acoustic_bass", gesture: "piedmont_thumb", drums: "zero_kit_solo", room: "parlor_1910_horn" },
      chords: [[0,4,7,10],[5,9,0,3],[0,4,7,10],[7,11,2,5]] },
    { id: "chicago_blues", name: "Chicago Electric Blues (1954)", major: "Blues", year: 1954, bpm: 108, tonic: 4, scale: "blues_hex", swing: 0.20, wave: "v0.10",
      dna: { lead: "harmonica_chicago_amp", comp: "electric_guitar_lead", bass: "upright_acoustic_bass", gesture: "boogie_8_to_bar", drums: "jazz_ride_brush_kit", room: "sun_slapback_tape" },
      chords: [[0,4,7,10],[5,9,0,3],[0,4,7,10],[7,11,2,5]] },

    // --- HIP HOP / RAP (v0.10 WAVE 1) ---
    { id: "boom_bap", name: "Boom-Bap SP-1200 (1988)", major: "Hip Hop/Rap", year: 1988, bpm: 92, tonic: 0, scale: "dorian", swing: 0.18, wave: "v0.10",
      dna: { lead: "sp1200_12bit_hit", comp: "rhodes_electric_piano", bass: "sub_808_booming", gesture: "hiphop_mpc_chop", drums: "hiphop_sp1200_kit", room: "hiphop_12bit_vinyl" },
      chords: [[0,3,7,10],[8,0,3,7],[5,8,0,3],[7,10,2,5]] },
    { id: "g_funk", name: "West Coast G-Funk (1992)", major: "Hip Hop/Rap", year: 1992, bpm: 94, tonic: 2, scale: "dorian", swing: 0.16, wave: "v0.10",
      dna: { lead: "gfunk_whistle_sine", comp: "clavinet_autowah", bass: "sub_808_booming", gesture: "gfunk_whistle", drums: "hiphop_sp1200_kit", room: "analog_tape_room" },
      chords: [[0,3,7,10],[5,9,0,2],[8,0,3,7],[7,10,2,5]] },
    { id: "ny_drill", name: "Brooklyn NY Drill (2018)", major: "Hip Hop/Rap", year: 2018, bpm: 142, tonic: 0, scale: "phrygian", swing: 0.04, wave: "v0.10",
      dna: { lead: "rhodes_electric_piano", comp: "sp1200_12bit_hit", bass: "drill_sliding_808", gesture: "drill_808_glide", drums: "trap_drill_ratchet_kit", room: "modern_sub_master" },
      chords: [[0,3,7],[1,5,8],[0,3,7],[10,2,5]] },

    // --- METAL, PUNK, POP, ELECTRONIC, REGIONAL ---
    { id: "thrash_metal", name: "Bay Area Thrash Metal (1986)", major: "Metal", year: 1986, bpm: 176, tonic: 4, scale: "phrygian", swing: 0.00, wave: "v0.12-pre",
      dna: { lead: "highgain_4x12_metal", comp: "highgain_4x12_metal", bass: "pick_rock_bass", gesture: "metal_gallop", drums: "double_kick_kit", room: "clean_studio_master" },
      chords: [[0,7],[1,8],[10,5],[8,3]] },
    { id: "punk_77", name: "1977 NYC Punk Rock (1977)", major: "Punk", year: 1977, bpm: 180, tonic: 5, scale: "aeolian", swing: 0.00, wave: "v0.12-pre",
      dna: { lead: "electric_guitar_lead", comp: "highgain_4x12_metal", bass: "pick_rock_bass", gesture: "garage_fuzz_dyad", drums: "studio_rock_kit", room: "garage_pre_cab_fuzz" },
      chords: [[0,7],[8,3],[10,5],[7,2]] },
    { id: "synthpop", name: "80s Neon Synthpop (1984)", major: "Pop", year: 1984, bpm: 124, tonic: 0, scale: "ionian", swing: 0.02, wave: "v0.13-pre",
      dna: { lead: "warm_analog_lead", comp: "rhodes_electric_piano", bass: "synth_arp_bass", gesture: "rock_riff_pocket", drums: "four_on_floor_kit", room: "clean_studio_master" },
      chords: [[0,4,7],[7,11,2],[9,0,4],[5,9,0]] },
    { id: "chicago_house", name: "Chicago House (1986)", major: "Dance/Electronic", year: 1986, bpm: 126, tonic: 9, scale: "dorian", swing: 0.05, wave: "v0.13-pre",
      dna: { lead: "rhodes_electric_piano", comp: "warm_analog_lead", bass: "synth_arp_bass", gesture: "funk_16th_skank", drums: "four_on_floor_kit", room: "modern_sub_master" },
      chords: [[0,3,7,10],[5,9,0,2],[8,0,3,7],[10,2,5,9]] },
    { id: "zydeco", name: "Louisiana Zydeco Two-Step (1958)", major: "Other Notable Genres", year: 1958, bpm: 134, tonic: 5, scale: "mixolydian", swing: 0.14, wave: "v0.10",
      dna: { lead: "accordion_reed_zydeco", comp: "clean_twang_guitar", bass: "finger_electric_bass", gesture: "bellows", drums: "washboard_roots_kit", room: "dance_hall" },
      chords: [[0,4,7],[5,9,0],[7,11,2],[0,4,7]] }
  ];

  function getStyleById(id) {
    return STYLE_CATALOG.find(s => s.id === id) || STYLE_CATALOG[0];
  }

  // ==========================================================================
  // 2. STAGE 1: NATURAL-LANGUAGE PROMPT PARSER -> VERSIONED MUSICSPEC v1.0
  // ==========================================================================
  function parsePromptToMusicSpec(promptText, fallbackState) {
    const text = String(promptText || "").trim();
    const low = text.toLowerCase();
    const spec = Object.assign({
      schema: "RockNRolla.MusicSpec.v1",
      instrumental: true,
      prompt: text,
      primaryStyleId: fallbackState.subgenre || "surf_rock",
      blendStyleId: "",
      blendRole: "rhythm",
      year: fallbackState.year || 1963,
      bpm: fallbackState.bpm || 148,
      key: "auto",
      mode: "auto",
      meter: "4/4",
      energyCurve: "arc",
      structure: "auto",
      stereoWidth: 1.0,
      targetLufs: -14.0
    });

    // 1. Detect Style keywords (supports "A + B" hybrid syntax!)
    const styleMatchers = [
      [/surf/, "surf_rock"], [/garage|fuzz/, "garage_punk_60s"], [/yacht/, "yacht_rock"],
      [/arena|classic rock/, "classic_arena_rock"], [/rockabilly/, "rockabilly"],
      [/ragtime|stride|parlor/, "ragtime"], [/bebop/, "bebop"], [/cool jazz/, "cool_jazz"],
      [/soul jazz/, "soul_jazz"], [/jazz/, "bebop"], [/gospel/, "sanctified_gospel"],
      [/motown/, "motown_sound"], [/neo.?soul/, "neo_soul"], [/soul|r&b/, "motown_sound"],
      [/funk|clavinet/, "p_funk"], [/bluegrass|banjo/, "bluegrass"], [/folk|appalachian/, "appalachian_folk"],
      [/honky|pedal steel|country/, "honky_tonk"], [/bakersfield/, "bakersfield_country"],
      [/delta/, "delta_blues"], [/chicago blues|blues/, "chicago_blues"],
      [/boom.?bap|sp.?1200/, "boom_bap"], [/g.?funk/, "g_funk"], [/drill|trap/, "ny_drill"],
      [/hip.?hop|rap/, "boom_bap"], [/metal|thrash/, "thrash_metal"], [/punk/, "punk_77"],
      [/synthpop|80s pop|pop/, "synthpop"], [/house|techno|electronic|dance/, "chicago_house"],
      [/zydeco|cajun|accordion/, "zydeco"]
    ];

    const matchedIds = [];
    for (const [rx, id] of styleMatchers) {
      if (rx.test(low) && !matchedIds.includes(id)) {
        matchedIds.push(id);
      }
    }
    if (matchedIds.length >= 1) {
      spec.primaryStyleId = matchedIds[0];
      const st = getStyleById(matchedIds[0]);
      spec.year = st.year;
      spec.bpm = st.bpm;
    }
    if (matchedIds.length >= 2) {
      spec.blendStyleId = matchedIds[1];
      if (/harmony|chord/.test(low)) spec.blendRole = "harmony";
      else if (/timbre|lead|guitar|synth|organ/.test(low)) spec.blendRole = "timbre";
      else spec.blendRole = "rhythm";
    }

    const canonical=promptGenre(text);
    if(canonical){
      spec.genreId=canonical;spec.genreDNA=true;
      if(canonical==='garage_rock')spec.bpm=137;
      if(canonical==='garage_rock_revival'){spec.bpm=152;spec.year=2003;}
    }
    // 2. Detect explicit BPM
    const bpmMatch = low.match(/(\d{2,3})\s*bpm/);
    if (bpmMatch) spec.bpm = clamp(parseInt(bpmMatch[1], 10), 60, 210);

    // 3. Detect explicit Year
    const yrMatch = low.match(/\b(18[7-9]\d|19\d\d|20[0-3]\d)\b/);
    if (yrMatch) spec.year = clamp(parseInt(yrMatch[1], 10), 1877, 2035);

    // 4. Detect Meter
    if (/\b3\/4\b|waltz/.test(low)) spec.meter = "3/4";
    else if (/\b6\/8\b|compound/.test(low)) spec.meter = "6/8";
    else if (/\b4\/4\b/.test(low)) spec.meter = "4/4";

    // 5. Detect Key & Mode
    const keyMatch = text.match(/\b([A-G][#b]?)\s*(major|minor|dorian|mixolydian|phrygian|blues)\b/i);
    if (keyMatch) {
      const kStr = keyMatch[1][0].toUpperCase() + (keyMatch[1][1] || "");
      if (NOTE_TO_PC[kStr] !== undefined) spec.key = String(NOTE_TO_PC[kStr]);
      const mStr = keyMatch[2].toLowerCase();
      if (mStr === "major") spec.mode = "ionian";
      else if (mStr === "minor") spec.mode = "aeolian";
      else if (mStr === "blues") spec.mode = "blues_hex";
      else spec.mode = mStr;
    }

    // 6. Detect Energy Curve
    if (/build.?up|crescendo/.test(low)) spec.energyCurve = "buildup";
    else if (/anthem|drop|explosive/.test(low)) spec.energyCurve = "anthem";
    else if (/steady|loop|hypnotic/.test(low)) spec.energyCurve = "steady";
    else if (/laid.?back|chill|soft|intimate/.test(low)) spec.energyCurve = "laidback";

    spec.tempoFeel=bpmMatch?'manual':/\b(slow|ballad)\b/.test(low)?'slow':
      /\bmid[- ]tempo\b/.test(low)?'mid':/\b(fast|upbeat)\b/.test(low)?'fast':'auto';
    return spec;
  }

  // ==========================================================================
  // 3. STAGE 2: METER-AWARE ARRANGEMENT PLANNER & SYMBOLIC SCORE GENERATOR
  // ==========================================================================
  const FORM_MAP = {
    full:          ["intro", "verse", "chorus", "verse", "chorus", "bridge", "chorus"],
    showcase:      ["intro", "verse", "chorus", "solo", "chorus", "outro"],
    "verse-chorus":["verse", "chorus", "verse", "chorus"],
    epic:          ["intro", "verse", "chorus", "bridge", "solo", "chorus", "outro"],
    simple:        ["verse"]
  };

  function getEighthsPerBar(meter) {
    if (meter === "3/4" || meter === "6/8") return 6;
    return 8; // 4/4
  }

  function resolveEffectiveDNA(spec) {
    const primary = getStyleById(spec.primaryStyleId);
    const blend = spec.blendStyleId ? getStyleById(spec.blendStyleId) : null;

    const effective = {
      primaryStyle: primary,
      blendStyle: blend,
      blendRole: spec.blendRole || "rhythm",
      lead: primary.dna.lead,
      comp: primary.dna.comp,
      bass: primary.dna.bass,
      gesture: primary.dna.gesture,
      drums: primary.dna.drums,
      room: primary.dna.room,
      scaleId: spec.mode && spec.mode !== "auto" ? spec.mode : primary.scale,
      ...surfSettings(spec),
      chords: primary.chords.map(c => c.slice()),
      swing: primary.swing
    };

    if (blend) {
      if (spec.blendRole === "rhythm") {
        effective.drums = blend.dna.drums;
        effective.bass = blend.dna.bass;
        effective.swing = blend.swing;
      } else if (spec.blendRole === "harmony") {
        if (spec.mode === "auto") effective.scaleId = blend.scale;
        effective.chords = blend.chords.map(c => c.slice());
        effective.comp = blend.dna.comp;
      } else if (spec.blendRole === "timbre") {
        effective.lead = blend.dna.lead;
        effective.room = blend.dna.room;
        effective.gesture = blend.dna.gesture;
      }
    }
    return effective;
  }

  function computeSectionEnergy(secKey, idx, total, curve) {
    const base = { intro: 0.62, verse: 0.78, chorus: 0.98, bridge: 0.72, solo: 1.0, outro: 0.60 }[secKey] || 0.80;
    const progress = total > 1 ? idx / (total - 1) : 0.5;
    if (curve === "buildup") return clamp(0.55 + progress * 0.45, 0.5, 1.0);
    if (curve === "steady") return 0.82;
    if (curve === "laidback") return clamp(base * 0.78, 0.48, 0.85);
    if (curve === "anthem") return secKey === "chorus" || secKey === "solo" ? 1.0 : base * 0.85;
    return base;
  }

  // Each role owns a recurring hook. Only answer bars draw on the section seed.
  function writeLead(key, dna, meter, tonic, chords, energy, master, sectionSeed, design) {
    const style = dna.primaryStyle.id, width = getEighthsPerBar(meter);
    const high = key === "solo" || key === "chorus";
    const role = key === "intro" || key === "outro" ? "hook" : key === "chorus" ? "hook" : key;
    const identity = [master,style,dna.gesture,meter].join("/");
    const shape = mulberry32(hashStr(identity + "/shape"));
    const hook = mulberry32(hashStr(identity + "/" + role));
    const answer = mulberry32(hashStr(identity + "/reply/" + sectionSeed));
    const pick = (r,a) => a[Math.floor(r()*a.length)];
    const driving = /punk_77|thrash|bluegrass|bebop|surf_rock/.test(style);
    const sync = /funk|bop|jazz|soul|motown|house|boom_bap|ragtime/.test(style);
    const sparse = /folk|delta|cool_jazz|drill|honky/.test(style);
    const density = design.density + (shape()-.5)*.36
      + (key==="solo" ? .15 : key==="verse" ? -.08 : 0);
    const range = dna.leadRegister??(dna.lowStrings && !high ? [40,60] : dna.lead==="gfunk_whistle_sine" ? [72,85] : high ? [58,78] : [53,73]);
    const center = design.shift + Math.round((range[0]+range[1])/2)+pick(shape,[-3,-1,0,2,3]);
    const scale = (SCALES[dna.scaleId] || SCALES.mixolydian).degrees;
    const tones = [];
    for(let m=range[0];m<=range[1];m++)
      if(scale.includes(pc(m-tonic))) tones.push(m);
    const beat = meter==="6/8" ? 3 : 2;
    // Relative semitone targets. Rests and pickups vary independently of contour.
    const figures=design.palette;
    const recurring=key==="chorus"||key==="intro"||design.riff;
    let first=true;
    function phrase(r,ending) {
      const pattern=first&&recurring?figures[0]:pick(r,figures);
      first=false;
      const offset=pick(r,[-3,0,0,2,4]);
      const starts=[];
      for(let t=0;t<width;t++){
        const chance=t===0 ? (sync ? .56:.83) : density+(t%beat===0 ? .10:design.offbeat-.06);
        if(r()<chance) starts.push(t);
      }
      if(starts.length<2) starts.splice(0,starts.length,0,beat);
      if(ending) {
        const land=width-pick(r,[2,beat,beat+1]);
        starts.splice(0,starts.length,...starts.filter(t=>t<land),land);
      } else if((sync || key==="solo") && r()<.17+.54*design.details) {
        const i=Math.floor(r()*(starts.length-1));
        starts.splice(i+1,0,starts[i]+.5);
      }
      return starts.map((s,i)=>{
        const span=(starts[i+1]??width)-s;
        const d=ending && i===starts.length-1 ? span :
          span>1 && r()<.44 ? pick(r,[.75,1]) : span;
        return {s,d,target:center+offset+pattern[i%pattern.length],accent:s%beat===0};
      });
    }
    const a=phrase(hook,false), b=phrase(hook,false);
    const reply=phrase(answer,false), end=phrase(answer,true);
    const form=pick(hook,[[a,b,a,end],[a,a,reply,end],[a,reply,b,end]]);
    if(key==="solo"){
      form[2]=phrase(answer,false);
      if(design.solo || design.details>.65){
        for(let bar=0;bar<3;bar++){
          const notes=form[bar].slice(), i=notes.findIndex(n=>n.d>=1);
          if(i<0)continue;
          const src=notes[i];
          notes.splice(i,1,{...src,d:.5},{...src,s:src.s+.5,d:src.d-.5,target:src.target+(bar%2?-3:3),accent:false});
          form[bar]=notes;
        }
      }
    }else if(recurring && (design.hook||hook()<design.reuse))form[2]=a;
    if(design.riff&&key==='verse')form[1]=a;
    const out=[];
    for(let bar=0;bar<chords.length;bar++){
      const cells=form[bar], chord=chords[bar%chords.length];
      const anchor=[];
      for(let pitch=range[0];pitch<=range[1];pitch++)
        if(chord.includes(pc(pitch)))anchor.push(pitch);
      let pool=anchor;
      if(!pool.length) pool=tones;
      for(let i=0;i<cells.length;i++){
        const c=cells[i], last=out.at(-1), final=bar===3 && i===cells.length-1;
        const candidates=final||!i||c.accent&&design.writing>.82 ? pool : tones;
        const goal=final ? chord[0] : null;
        function cost(m){
          const jump=last ? Math.abs(last.midi-m) : 0;
          const repeat=last && last.midi===m && out.at(-2)?.midi===m;
          return Math.abs(m-c.target) + .45*Math.max(0,jump-4) + 4*Math.max(0,jump-7)
            + (repeat?5:0) + (c.accent && !chord.includes(pc(m))?1.4:0)
            - (goal===pc(m)?5:0);
        }
        const midi=candidates.reduce((x,y)=>cost(x)<=cost(y)?x:y);
        const step8=bar*width+c.s, sustained=c.d>=2;
        const joined=last && last.step8+last.duration8===step8;
        out.push({step8,duration8:c.d,midi,prevMidi:last?.midi??midi,
          legato:!!joined && i>0 && Math.abs(last.midi-midi)<=2,
          sustained,velocity:+((.232+(c.accent ? .056:0)+(sustained ? .035:0))*(.78+energy*.25)).toFixed(3)});
      }
    }
    return out;
  }

  function planFor(spec,dna,master){
    return architecture(spec,dna,master,label=>mulberry32(hashStr(label))(),FORM_MAP[spec.structure]||FORM_MAP.full);
  }

  function composeSymbolicSection(key,index,count,spec,dna,tonic,seed,master=seed,plans=planFor(spec,dna,master)){
    const plan=plans[index], width=getEighthsPerBar(spec.meter);
    const chartScale=surfScale(dna,SCALES,key);
    const {chords,chordNames}=chartFor(plan,tonic,chartScale);
    const next=plans[index+1];
    const energy=computeSectionEnergy(key,index,count,spec.energyCurve);
    const backing=arrange(plan,chords,energy,dna,spec.meter,mulberry32(hashStr(seed+'/kit/'+plan.groove)),next?chartFor(next,tonic,surfScale(dna,SCALES,next.key)).chords[0][0]:null);
    const leadEvents=[];
    const identity=master+'/'+(spec.melodyVariation||0);
    const design=leadDesign(spec,dna.primaryStyle.id,master);
    const ability=clamp((spec.performance??75)/100,0,1);
    for(let start=0;start<plan.bars;start+=4){
      const slice=chords.slice(start,start+4);
      const phrase=writeLead(key,dna.surfChart?{...dna,scaleId:sectionMode(dna,key)}:dna,spec.meter,tonic,slice,energy,
        key==='solo'?identity+'/'+start:identity,hashStr(seed+'/'+start),design);
      const accent=mulberry32(hashStr(seed+'/touch/'+start));
      for(const event of phrase){
        const bar=start+Math.floor(event.step8/width);
        if(plan.final&&bar===plan.bars-1)continue;
        if(plan.texture==='breakdown'&&bar===0)continue;
        if(plan.texture==='build'&&bar===0)continue;
        const touch=1+(accent()-.5)*(1-ability)*.38*(bar%4===0?0:1);
        leadEvents.push({...event,velocity:+(event.velocity*touch).toFixed(4),step8:event.step8+start*width});
      }
    }
    if(plan.final){
      const prev=leadEvents.at(-1)?.midi??64;
      const midi=nearestMidiWithPc(prev,tonic,dna.lowStrings?40:dna.lead==='gfunk_whistle_sine'?72:54,dna.lowStrings?60:dna.lead==='gfunk_whistle_sine'?85:78);
      leadEvents.push({step8:(plan.bars-1)*width,duration8:width-.5,midi,prevMidi:prev,legato:false,sustained:true,velocity:.32});
    }
    return {key,index,seed,name:key[0].toUpperCase()+key.slice(1),bars:plan.bars,eighthsPerBar:width,gridEighths:plan.bars*width,
      energy:+energy.toFixed(2),chords,chordNames,texture:plan.texture,groove:plan.groove,feel:plan.feel,leadEvents,...backing};
  }

  function finalizeBand(song) {
    const result=performBand(song,SCALES);
    if(result.effDNA.surfHarmony)for(const sec of result.sections)fitSection(sec,result.effDNA,result.tonic,SCALES);
    if(!result.study)for(const sec of result.sections){
      if(result.spec.blueprintVersion>=24)playEntrance(sec,result.spec,result.seed);
      phraseByTempo(sec,result.spec);
    }
    return result;
  }

  function composeFullSong(spec, masterSeed) {
    if(spec.blueprintVersion==null && (spec.tempoFeel||!spec.schema&&spec.soundMode!=='base'))
      spec={...spec,blueprintVersion:24,seed64:String(masterSeed)};
    // A bare Surf API request with a BPM selects its matching rhythm.
    // Complete older MusicSpec documents keep their saved arrangement.
    const bareSurf=spec.primaryStyleId==='surf_rock' && !spec.schema && !(spec.blueprintVersion<=23);
    if(spec.tempoFeel || spec.soundMode!=='base' && (spec.bpm==null||bareSurf)){
      const style=getStyleById(spec.primaryStyleId);
      const feel=spec.tempoFeel??(spec.bpm==null?'auto':'manual');
      spec={...spec,...tempoChoice(style.id,{...workshopTempo(style),archived:spec.blueprintVersion<=23},masterSeed,feel,spec.bpm)};
    }
    spec={...spec,structure:spec.structure||'auto',meter:spec.meter||'4/4',bpm:clamp(Number(spec.bpm)||surfSettings(spec)?.tempo||getStyleById(spec.primaryStyleId).bpm,60,210)};
    for(const field of ['harmonyVariation','grooveVariation','melodyVariation'])spec[field]=Number(spec[field])>>>0;
    masterSeed=masterSeed>>>0;
    const effDNA = resolveEffectiveDNA(spec);
    const tonic = (spec.key != null && spec.key !== "auto") ? pc(parseInt(spec.key, 10)) : spec.blueprintVersion>=24?autoKey(spec,spec.seed64??masterSeed):(effDNA.defaultKey??effDNA.primaryStyle.tonic);
    const special=study(spec,masterSeed,effDNA,tonic,hashStr,mulberry32);
    if(special){
      const {sections,key,kind}=special;
      const totalBars=sections.reduce((n,s)=>n+s.bars,0);
      return finalizeBand({version:scoreVersion(spec),seed:masterSeed,spec:JSON.parse(JSON.stringify(spec)),effDNA,tonic:key,bpm:spec.bpm,meter:spec.meter,study:kind,totalBars,totalEighths:totalBars*8,durationSec:sections[0].tempo19?sections.reduce((sum,s)=>sum+s.bars*240/s.tempo19,0):totalBars*240/spec.bpm,sections});
    }
    const plans=planFor(spec,effDNA,masterSeed).map(p=>spec.blueprintVersion>=24?openPlan(p):p);
    const formKeys=plans.map(p=>p.key);
    const sections = formKeys.map((secKey, idx) => {
      const secSeed = spec.sectionSeeds?.[idx] ?? hashStr(`${masterSeed}::sec::${idx}::${secKey}`);
      return composeSymbolicSection(secKey, idx, formKeys.length, spec, effDNA, tonic, secSeed, masterSeed,plans);
    });

    const beatSec = 60 / clamp(spec.bpm, 60, 210);
    const eighthSec = beatSec * 0.5;
    let totalEighths = 0;
    sections.forEach(s => { totalEighths += s.gridEighths; });

    return finalizeBand({
      version: scoreVersion(spec),
      seed: masterSeed >>> 0,
      spec: JSON.parse(JSON.stringify(spec)),
      effDNA,
      tonic,
      bpm: spec.bpm,
      meter: spec.meter,
      totalBars: sections.reduce((a, s) => a + s.bars, 0),
      totalEighths,
      durationSec: Number((totalEighths * eighthSec).toFixed(3)),
      sections
    });
  }

  function regenerateSingleSection(song, secIndex) {
    if (!song || !song.sections || !song.sections[secIndex]) return song;
    const oldSec = song.sections[secIndex];
    const newSeed = (oldSec.seed + 0x9E3779B9) >>> 0;
    if(song.study){
      const sectionSeeds=song.sections.map(s=>s.seed);sectionSeeds[secIndex]=newSeed;
      Object.assign(song,composeFullSong({...song.spec,sectionSeeds},song.seed));return song;
    }
    const sections=song.sections.slice();
    sections[secIndex] = composeSymbolicSection(
      oldSec.key, secIndex, song.sections.length, song.spec, song.effDNA, song.tonic, newSeed, song.seed
    );
    // Other sections are already performed. Recreate only the edited take in context.
    const scratch={...song,sections:sections.map((s,i)=>i===secIndex?s:{...s,leadEvents:[],compEvents:[],bassEvents:[],drumEvents:[]})};
    song.sections[secIndex]=finalizeBand(scratch).sections[secIndex];
    song.spec.sectionSeeds=song.sections.map(s=>s.seed);
    return song;
  }

export {
  hashStr,
  mulberry32,
  clamp,
  midiToFreq,
  PC_NAMES,
  SCALES,
  MAJOR_GENRES,
  STYLE_CATALOG,
  getStyleById,
  parsePromptToMusicSpec,
  resolveEffectiveDNA,
  composeSymbolicSection,
  composeFullSong,
  regenerateSingleSection
};
