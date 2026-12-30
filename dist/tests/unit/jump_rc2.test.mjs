import test from 'node:test';
import assert from 'node:assert/strict';
import {composeGenreSong} from '../../src/genres/catalog_361.js';
import {buildPerformance} from '../../src/performance.js';

const jump=(seed,bpm,flavor)=>composeGenreSong('jump_blues',seed,
  {tempoFeel:'manual',bpm,flavor,tightness:'tight'});
test('Jump ride straightens at speed, with a late skip and crisp, two-level backbeat',()=>{
  for(const [bpm,ratio] of [[132,.65],[144,.62],[164,.57],[168,.56]]){
    const song=jump(1,bpm,'honk'),p=buildPerformance(song);
    assert(Math.abs(.5+song.effDNA.swing/4-ratio)<1e-6);
    const hits=p.tracks.drums.events.filter(e=>e.type==='noteOn');
    const on=key=>hits.filter(e=>e.pitch===key);
    const pedal=on(44),snare=on(38),ride=on(51);
    assert(snare.some(n=>n.velocity>=35&&n.velocity<=48));
    assert(snare.every(n=>n.velocity>=105&&n.velocity<=118||n.velocity>=35&&n.velocity<=48));
    assert(pedal.length>30&&pedal.every(n=>Math.abs(n.tick/p.ppq%2-1)<.03));
    const [one,two,skip]=ride;
    assert(two.velocity>one.velocity&&skip.velocity/two.velocity<.8&&skip.velocity/two.velocity>.7);
    const late=((skip.tick-two.tick)/p.ppq-ratio)*60000/bpm;
    assert(late>=7&&late<=15);
  }
});
test('The upright breathes under delayed left hand, rolled octaves and unison shouts',()=>{
  for(const flavor of ['honk','boogie']){
    const song=jump(5,146,flavor);
    const verse=song.sections[0],solo=song.sections.find(s=>s.key==='solo');
    const hook=song.sections.find(s=>s.key==='chorus');
    const bass=verse.bassEvents;
    assert(bass.some(n=>n.targetVelocity===50&&n.duration8<.32));
    assert(bass.filter(n=>n.duration8>=1.5&&n.duration8<=1.7).length>=verse.bars*3);
    for(const n of bass.filter(n=>n.step8%2===0)){
      const hand=verse.compEvents.find(e=>e.step8===n.step8&&e.chordMidis.length<=2&&e.laybackMs===5.5);
      assert(hand);
      assert(hand.offsetMs-n.offsetMs>=5&&hand.offsetMs-n.offsetMs<=10);
    }
    assert(solo.compEvents.filter(e=>e.unswung).length>=8);
    const shout=hook.leadEvents.filter(e=>e.step8>=hook.gridEighths-32&&e.responseVoice==='brassStab');
    assert(shout.length>=6);
    for(const n of shout)assert(hook.leadEvents.some(e=>e.responseVoice==='honk'&&e.midi===n.midi&&e.step8===n.step8));
  }
});
