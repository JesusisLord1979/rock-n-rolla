import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';
const root=process.argv[2] ? path.resolve(process.argv[2]) : fileURLToPath(new URL('../',import.meta.url));
const base = new URL('https://workshop.test/rock-n-rolla-song-workshop/');
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
try {
 const page=await browser.newPage({viewport:{width:400,height:840}});
 const errors=[],external=[];
 page.setDefaultTimeout(120000);
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(!u.href.startsWith(base.href)){external.push(u.href);return route.abort();}
   const name=u.pathname.slice(base.pathname.length)||'index.html';
   const contentType=({js:'text/javascript',css:'text/css',html:'text/html',json:'application/json'})[name.split('.').at(-1)]??'application/octet-stream';
   try {await route.fulfill({contentType,body:await fs.readFile(path.join(root,name))});}
   catch {await route.fulfill({status:404,body:''});}
 });
 await page.goto(base.href);
 const ready=()=>page.waitForFunction(()=>window.RNR_WORKSHOP?.state.mixedMaster && RNR_WORKSHOP.state.engineStatus==='ready');
 await ready();
 assert.equal(await page.locator('#song18 option').count(),105);
 assert.equal(await page.locator('#canonicalGenre option').count(),361);
 for(const width of [1366,390,320,400]){
   await page.setViewportSize({width,height:720});
   for(const id of ['genBtn','playBtn','exportDawBtn']){
     const box=await page.locator('#'+id).boundingBox();
     assert(box && box.y+box.height<=720 && box.x>=0 && box.x+box.width<=width,JSON.stringify({width,id,box}));
   }
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width);
   if(process.env.STUDIO_CAPTURE)await page.screenshot({path:process.env.STUDIO_CAPTURE+width+'.png',fullPage:true});
 }
 assert.equal(await page.locator('#tab-studio details[open]').count(),0);
 assert.equal(await page.locator('#tab-studio #editRoll').count(),0);
 await page.fill('#findGenre','doom metal');
 await page.selectOption('#subgenreSelect','game:doom_metal_u_s_scene');
 await ready();
 const data=()=>page.evaluate(()=>{const s=RNR_WORKSHOP.state;return {id:s.song.spec.genreId,midi:s.song.sections[0].leadEvents[0].midi,ok:s.mixedMaster.metrics.passed};});
 const first=await data();
 assert.equal(first.id,'doom_metal_u_s_scene'); assert(first.ok);
 assert.equal(await page.inputValue('#canonicalGenre'),first.id);
 await page.click('#jumpEditor');
 const pitch=first.midi+1;
 await page.fill('#scorePitch',String(pitch));
 await page.click('#applyNote'); await ready();
 assert.equal((await data()).midi,pitch);
 const download=page.waitForEvent('download');
 await page.click('#saveProject');
 const file=await download;
 assert(file.suggestedFilename().endsWith('.rnrproj'));
 const doc=JSON.parse(await fs.readFile(await file.path(),'utf8'));
 assert.equal(doc.edits.length,1);
 await page.click('#undoNote');await ready();assert.equal((await data()).midi,first.midi);
 await page.click('#redoNote');await ready();assert.equal((await data()).midi,pitch);
 await page.locator('#openProject').setInputFiles({name:'take.rnrproj',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(doc))});
 await page.waitForFunction(()=>document.querySelector('#editStatus').textContent==='Project loaded.'); await ready();
 assert.equal(doc.version,2);
 assert.equal(await page.isEnabled('#undoNote'),true);
 assert.equal(await page.isEnabled('#redoNote'),false);
 assert.deepEqual(await data(),{...first,midi:pitch});
 const ir=await page.evaluate(async()=>{
   const {applyCabinet}=await import('./dist/rnr_engine.esm.js');
   const left=new Float32Array(4096);left[0]=1;
   const stem=await applyCabinet({left,right:left,peak:1},44100,{name:'Test',sampleRate:44100,channels:[[.25,.125]],gainDb:0});
   return Array.from(stem.left.slice(0,2));
 });
 assert(Math.abs(ir[0]-.25)<.0001 && Math.abs(ir[1]-.125)<.0001,JSON.stringify(ir));
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS 361 selectable game IDs, 105 sessions, real doom-metal playback, note editing, undo/redo, project download/import, unnormalized cabinet impulse and zero external calls.');
} finally {await browser.close();}
