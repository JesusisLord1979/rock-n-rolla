import test from 'node:test';
import assert from 'node:assert/strict';
import {createTitlePicker,titlePeriod} from '../../src/project/titles.js';
import {GENRE_CATALOG} from '../../src/genres/catalog_361.js';

test('Year selects the title language independently of the music seed',()=>{
  for(const y of [1877,1910,1930,1950,1960,1970,1980,1990,2000,2010,2020]){
    assert.equal(titlePeriod(y).start,y);
    if(y>1877)assert(titlePeriod(y-1).start<y);
  }
  assert.equal(titlePeriod(2035).start,2020);
  let seed=351;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/2**32;
  const choose=createTitlePicker(random);
  const seen=[];
  for(const row of GENRE_CATALOG)for(const year of [1877,1923,1945,1957,1963,1977,1985,1995,2008,2019,2035]){
    const title=choose(row.family,year);
    assert(title.length>=3&&title.length<=37,title);
    assert(!seen.includes(title),title);
    if(year<1970)assert(!/Mixtape|Video|Pager|Screen|Online|Offline|Missed Call|Text|Chat|Cassette|Dial Tone|Eight-Track/i.test(title),title);
    if(year<1950)assert(!/Drive-In|Motor Scooter|Record Hop|Jukebox|Satellite|Rocket|Chrome Wheel|Ride at/i.test(title),title);
    seen.push(title);
    if(seen.length>48)seen.shift();
  }
  const surf=Array.from({length:100},()=>choose('surf',1963));
  assert(new Set(surf).size>=80);
  assert(surf.some(t=>/Patrol|Curl|Sandbar|Shoreline|Riptide/.test(t)));
  assert(!surf.some(t=>/Voice Memo|House Dub|Metal|Cassette|Flip Phone/.test(t)));
});
