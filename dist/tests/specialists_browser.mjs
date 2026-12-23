// Simulate the Pages origin in Chromium with no remote requests.
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(process.argv[2]||'.');
const base='https://workshop.test/rock-n-rolla/';
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--mute-audio']});
try{
 const page=await browser.newPage();
 const external=[], errors=[], requests=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async route=>{
   const url=route.request().url();
   if(!url.startsWith(base)){external.push(url);return route.abort();}
   const name=url.slice(base.length)||'index.html';
   if(name.endsWith('.sf3'))requests.push(name);
   const contentType={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[extname(name)]||'application/octet-stream';
   try{return await route.fulfill({contentType,body:await readFile(resolve(root,name))});}
   catch{return route.fulfill({status:404,body:'Not found'});}
 });
 page.setDefaultTimeout(90000);
 await page.goto(base);
 await page.waitForFunction(()=>window.RNR_WORKSHOP?.state.mixedMaster?.metrics.passed);
 assert.equal(await page.locator('#library17 optgroup option').count(),20);
 assert.deepEqual([...new Set(requests)],['assets/soundfonts/GeneralUser-GS.sf3'],'no inactive specialist loaded at startup');
 const select=async id=>page.locator('#library17').evaluate((el,value)=>{
   window.RNR_WORKSHOP.state.rate17='22050';
   el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));
 },id);
 for(const [id,role,expected] of [
  ['membraneBanjo','lead','Membrane Banjo'],['slapUpright','bass','Slap Upright'],
  ['resonantKit','drums','Resonant Analog'],['punchKit','drums','Punch Analog']
 ]){
   await select(id);
   await page.waitForFunction(({role,expected})=>{
      const state=window.RNR_WORKSHOP.state;
      return state.engineStatus==='failed'||state.stemBundle?.actualPresets?.[role]===expected;
   },{role,expected});
   const play=await page.evaluate(role=>{
     const {stemBundle,mixedMaster}=RNR_WORKSHOP.state;
     return [stemBundle?.actualPresets?.[role],stemBundle?.stems[role]?.peak,mixedMaster?.metrics.passed];
   },role);
   assert.equal(play[0],expected);assert(play[1]>0);assert(play[2]);
   console.log(id,role,expected,play[1]);
 }
 assert.equal(requests.filter(path=>path.includes('/specialist/')).length,2,'changing voices in the same SF3 should reuse its worker');
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 console.log('PASS specialist selection for lead, bass, drums and same-bank reuse');
} finally {await browser.close();}
