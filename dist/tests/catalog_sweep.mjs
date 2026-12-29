// Stress the same built game API as Pages. The complete acoustic matrix
// measures natural forms. Here each style also has to survive meter overrides.
import assert from 'node:assert/strict';
import {GENRE_CATALOG,composeGenreSong,buildPerformance} from '../dist/rnr_engine.esm.js';

const meters=['4/4','4/4','5/4','3/4','7/8','6/8','12/8','2/4'];
const starts={};
let count=0;
for(const {id} of GENRE_CATALOG){
  const tonics=new Set();
  for(const [i,meter] of meters.entries()){
    const seed=12345+i*869;
    const label=id+' / '+meter+' / '+seed;
    const song=composeGenreSong(id,seed,{meter,tempoFeel:['fast','slow','mid'][i%3]});
    tonics.add(song.tonic);
    const p=buildPerformance(song);
    assert(p.tracks.lead.noteCount&&p.resolvedPrograms.allResolved,label+' unresolved');
    assert(Object.keys(p.routes).length,label+' no specialist parts');
    assert(!p.diagnostics.some(e=>e.code==='UNRECOGNIZED_DRUM_HIT'),label+' unknown drum');
    const intro=song.sections[0];
    const sounding=['lead','comp','bass','drum'].filter(k=>intro[k+'Events'].some(e=>e.step8<intro.eighthsPerBar));
    assert(sounding.length,label+' empty opening bar');
    if(sounding.length===1&&sounding[0]==='bass')assert.equal(intro.entrance,'bass_hook',label+' accidental bass intro');
    const entrance=intro.entrance??'direct form';
    starts[entrance]=(starts[entrance]||0)+1;
    for(const sec of song.sections){
      for(const field of ['leadEvents','compEvents','bassEvents','drumEvents']){
        for(const e of sec[field]){
          if(!(e.step8>=0&&e.step8<sec.gridEighths))assert.fail(label+' invalid '+field+' position');
          if(field!=='drumEvents'&&!(e.duration8>0&&e.duration8+e.step8<=sec.gridEighths+.0001))
            assert.fail(label+' invalid '+field+' duration');
          if(!Number.isFinite(e.velocity))assert.fail(label+' invalid '+field+' velocity');
        }
      }
    }
    count++;
  }
  assert(tonics.size>1,id+' did not change key');
}
console.log('PASS',count,'arrangements with seven meters and three tempo bands',starts);
