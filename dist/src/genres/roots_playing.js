// Pitches in section.chords are already transposed pitch classes. Performance
// times here use the same eighth-note units as the v0.19 score and MIDI bridge.
const pitchAt = (pc, low) => low + ((pc - low) % 12 + 12) % 12;
const beat = (bar, fraction) => bar.start + fraction * bar.length;
const voiced = (chord, low) => chord.map(pc => pitchAt(pc, low)).sort((a, b) => a - b);

function pluck(part, at, length, midi, velocity, extra) {
  part.push({ step8: at, duration8: length, midi, velocity, ...extra });
}

function playStride(s, bars, id, classic) {
  s.bassEvents = [];
  s.compEvents = [];
  for (const bar of bars) {
    const root = pitchAt(bar.chord[0], 32), fifth = pitchAt(bar.chord[2] ?? bar.chord[0] + 7, 34);
    const isStride = id === 'stride_piano';
    pluck(s.bassEvents, bar.start, .23 * bar.length, root, .32);
    pluck(s.bassEvents, beat(bar, .5), .19 * bar.length, fifth, .28);
    // A stride player walks into the next left-hand leap in the last beat.
    if(!classic && isStride && bar.i%2){
      const target=pitchAt(bar.next[0],32);
      pluck(s.bassEvents,beat(bar,.75),.10*bar.length,target+2,.24);
      pluck(s.bassEvents,beat(bar,.875),.09*bar.length,target+1,.22);
    }
    for (const fraction of !classic && isStride && bar.i%2 ? [.25,.625] : [.25,.75]) {
      const pitches = voiced(bar.chord, isStride ? 53 : 50);
      s.compEvents.push({ step8: beat(bar, fraction), duration8: bar.length * (isStride ? .12 : .09),
        chordMidis: pitches, velocity: fraction === .25 ? .21 : .18, strumMs: 1 });
    }
  }
}

function playJazz(s, bars, id, random) {
  const traditional = /chicago_jazz|hot_jazz|dixieland/.test(id);
  const electric = /jazz_funk|acid_jazz|smooth_jazz|jazztronica|nu_jazz|m_base|fusion/.test(id);
  const suspended = /avant_garde_jazz_2|modal_jazz|spiritual_jazz|free_jazz|free_improvisation|loft_jazz/.test(id);
  const brushes = /west_coast|cool_jazz|lounge|third_stream/.test(id);
  s.bassEvents = [];
  const drums = [];
  for (const bar of bars) {
    const [pc, third = pc + 3, fifth = pc + 7] = bar.chord;
    const root = pitchAt(pc, 34), next = pitchAt(bar.next[0], 34);
    const positions = traditional ? [0, .5] : suspended ? [0, .625] : electric ? [0, .375, .625, .875] : [0, .25, .5, .75];
    // The final walking note approaches the next bar from a semitone away.
    const steps = traditional ? [root, pitchAt(fifth, 34)] : suspended ? [root, root + 7] :
      [root, pitchAt(third, 37), pitchAt(fifth, 35), next + (random() < .5 ? -1 : 1)];
    positions.forEach((pos, i) => {
      pluck(s.bassEvents, beat(bar, pos), bar.length * ((positions[i + 1] ?? 1) - pos) * (electric ? .72 : .93),
        steps[i], i === 0 ? .32 : .26 + random() * .035);
    });
    if(id==='avant_garde_jazz_2'){
      // In free sections the ride answers the bass in uneven groups of 3+3+2.
      for(const pos of (bar.i%2?[.125,.5,.875]:[0,.375,.75]))
        drums.push({step8:beat(bar,pos),type:bar.i%2?'ride_bell':'ride',velocity:.29});
      if(random()<.6)drums.push({step8:beat(bar,.8125),type:'midtom',velocity:.26});
      continue;
    }
    if (id==='hard_bop' && bar.i%2) {
      // A quick chromatic enclosure before returning to the next downbeat.
      const last = s.bassEvents.at(-1);
      last.duration8=.11*bar.length;
      pluck(s.bassEvents,beat(bar,.875),.11*bar.length,next-(last.midi-next),.23);
      drums.push({step8:beat(bar,.875),type:'kick',velocity:.34});
    }
    if (electric) continue; // The electric fusion kit keeps its existing backbeat.
    const skip = traditional ? [0, .25, .5, .75] : [0, .25, .405, .5, .75, .905];
    for (const pos of skip) {
      drums.push({ step8: beat(bar, pos), type: traditional ? 'hihat_closed' : 'ride',
        velocity: (brushes ? .23 : .32) * (pos === .405 || pos === .905 ? .58 : 1) });
    }
    for (const pos of [.25, .75]) drums.push({ step8: beat(bar, pos), type: 'pedal_hat', velocity: .23 });
    if (!suspended) drums.push({ step8: bar.start, type: 'kick', velocity: .14 });
    if (random() < (brushes ? .35 : .65)) {
      drums.push({ step8: beat(bar, (bar.i % 2) ? .625 : .375), type: brushes ? 'rim' : 'snare', velocity: .2 });
    }
  }
  if (!electric && s.drumEvents.length) s.drumEvents = drums;
  // Keep the written comp rhythm. Mouthpiece and piano phrases leave the bass
  // line its own register, with a third/seventh shell or a quartal modal chord.
  if (!traditional) for (const e of s.compEvents) {
    const bar = bars[Math.min(bars.length - 1, Math.floor(e.step8 / s.eighthsPerBar))];
    const root = bar.chord[0], third = bar.chord[1] ?? root + 3, seventh = bar.chord[3] ?? root + 10;
    e.chordMidis = suspended ? voiced([root, root + 5, root + 10], 52) :
      voiced(electric ? [third, seventh, root + 14] : [third, seventh], 52);
    e.strumMs = 1;
  }
}

