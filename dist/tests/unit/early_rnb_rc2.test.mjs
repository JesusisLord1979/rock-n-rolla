import test from 'node:test';
import assert from 'node:assert/strict';
import {composeGenreSong} from '../../src/genres/catalog_361.js';
import {buildPerformance} from '../../src/performance.js';
import {responses} from '../../src/routing.js';

const song=(flavor,seed)=>composeGenreSong('rhythm_and_blues_original',seed,{flavor,tightness:'working'});
const measure=(sec,bar,field)=>sec[field].filter(e=>Math.floor(e.step8/sec.eighthsPerBar)===bar);
const guitar=e=>!e.responseVoice;
const shapes=(e,root)=>[...e.dyad,e.midi].map(n=>(n-root)%12);

for(const [flavor,meter] of [['gospel_club','12/8'],['guitar_sting','4/4']]){
  test(meter+' two-bar guitar calls alternate with a separate brass answer',()=>{
    const phrases=new Set(),counts=new Set(),intervals=new Set();
    for(let seed=1;seed<=12;seed++){
      const s=song(flavor,seed),[verse,chorus]=s.sections,u=s.spec.beatUnit;
      assert.equal(s.meter,meter);
      const calls=verse.leadEvents.filter(guitar);
      phrases.add(calls.map(e=>e.step8).join());
      assert.deepEqual(shapes(calls[0],s.tonic),[4,9,0]);
      assert.deepEqual(shapes(measure(verse,1,'leadEvents')[0],s.tonic),[4,10,2]);
      for(const voice of ['brassStab','brassSwell'])assert(verse.leadEvents.some(e=>e.responseVoice===voice));
      for(let bar=0;bar<verse.stopBars[0];bar++){
        const events=measure(verse,bar,'leadEvents');
        const call=events.filter(guitar),reply=events.filter(e=>e.responseVoice);
        if(bar%4<2){
          counts.add(call.length);
          assert.equal(reply.length,0);
          assert(call.every(e=>!e.bendFrom||(e.bendFrom>=-1&&e.bendFrom<=-.5)));
          assert((call.at(-1).step8+call.at(-1).duration8)<(bar+1)*verse.eighthsPerBar);
        }else{
          assert.equal(call.length,0);
          assert(reply.length&&reply.every(e=>e.responseVoice.startsWith('brass')));
        }
      }
      for(const sec of [verse,chorus]){
        const slides=sec.leadEvents.filter(e=>e.bendShape==='slide');
        assert(slides.length>0);
        for(const e of slides){
          assert([2*u-1,3*u-1].includes(e.step8%sec.eighthsPerBar));
          assert.equal(e.dyad.length,1);
          intervals.add(e.midi-e.dyad[0]);
          assert(e.bendFrom>=-1&&e.bendFrom<=-.5&&e.bendMs===76&&e.dyadMs>e.bendMs);
        }
      }
    }
    assert(phrases.size>4);
    assert.deepEqual(counts,new Set([2,3,4]));
    assert.deepEqual(intervals,new Set([3,4,8,9]));
  });

  test(meter+' piano triplets roll above a straight left hand and a late backbeat',()=>{
    const s=song(flavor,9),[verse,chorus]=s.sections,u=s.spec.beatUnit;
    const piano=measure(verse,0,'compEvents');
    assert(piano.every(e=>e.unswung&&e.chordMidis.length===1));
    assert.deepEqual(piano.filter(e=>e.chordMidis[0]<52).map(e=>e.step8),[0,2*u]);
    const rolls=piano.filter(e=>e.chordMidis[0]>=52);
    assert.equal(rolls.length,12);
    for(const [i,e] of rolls.entries())assert(Math.abs(e.step8/u-i/3)<1e-6);
    assert.equal(new Set(rolls.slice(0,3).map(e=>e.chordMidis[0])).size,3);
    assert.deepEqual(verse.tokens.slice(1),['1:7','4','#4dim','1/5','5:7','4','4m']);
    assert(!verse.drumEvents.some(e=>e.type==='clap'));
    for(const type of ['snare','clap']){
      const hits=measure(chorus,0,'drumEvents').filter(e=>e.type===type);
      assert.deepEqual(hits.map(e=>e.step8),[u,3*u]);
      assert(hits.every(e=>e.offsetMs>8&&e.offsetMs<31));
    }
    for(const sec of s.sections.filter(x=>x.stopBars)){
      for(const bar of sec.stopBars)for(const field of ['drumEvents','bassEvents','compEvents']){
        const hits=measure(sec,bar,field);
        assert.equal(hits.length,1);
        assert.equal(hits[0].step8%sec.eighthsPerBar,0);
      }
    }
  });

  test(meter+' tenor scoops cross the bridge barlines and release before the chorus reply',()=>{
    const s=song(flavor,5),p=buildPerformance(s);
    const bridge=s.sections.find(sec=>sec.key==='bridge');
    assert(bridge.leadEvents.every(e=>e.responseVoice==='tenor'));
    assert(bridge.leadEvents.some(e=>e.bendFrom<0&&e.step8%bridge.eighthsPerBar+e.duration8>bridge.eighthsPerBar));
    const {endTick}=p.sectionTimeline[bridge.index];
    const sax=p.tracks.lead.events.filter(e=>e.channel===responses.tenor.channel);
    assert(sax.some(e=>e.type==='pitchBend'&&e.value<5500));
    const release=sax.filter(e=>e.type==='noteOff').at(-1).tick;
    assert.equal(release,endTick+Math.round(.45*s.spec.beatUnit*p.ppq/2));
    const horns=p.tracks.chords.events.filter(e=>e.type==='noteOn'&&e.tick>=endTick&&
      [responses.brassStab.channel,responses.brassSwell.channel].includes(e.channel));
    assert(horns[0].tick>release);
    assert(p.guitar.actions.some(e=>e.action==='slide'));
    assert(p.tracks.drums.events.some(e=>e.type==='noteOn'&&e.pitch===39));
  });
}
