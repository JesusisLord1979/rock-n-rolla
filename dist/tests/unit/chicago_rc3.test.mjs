import test from 'node:test';
import assert from 'node:assert/strict';
import {composeGenreSong} from '../../src/genres/catalog_361.js';
import {buildPerformance} from '../../src/performance.js';
import {studioSessionSpec} from '../../src/genres/sessions.js';
import {responses} from '../../src/routing.js';
import tuning from '../reports/v026-harp-tuning.json' with {type:'json'};

const session=n=>{const s=studioSessionSpec(n);return composeGenreSong(s.genreId,s.seed,s);};
const bar=(s,i,k='leadEvents')=>s[k].filter(e=>Math.floor(e.step8/s.eighthsPerBar)===i);
const primary=e=>!e.responseVoice;
const cc11=(p,c)=>p.tracks.lead.events.filter(e=>e.channel===c&&e.type==='cc'&&e.controller===11).map(e=>e.value);

test('Hohner calibration and contiguous velocity/key coverage include recorded G4',()=>{
  assert.equal(tuning.a4Hz,440);
  assert.equal(tuning.zones.length,30);
  assert.equal(new Set(tuning.zones.map(z=>z.source)).size,29);
  for(const [a,b] of [[1,65],[66,96],[97,127]]){
    const row=tuning.zones.filter(z=>z.velocity[0]===a&&z.velocity[1]===b);
    let next=60;
    for(const z of row){
      assert(Math.abs(z.afterCents)<.6&&Math.abs(z.decodedCents)<.6);
      assert.equal(z.keys[0],next);
      next=z.keys[1]+1;
    }
    assert.equal(next,97);
    assert(row.some(z=>z.root===67&&z.keys[0]<=67&&z.keys[1]>=67));
  }
});

test('90–93 use their own key, meter, rhythm section and front-line role',()=>{
  const rows=[[90,'smokestack',4,112],[91,'spoonful',4,86],[92,'darlin',9,128],[93,'spoonful',7,82]];
  for(const [n,style,tonic,tempo] of rows){
    const s=session(n),p=buildPerformance(s),first=s.sections[0];
    assert.deepEqual([s.spec.flavor,s.tonic,s.bpm,s.meter],[style,tonic,tempo,n===90?'12/8':'4/4']);
    const lead=s.sections.flatMap(x=>x.leadEvents);
    const harp=lead.filter(primary);
    assert(harp.every(e=>e.midi>=60&&e.midi<=79&&!e.vibrato));
    assert(harp.every(e=>!e.bendFrom||e.bendShape==='scoop'&&e.bendFrom>=-.5&&e.bendFrom<=-.35&&e.bendMs>=65&&e.bendMs<=110));
    const breath=cc11(p,0);
    assert(breath.includes(105));
    // Only long calls should decay. The shuffle's short licks retain their attack.
    assert.equal(breath.includes(55),harp.some(e=>e.duration8/s.spec.beatUnit*60/tempo>=.51));
    if(n===90){
      assert(lead.every(primary));
      assert.equal(p.routes.direct,undefined);
      assert(!bar(first,2).length&&!bar(first,3).length);
      assert(bar(first,0).some(e=>e.step8+e.duration8>12));
      assert.equal(bar(first,0,'compEvents').length,8);
      assert(bar(first,0,'compEvents').every(e=>e.chordMidis[0]>=40&&e.chordMidis[0]<=52));
      assert(p.tracks.chords.events.some(e=>e.type==='pitchBend'&&e.value>9000));
      continue;
    }
    assert(p.responseGuitar.actions.length);
    if(style==='spoonful'){
      assert(lead.filter(e=>e.responseVoice!=='livingPiano').every(e=>e.step8%8>=4));
      assert(first.bassEvents.every(e=>e.step8%8<4));
      assert.deepEqual(first.compEvents.map(e=>[e.step8,e.chordMidis[0]%12]),first.bassEvents.map(e=>[e.step8,e.midi%12]));
      assert(lead.some(e=>e.bendShape==='blue3'&&e.bendFrom>=.25&&e.bendFrom<=.35));
    }else{
      assert.equal(p.routes.livingPiano,'livingPiano');
      assert.deepEqual(bar(first,1,'bassEvents').map(e=>e.midi-bar(first,1,'bassEvents')[0].midi),[0,4,7,9,10,9,7,4]);
      for(const sec of s.sections){
        assert.equal(sec.bars,12);
        for(const [i,token] of sec.tokens.entries()){
          const playable=bar(sec,i).filter(e=>e.responseVoice!=='livingPiano');
          assert(playable.every(e=>e.responseVoice===(i%2?'direct':undefined)));
          if(!['4:7','5:7'].includes(token))continue;
          const degrees=token==='4:7'?[0,7]:[0,7,10];
          assert(playable.every(e=>degrees.includes((e.midi-sec.chords[i][0]+12)%12)));
        }
      }
    }
  }
});

test('Raw wind and brass parts stay within 2.5 cents without detuning piano',()=>{
  for(let n=90;n<=105;n++){
    const s=studioSessionSpec(n),song=composeGenreSong(s.genreId,s.seed,{...s,tightness:'raw'});
    const p=buildPerformance(song);
    const map=new Map([['main',p.resolvedPrograms.lead.program]]);
    for(const track of [p.tracks.lead,p.tracks.chords])for(const v of track.voices||[])map.set(v.id,v.patch.program);
    for(const e of song.sections.flatMap(x=>x.leadEvents)){
      const program=map.get(e.responseVoice||'main');
      if(program===22||program>=56&&program<=71)assert(Math.abs(e.intonationCents??0)<=2.5,n+' '+(e.responseVoice||'main'));
      if(e.responseVoice==='livingPiano')assert(!e.intonationCents);
    }
    if(n>=102){
      const swell=cc11(p,responses.tenor.channel);
      assert(swell.includes(74)&&swell.includes(105));
      const bridge=song.sections.find(x=>x.key==='bridge'),u=song.spec.beatUnit;
      assert(bridge.leadEvents.some((e,i,a)=>e.step8-(a[i-1]?.step8+a[i-1]?.duration8)>=u));
      if(s.flavor==='bounce'){
        const verse=song.sections[0];
        assert.deepEqual(verse.bassBreaks,[5]);
        for(const i of [3,7]){
          const end=bar(verse,i,'bassEvents').slice(-4);
          assert.equal(end.length,4);
          assert(end.every(e=>e.midi>=40&&e.midi<=48));
        }
      }
    }
  }
});
