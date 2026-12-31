import {phraseParts} from './parts.js';
import {autoKey,openPlan,playEntrance} from './feel.js';
import {compGrid} from './meter.js';
import {specialistBanks} from '../banks.js';
import {MELODIC_INSTRUMENT_MAP} from '../instrument_map.js';
import {APP_VERSION,performanceLevel,pitchFlexible} from '../constants.js';
import {phraseByTempo} from '../tempo.js';
import {fitSection,applyChart,sectionMode} from '../modal.js';
import {playPocket,listenToBand,hasGrid} from './grooves.js';
import pockets from './archetypes/pockets.json' with {type:'json'};
// The six-axis catalog calls the original Basement Circuit writers and player
// engine. It returns the same score that MIDI, WAV and section editing consume.
import {composeSymbolicSection, resolveEffectiveDNA, SCALES, hashStr, mulberry32} from '../composer.js';
import {architecture} from '../arrangement.js';
import {writeEnsemble,finishVoices} from './idioms/ensemble.js';
import {roots} from './idioms/profiles.js';
import {performBand,lineup} from '../players.js';
import {applyRootsPlaying} from './roots_playing.js';

const fields = {lead:'leadEvents',comp:'compEvents',bass:'bassEvents',drums:'drumEvents'};
const forms = {
  full:['intro','verse','chorus','verse','chorus','bridge','chorus'],showcase:['intro','verse','chorus','solo','chorus','outro'],
  'verse-chorus':['verse','chorus','verse','chorus'],epic:['intro','verse','chorus','bridge','solo','chorus','outro'],simple:['verse']
};
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));

