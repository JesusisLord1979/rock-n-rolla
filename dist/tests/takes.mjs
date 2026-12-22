import {STYLE_CATALOG,composeFullSong,regenerateSingleSection,buildPerformance} from '../dist/rnr_engine.esm.js';
import assert from 'node:assert/strict';
function score(s){
 return s.sections.map(a=>[a.chords,...['lead','comp','bass','drum'].map(name=>a[name+'Events'].map(e=>[e.step8,e.midi,e.duration8,e.chordMidis,e.type]))]);
}
for(const style of STYLE_CATALOG){
 const spec={primaryStyleId:style.id,meter:'4/4',structure:'auto',bandId:'The Satellites',players:{lead:{id:'Ed',skill:86}},cards:['hook','solo'],complexity:90};
 const a=composeFullSong(spec,321);
 regenerateSingleSection(a,1);
 assert.deepEqual(a,composeFullSong(a.spec,321));
 const b=composeFullSong({...a.spec,take:'live',takeSeed:1},321);
 assert.deepEqual(score(a),score(b));assert.notDeepEqual(buildPerformance(a).tracks.lead.events,buildPerformance(b).tracks.lead.events);
 const c=composeFullSong({...a.spec,bandId:'Different band'},987);
 assert.deepEqual(c.players.lead,a.players.lead);
 assert.notDeepEqual(c.players.drums,a.players.drums);
}
console.log('28 styles passed • saved section replay, live take notes, different performance, persistent player identity.');
