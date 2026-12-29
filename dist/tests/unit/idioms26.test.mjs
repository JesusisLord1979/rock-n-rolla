import assert from 'node:assert/strict';
import test from 'node:test';
import {composeGenreSong,getGenreProfile} from '../../src/genres/catalog_361.js';
import {validateGenre} from '../../src/genres/schema.js';
import {phraseParts} from '../../src/genres/parts.js';

test('2/4 is supported in the catalog, schema and native kick/snare pocket',()=>{
  const profile=structuredClone(getGenreProfile('folk_punk'));
  profile.groove.meter='2/4';
  validateGenre(profile);
  const song=composeGenreSong('boom_bap',14,{meter:'2/4',structure:'simple'});
  const section=song.sections[0];
  assert.equal(song.totalEighths,song.totalBars*4);
  assert.equal(section.eighthsPerBar,4);
  for(const [key,t] of [['kick',0],['snare',2]]){
    assert.ok(section.drumEvents.some(e=>e.type===key&&e.step8===t));
  }
});

test('Native dotted beats avoid a second layer of swing in 6/8 and 12/8',()=>{
  for(const width of [6,12])for(const comp of ['triplets','barrelhouse','slow_blues_12_8','gospel_sway']){
    const sec={eighthsPerBar:width,key:'verse',bars:2,chords:[[0,4,7],[5,8,0]]};
    phraseParts(sec,{meter:width+'/8'},{gestures:{comp}},'folk');
    assert.deepEqual(sec.bassEvents.map(e=>e.step8),Array.from({length:width*2/3},(_,i)=>i*3));
    assert.equal(sec.compEvents.length,(comp==='triplets'?3:2)*width*2/3);
    for(const e of [...sec.compEvents,...sec.bassEvents]){
      assert.ok(e.unswung && Number.isInteger(e.step8));
      assert.ok(e.duration8>0 && e.duration8+e.step8%width<=width);
    }
  }
});

test('Breakdowns allow a C1 floor only with a dedicated drop bass',()=>{
  for(const family of ['rock','metal']){
    const sec={eighthsPerBar:8,leadEvents:[],drumEvents:[],key:'bridge',bars:1,chords:[[5,9,0]]};
    phraseParts(sec,{meter:'4/4'},{gestures:{comp:'breakdown'}},family);
    assert.ok(sec.bassEvents.every(e=>e.midi===(family==='metal'?24:28)));
  }
});
