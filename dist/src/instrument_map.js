// Rock N Rolla Song Workshop v0.12.0 — Data-Driven GM / GeneralUser GS Mapping Table
// Independent of UI and composer. Validates every resolved patch against the loaded SF2 preset list.

export const MAPPING_VERSION = "0.19.0-gm-gs";

export const MELODIC_INSTRUMENT_MAP = Object.freeze({
  twelve_guitar: {bankMSB:8,bankLSB:0,program:25,cc7:100,expectedName:"12-String Guitar",approximationNote:"GeneralUser GS 12-String Guitar"},
  clean2_guitar: {bankMSB:12,bankLSB:0,program:27,cc7:103,expectedName:"Clean Guitar 2",approximationNote:"GeneralUser GS Clean Guitar 2"},
  chorus_guitar: {bankMSB:8,bankLSB:0,program:27,cc7:101,expectedName:"Chorused Clean Gt.",approximationNote:"GeneralUser GS Chorused Clean Gt."},
  funk_guitar: {bankMSB:8,bankLSB:0,program:28,cc7:104,expectedName:"Funk Guitar",approximationNote:"GeneralUser GS Funk Guitar"},
  trumpet: {bankMSB:0,bankLSB:0,program:56,cc7:102,expectedName:"Trumpet",approximationNote:"GeneralUser GS Trumpet"},
  trumpet2: {bankMSB:1,bankLSB:0,program:56,cc7:102,expectedName:"Trumpet 2",approximationNote:"GeneralUser GS Trumpet 2"},
  trombone: {bankMSB:0,bankLSB:0,program:57,cc7:102,expectedName:"Trombone",approximationNote:"GeneralUser GS Trombone"},
  solo_horn: {bankMSB:1,bankLSB:0,program:60,cc7:105,expectedName:"Solo French Horn",approximationNote:"GeneralUser GS Solo French Horn"},
  brass_section: {bankMSB:0,bankLSB:0,program:61,cc7:98,expectedName:"Brass Section",approximationNote:"GeneralUser GS Brass Section"},
  soprano_sax: {bankMSB:0,bankLSB:0,program:64,cc7:106,expectedName:"Soprano Sax",approximationNote:"GeneralUser GS Soprano Sax"},
  alto_sax: {bankMSB:0,bankLSB:0,program:65,cc7:104,expectedName:"Alto Sax",approximationNote:"GeneralUser GS Alto Sax"},
  bari_sax: {bankMSB:0,bankLSB:0,program:67,cc7:103,expectedName:"Baritone Sax",approximationNote:"GeneralUser GS Baritone Sax"},
  clarinet: {bankMSB:0,bankLSB:0,program:71,cc7:108,expectedName:"Clarinet",approximationNote:"GeneralUser GS Clarinet"},
  flute: {bankMSB:0,bankLSB:0,program:73,cc7:109,expectedName:"Flute",approximationNote:"GeneralUser GS Flute"},
  oboe: {bankMSB:0,bankLSB:0,program:68,cc7:104,expectedName:"Oboe",approximationNote:"GeneralUser GS Oboe"},
  hollow_guitar: {bankMSB:0,bankLSB:0,program:26,cc7:102,expectedName:"Jazz guitar",approximationNote:"Hollow body"},
  nylon: {bankMSB:0,bankLSB:0,program:24,cc7:102,expectedName:"nylon",approximationNote:"Workshop instrument override"},
  muted: {bankMSB:0,bankLSB:0,program:28,cc7:102,expectedName:"muted",approximationNote:"Workshop instrument override"},
  grand: {bankMSB:0,bankLSB:0,program:0,cc7:102,expectedName:"grand",approximationNote:"Workshop instrument override"},
  fm: {bankMSB:0,bankLSB:0,program:5,cc7:102,expectedName:"fm",approximationNote:"Workshop instrument override"},
  pad: {bankMSB:0,bankLSB:0,program:89,cc7:102,expectedName:"pad",approximationNote:"Workshop instrument override"},
  accordion_reed_zydeco:   { bankMSB: 0, bankLSB: 0, program: 21, cc7: 102, expectedName: "Accordion",           approximationNote: "GM Accordion approximation for zydeco button accordion" },
  acoustic_plucked_string: { bankMSB: 0, bankLSB: 0, program: 25, cc7: 102, expectedName: "Steel Guitar",        approximationNote: "GM Steel-String Acoustic Guitar" },
  banjo_5string_mylar:     { bankMSB: 0, bankLSB: 0, program: 105, cc7: 104, expectedName: "Banjo",              approximationNote: "GM Banjo with Scruggs roll articulation in shared timeline" },
  brass_sax_lead:          { bankMSB: 0, bankLSB: 0, program: 66, cc7: 104, expectedName: "Tenor Sax",           approximationNote: "GM Tenor Saxophone" },
  voice_oohs: {bankMSB:0,bankLSB:0,program:53,cc7:110,expectedName:"Voice Oohs",approximationNote:"Doo-wop backing trio through the ribbon filter"},
  choir_formant_pad:       { bankMSB: 0, bankLSB: 0, program: 48, cc7: 88,  expectedName: "Fast Strings",        approximationNote: "Intentional strings substitution (GM 48) to avoid vocal patches for instrumental material" },
  clavinet_autowah:        { bankMSB: 0, bankLSB: 0, program: 7,  cc7: 102, expectedName: "Clavinet",            approximationNote: "GM Clavinet approximation (without envelope auto-wah filter)" },
  clean_twang_guitar:      { bankMSB: 0, bankLSB: 0, program: 27, cc7: 104, expectedName: "Clean Guitar",        approximationNote: "GM Clean Electric Guitar" },
  drill_sliding_808:       { bankMSB: 0, bankLSB: 0, program: 38, cc7: 108, expectedName: "Synth Bass 1",        approximationNote: "GM Synth Bass 1 approximation for sliding 808 sub-bass (with bounded pitch-bend glides)" },
  electric_guitar_lead:    { bankMSB: 0, bankLSB: 0, program: 29, cc7: 106, expectedName: "Overdrive Guitar",    approximationNote: "GM Overdrive Guitar" },
  fender_jaguar_spring:    { bankMSB: 0, bankLSB: 0, program: 27, cc7: 104, expectedName: "Clean Guitar",        approximationNote: "GM Clean Guitar paired with surf_spring_tank room DSP and double-pick timeline" },
  finger_electric_bass:    { bankMSB: 0, bankLSB: 0, program: 33, cc7: 106, expectedName: "Finger Bass",         approximationNote: "GM Electric Bass (finger)" },
  fuzz_garage_bass:        { bankMSB: 0, bankLSB: 0, program: 34, cc7: 106, expectedName: "Pick Bass",           approximationNote: "GM Pick Bass approximation for fuzz garage bass" },
  germanium_fuzz_guitar:   { bankMSB: 0, bankLSB: 0, program: 30, cc7: 104, expectedName: "Distortion Guitar",   approximationNote: "GM Distortion Guitar approximation for vintage germanium fuzz" },
  gfunk_whistle_sine:      { bankMSB: 0, bankLSB: 0, program: 80, cc7: 96,  expectedName: "Square Lead",         approximationNote: "GM Square Lead approximation for G-Funk high whistle synth" },
  hammond_b3_organ:        { bankMSB: 0, bankLSB: 0, program: 16, cc7: 98,  expectedName: "Tonewheel Organ",     approximationNote: "GM Drawbar/Tonewheel Organ" },
  harmonica_chicago_amp:   { bankMSB: 0, bankLSB: 0, program: 22, cc7: 102, expectedName: "Harmonica",           approximationNote: "GM Harmonica approximation for amplified Chicago harp" },
  highgain_4x12_metal:     { bankMSB: 0, bankLSB: 0, program: 30, cc7: 104, expectedName: "Distortion Guitar",   approximationNote: "GM Distortion Guitar approximation for high-gain 4x12 stack" },
  muted_trumpet_cool:      { bankMSB: 0, bankLSB: 0, program: 59, cc7: 102, expectedName: "Muted Trumpet",       approximationNote: "GM Muted Trumpet" },
  pedal_steel_crying:      { bankMSB: 0, bankLSB: 0, program: 26, cc7: 102, expectedName: "Jazz Guitar",         approximationNote: "GM Jazz Guitar with bounded pitch-bend cry glides approximating pedal steel" },
  pick_rock_bass:          { bankMSB: 0, bankLSB: 0, program: 34, cc7: 106, expectedName: "Pick Bass",           approximationNote: "GM Electric Bass (pick)" },
  resonator_biscuit_slide: { bankMSB: 0, bankLSB: 0, program: 25, cc7: 104, expectedName: "Steel Guitar",        approximationNote: "GM Steel Guitar with bounded pitch-bend slide glides approximating resonator" },
  rhodes_electric_piano:   { bankMSB: 0, bankLSB: 0, program: 4,  cc7: 98,  expectedName: "Tine Electric Piano", approximationNote: "GM Electric Piano 1 (Rhodes)" },
  slap_funk_bass:          { bankMSB: 0, bankLSB: 0, program: 36, cc7: 106, expectedName: "Slap Bass 1",         approximationNote: "GM Slap Bass 1" },
  sp1200_12bit_hit:        { bankMSB: 0, bankLSB: 0, program: 81, cc7: 96,  expectedName: "Saw Lead",            approximationNote: "GM Saw Lead paired with hiphop_12bit_vinyl room DSP for SP-1200 crunch approximation" },
  stride_left_hand:        { bankMSB: 0, bankLSB: 0, program: 3,  cc7: 94,  expectedName: "Honky-Tonk Piano",    approximationNote: "GM Honky-Tonk Piano for stride left-hand comping" },
  sub_808_booming:         { bankMSB: 0, bankLSB: 0, program: 38, cc7: 108, expectedName: "Synth Bass 1",        approximationNote: "GM Synth Bass 1 approximation for booming 808 sub-bass" },
  synth_arp_bass:          { bankMSB: 0, bankLSB: 0, program: 39, cc7: 104, expectedName: "Synth Bass 2",        approximationNote: "GM Synth Bass 2" },
  upright_acoustic_bass:   { bankMSB: 0, bankLSB: 0, program: 32, cc7: 106, expectedName: "Acoustic Bass",       approximationNote: "GM Acoustic Upright Bass" },
  upright_slap_bass:       { bankMSB: 0, bankLSB: 0, program: 32, cc7: 106, expectedName: "Acoustic Bass",       approximationNote: "GM Acoustic Bass approximation for rockabilly/country upright slap bass" },
  upright_tack_piano:      { bankMSB: 0, bankLSB: 0, program: 3,  cc7: 102, expectedName: "Honky-Tonk Piano",    approximationNote: "GM Honky-Tonk Piano for parlor tack piano" },
  vox_combo_organ:         { bankMSB: 0, bankLSB: 0, program: 18, cc7: 96,  expectedName: "Rock Organ",          approximationNote: "GM Rock Organ approximation for vintage Vox Continental combo organ" },
  warm_analog_lead:        { bankMSB: 0, bankLSB: 0, program: 81, cc7: 98,  expectedName: "Saw Lead",            approximationNote: "GM Saw Lead approximation for warm analog synth lead" }
});

