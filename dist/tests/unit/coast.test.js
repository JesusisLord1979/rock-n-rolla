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
 const old=composeGenreSong('zydeco',31,{...simple,blueprintVersion:25,routeDrums:'acousticKit'});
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
test('Surf entrances, tonal centers, charts and phrasing change with the seed',()=>{
 const charts=new Set(),openings={},keys=new Set();
 for(let i=0;i<160;i++){
  const s=composeGenreSong('surf_rock',i),[intro,verse]=s.sections;
  const band=s.spec.tempoBand;
  charts.add(s.effDNA.surfChart);keys.add(s.tonic);
  openings[intro.entrance]=(openings[intro.entrance]??0)+1;
  const sounding=['leadEvents','compEvents','bassEvents','drumEvents'].filter(field=>intro[field].some(e=>e.step8<8));
  if(intro.entrance==='guitar_pickup')assert.deepEqual(sounding,['leadEvents']);
  if(intro.entrance==='bass_hook')assert.deepEqual(sounding,['bassEvents']);
  if(intro.entrance==='drum_pickup')assert.deepEqual(sounding,['drumEvents']);
  if(intro.entrance==='full_band')assert(sounding.includes('leadEvents')&&sounding.includes('drumEvents'));
  if(s.effDNA.surfChart==='drive')assert.equal(verse.bars,12);
  for(const sec of s.sections){
    assert(sec.leadEvents.every(e=>e.midi<77&&e.midi>=(band==='slow'?57:55)));
    assert(!sec.drumEvents.some(e=>e.type.includes('hat')||e.type==='crash'&&e.step8!==0));
    if(band==='slow')assert(sec.leadEvents.every(e=>e.pick===false&&e.sustained));
  }
  for(let b=0;b<verse.bars;b++){
    const base=verse.bassEvents.filter(e=>e.step8>=b*8&&e.step8<(b+1)*8);
    const turn=b%4===3||b+1===verse.bars;
    assert(base.length<=(band==='slow'?turn?4:2:band==='mid'?turn?5:4:8));
    if(!turn)assert(new Set(base.map(e=>e.midi)).size<=2);
    assert.deepEqual(verse.drumEvents.filter(e=>e.type==='snare'&&e.step8>=b*8&&e.step8<(b+1)*8&&!e.ghost&&Number.isInteger(e.step8)).map(e=>e.step8%8),[2,6]);
  }
 }
 assert(keys.size>=5);assert.equal(Object.keys(openings).length,4);
 assert(openings.bass_hook>=6&&openings.bass_hook<33);
 for(const chart of ['melodic','noir','stomp','drive','interchange'])assert(charts.has(chart),chart);
 assert.equal(composeGenreSong('surf_rock',3,{surfVoice:'acoustic'}).effDNA.surfChart,'plagal');
});
test('Specialist parts have idiomatic voicings, beat positions and patch routes',()=>{
 const take=id=>composeGenreSong(id,871,{...simple,tempoFeel:'fast'});
 const folk=take('folk_punk');
 assert.equal(buildPerformance(folk).routes.chords,'archtop');
 const ska=take('ska_punk_u_s_third_wave'),part=ska.sections[0];
 assert.equal(ska.effDNA.lead,'brass_section');
 assert(part.compEvents.every(e=>e.step8%2===1&&e.upstroke&&e.duration8<.6));
 assert.equal(new Set(part.bassEvents.slice(0,4).map(e=>e.midi)).size,4);
 const latin=take('latin_rock_u_s_fusion');
 assert.equal(buildPerformance(latin).routes.drums,'latinKit');
 assert(latin.sections[0].drumEvents.some(e=>e.type==='claves'));
 for(const id of ['norte_o_u_s_crossover','tejano_tex_mex_pop']){
   const s=take(id);
   assert(s.sections[0].drumEvents.every(e=>!e.type.startsWith('guiro')));
   assert.notEqual(s.effDNA.drums,'washboard_roots_kit');
 }
 const acid=take('acid_jazz_u_s_revival'),electronic=take('jazztronica_u_s_acts');
 assert.equal(buildPerformance(acid).routes.drums,'acousticKit');
 assert.equal(buildPerformance(electronic).routes.drums,'choppedKit');
 assert(acid.sections[0].compEvents.some(e=>e.muted&&e.ghost));
 assert(take('funk').sections[0].compEvents.some(e=>e.muted&&e.ghost));
 assert(take('bebop').sections[0].bassEvents.every(e=>e.unswung));
 assert(buildPerformance(take('deep_soul')).tracks.chords.events.some(e=>e.controller===11&&e.value===64));
 assert(take('thrash_metal').sections[0].compEvents.some(e=>e.muted&&e.chordMidis.length===1));
 assert(take('ragtime').sections[0].drumEvents.length===0);
 assert(take('neo_soul').sections[0].compEvents.some(e=>e.chordMidis.length===4));
 assert.equal(buildPerformance(take('thrash_metal')).studio.capture,'uk');
 assert.equal(buildPerformance(take('punk_rock_u_s_original')).studio.capture,'uk');
 const disco=composeGenreSong('house_chicago_house',11,{structure:'full'}).sections;
 assert(disco.some(s=>s.texture==='drop'));
 assert(disco.some(s=>s.texture==='build'&&s.bassEvents.every(n=>n.step8>=s.gridEighths/2)));
});
