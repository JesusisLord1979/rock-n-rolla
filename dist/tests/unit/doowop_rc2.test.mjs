import test from 'node:test';
import assert from 'node:assert/strict';
import {studioSessionSpec} from '../../src/genres/sessions.js';
import {composeGenreSong} from '../../src/genres/catalog_361.js';
import {buildPerformance} from '../../src/performance.js';
import {responses} from '../../src/routing.js';

const study=studioSessionSpec(102);
const song=(options={})=>composeGenreSong('doo_wop',study.seed,{...study,...options});
const isTrio=e=>e.responseVoice==='oohsPad';
const measure=(events,i)=>events.filter(e=>e.step8>=12*i&&e.step8<12*(i+1));

test('Session 102 has the 20-bar B-flat chart, trio, sparse piano and bridge solo',()=>{
  const score=song(),[a,bridge,tag]=score.sections;
  assert.deepEqual([score.bpm,score.tonic,score.meter,score.totalBars],[74,10,'12/8',20]);
  assert.deepEqual(a.chordNames,['Bb','Gm','Eb','F7','Bb','Gm','Cm7','F7']);
  assert.deepEqual(bridge.chordNames,['Eb','Ebm','Bb','Bb7','Eb','Ebm','C7','F7']);
  assert.deepEqual(tag.chordNames,['Bb','Gm','Eb / F7','Bb6']);
  const trio=a.compEvents.filter(isTrio);
  assert.deepEqual(trio.slice(0,4).map(e=>e.chordMidis),[[62,65,70],[62,67,70],[63,67,70],[60,63,69]]);
  assert.equal(trio.length,8);
  assert(!bridge.compEvents.some(isTrio));
  assert.equal(tag.compEvents.filter(isTrio).length,4);
  const ending=tag.compEvents.find(e=>e.finalBloom);
  assert.equal(ending.step8,37);
  assert(Math.abs(ending.duration8-3*3.55)<1e-6);
  for(const [i,event] of trio.entries()){
    assert.equal(event.step8,i*12+3);
    assert(Math.abs(event.duration8-3*(i%4===3?2.15:2.85))<1e-6);
    assert(event.staggerMs.every((x,k)=>Math.abs(x-14*k)<=5));
  }
  for(const sec of score.sections){
    const tenor=sec===bridge;
    assert(sec.leadEvents.every(e=>Boolean(e.responseVoice==='tenor')===tenor));
    assert(sec.leadEvents.every(e=>e.midi>=55&&e.midi<=(tenor?68:65)));
    assert(sec.leadEvents.every(e=>Math.abs(e.offsetMs-(tenor?25:28))<=6));
    assert(sec.leadEvents.some(e=>e.grace));
    assert(sec.leadEvents.some(e=>e.step8%12+e.duration8>12));
    assert(sec.leadEvents.some(e=>e.bendFrom<=-.4&&e.bendFrom>=-.85&&e.bendShape==='scoop'&&e.bendMs===(tenor?150:145)));
    assert.equal(sec.drumEvents.filter(e=>e.type==='ride').length,tenor?24:0);
    assert(sec.drumEvents.filter(e=>e.type==='kick').every(e=>e.step8%12===0));
    assert(sec.drumEvents.filter(e=>e.type==='brush_swish').every(e=>Math.abs(e.duration8-2.55)<1e-6));
    assert(sec.bassEvents.every(e=>e.midi>=39&&e.midi<=53));
    const piano=sec.compEvents.filter(e=>!isTrio(e));
    for(const e of piano.filter(e=>e.strumMs!==45)){
      assert(e.chordMidis.every(n=>n>=54&&n<=65));
      assert.equal(e.duration8,3*.62);
    }
  }
  const piano=a.compEvents.filter(e=>!isTrio(e));
  assert.equal(measure(piano,0).length,12);
  assert.equal(measure(piano,3).length,10);
  const roll=tag.compEvents.find(e=>e.strumMs===45);
  assert.deepEqual(roll.chordMidis,[46,58,62,67,70]);
  for(const [sec,bar] of [[a,3],[bridge,7]])assert.deepEqual(measure(sec.bassEvents,bar).map(e=>e.midi),[41,41,43,45,45]);
  assert.deepEqual([...measure(a.bassEvents,7),bridge.bassEvents[0]].map(e=>e.midi),[41,43,41,40,39]);
});

test('Program 53 uses independent staggered notes and a breathing CC11 on the shared MIDI timeline',()=>{
  const p=buildPerformance(song());
  assert.equal(p.routes.lead,'clean');
  const channel=responses.oohsPad.channel;
  const events=p.tracks.chords.events.filter(e=>e.channel===channel);
  const cc=n=>events.filter(e=>e.controller===n);
  assert.equal(events.find(e=>e.type==='program').program,53);
  assert.equal(cc(7)[0].value,110);
  assert.equal(cc(91)[0].value,58);
  const swells=cc(11).filter(e=>e.tick>0);
  assert.equal(swells.length,12*21);
  assert.deepEqual([swells[0].value,swells[9].value,swells[20].value],[45,105,78]);
  assert.deepEqual([swells.at(-12).value,swells.at(-1).value],[104,52]);
  const on=events.filter(e=>e.type==='noteOn');
  assert.equal(on.length,36);
  assert.deepEqual(on.slice(0,3).map(n=>n.velocity),[78,80,82]);
  assert(on.slice(1).every((n,i)=>n.tick>on[i].tick));
  const {startTick,endTick}=p.sectionTimeline[1];
  assert(on.every(e=>e.tick<startTick||e.tick>=endTick));
  for(const ch of [0,responses.tenor.channel]){
    const mod=p.tracks.lead.events.filter(e=>e.channel===ch&&e.controller===1);
    assert(mod.some(e=>e.value===32)&&mod.some(e=>e.value===48)&&mod.at(-1).value===0);
  }
  const quiet=song({backingVoices:false});
  assert(quiet.sections.every(s=>!s.compEvents.some(isTrio)));
  assert(!buildPerformance(quiet).tracks.chords.events.some(e=>e.channel===channel));
});

test('The transposed backing stays in register and leaves the bounce bass breaks clear',()=>{
  for(let key=0;key<12;key++)for(const flavor of ['ballad','bounce']){
    const score=song({key,flavor,topVoice:'auto',bpm:flavor==='ballad'?71:130,meter:flavor==='ballad'?'12/8':'4/4'});
    for(const sec of score.sections){
      for(const e of sec.compEvents.filter(isTrio)){
        const [a,b,c]=e.chordMidis;
        assert(60<=a&&a<b&&b<c&&c<=70);
        assert(['outro','verse'].includes(sec.key));
      }
      if(flavor==='bounce')for(const i of sec.bassBreaks||[]){
        const inside=e=>Math.floor(e.step8/sec.eighthsPerBar)===i;
        assert(sec.bassEvents.filter(inside).length>=4);
        for(const events of [sec.leadEvents,sec.compEvents,sec.drumEvents])assert(!events.some(inside));
      }
    }
  }
});