const rolls = {
  forward: [0, 1, 2, 3, 1, 2, 0, 2],
  alternating: [0, 1, 3, 2, 0, 1, 3, 2],
  forwardReverse: [0, 1, 2, 3, 2, 1, 0, 2]
};
function playStringBand(s, bars, id, tonic) {
  const grassy = /bluegrass|jamgrass|new_acoustic_newgrass/.test(id);
  const oldTime = /appalachian|old_time/.test(id);
  if (id==='hawaiian_slack_key_u_s_revival' || id==='americana_folk'){
    const slack=id==='hawaiian_slack_key_u_s_revival';
    s.compEvents=[];
    for(const bar of bars){
      const root=pitchAt(bar.chord[0],40);
      const order=slack?[0,12,7,16,0,19,7,16]:[0,7,12,19,7,12,19,7];
      order.forEach((n,i)=>s.compEvents.push({step8:beat(bar,i/8),duration8:bar.length*(slack?.21:.095),
        chordMidis:[n===16?pitchAt(bar.chord[1]??root+4,root+12):root+n],velocity:i%2?.16:.21,strumMs:1}));
    }
  }
  if (!grassy && !oldTime) return;
  const lead = [];
  for (const bar of bars) {
    const chord = voiced(bar.chord, 55);
    const strings = [chord[0], chord[1] ?? chord[0], chord[2] ?? chord[0], pitchAt(tonic, 65)];
    // A melody-unit index denotes the thumb, index or middle finger's selected string.
    const order = oldTime ? [0, null, 1, 3, 0, null, 2, 3] :
      id === 'bluegrass_gospel' ? rolls.alternating : bar.i % 4 === 3 || id === 'jamgrass' ? rolls.forwardReverse : rolls.forward;
    order.forEach((str, i) => {
      if (str == null) return;
      const duration = oldTime && (i === 0 || i === 4) ? .22 : .11;
      const previous = lead.at(-1)?.midi ?? strings[str];
      pluck(lead, beat(bar, i / 8), bar.length * duration, strings[str], .19 + (i === 0 || i === 4 ? .095 : str === 3 ? .015 : .045),
        { prevMidi: previous, pick: false, sustained: false, legato: false });
    });
  }
  s.leadEvents = lead;
  if (grassy) for (const e of s.compEvents) {
    e.duration8 = Math.min(.55, e.duration8); e.muted = true; e.strumMs = 7;
  }
}

function playBlues(s, bars, id) {
  const boogie = /boogie|jump|west_coast|texas_blues_electric/.test(id);
  const pedal = /hill_country/.test(id);
  const piedmont = /piedmont/.test(id);
  s.bassEvents = [];
  for (const bar of bars) {
    const root = pitchAt(bar.chord[0], 32);
    const offsets = id==='country_blues' ? [0,7] : pedal ? [0, 0, 0, 0] : boogie ? [0, 4, 7, 9, 10, 9, 7, 4] :
      piedmont ? [0, 7, 12, 7] : [0, 7, 0, 7];
    offsets.forEach((interval, i) => {
      pluck(s.bassEvents, beat(bar, i / offsets.length), .85 * bar.length / offsets.length,
        root + interval, i % 2 ? .23 : .31);
    });
    if(id==='country_blues' && bar.i%4===3){
      // Descending treble against the thumb at the end of a four-bar phrase.
      const start=beat(bar,.5), end=bar.start+bar.length;
      s.compEvents=s.compEvents.filter(e=>e.step8<start||e.step8>=end);
      for(let i=0;i<4;i++)s.compEvents.push({step8:beat(bar,.5+i/8),duration8:bar.length*.1,
        chordMidis:[root+19-i,root+24],velocity:.18,strumMs:8});
    }
    if (pedal) continue;
    if (piedmont) {
      // Treble fingers answer between steady alternating thumb strokes.
      for (const pos of [.125, .4375, .625, .875]) {
        s.compEvents.push({ step8: beat(bar, pos), duration8: .55, chordMidis: [pitchAt(bar.chord[1] ?? bar.chord[0], 57)],
          velocity: .135, strumMs: 1 });
      }
    }
  }
}