function sourcePlans(spec, dna, profile, seed) {
  const {form,bars} = profile.arrangement;
  const custom = spec.structure !== 'auto' && forms[spec.structure];
  const keys = custom || (dna.surfChart==='interchange' && !form.includes('bridge')?form.map(k=>k==='solo'?'bridge':k):form);
  const random = label => mulberry32(hashStr(label))();
  const plans = architecture({...spec,structure:'genre'},dna,seed,random,keys);
  return plans.map((plan,i)=>{
    const count = custom ? plan.bars : bars[i];
    if(dna.surfChart)return applyChart({...plan,bars:count,tokens:Array.from({length:count},(_,i)=>plan.tokens[i%plan.tokens.length])},dna);
    const head=plan.tokens;
    const rand=mulberry32(hashStr(seed+'/chart/'+i));
    let state=0;
    const tokens = Array.from({length:count},(_,bar)=>{
      if (count===12 && ['delta_blues','chicago_blues'].includes(spec.primaryStyleId)) {
        return bar===8?'5:7':bar===9||bar===4||bar===5?'4:7':bar===11?'5:7':'1:7';
      }
      if (!bar) return head[0];
      let choice=rand();
      const row=profile.harmony.transitions[state];
      let next=0;
      while (next<row.length-1 && choice>=row[next]) choice-=row[next++];
      state=next;
      return head[state%head.length];
    });
    if (plan.final) tokens[count-1]=head.at(-1);
    return {...plan,bars:count,tokens};
  });
}
function voiceChord(chord,rule,index) {
  const root=40+(chord[0]-4+12)%12;
  const body=chord.map(n=>52+(n-4+12)%12).sort((a,b)=>a-b);
  switch(rule) {
    case 'chug': return index%4 ? [root] : [root,root+7];
    case 'power': return [root,root+7,root+12];
    case 'pedal': return [root];
    case 'boogie': return [root,root+(index%4>=2?9:7)];
    case 'thumb': return index%2?body:[root];
    case 'octave': return [root+(index%2?12:0)];
    case 'roll': return [body[index%body.length]];
    case 'drone': return [root,body.at(-1)];
    case 'shell': return chord.length>=4?[52+(chord[1]+8)%12,60+chord[3]]:body;
    case 'scratch': case 'chop': case 'dyad': return body.slice(-2);
    default: return body;
  }
}
function playComp(sec,profile,energy,meter) {
  const {accentPattern,comp,gate}=profile.gestures;
  const pattern=compGrid(accentPattern,meter,comp,sec.eighthsPerBar);
  sec.compEvents=[];
  for(let bar=0;bar<sec.bars;bar++){
    const chord=sec.chords[bar], w=sec.eighthsPerBar;
    for (let j=0;j<pattern.length;j++){
      const t=pattern[j];
      if(sec.texture==='breakdown' && bar===0 && j>1)continue;
      const length=(pattern[j+1]??w)-t;
      const clipped=['chop','scratch','stab','chug'].includes(comp);
      sec.compEvents.push({step8:bar*w+t,duration8:Math.max(.1,length*gate),chordMidis:voiceChord(chord,comp,j),
        velocity:(j%2?.183:.21)*energy,strumMs:clipped?3:9,muted:clipped,upstroke:comp==='chop'||comp==='stab'});
    }
  }
}
function resizeMeter(sec,width,modern) {
  const factor=width/sec.eighthsPerBar;
  if(factor===1)return;
  for(const field of Object.values(fields))for(const e of sec[field]){
    e.step8*=factor;
    if(modern)e.step8=Math.min(width*sec.bars-.5,Math.round(e.step8*2)/2);
    if(e.duration8!=null)e.duration8*=factor;
  }
  if(modern && sec.spotlight){
    sec.spotlight.start8*=factor;
    sec.spotlight.duration8*=factor;
  }
  sec.eighthsPerBar=width;
  sec.gridEighths=width*sec.bars;
}
// Capture the improvised solo before the family writers replace backing
// tracks. Dropouts apply to every writer, including roots and non-4/4 grids.
function keepFeature(sec){
  if(!sec.spotlight)return null;
  const {role,start8,duration8}=sec.spotlight;
  const inside=e=>e.step8>=start8 && e.step8<start8+duration8;
  const featured={bass:'bassEvents',drums:'drumEvents',chords:'compEvents'}[role];
  const solo=sec[featured].filter(inside);
  return (clip=false)=>{
    for(const field of Object.values(fields)){
      if(field==='drumEvents'&&role!=='drums')continue;
      if(field===featured){
        if(!clip&&solo.length)sec[field]=sec[field].filter(e=>!inside(e)).concat(solo).sort((a,b)=>a.step8-b.step8);
        continue;
      }
      sec[field]=sec[field].filter(e=>!inside(e));
      for(const e of sec[field])if(e.step8<start8)e.duration8=Math.min(e.duration8,start8-e.step8);
      const next=sec[field].find(e=>e.step8>=start8+duration8);
      if(next?.midi!=null){next.legato=false;next.prevMidi=next.midi;}
    }
  };
}
function realizeRare(section, type, tonic, modern) {
  const w=section.eighthsPerBar, start=section.gridEighths-w;
  const cut = (role,at) => {
    const field=fields[role];
    section[field]=section[field].filter(e=>e.step8<at);
    for(const e of section[field]) if(e.duration8) e.duration8=Math.min(e.duration8,at-e.step8);
  };
  const beat=modern?Math.min(2,w/2):w/4,half=modern?w-4:w/2,step=modern?1:w/8;
  if(type==='stop_time'){
    for(const role of Object.keys(fields))cut(role,start+beat);
  }else if(type==='drum_pickup'){
    cut('drums',start+half);
    for(const [i,hit] of ['snare','midtom','lowtom','snare'].entries()) section.drumEvents.push({
      step8:start+half+i*step,type:hit,velocity:.27+i*.022});
  }else if(type==='bass_walkdown'){
    cut('bass',start+half);
    const root=36+tonic;
    for(let i=0;i<4;i++)section.bassEvents.push({step8:start+half+i*step,midi:root+3-i,duration8:w*.11,velocity:.32});
  }
}
function musicianScore(spec,role,key,fallback) {
  const player=spec.players?.[role==='comp'?'chords':role]??{};
  const serviceKey={technicalAbility:'Technical Ability',stageEnergy:'Stage Energy',creativeFlair:'Creative Flair',chemicalStability:'Chemical Stability'}[key];
  const get = stats => stats?.[key] ?? stats?.[serviceKey];
  const tier=key==='technicalAbility'?(spec.performance??performanceLevel[spec.tightness]):null;
  const n=Number(get(player)??get(player.attributes)??get(spec.musician)??get(spec.musician?.attributes)??get(spec)??tier??fallback);
  return Number.isFinite(n)?clamp(n,0,100):fallback;
}
function shapePlaying(sec,profile,spec,tonic,progress) {
  const chemistry=clamp(Number(spec.bandChemistry??75),0,100)/100;
  const fatigue=clamp(Number(spec.fatigue??0),0,100)/100;
  const morale=clamp(Number(spec.morale??100),0,100)/100;
  const voice=specialistBanks[spec.library17]?.[2]||spec.leadGear||profile.instrumentation.lead.instrument;
  const flexible=pitchFlexible(MELODIC_INSTRUMENT_MAP[voice]?.program);
  const phase=mulberry32(hashStr(sec.seed+'/shared pulse'))()*2-1;
  const allowed=(SCALES[spec.mode]?.degrees??profile.harmony.pitchClasses);
  const kitRandom=mulberry32(hashStr(sec.seed+'/snare grace'));
  if(!sec.surfPocket && !profile.instrumentation.drums.silent && profile.groove.ghostDensity){
    const width=sec.eighthsPerBar;
    for(let bar=0;bar<sec.bars;bar++){
      const t=bar*width+(spec.blueprintVersion>=24?width-2.5:width*11/16);
      if(kitRandom()>=profile.groove.ghostDensity || !sec.drumEvents.some(e=>e.type==='snare' && e.step8>=bar*width && e.step8<(bar+1)*width)) continue;
      if(!sec.drumEvents.some(e=>e.type==='snare'&&Math.abs(e.step8-t)<.15))sec.drumEvents.push({step8:t,type:'snare',ghost:true,velocity:.13});
    }
    sec.drumEvents.sort((a,b)=>a.step8-b.step8);
  }
  for (const [role,field] of Object.entries(fields)) {
    const target=profile.instrumentation[role];
    if (target.silent) {sec[field]=[];continue;}
    const ability=musicianScore(spec,role,'technicalAbility',spec.performance??75);
    const energy=musicianScore(spec,role,'stageEnergy',50)/100;
    const stability=musicianScore(spec,role,'chemicalStability',75)/100;
    const jitter=clamp(15-(ability-35)*13/60,1,24)*(1+fatigue*progress)*(1+(1-stability)*.12);
    const strength=spec.blueprintVersion>=26 && spec.tightness!=null;
    const spread=strength?clamp((110-ability)/38,.32,2.2):1;
    const tuning=mulberry32(hashStr(sec.seed+'/intonation/'+(spec.takeSeed??0)));
    const flair=musicianScore(spec,role,'creativeFlair',50);
    const shared=role==='drums'||role==='bass'?chemistry*.7:chemistry*.2;
    const pocketSeed=sec.seed+'/pocket/'+role+'/'+(spec.take??0);
    const random=mulberry32(hashStr(pocketSeed));
    // Newly written parts replace some of the first-pass player's events.
    // Re-perform those parts too, without moving ghost-note or pitch decisions
    // in the chart's random sequence. Keep the original take and v0.20 intact.
    const alternate=spec.takeSeed && spec.blueprintVersion!==20
      ? mulberry32(hashStr(pocketSeed+'/retake/'+spec.takeSeed)) : null;
    function touch() {
      const first=random();
      return alternate ? alternate() : first;
    }
    let previous=null;
    const velocityScale={lead:340,comp:460,bass:290,drums:240}[role];
    sec[field]=sec[field].filter(event=>{
      if(event.responseVoice==='oohsPad')return true;
      if (role==='drums' && event.ghost && random()>(ability+50)/140)return false;
      const error=((touch()*2-1)*(1-shared)+phase*shared)*jitter;
      const delta=Number.isFinite(event.jitterMs)?clamp(error,-event.jitterMs,event.jitterMs):error;
      event.offsetMs=+((event.laybackMs??profile.groove.timingMs[role])+(event.pocketMs??0)+delta-4*(energy-.5)*2).toFixed(2);
      const dynamic=event.targetVelocity??(event.velocity*velocityScale);
      const range=event.targetVelocity!=null?2:profile.groove.velocityJitter;
      const velocity=dynamic+(energy-.5)*24+(touch()*2-1)*range*spread-fatigue*progress*10-(1-morale)*4;
      event.velocity=(event.targetVelocity!=null?clamp(velocity,1,127):clamp(velocity,...target.velocity))/velocityScale;
      if(event.duration8)event.duration8=clamp(event.duration8*(1-.14*(energy-.5)),.04,sec.gridEighths-event.step8);
      if(role==='lead' && Number.isFinite(event.midi)){
        if(strength&&(event.responseVoice||flexible)){
          const own=event.responseVoice;
          const source=own?specialistBanks[own]?.[2]:voice;
          const program=MELODIC_INSTRUMENT_MAP[source]?.program;
          const wind=program===22||(program>=56&&program<=71);
          if(!roots[spec.genreId]||pitchFlexible(program)){
            const spreadCents=roots[spec.genreId]&&wind?clamp(.45+(100-ability)*.035,.45,2.5):clamp((100-ability)*.29,1,26);
            event.intonationCents=+((tuning()*2-1)*spreadCents).toFixed(2);
          }
        }
        // The dedicated writers already resolve modal mixture and passing
        // tones. Retuning their notes here would erase the borrowed degrees.
        if(spec.blueprintVersion>=26&&roots[spec.genreId])return true;
        if(previous!=null){
          let n=event.midi;
          while(n-previous>profile.harmony.maxLeap && n-12>=previous-profile.harmony.maxLeap)n-=12;
          while(previous-n>profile.harmony.maxLeap && n+12<=previous+profile.harmony.maxLeap)n+=12;
          event.midi=clamp(n,previous-profile.harmony.maxLeap,previous+profile.harmony.maxLeap);
          // A brief unaccented approach is only available where the style
          // already admits chromaticism. Land accented notes back in its mode.
          const mayPass=flair>65 && event.step8%2!==0 && /enclosure|chromatic|turn|blues/.test(profile.harmony.contour);
          if(mayPass && random()<(flair-65)/160)event.midi+=Math.sign(previous-event.midi);
          else if(!allowed.includes((event.midi-tonic+120)%12)){
            const lo=Math.max(0,previous-profile.harmony.maxLeap),hi=Math.min(127,previous+profile.harmony.maxLeap);
            let best=previous, distance=Infinity;
            for(let n=lo;n<=hi;n++)if(allowed.includes((n-tonic+120)%12) && Math.abs(n-event.midi)<distance){
              best=n;distance=Math.abs(n-event.midi);
            }
            event.midi=best;
          }
          event.prevMidi=previous;
        }
        previous=event.midi;
      }
      return true;
    });
  }
}

