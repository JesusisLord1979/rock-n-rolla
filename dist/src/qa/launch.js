import {composeGenreSong} from '../genres/catalog_361.js';
import {mixAndMasterStems} from '../dsp.js';
import {DEFAULT_SAMPLE_RATE,DEFAULT_RELEASE_SEC} from '../constants.js';
import {accumulator,addScore,addSpectrum,addStemEnergy,pcmHealth,summarize,distanceMatrix} from './features.js';

export const launchIds=['chicago_blues','jump_blues','rhythm_and_blues_original','doo_wop'];
export const pilotIds=['ragtime','bluegrass','surf_rock','garage_punk_60s','afro_gospel_u_s_scene','brooklyn_drill_ny_drill'];

// Render a bounded opening from the actual arrangement. Cut at a barline
// before conversion to MIDI, with the same note-off and DSP path as export.
function opening(song,count){
  const sections=[];
  for(const part of song.sections){
    const bars=Math.min(part.bars,count),end=bars*part.eighthsPerBar;
    const sec={...part,bars,gridEighths:end,chords:part.chords.slice(0,bars)};
    for(const k of ['leadEvents','bassEvents','compEvents','drumEvents'])
      sec[k]=part[k].filter(e=>e.step8<end).map(e=>e.duration8>0?
        {...e,duration8:Math.min(e.duration8,end-e.step8)}:e);
    sections.push(sec);
    count-=bars;
    if(!count)break;
  }
  return {...song,sections,totalBars:sections.reduce((sum,s)=>sum+s.bars,0)};
}
function histogram(items){
  const result={};
  for(const value of items)result[value]=(result[value]||0)+1/items.length;
  return result;
}
function difference(a,b){
  let total=0;
  for(const k of new Set([...Object.keys(a),...Object.keys(b)]))total+=Math.abs((a[k]||0)-(b[k]||0));
  return total/2;
}
export async function renderStudy(engine,id,seed,bars=8,options={}){
  const song=composeGenreSong(id,seed,{...options,eraMode:true,matchLevel:true});
  const perf=engine.buildPerformance(opening(song,bars));
  const bundle=await engine.renderPerformance(perf,{sampleRate:DEFAULT_SAMPLE_RATE,releaseSec:DEFAULT_RELEASE_SEC});
  const master=mixAndMasterStems(bundle,{normalizeLufs:true});
  const health=pcmHealth(master);
  if(health.clips||!health.peak||master.metrics.nanCount)throw Error('Invalid PCM in '+id);
  const acc=accumulator(),frames=Math.min(master.left.length,Math.floor(perf.musicalDurationSec*master.sampleRate));
  addScore(acc,perf);addSpectrum(acc,master,frames);addStemEnergy(acc,bundle.stems,frames);
  // Chord transitions describe the full form, including bridges and cadences.
  const chords=song.sections.flatMap(s=>s.chords.map(c=>c.map(n=>(n-song.tonic+120)%12).sort((a,b)=>a-b).join('.')));
  const progression=histogram(chords.slice(1).map((c,i)=>chords[i]+'>'+c));
  const barTicks=perf.ppq*perf.meterNum*4/perf.meterDen;
  // A pocket includes accents. Normalize by total attack velocity so the
  // same drum pattern played at a different master gain still compares equal.
  const hits=perf.tracks.drums.events.filter(e=>e.type==='noteOn'&&e.velocity>0);
  const weight=hits.reduce((v,e)=>v+e.velocity,0);
  const pocket={};
  for(const e of hits){
    const key=e.pitch+'@'+Math.round(e.tick/barTicks*24)%24;
    pocket[key]=(pocket[key]||0)+e.velocity/weight;
  }
  const row={id,seed,bpm:song.bpm,meter:song.meter,flavor:song.spec.flavor,era:bundle.recording,
    lead:perf.routes?.lead||perf.tracks.lead.patch.instrumentId,presets:bundle.actualPresets,
    routes:perf.routes,inserts:bundle.inserts||[],laneInserts:bundle.laneInserts??{},harpTweed:!!bundle.harpTweed,features:summarize(acc),
    lufs:master.metrics.lufs,peak:health.peak,sampleRate:bundle.sampleRate,releaseSec:bundle.releaseSec,pocket,progression};
  return {row,master};
}
export function auditPairs(rows){
  const matrix=distanceMatrix(rows);
  for(const pair of matrix.pairs){
    const a=rows.find(r=>r.id===pair.a),b=rows.find(r=>r.id===pair.b);
    // Symbolic labels never increase the acoustic score.
    pair.bpmDelta=Math.abs(a.bpm-b.bpm);
    pair.centroidDeltaHz=Math.abs(a.features.centroidHz-b.features.centroidHz);
    pair.densityDelta=Math.abs(a.features.attacksPerSecond-b.features.attacksPerSecond);
    pair.grooveDelta=difference(a.pocket,b.pocket);
    pair.chordDelta=difference(a.progression,b.progression);
    pair.differentLead=a.lead!==b.lead;
  }
  return {...matrix,passed:matrix.pairs.every(p=>p.pass)};
}
