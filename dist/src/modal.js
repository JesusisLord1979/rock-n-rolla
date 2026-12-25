// Constrain an existing Surf chart to a seven-degree mode. Its section form,
// rhythm, roots by degree and amount of repetition still come from the score.
const pc=n=>(n%12+12)%12;
const supported=new Set(['phrygian_dominant','double_harmonic_major','phrygian','aeolian']);
const suffix={'4,7':'','3,7':'m','3,6':'dim','4,8':'aug','4,6':'(♭5)','3,8':'m(♯5)'};
// User-supplied harmonic templates. Store degrees rather than absolute
// pitches so the player's key, meter, section lengths and edits stay usable.
const templates={
  interchange:{verse:['1'],bridge:['b3','b7','b6']},
  plagal:{all:['1','b7','4','1']}
};
export function surfSettings(spec){
  if(spec.soundMode!=='auto'||(spec.genreId||spec.primaryStyleId)!=='surf_rock')return null;
  const acoustic=spec.surfVoice==='acoustic';
  const explicit=spec.mode&&spec.mode!=='auto';
  const chart=explicit||spec.blendRole==='harmony'&&spec.blendStyleId?null:
    Object.hasOwn(templates,spec.surfChart)?spec.surfChart:acoustic?'plagal':'interchange';
  const slow=chart?chart==='plagal':acoustic;
  return {surfHarmony:true,lowStrings:!acoustic,surfChart:chart,
    scaleId:explicit?spec.mode:chart==='plagal'?'mixolydian':'ionian',
    defaultKey:chart==='plagal'?2:4,tempo:slow?92:152};
}
export function sectionMode(dna,key){
  return dna.surfChart==='interchange'&&key==='bridge'?'aeolian':dna.scaleId;
}
export function applyChart(plan,dna){
  const template=templates[dna.surfChart];
  if(!template)return plan;
  const pattern=template[plan.key]||template.all;
  if(!pattern)return plan;
  const slots=Array.from({length:plan.bars},(_,i)=>
    pattern[template.all?i%pattern.length:Math.floor(i*pattern.length/plan.bars)]);
  // Short pickups and tags use the end of the supplied cadence.
  if(template.all && plan.bars<pattern.length)slots.splice(0,plan.bars,...pattern.slice(-plan.bars));
  // The generic breakdown mutes the opening harmony of a bridge.
  return {...plan,texture:plan.texture==='breakdown'?'full':plan.texture,tokens:slots};
}
export function surfScale(dna,scales,key){
  if(dna.surfChart)return scales[sectionMode(dna,key)].degrees;
  return (dna.lowStrings||dna.surfHarmony) && supported.has(dna.scaleId)?scales[dna.scaleId].degrees:null;
}
export function fitChord(token,tonic,scale,names){
  const index=Number(token.match(/[1-7]/)?.[0])-1;
  if(!Number.isInteger(index)||scale.length!==7)throw Error('Invalid modal chord degree');
  const notes=[0,2,4].map(offset=>pc(tonic+scale[(index+offset)%7]));
  const [third,fifth]=notes.slice(1).map(n=>pc(n-notes[0]));
  return {notes,name:names[notes[0]]+(suffix[[third,fifth]]??'('+third+','+fifth+')')};
}
// A generic arranger may introduce chromatic approach tones and literal
// perfect fifths. Align the latter to the chord. In minor keep weak-beat
// chromatic approaches that move by semitone to an in-key destination.
export function fitSection(section,dna,tonic,scales){
  const scale=surfScale(dna,scales,section.key);
  if(!scale)return;
  const allowed=n=>scale.includes(pc(n-tonic));
  const nearest=(pitch,accept)=>{
    for(let d=0;d<=6;d++)for(const n of [pitch-d,pitch+d])if(n>=0&&n<=127&&accept(n))return n;
    return pitch;
  };
  for(const events of section.surfPocket?[section.leadEvents]:[section.leadEvents,section.bassEvents]){
    for(const [i,e] of events.entries()){
      const next=events[i+1]?.midi;
      const passing=dna.scaleId==='aeolian'&&e.step8%2!==0&&Math.abs(e.midi-next)===1&&allowed(next);
      const pedal=dna.surfChart==='interchange'&&section.key==='verse'&&events===section.bassEvents;
      if(pedal)e.midi=nearest(e.midi,n=>pc(n-tonic)===0);
      else if(!passing)e.midi=nearest(e.midi,allowed);
      if(e.prevMidi!=null)e.prevMidi=events[i-1]?.midi??e.midi;
    }
  }
  for(const e of section.compEvents){
    const chord=section.chords[Math.floor(e.step8/section.eighthsPerBar)];
    if(!chord)continue;
    e.chordMidis=[...new Set(e.chordMidis.map(n=>nearest(n,p=>chord.includes(pc(p)))))];
  }
}