function playCountry(s, bars, profile, family, id) {
  const steel = profile.instrumentation.lead.instrument === 'pedal_steel_crying';
  const shuffle = family === 'rockabilly' || /honky_tonk|western_swing|ameripolitan/.test(id);
  const brisk = family === 'twang' || /hillbilly|neotraditional/.test(id);
  for (const bar of bars) {
    if (shuffle || brisk) {
      s.bassEvents = s.bassEvents.filter(e => e.step8 < bar.start || e.step8 >= bar.start + bar.length);
      const root = pitchAt(bar.chord[0], 33);
      const line = family === 'rockabilly' ? [0,4,7,9,10,9,7,4] : shuffle ? [0,7,9,7] : [0,7];
      line.forEach((interval, i) => {
        pluck(s.bassEvents, beat(bar, i / line.length), bar.length / line.length * (brisk ? .63 : .86),
          root + interval, (i % 2 ? .25 : .32));
      });
    }
    if (steel && bar.i % 4 === 3) {
      // Hold the root on the comp channel as the lead string bends up to the
      // third. Separate MIDI channels keep the sustained note at fixed pitch.
      const finish = bar.start + bar.length, entry = beat(bar, .5);
      const root = pitchAt(bar.chord[0], 55), third = pitchAt(bar.chord[1] ?? root + 4, root + 1);
      s.compEvents = s.compEvents.filter(e => e.step8 < entry || e.step8 >= finish);
      s.leadEvents = s.leadEvents.filter(e => e.step8 < entry || e.step8 >= finish);
      s.compEvents.push({ step8: entry, duration8: finish - entry, chordMidis: [root], velocity: .18, strumMs: 1 });
      pluck(s.leadEvents, entry, finish - entry, third, .235, { prevMidi: third - 2, slide: true, legato: true, sustained: true });
    }
  }
}

function gospelResponses(s, bars, id, random) {
  // First bar carries the solo call; the backing voice answers over the last
  // two beats of its partner bar. Leave space before the next call.
  const quartet = /quartet|jubilee/.test(id);
  const choir = /mass_choir|black_gospel|southern_gospel/.test(id);
  for (const bar of bars) {
    if (bar.i % 2 === 0) continue;
    const entry = beat(bar, quartet ? .375 : .5);
    s.compEvents = s.compEvents.filter(e => e.step8 < entry || e.step8 >= bar.start + bar.length);
    const chord = voiced(bar.chord, choir ? 56 : 52);
    s.compEvents.push({ step8: entry, duration8: (quartet ? .35 : .42) * bar.length,
      chordMidis: choir ? [...chord, chord[0] + 12] : chord, velocity: choir ? .23 : .17, strumMs: 4 });
    if (s.drumEvents.length && !quartet && random() < .8) {
      s.drumEvents.push({ step8: beat(bar, .75), type: 'clap', velocity: choir ? .32 : .25 });
    }
  }
  if (quartet) s.drumEvents = s.drumEvents.filter(e => e.type === 'rim' || e.type === 'pedal_hat' || e.type === 'kick');
}

export function applyRootsPlaying(section, family, profile, tonic, random, id = '', classic=false) {
  const length = section.eighthsPerBar;
  const bars = section.chords.slice(0, section.bars).map((chord, i, all) => ({
    i, chord, next: all[(i + 1) % all.length], length, start: i * length
  }));
  if (!bars.length) return;
  if (family === 'piano_rag') playStride(section, bars, id, classic);
  else if (family === 'jazz_combo' || family === 'jazz_modal') playJazz(section, bars, id, random);
  else if (family === 'blues_acoustic' || family === 'blues_electric') playBlues(section, bars, id);
  else if (family === 'bluegrass' || family === 'folk') playStringBand(section, bars, id, tonic);
  else if (family === 'country' || family === 'twang' || family === 'rockabilly') playCountry(section, bars, profile, family, id);
  else if (family === 'gospel' || family === 'gospel_modern') gospelResponses(section, bars, id, random);
  else return;
  if (profile.instrumentation.drums.silent) section.drumEvents = [];
  for (const part of ['leadEvents', 'compEvents', 'bassEvents', 'drumEvents']) {
    section[part].sort((a, b) => a.step8 - b.step8);
  }
}