export const DRUM_KIT_MAP = Object.freeze({
  // Silent solo kit
  zero_kit_solo:          { silent: true,  family: "Silent",     bankMSB: 0, bankLSB: 0, program: null, cc7: 0,   expectedName: null,         approximationNote: "Solo instrumental kit — all-zero aligned drum stem with zero percussion events" },
  // Standard family -> GeneralUser GS Standard 1 (GM/GS drum program 0)
  surf_tom_ride:          { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  garage_tambourine:      { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  country_train_kit:      { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 100, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  funk_pocket_kit:        { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 104, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  gospel_clap_kit:        { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  motown_tamb_kit:        { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 102, expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  washboard_roots_kit:    { silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 98,  expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit" },
  bluegrass_mandolin_chop:{ silent: false, family: "Standard",   bankMSB: 0, bankLSB: 0, program: 0,    cc7: 98,  expectedName: "Standard 1", approximationNote: "Mapped to verified GeneralUser GS Standard 1 drum kit (percussive rhythm proxy)" },
  // Rock / Power family -> GeneralUser GS Power (GM/GS drum program 16)
  studio_rock_kit:        { silent: false, family: "Rock/Power", bankMSB: 0, bankLSB: 0, program: 16,   cc7: 104, expectedName: "Power",      approximationNote: "Mapped to verified GeneralUser GS Power drum kit (prog 16)" },
  double_kick_kit:        { silent: false, family: "Rock/Power", bankMSB: 0, bankLSB: 0, program: 16,   cc7: 106, expectedName: "Power",      approximationNote: "Mapped to verified GeneralUser GS Power drum kit (prog 16)" },
  // Jazz / Brush family -> GeneralUser GS Brush (GM/GS drum program 40)
  jazz_ride_brush_kit:    { silent: false, family: "Jazz/Brush", bankMSB: 0, bankLSB: 0, program: 40,   cc7: 98,  expectedName: "Brush",      approximationNote: "Mapped to verified GeneralUser GS Brush drum kit (prog 40)" },
  // Electronic family -> GeneralUser GS Electronic (24) & 808/909 (25)
  four_on_floor_kit:      { silent: false, family: "Electronic", bankMSB: 0, bankLSB: 0, program: 24,   cc7: 104, expectedName: "Electronic", approximationNote: "Mapped to verified GeneralUser GS Electronic drum kit (prog 24)" },
  hiphop_sp1200_kit:      { silent: false, family: "Electronic", bankMSB: 0, bankLSB: 0, program: 25,   cc7: 106, expectedName: "808/909",    approximationNote: "Mapped to verified GeneralUser GS 808/909 drum kit (prog 25)" },
  trap_drill_ratchet_kit: { silent: false, family: "Electronic", bankMSB: 0, bankLSB: 0, program: 25,   cc7: 106, expectedName: "808/909",    approximationNote: "Mapped to verified GeneralUser GS 808/909 drum kit (prog 25)" }
});

export const DRUM_HIT_MAP = Object.freeze({
  claves:75,conga_high:63,conga_low:64,guiro_short:73,guiro_long:74,cabasa:69,maracas:70,clack:76,
  brush_swish:40, cowbell:56, conga_mute:62, hihat_open:46,
  kick: 36,
  snare: 38,
  hihat_closed: 42,
  ride: 51,
  crash: 49,
  rim: 37,
  clap: 39,
  floortom: 41,
  lowtom: 45,
  midtom: 47,
  hightom: 50,
  tambourine: 54,
  ride_bell: 53,
  pedal_hat: 44
});

// Patch-specific balance against quiet muted brass, tonewheel and harmonica.
export const STYLE_PROGRAM_OVERRIDES = Object.freeze({
  cool_jazz: { chords: { cc7: 75 } },
  soul_jazz: { chords: { cc7: 90 } },
  chicago_blues: { chords: { cc7: 94 } }
});

function findPresetInBank(presets, { bankMSB, bankLSB, program, isDrum }) {
  if (!Array.isArray(presets) || presets.length === 0) return null;
  if (isDrum) {
    return (
      presets.find(p => p.isGMGSDrum && p.program === program && p.bankMSB === bankMSB && p.bankLSB === bankLSB) ||
      presets.find(p => p.isGMGSDrum && p.program === program) ||
      presets.find(p => p.bankMSB === 120 && p.program === program) ||
      null
    );
  }
  return (
    presets.find(p => !p.isGMGSDrum && p.bankMSB === bankMSB && p.bankLSB === bankLSB && p.program === program) ||
    null
  );
}

export function resolveMelodicInstrument(instId, role, availablePresets, styleId) {
  const diagnostics = [];
  const base = MELODIC_INSTRUMENT_MAP[instId];
  if (!base) {
    diagnostics.push({
      severity: "error",
      code: "UNKNOWN_MELODIC_ID",
      role,
      instrumentId: instId,
      message: `Unknown melodic instrument ID "${instId}" for ${role} track (no silent piano fallback).`
    });
    return {
      resolved: false,
      instrumentId: instId,
      role,
      bankMSB: null,
      bankLSB: null,
      program: null,
      cc7: 0,
      presetName: null,
      approximationNote: null,
      diagnostics
    };
  }

  let entry = { ...base };
  const override = styleId && STYLE_PROGRAM_OVERRIDES[styleId] && STYLE_PROGRAM_OVERRIDES[styleId][role];
  if (override) {
    entry = { ...entry, ...override };
  }

  let verifiedName = entry.expectedName;
  if (Array.isArray(availablePresets) && availablePresets.length > 0) {
    const match = findPresetInBank(availablePresets, {
      bankMSB: entry.bankMSB,
      bankLSB: entry.bankLSB,
      program: entry.program,
      isDrum: false
    });
    if (!match) {
      diagnostics.push({
        severity: "error",
        code: "MISSING_SF2_PRESET",
        role,
        instrumentId: instId,
        bankMSB: entry.bankMSB,
        bankLSB: entry.bankLSB,
        program: entry.program,
        message: `SF2 bank does not contain melodic preset bank ${entry.bankMSB}:${entry.bankLSB} program ${entry.program} for "${instId}".`
      });
      return {
        resolved: false,
        instrumentId: instId,
        role,
        bankMSB: entry.bankMSB,
        bankLSB: entry.bankLSB,
        program: entry.program,
        cc7: 0,
        presetName: null,
        approximationNote: entry.approximationNote,
        diagnostics
      };
    }
    verifiedName = match.name;
  }

  // Keep the native patch balance. Chord density is handled once in performance.js.
  const cc7 = entry.cc7;

  return {
    resolved: true,
    instrumentId: instId,
    role,
    bankMSB: entry.bankMSB,
    bankLSB: entry.bankLSB,
    program: entry.program,
    cc7,
    presetName: verifiedName,
    approximationNote: entry.approximationNote,
    diagnostics
  };
}

export function resolveDrumKit(kitId, availablePresets) {
  const diagnostics = [];
  const base = DRUM_KIT_MAP[kitId];
  if (!base) {
    diagnostics.push({
      severity: "error",
      code: "UNKNOWN_DRUM_KIT_ID",
      role: "drums",
      instrumentId: kitId,
      message: `Unknown drum kit ID "${kitId}" (no silent fallback).`
    });
    return {
      resolved: false,
      silent: true,
      instrumentId: kitId,
      role: "drums",
      family: "Unknown",
      bankMSB: null,
      bankLSB: null,
      program: null,
      cc7: 0,
      presetName: null,
      approximationNote: null,
      diagnostics
    };
  }

  if (base.silent) {
    return {
      resolved: true,
      silent: true,
      instrumentId: kitId,
      role: "drums",
      family: base.family,
      bankMSB: null,
      bankLSB: null,
      program: null,
      cc7: 0,
      presetName: "SILENT (zero_kit_solo)",
      approximationNote: base.approximationNote,
      diagnostics
    };
  }

  let verifiedName = base.expectedName;
  let actualProgram = base.program;
  let approximationNote = base.approximationNote;

  if (Array.isArray(availablePresets) && availablePresets.length > 0) {
    let match = findPresetInBank(availablePresets, {
      bankMSB: base.bankMSB,
      bankLSB: base.bankLSB,
      program: base.program,
      isDrum: true
    });
    if (!match && base.program !== 0) {
      // Explicit fallback to verified Standard kit in same bank, with diagnostic approximation report
      const std = findPresetInBank(availablePresets, { bankMSB: 0, bankLSB: 0, program: 0, isDrum: true });
      if (std) {
        match = std;
        actualProgram = 0;
        approximationNote = `Specialty drum kit program ${base.program} absent in SF2; explicitly mapped to verified Standard kit (${std.name}).`;
        diagnostics.push({
          severity: "warning",
          code: "DRUM_KIT_STANDARD_APPROXIMATION",
          role: "drums",
          instrumentId: kitId,
          message: approximationNote
        });
      }
    }
    if (!match) {
      diagnostics.push({
        severity: "error",
        code: "MISSING_SF2_DRUM_PRESET",
        role: "drums",
        instrumentId: kitId,
        program: base.program,
        message: `SF2 bank does not contain drum kit program ${base.program} (nor Standard kit 0) for "${kitId}".`
      });
      return {
        resolved: false,
        silent: true,
        instrumentId: kitId,
        role: "drums",
        family: base.family,
        bankMSB: base.bankMSB,
        bankLSB: base.bankLSB,
        program: base.program,
        cc7: 0,
        presetName: null,
        approximationNote,
        diagnostics
      };
    }
    verifiedName = match.name;
  }

  return {
    resolved: true,
    silent: false,
    instrumentId: kitId,
    role: "drums",
    family: base.family,
    bankMSB: base.bankMSB,
    bankLSB: base.bankLSB,
    program: actualProgram,
    cc7: base.cc7,
    presetName: verifiedName,
    approximationNote,
    diagnostics
  };
}

export function resolveSongInstruments(effDNA, availablePresets) {
  const styleId = effDNA?.primaryStyle?.id || null;
  const lead = resolveMelodicInstrument(effDNA.lead, "lead", availablePresets, styleId);
  const chords = resolveMelodicInstrument(effDNA.comp, "chords", availablePresets, styleId);
  const bass = resolveMelodicInstrument(effDNA.bass, "bass", availablePresets, styleId);
  const drums = resolveDrumKit(effDNA.drums, availablePresets);

  const diagnostics = [
    ...lead.diagnostics,
    ...chords.diagnostics,
    ...bass.diagnostics,
    ...drums.diagnostics
  ];

  const allResolved = lead.resolved && chords.resolved && bass.resolved && drums.resolved;
  return {
    mappingVersion: MAPPING_VERSION,
    allResolved,
    lead,
    chords,
    bass,
    drums,
    diagnostics
  };
}
