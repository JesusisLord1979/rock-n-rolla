import test from 'node:test';
import assert from 'node:assert/strict';
import {composeGenreSong} from '../../src/genres/catalog_361.js';
import {buildPerformance} from '../../src/performance.js';

const song=(flavor,seed)=>composeGenreSong('chicago_blues',seed,{flavor,tightness:'working'});
const crosses=(event,width)=>(event.step8%width)+event.duration8>width+.01;
const degree=(note,s)=>(note.midi-s.tonic+120)%12;

test('Chicago trades breathing sentences, keeps harp bends on draw colours and hands guitar a separate channel',()=>{
  const contours=new Set(),openers=new Set();
  let slaps=0,chugs=0,bloom=0,warbles=0,quiet=0;
  for(const flavor of ['south_side','swamp','west_side'])for(let seed=1;seed<=12;seed++){
    const s=song(flavor,seed),west=flavor==='west_side';
    const p=buildPerformance(s);
    assert.equal(p.routes.lead,west?'direct':'harp');
    assert.equal(west?p.routes.harp:p.routes.direct,west?'harp':'direct');
    assert((west?p.guitar:p.responseGuitar).actions.length>0);
    for(const sec of s.sections){
      const width=sec.eighthsPerBar;
      openers.add(sec.leadEvents.filter(n=>n.step8<2*width).map(n=>n.step8/width).join());
      quiet+=sec.bars-new Set(sec.leadEvents.map(n=>Math.floor(n.step8/width))).size;
      for(const n of sec.leadEvents){
        assert(n.duration8>0&&n.step8+n.duration8<=sec.gridEighths+.001);
        const harp=n.responseVoice==='harp'||(!west&&!n.responseVoice);
        if(!harp){
          if(n.bendShape==='blue3'){
            assert.equal(degree(n,s),3);
            assert(n.bendFrom>=.35&&n.bendFrom<=.5);
          }
          if(n.bendShape==='hold'){
            assert([7,0].includes(degree(n,s))&&n.bendFrom===-2&&n.rake);
            assert(n.bendMs>=180&&n.bendMs<=250);
            assert(n.vibratoHz>=5.8&&n.vibratoHz<=6.5);
          }
          continue;
        }
        assert.equal(n.vibrato,0);
        if(n.bendShape){
          assert([3,6,10].includes(degree(n,s)));
          contours.add(n.bendShape);
        }
        if(n.harpVib){bloom++;assert(n.duration8>=2&&!n.bendFrom);}
        if(n.dyadMs>=40&&n.dyadMs<=70)slaps++;
        if(n.dyadMs>70&&flavor==='swamp')chugs++;
        if(n.unswung&&n.duration8<s.spec.beatUnit*.33&&n.step8>=7*width&&n.step8<8*width)warbles++;
      }
    }
    assert(s.sections.some(sec=>sec.leadEvents.some(n=>crosses(n,sec.eighthsPerBar))));
  }
  assert.deepEqual(contours,new Set(['scoop','dip','fall']));
  assert(openers.size>8&&quiet>0&&slaps>0&&chugs>0&&bloom>0&&warbles>0);
});

test('West Side leans across the barline. South Side answers with ninth slides and a tonic pedal',()=>{
  const west=song('west_side',4).sections[0];
  assert(west.leadEvents.some(n=>n.bendShape==='hold'&&crosses(n,west.eighthsPerBar)));
  assert(west.leadEvents.some(n=>n.bendShape==='slide'&&n.dyad?.length===2));
  const s=song('south_side',9),sec=s.sections[1];
  assert(sec.compEvents.some(n=>n.slideFrom===-1&&n.chordMidis.length===3));
  const line=sec.compEvents.filter(n=>Math.floor(n.step8/sec.eighthsPerBar)===10);
  assert.equal(line.length,4);
  assert(line.every(n=>n.chordMidis[1]%12===s.tonic));
  assert(new Set(line.map(n=>n.chordMidis[0])).size===4);
});
