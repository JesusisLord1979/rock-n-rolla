// Route existing velocity probe fixtures through separate stem buses.
// No song composition, transport, summing, playback or audio file output.
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
import {probe} from './support/preset_probe.js';
const root=resolve(process.argv[2]||'.'),base='https://workshop.test/rock-n-rolla/';
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage();
 const external=[], errors=[], loads=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async r=>{
   const url=r.request().url();
   if(!url.startsWith(base)){external.push(url);return r.abort();}
   const name=url.slice(base.length);
   if(!name)return r.fulfill({contentType:'text/html',body:'<!doctype html><title>Routing probe</title>'});
   if(name.endsWith('.sf3'))loads.push(name);
   const contentType={'.js':'application/javascript','.json':'application/json','.wav':'audio/wav'}[extname(name)]||'application/octet-stream';
   try{return await r.fulfill({contentType,body:await readFile(resolve(root,name))});}catch{return r.abort();}
 });
 await page.goto(base);
 const fixture=probe('lead',62);
 for(const [i,key] of ['lead','chords','bass','drums'].entries()){
   fixture.tracks[key]=probe(key,i<2?62:36).tracks[key];
   fixture.tracks[key].patch.instrumentId=['acoustic_plucked_string','rhodes_electric_piano','pick_rock_bass','surf_tom_ride'][i];
 }
 fixture.resolvedPrograms={allResolved:true};
 const result=await page.evaluate(async perf=>{
   const lib=await import('./dist/rnr_engine.esm.js');
   const results=[];
   for(const parallel of [false,true]){
     const engine=lib.createSpessaAudioEngine({parallel});
     try{
       const spec={genreId:'surf_rock',surfVoice:'acoustic',soundMode:'auto'};
       perf.routes=lib.planBanks(spec,perf.tracks);
       const opts={sampleRate:22050,releaseSec:.5};
       const run=async()=>{
         const b=await engine.renderPerformance(perf,opts);
         for(const s of Object.values(b.stems)){
           if(!Number.isFinite(s.peak)||s.peak<=0||s.left.length!==b.length||s.right.length!==b.length)throw Error('Bad stem');
         }
         return b;
       };
       const base=await run();
       perf.studio={style:'surf_rock',spring:.48,dwell:82,tone:80,capture:'us',amp:'direct',ensemble:'keys'};
       perf.resolvedPrograms.lead={program:27};perf.resolvedPrograms.chords={program:4};
       const wet=await run();
       const changed=Object.keys(base.stems).filter(k=>base.stems[k].left.some((x,i)=>x!==wet.stems[k].left[i]));
       delete perf.studio;
       const move=lib.planBanks({...spec,routeChords:'archtop'},perf.tracks);
       perf.routes=move;
       const shared=await run();
       results.push({parallel,presets:base.actualPresets,changed,shared:shared.actualPresets.chords});
     }finally{engine.dispose();}
   }
   return results;
 },fixture);
 for(const row of result){
   assert.deepEqual(row.presets,{lead:'Archtop Acoustic',chords:'Wurlitzer EP200',bass:'Pick Electric',drums:'Muldjord Acoustic'});
   assert.deepEqual(row.changed,['lead']);assert.equal(row.shared,'Archtop Acoustic');
 }
 assert.equal(loads.filter(p=>p.endsWith('archtop_mic.sf3')).length,2,'one archtop load per engine');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS isolated four-bank probes, shared-bank reuse, single and parallel workers, lead-only captured effects.',result);
}finally{await browser.close();}
