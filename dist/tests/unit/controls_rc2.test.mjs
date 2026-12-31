import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {composeGenreSong,getGenreProfile} from '../../src/genres/catalog_361.js';
import {roots} from '../../src/genres/idioms/profiles.js';
import {buildPerformance} from '../../src/performance.js';
import {processRecordedRig} from '../../src/project/captures.js';
import {bulletHarp} from '../../src/studio.js';

const leadEvents=song=>song.sections.flatMap(s=>s.leadEvents);
const primary=perf=>perf.tracks.lead.events.filter(e=>e.channel===0);
const bent=e=>e.type==='pitchBend'&&e.value!==8192;

function checkKeyboard(perf,route,label){
  assert.equal(perf.routes.lead,route,label);
  const events=primary(perf);
  assert(events.some(e=>e.type==='noteOn'),label);
  assert(!events.some(bent),label+' pitch bend');
  assert(!events.some(e=>e.type==='cc'&&e.controller===1&&e.value),label+' vibrato');
}

for(const [id,profile] of Object.entries(roots)){
  test(id+' keeps manual keyboard leads in tune in every flavor',()=>{
    for(const flavor of Object.keys(profile.flavors)){
      for(const [library17,program] of [['livingPiano',0],['b3',16]]){
        const song=composeGenreSong(id,8,{flavor,library17,tightness:'raw'});
        const perf=buildPerformance(song);
        const label=flavor+' / '+library17;
        assert.equal(perf.resolvedPrograms.lead.program,program,label);
        checkKeyboard(perf,library17,label);
        if(id==='chicago_blues'&&flavor!=='smokestack'){
          // The guitar answering the keyboard still has its own bends.
          assert(perf.tracks.lead.events.some(e=>e.channel!==0&&bent(e)),label);
        }
      }
    }
  });
}

test('Raw ragtime leaves the piano in tune and still detunes a reed replacement',()=>{
  const song=composeGenreSong('ragtime',8,{tightness:'raw'});
  assert(leadEvents(song).every(e=>!e.intonationCents));
  checkKeyboard(buildPerformance(song),'livingPiano','ragtime');
  const reed=composeGenreSong('ragtime',8,{tightness:'raw',library17:'clarinet'});
  assert(leadEvents(reed).some(e=>Math.abs(e.intonationCents)>1));
  assert(primary(buildPerformance(reed)).some(bent));
});

for(const id of ['chicago_blues','rhythm_and_blues_original']){
  test(id+' keeps the automatic amp and cabinet off manual woodwind and keyboard leads',async()=>{
    for(const flavor of Object.keys(roots[id].flavors)){
      const auto=buildPerformance(composeGenreSong(id,8,{flavor}));
      assert.equal(auto.studio.capture,'us',flavor);
      assert(bulletHarp(auto)||auto.studio.autoDeluxe,flavor);
      for(const library17 of ['clarinet','tenor','livingPiano','b3']){
        const perf=buildPerformance(composeGenreSong(id,8,{flavor,library17}));
        const label=flavor+' / '+library17;
        assert.equal(perf.routes.lead,library17,label);
        assert(primary(perf).some(e=>e.type==='noteOn'),label);
        assert.equal(perf.studio.capture,'off',label);
        assert(!perf.studio.autoDeluxe&&!bulletHarp(perf),label);
        // Exercise only the primary insert chain. Replies have separate amps.
        const left=Float32Array.of(.125,-.25,.5,-.5);
        const bundle={sampleRate:48000,stems:{lead:{left,right:left.slice(),peak:.5}}};
        await processRecordedRig(bundle,perf);
        assert.deepEqual(bundle.laneInserts.lead,[],label);
      }
    }
  });
}

test('Tightness presets set distinct timing and tuning, with explicit scores and musicians taking priority',()=>{
  const id='chicago_blues',pocket=getGenreProfile(id).groove.timingMs.lead;
  const take=(tightness,overrides={})=>{
    const song=composeGenreSong(id,8,{flavor:'smokestack',tightness,...overrides});
    return leadEvents(song).filter(e=>!e.responseVoice).map(e=>[e.offsetMs-(e.laybackMs??pocket),e.intonationCents]);
  };
  const raw=take('raw'),working=take('working'),tight=take('tight');
  const low=take('working',{performance:60}),high=take('working',{performance:89});
  for(const field of [0,1]){
    const spread=events=>events.reduce((sum,e)=>sum+Math.abs(e[field]),0)/events.length;
    const levels=[raw,low,working,high,tight].map(spread);
    assert(levels.every((v,i)=>v>0&&(!i||v<levels[i-1])),levels.join(', '));
  }
  assert.deepEqual(take('tight',{performance:42}),raw);
  assert.deepEqual(take('raw',{performance:78}),working);
  assert.deepEqual(take('raw',{performance:96}),tight);
  const musician={attributes:{'Technical Ability':89}};
  assert.deepEqual(take('raw',{performance:60,musician}),high);
  assert.deepEqual(take('tight',{performance:96,musician,players:{lead:{technicalAbility:60}}}),low);
});

test('The listening panel hashes UTF-8 labels locally when Web Crypto is missing or rejects a request',async()=>{
  const html=await readFile(new URL('../acoustics/panel26.html',import.meta.url),'utf8');
  const source=html.slice(html.indexOf('function digestLocal('),html.indexOf("$('next').onclick"));
  const sandbox={TextEncoder};
  const {digestLocal,digest}=runInNewContext(source+'\n({digestLocal,digest})',sandbox);
  const boundaries=[55,56,63,64,129].map(n=>'x'.repeat(n));
  for(const value of ['','ab0123456789/2','Música 🎹 日曜日',...boundaries]){
    const expected=createHash('sha256').update(value,'utf8').digest('hex');
    assert.equal(digestLocal(new TextEncoder().encode(value)),expected);
    assert.equal(await digest(value),expected);
  }
  sandbox.crypto={subtle:{async digest(){throw Error('API restricted')}}};
  assert.equal(await digest('clip/1'),createHash('sha256').update('clip/1').digest('hex'));
});