export function performGenre(spec, masterSeed, profile, family) {
  const raw=masterSeed??spec.seed64??0;
  if ((typeof raw==='number' && (!Number.isSafeInteger(raw) || raw<0)) ||
      !['bigint','number','string'].includes(typeof raw) || !/^[0-9]{1,20}$/.test(String(raw))) {
    throw new RangeError('Supply an unsigned 64-bit seed as a decimal string, bigint or safe integer');
  }
  const bits=BigInt(raw);
  if(bits>0xffffffffffffffffn)throw new RangeError('Seed exceeds 64 bits');
  const seedText=bits.toString();
  spec={...spec,seed64:seedText};
  const seed=bits<=0xffffffffn?Number(bits):hashStr('wide seed/'+seedText);
  const dna=resolveEffectiveDNA(spec);
  for(const role of Object.keys(fields))dna[role]=profile.instrumentation[role].instrument;
  dna.swing=(profile.groove.swing-.5)*4;
  if(!dna.surfHarmony)dna.scaleId=spec.mode&&spec.mode!=='auto'?spec.mode:profile.harmony.scale;
  if(!Object.hasOwn(SCALES,dna.scaleId))throw new Error('Unsupported mode '+dna.scaleId);
  if(spec.blueprintVersion>=25)dna.family=family;
  dna.room=profile.dsp.room; dna.gesture=profile.gestures.lead;
  const modern=spec.blueprintVersion>=24;
  const tonic=spec.key!=null&&spec.key!=='auto'?((Number(spec.key)%12)+12)%12:modern?autoKey(spec,seedText,family):(dna.defaultKey??dna.primaryStyle.tonic);
  if(!Number.isInteger(tonic))throw new RangeError('Invalid tonic');
  const [num,den]=spec.meter.split('/').map(Number);
  const launch=spec.blueprintVersion>=26&&roots[spec.genreId];
  if(launch){
    if(spec.soundMode!=='base'){
      if(spec.topVoice==='jazz')dna.lead='hollow_guitar';
      if(spec.topVoice==='clean')dna.lead='clean_twang_guitar';
    }
    dna.chords=profile.harmony.progression.map(c=>c.slice());
    if(spec.beatUnit===3)dna.swing=0;
    else if(spec.genreId==='jump_blues'){
      // At 132 the skip falls at 65% of the beat, straightening to 56% at 168.
      dna.swing=(.65-clamp(spec.bpm-132,0,36)*.0025-.5)*4;
    }
    else if(spec.flavor==='bounce')dna.swing=.36;
    else if(spec.genreId==='chicago_blues')dna.swing=spec.flavor==='spoonful'?.28:.56;
  }
  const sourceMeter=['4/4','3/4','6/8'].includes(spec.meter)?spec.meter:'4/4';
  const baseSpec={...spec,meter:sourceMeter};
  const plans=launch?null:sourcePlans(baseSpec,dna,profile,seed).map(p=>modern?openPlan(p):p);
  const sections=launch?writeEnsemble(spec,seed,tonic,profile,forms[spec.structure]):plans.map((p,i)=>composeSymbolicSection(p.key,i,plans.length,baseSpec,dna,tonic,
    spec.sectionSeeds?.[i]??hashStr(seed+'::sec::'+i+'::'+p.key),seed,plans));
  const chart={version:APP_VERSION,seed,sourceSeed:seedText,spec:structuredClone(spec),effDNA:dna,tonic,bpm:spec.bpm,meter:sourceMeter,
    sections,totalBars:sections.reduce((s,x)=>s+x.bars,0)};
  const song=launch?{...chart,players:lineup(spec)}:performBand(chart,SCALES);
  song.genreMix=Object.fromEntries(Object.entries(profile.instrumentation).filter(([,v])=>!v.silent).map(([role,v])=>
    [role==='comp'?'chords':role,{gainDb:v.gainDb,pan:v.pan,velocity:[...v.velocity]}]));
  song.meter=spec.meter;
  song.totalEighths=song.totalBars*num*8/den;
  song.durationSec=+(song.totalEighths*(launch?60/spec.beatUnit:30)/spec.bpm).toFixed(3);
  if(launch){
    for(const [i,sec] of sections.entries()){
      shapePlaying(sec,profile,spec,tonic,i/Math.max(1,sections.length-1));
      listenToBand(sec,profile,spec.bandChemistry);
      finishVoices(sec);
    }
    return song;
  }
  const rareRoll=mulberry32(hashStr(seed+'/rare'));
  const occurrence=profile.arrangement.rare[Math.floor(rareRoll()*profile.arrangement.rare.length)];
  const chance=clamp(occurrence.probability+(musicianScore(spec,'lead','creativeFlair',50)-50)/1000,.1,.2);
  const selected=rareRoll()<chance?Math.floor(rareRoll()*Math.max(1,sections.length-1)):-1;
  for(const [i,sec] of sections.entries()){
    resizeMeter(sec,num*8/den,modern);
    const meter=modern?spec.meter:undefined;
    const feature=modern?keepFeature(sec):null;
    const energy=spec.structure==='auto'?profile.arrangement.energy[i]:sec.energy;
    const surfKeys=spec.genreId==='surf_rock'&&spec.soundMode==='auto'&&['acoustic','keys'].includes(spec.surfVoice);
    playComp(sec,surfKeys?{...profile,gestures:{...profile.gestures,comp:'shell'}}:profile,energy,meter);
    if(sec.surfPocket && sec.spotlight && sec.spotlight.role!=='chords'){
      const {start8,duration8}=sec.spotlight;
      sec.compEvents=sec.compEvents.filter(e=>e.step8<start8||e.step8>=start8+duration8);
    }
    const classic=spec.blueprintVersion===20;
    const originalId = classic && ['hard_bop','americana_folk','country_blues','hawaiian_slack_key_u_s_revival','avant_garde_jazz_2'].includes(spec.genreId);
    applyRootsPlaying(sec,family,profile,tonic,mulberry32(hashStr(sec.seed+'/roots')),originalId?'v20':spec.genreId,classic);
    const current=spec.blueprintVersion>=25;
    if(!sec.surfPocket && !classic && (current?hasGrid(profile.gestures.drums):pockets[spec.genreId]?.[0]))
      playPocket(sec,profile.gestures.drums,energy,meter);
    if(current)phraseParts(sec,spec,profile,family);
    if(!feature && !sec.surfPocket && i===selected && !(occurrence.type==='drum_pickup'&&profile.instrumentation.drums.silent)){
      realizeRare(sec,occurrence.type,tonic,modern);
      sec.rareOccurrence=occurrence.type;
    }
    feature?.();
    if(modern)playEntrance(sec,spec,seedText,family);
    shapePlaying(sec,profile,dna.surfHarmony?{...spec,mode:sectionMode(dna,sec.key)}:spec,tonic,i/Math.max(1,sections.length-1));
    if(!classic)listenToBand(sec,profile,spec.bandChemistry);
    fitSection(sec,dna,tonic,SCALES);
    phraseByTempo(sec,spec);
    feature?.(true);
  }
  return song;
}
