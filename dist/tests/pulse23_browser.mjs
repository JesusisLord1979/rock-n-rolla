// Run against a project-path deployment with requests confined to the supplied tree.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {chromium} from 'playwright-core';
const root=path.resolve(process.argv[2]||'.');
const base='https://workshop.test/rock-n-rolla/';
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--mute-audio']});
const page=await browser.newPage({viewport:{width:1366,height:768}});
const errors=[],external=[],requests=[];
page.setDefaultTimeout(90000);
page.on('pageerror',e=>{console.error(e.message);errors.push(e.message);});
await page.route('**/*',async route=>{
  const url=route.request().url();
  if(!url.startsWith(base)){external.push(url);return route.abort();}
  const name=url.slice(base.length)||'index.html';
  requests.push(name);
  const contentType=({js:'text/javascript',html:'text/html',css:'text/css',json:'application/json',wasm:'application/wasm',wav:'audio/wav'})[name.split('.').at(-1)]||'application/octet-stream';
  try{return await route.fulfill({body:await fs.readFile(path.join(root,name)),contentType});}
  catch{errors.push('Missing '+name);return route.fulfill({status:404,body:'Missing'});}
});
await page.addInitScript(()=>{
  const events=window.deviceChecks={contexts:[],mediaURLs:[],revoked:[],workers:[],cancels:0,terminations:0,bounces:0};
  const make=URL.createObjectURL.bind(URL),revoke=URL.revokeObjectURL.bind(URL);
  URL.createObjectURL=o=>{const u=make(o);if(o.type==='audio/wav')events.mediaURLs.push(u);return u;};
  URL.revokeObjectURL=u=>{events.revoked.push(u);return revoke(u);};
  window.AudioContext=class extends AudioContext{
    constructor(settings){super(settings);events.contexts.push(settings?.latencyHint);}
  };
  window.Worker=class extends Worker{
    constructor(url,options){super(url,options);this.path=String(url);events.workers.push(this.path);}
    postMessage(m,...rest){
      if(m.type==='cancel')events.cancels++;
      if(this.path.includes('bounce.js'))events.bounces++;
      return super.postMessage(m,...rest);
    }
    terminate(){if(this.path.includes('spessa'))events.terminations++;return super.terminate();}
  };
});
const tab=name=>page.click('[data-tab="tab-'+name+'"]');
const ready=async()=>{
  await page.waitForFunction(()=>RNR_WORKSHOP.state.engineStatus==='failed'||(RNR_WORKSHOP.state.mixedMaster&&RNR_WORKSHOP.state.engineStatus==='ready'));
  assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.engineError),null);
};
const change=async(id,value)=>page.evaluate(([id,value])=>{
  const el=document.getElementById(id);el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));
},[id,value]);
const state=()=>page.evaluate(()=>RNR_WORKSHOP.getTransportState());
try{
  await page.goto(base);
  await page.waitForFunction(()=>window.RNR_WORKSHOP?.state.song);
  // Shorten the fixture so repeated bounces and cancellation run on small workers.
  await change('structureSelect','simple');
  await change('rate17','22050');
  await ready();
  if(process.env.PULSE_CAPTURE)await page.screenshot({path:process.env.PULSE_CAPTURE+'desk.png'});
  const prepared=await page.evaluate(()=>deviceChecks.mediaURLs.length);
  assert(prepared>0);
  await page.click('#playBtn');
  await page.waitForFunction(()=>RNR_WORKSHOP.getTransportState().pausedAtSec>.12);
  assert.equal((await state()).path,'media');
  assert.deepEqual(await page.evaluate(()=>deviceChecks.contexts),[]);
  await page.click('#playBtn');assert.equal((await state()).transportState,'paused');
  const scrub=await page.locator('#scrubberTrack').boundingBox();
  await page.mouse.click(scrub.x+scrub.width*.15,scrub.y+3);
  const from=(await state()).pausedAtSec;
  assert(from>0.5);
  await page.click('#playBtn');
  await page.waitForFunction(t=>RNR_WORKSHOP.getTransportState().pausedAtSec>t+.05,from);
  assert.equal(await page.evaluate(()=>deviceChecks.mediaURLs.length),prepared);
  await tab('mixer');
  await page.click('[data-stem-mute="drums"]');
  await page.waitForFunction(()=>RNR_WORKSHOP.getTransportState().path==='live');
  assert.deepEqual(await page.evaluate(()=>deviceChecks.contexts),['playback']);
  await page.click('#resetMixerBtn');
  await tab('studio');
  await page.click('#stopBtn');
  assert.equal((await state()).transportState,'stopped');
  console.log('PASS native media playback, pause, seek, resume, mixer handoff and playback latency hint');
  await page.selectOption('#tempoFeel','mid');
  await page.waitForFunction(()=>RNR_WORKSHOP.state.engineStatus==='rendering');
  await page.selectOption('#tempoFeel','fast');
  await ready();
  assert(+await page.inputValue('#tempoRange')>=145);
  await page.locator('#tempoRange').evaluate(el=>{
    el.value='115';el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'));
  });
  await ready();
  await page.check('#lockBpm');await ready();
  await page.click('#genBtn');await ready();
  assert.equal(await page.inputValue('#tempoFeel'),'manual');
  assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.song.bpm),115);
  assert.equal(requests.filter(name=>name.endsWith('GeneralUser-GS.sf3')).length,1);
  const checks=await page.evaluate(()=>deviceChecks);
  assert(checks.cancels>0);assert.equal(checks.terminations,0);
  assert(checks.revoked.includes(checks.mediaURLs[0]));
  console.log('PASS manual tempo lock, warm cancellation, URL cleanup, one main-bank download');
  const prompt=async text=>{
    await tab('studio');
    await page.fill('#promptInput',text);
    await page.click('#parsePromptBtn');
    await ready();
  };
  await prompt('Zydeco 120 BPM');
  await tab('recording');
  assert(await page.evaluate(()=>RNR_WORKSHOP.state.performance.tracks.drums.events.some(e=>e.pitch===74)));
  assert(await page.locator('#routeDrums option[value="acousticKit"]').evaluate(el=>!el.disabled&&el.text.includes('+ GS percussion')));
  await change('routeDrums','acousticKit');await ready();
  assert.equal(await page.inputValue('#routeDrums'),'acousticKit');
  const kit=await page.evaluate(()=>RNR_WORKSHOP.state.stemBundle.actualPresets);
  assert.equal(kit.drums,'Muldjord Acoustic');assert.equal(kit.percussion,'Standard 1');
  assert(await page.isEnabled('#playBtn'));assert(await page.isEnabled('#exportWavBtn'));
  await change('dwell','78');await ready();
  assert.equal(await page.inputValue('#springSend'),'manual');
  assert.equal(await page.inputValue('#springMix'),'36');
  assert.match(await page.innerText('#captureStatus'),/spring · 36%/i);
  console.log('PASS independent hand percussion keeps the recorded kit and a non-Surf dwell edit activates the tank');
  await prompt('1966 garage rock');
  assert.equal(await page.inputValue('#canonicalGenre'),'garage_rock');
  await tab('editor');
  const old=await page.inputValue('#scorePitch');
  await page.fill('#scorePitch',String(+old+1));
  await page.click('#applyNote');await ready();
  await tab('recording');
  await change('routeBass','fingerYR');await ready();
  await change('recording','digital');await ready();
  await tab('editor');await page.click('#undoNote');await ready();
  assert.equal(await page.inputValue('#scorePitch'),old);
  assert.deepEqual(await page.evaluate(()=>{const s=RNR_WORKSHOP.state.song.spec;return [s.routeBass,s.recording];}),['fingerYR','digital']);
  console.log('PASS garage alias and undo across a bank change and era change');
  if(process.env.CHECK_RANK==='1'){
    await tab('recording');await page.click('#neuralRack summary');
    await page.selectOption('#namPreset','deluxe');await page.click('#namPrint');await ready();
    const count=await page.evaluate(()=>deviceChecks.bounces);
    await tab('studio');await page.click('#rerankBtn');
    await page.waitForFunction(()=>RNR_WORKSHOP.state.candidates.length===4&&RNR_WORKSHOP.state.mixedMaster);
    await ready();
    assert.equal(await page.evaluate(()=>deviceChecks.bounces),count+1);
    console.log('PASS Rank 4 with Deluxe Reverb performed one neural amp bounce');
  }
  assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
} catch(error){
  console.error(await page.evaluate(()=>({transport:window.RNR_WORKSHOP?.getTransportState(),status:window.RNR_WORKSHOP?.state.engineStatus,error:window.RNR_WORKSHOP?.state.engineError,checks:deviceChecks,notice:document.getElementById('toastContainer')?.innerText})));
  throw error;
} finally {await browser.close();}
