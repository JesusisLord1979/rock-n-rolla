// New families retain the previous style IDs only as metadata for imported
// projects. Catalog IDs, display names and ordering continue to follow the CSV.
import {draw} from '../../tempo.js';
import {chartFor} from '../../arrangement.js';

export const previous={
  chicago_blues:{row:['blues_electric',108,'harp','02468ac','mono'],part:{comp:'crunch',rule:'boogie',riff:'02468ace'}},
  jump_blues:{row:['jazz_combo',164,'bari','46ce','mono']},
  rhythm_and_blues_original:{row:['rockabilly',132,'sax','2468ce','mono']},
  doo_wop:{row:['soul',86,'choir','048c','mono'],part:{rule:'triplets',comp:'piano',grid:'porch',swing:.5,mode:'ionian'}}
};

export const roots={
  chicago_blues:{
    era:'chess_mono_54',year:1954,band:[55,9600],limits:[82,134],meter:'4/4',
    flavors:{smokestack:[104,116],spoonful:[82,94],darlin:[124,134]},
    parts:['bullet harp and guitar replies','pedal, unison or boogie','Chicago backbeat'],
    contour:'blues calls and slide replies',cadence:'V7 IV7 I7 turnaround',
    chart:'1:7 1:7 1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7',
    keys:['verse','solo','verse'],bars:[12,12,12],pocket:[4,-1,1,5],
    forbidden:['dry_harp','synth_bass','busy_comp_under_response','ninth_shells','low_reeds']
  },
  jump_blues:{
    era:'jump_club_52',year:1952,band:[60,11600],limits:[132,168],meter:'4/4',
    flavors:{boogie:[132,168],honk:[132,168]},
    parts:['tenor honk','walking quarters','ride shuffle'],
    contour:'riff and repeated-note shout',cadence:'ii V7 I6 turn',
    chart:'1:6 4:7 1:6 1:7 4:7 4:7 1:6 6:7 2m7 5:7 1:6 5:7',
    keys:['verse','solo','chorus'],bars:[12,12,12],pocket:[-5,-4,-2,-3],
    forbidden:['baritone_lead','soft_backbeat','straight_ride']
  },
  rhythm_and_blues_original:{
    era:'atlantic_king_52',year:1952,band:[85,11900],limits:[95,132],meter:'4/4',
    flavors:{gospel_club:[95,118],guitar_sting:[104,132]},
    parts:['guitar sting and brass answer','club pulse','snare snap'],
    contour:'shout and guitar response',cadence:'IV iv, I7 IV #iv°7 I/V V7',
    chart:'1 1:7 4 #4dim 1/5 5:7 4 4m',
    keys:['verse','chorus','verse','chorus','bridge','chorus'],bars:[8,4,8,4,8,4],pocket:[-2,6,3,4],
    forbidden:['train_beat','boogie_octaves','constant_horn_pad']
  },
  doo_wop:{
    era:'doowop_hall_53',year:1953,band:[55,12900],limits:[62,138],meter:'12/8',
    flavors:{ballad:[62,82],bounce:[118,138]},
    parts:['legato scoop and close harmony','featured bass','feathered brushes'],
    contour:'singing arch and held notes',cadence:'I vi IV V7 or I vi ii V7',
    chart:'1 6m 4 5:7 1 6m 2m7 5:7',
    keys:['verse','bridge','outro'],bars:[8,8,4],pocket:[28,0,0,10],
    forbidden:['unfiltered_choir','oohs_in_bridge','tenor_outside_bridge','boogie_octaves']
  }
};

