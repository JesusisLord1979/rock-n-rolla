import test from 'node:test';
import assert from 'node:assert/strict';
import {GENRE_CATALOG,composeGenreSong} from '../../src/genres/catalog_361.js';
import {autoKey} from '../../src/genres/feel.js';
import {playPocket} from '../../src/genres/grooves.js';
import {buildPerformance} from '../../src/performance.js';
import {preparePerformance} from '../../src/project/recording_state.js';
import {supportsSimd} from '../../src/project/amp.ts';
import {renderInsert} from '../../src/project/offline_render.ts';
const simple={structure:'simple'};

test('Native pulse groupings in 3/4, 6/8, 5/4, 7/8 and 12/8',()=>{
 for(const [meter,w,kicks,snares] of [['3/4',6,[0],[2,4]],['6/8',6,[0],[3]],['5/4',10,[0,4,6],[2,8]],['7/8',7,[0,4],[2,6]],['12/8',12,[0,6],[3,9]]]){
   const s={eighthsPerBar:w,bars:1,chords:[[0,4,7]]};
   playPocket(s,'crate',1,meter);
   const slots=type=>s.drumEvents.filter(e=>e.type===type).map(e=>e.step8);
   assert.deepEqual(slots('kick'),kicks);assert.deepEqual(slots('snare'),snares);
   assert([...s.drumEvents,...s.bassEvents].every(e=>e.step8<w&&Number.isInteger(e.step8)));
 }
});
test('Every family supports a seeded key, high seed bits and a manual tonic',()=>{
 for(const row of GENRE_CATALOG){
   const keys=new Set(Array.from({length:48},(_,i)=>autoKey({genreId:row.id},BigInt(i)<<40n,row.family)));
   assert(keys.size>=4,row.id);
   assert.equal(composeGenreSong(row.id,66,{...simple,key:'3'}).tonic,3);
   assert.equal(composeGenreSong(row.id,66,simple).tonic,autoKey({genreId:row.id},66,row.family));
 }
});
test('Spotlight windows survive comp, pocket and roots writers and note length variation',()=>{
 for(const id of ['drill_chicago','boom_bap','ragtime','country','surf_rock'])for(const meter of ['4/4','7/8']){
   const sec=composeGenreSong(id,12345,{...simple,meter,arrangementFlavor:'break'}).sections[0];
   const {role,start8,duration8}=sec.spotlight;
   const featured={drums:'drumEvents',bass:'bassEvents',chords:'compEvents'}[role];
   const inside=e=>e.step8>=start8&&e.step8<start8+duration8;
   assert(sec[featured].some(inside),id+' '+meter);
   for(const field of ['leadEvents','compEvents','bassEvents'])if(field!==featured){
     assert(!sec[field].some(inside));assert(sec[field].every(e=>e.step8>=start8||e.step8+e.duration8<=start8+.00001));
   }
 }
});
test('Unknown hits are reported and skipped. An incompatible imported kit is recovered without mutating the project',()=>{
 const old=composeGenreSong('zydeco',31,{...simple,routeDrums:'acousticKit'});
 const p=preparePerformance(old,buildPerformance);
 assert(p.notice);assert.equal(old.spec.routeDrums,'acousticKit');assert.equal(p.song.spec.routeDrums,'auto');
 p.song.sections[0].drumEvents.push({type:'nonsense',step8:0,velocity:.4});
 const fresh=buildPerformance(p.song);
 assert.equal(fresh.tracks.drums.noteCount,p.performance.tracks.drums.noteCount);
 assert(fresh.diagnostics.some(d=>d.code==='UNRECOGNIZED_DRUM_HIT'));
 assert.throws(()=>preparePerformance(old,()=>{throw Error('bad bank')}),/bad bank/);
});
test('SIMD probe and aborting a pending offline insert',async()=>{
 assert(supportsSimd());
 const controller=new AbortController();let ended=false,disconnected=false;
 const source={start(){},stop(){ended=true;},disconnect(){disconnected=true;}};
 const promise=renderInsert({startRendering:()=>new Promise(()=>{})},source,[],controller.signal);
 controller.abort();
 await assert.rejects(promise,{code:'RENDER_CANCELED'});assert(ended&&disconnected);
});