export function launchProfile(id,base,bpm,part,voices){
  const r=roots[id];
  const progression=chartFor({tokens:r.chart.split(' ')},0).chords;
  const transitions=progression.map((_,i,a)=>a.map((__,j)=>Number(j===(i+1)%a.length)));
  const energy={verse:.8,chorus:.96,solo:1,bridge:.84,outro:.77};
  const [min,max]=r.limits,[highPassHz,lowPassHz]=r.band;
  const [lead, bass, drums]=r.parts;
  const timingMs=Object.fromEntries(['lead','comp','bass','drums'].map((k,i)=>[k,r.pocket[i]]));
  return {
    instrumentation:voices,
    groove:{...base.groove,meter:r.meter,bpm:{min,default:bpm,max},timingMs,ghostDensity:0,swing:part.swing},
    harmony:{...base.harmony,progression,transitions,maxLeap:12,contour:r.contour,cadence:r.cadence,voicing:part.rule},
    gestures:{...base.gestures,lead,comp:part.rule,bass,drums,accentPattern:part.riff},
    arrangement:{form:r.keys,bars:r.bars,energy:r.keys.map(k=>energy[k]),forbidden:r.forbidden,
      rare:[{type:id==='doo_wop'?'bass_walkdown':'stop_time',probability:.15}]},
    dsp:{...base.dsp,era:r.era,room:r.era,amp:'auto',surface:false,highPassHz,lowPassHz,bus:'mono'}
  };
}

// Choose a compatible performance after rolling the tempo. A player-supplied
// BPM, meter or explicit session variant remains authoritative.
export function launchSettings(id,seed,tempo,options){
  const r=roots[id];
  const pick=lane=>draw(id,seed??0,lane);
  const choices=Object.keys(r.flavors);
  const forced=options.flavor;
  let {bpm,tempoBand}=tempo;
  let flavor;
  if(id==='chicago_blues'){
    // Preserve deliberate meter edits. A seed or named session selects a
    // coherent tempo window. Manual tempos in a gap snap to its nearer edge.
    const distance=k=>Math.max(0,r.flavors[k][0]-bpm,bpm-r.flavors[k][1]);
    const nearest=choices.reduce((a,b)=>distance(b)<distance(a)?b:a);
    const retired=['south_side','swamp','west_side'].includes(forced);
    if(forced&&forced!=='auto'&&!retired&&!choices.includes(forced))throw new RangeError('Unknown Chicago flavor');
    flavor=choices.includes(forced)?forced:nearest;
    tempoBand={spoonful:'slow',smokestack:'mid',darlin:'fast'}[flavor];
    const [lo,hi]=r.flavors[flavor];
    if(bpm<lo||bpm>hi)bpm=tempo.tempoFeel==='manual'?Math.min(hi,Math.max(lo,bpm)):
      lo+Math.floor(pick('variant tempo')*(hi-lo+1));
    const meter=options.meter??(flavor==='smokestack'?'12/8':'4/4');
    return {flavor,tempoBand,bpm,meter,beatUnit:['6/8','12/8'].includes(meter)?3:2,capture:options.capture??'us'};
  }
  if(forced!=null&&forced!=='auto'&&!choices.includes(forced))throw new RangeError('Unknown '+id+' flavor');
  if(choices.includes(forced)){
    flavor=forced;
    if(tempo.tempoFeel!=='manual'){
      const [lo,hi]=r.flavors[flavor];
      if(bpm<lo||bpm>hi){
        bpm=lo+Math.floor(pick('variant tempo')*(hi-lo+1));
        tempoBand=id==='doo_wop'?(bpm<100?'slow':bpm<128?'mid':'fast'):bpm<=r.limits[0]+12?'slow':'mid';
      }
    }
  }else{
    const eligible=choices.filter(k=>bpm>=r.flavors[k][0]&&bpm<=r.flavors[k][1]);
    flavor=eligible[Math.floor(pick('variant')*eligible.length)]??(bpm<100?'ballad':'bounce');
  }
  const automatic=['gospel_club','ballad'].includes(flavor)?'12/8':'4/4';
  const meter=options.meter??automatic;
  const beatUnit=['6/8','12/8'].includes(meter)?3:2;
  const extra={};
  if(id==='rhythm_and_blues_original')extra.capture=options.capture??'us';
  if(id==='doo_wop'){
    const chosen=options.topVoice;
    const color=pick('top');
    extra.topVoice=!chosen||chosen==='auto'?(color<.42?'clarinet':color<.78?'clean':'jazz'):chosen;
    if(!['clean','clarinet','jazz'].includes(extra.topVoice))throw new RangeError('Unsupported doo-wop top voice');
  }
  return {flavor,beatUnit,meter,bpm,tempoBand,...extra};
}
