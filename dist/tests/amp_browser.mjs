// Chromium NAM check, run from the Workshop folder. Pass ../docs to test the Pages build.
// NAM_TEST_FILE is for local compatibility checks only.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import {chromium} from 'playwright-core';

const root=resolve(process.argv[2]??'.');
const prefix='/rock-n-rolla/';
const server=createServer(async (request,response)=>{
  const url=new URL(request.url,'http://localhost');
  const name=url.pathname.slice(prefix.length);
  if (!url.pathname.startsWith(prefix)) return response.writeHead(404).end();
  if (!name) return response.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Amp test</title>');
  const path=resolve(root,name);
  if(!path.startsWith(root+sep))return response.writeHead(400).end();
  const mime=({wasm:'application/wasm',js:'application/javascript',html:'text/html',json:'application/json',css:'text/css'})[name.split('.').at(-1)]??'application/octet-stream';
  try{
    const bytes=await readFile(path);
    response.writeHead(200,{'Content-Type':mime}).end(bytes);
  } catch{response.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port+prefix;
const browser=await chromium.launch({executablePath:process.env.CHROME17??'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});
try{
  const page=await browser.newPage();
  const external=[],errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
    const url=route.request().url();
    if (!url.startsWith(origin)){external.push(url);return route.abort();}
    return route.continue();
  });
  await page.goto(origin);
  const capture=process.env.NAM_TEST_FILE ? await readFile(process.env.NAM_TEST_FILE,'utf8'):null;
  const wasm=process.env.NAM_RUNTIME ? [...await readFile(process.env.NAM_RUNTIME)]:null;
  const result=await page.evaluate(async ({json,wasm})=>{
    const {applyNeuralAmp,attachLiveAmp,ampPresets,validateAmp,setNAMRuntime}=await import('./dist/rnr_engine.esm.js');
    if(typeof setNAMRuntime!=='function')throw Error('Missing runtime loader.');
    let rejected=false;
    try{await setNAMRuntime(new Uint8Array([0]).buffer);}catch{rejected=true;}
    if(!rejected)throw Error('Accepted unverified runtime.');
    if(wasm)await setNAMRuntime(new Uint8Array(wasm).buffer);
    const presets=Object.keys(ampPresets);
    const rigs=presets.map(preset=>({preset,driveDb:3,cabinet:'open'}));
    if(json)rigs.push({preset:'custom',driveDb:0,cabinet:'closed',capture:{name:'local.nam',json}});
    const source=new Float32Array(22053);
    for (let i=0;i<source.length;i++)source[i]=.14*Math.sin(i*.134)*Math.exp(-i/9600);
    const stem={left:source,right:source,peak:.14};
    const invalid=[{preset:'custom',driveDb:0,cabinet:'none',capture:{name:'bad.nam',json:'{}'}},
      {...rigs[0],driveDb:99},{...rigs[0],cabinet:'unknown'}];
    for(const rig of invalid){
      let rejected=false;
      try{validateAmp(rig);}catch{rejected=true;}
      if(!rejected)throw Error('Accepted invalid model or control.');
    }
    const signal=new AbortController();
    const cancelled=applyNeuralAmp(stem,44100,rigs[0],{signal:signal.signal});
    signal.abort();
    const code=await cancelled.then(()=>null,e=>e.code);
    const runs=[];
    for(const rig of [...rigs,{...rigs[0],cabinet:'none'},{...rigs[0],cabinet:'closed'},rigs[0]]) {
      const out=await applyNeuralAmp(stem,22050,rig);
      if(out.left.length!==source.length||out.right.length!==source.length||out.left===out.right||
          !(out.peak>.001&&out.peak<=.881)||!out.left.every(Number.isFinite)||!out.right.every(Number.isFinite))
        throw Error('Invalid signal from '+rig.preset);
      runs.push(await crypto.subtle.digest('SHA-256',out.left.buffer).then(b=>Array.from(new Uint8Array(b)).join('-')));
    }
    for(const [rig,sampleRate] of [[rigs[0],44100],[rigs.find(r=>r.preset==='deluxe'),48000]]){
      const context=new AudioContext({sampleRate});
      await context.resume();
      try{
        const insert=await attachLiveAmp(context,rig);
        const src=context.createBufferSource();
        src.buffer=context.createBuffer(1,source.length,sampleRate);
        src.buffer.copyToChannel(source,0);
        const meter=context.createAnalyser();
        src.connect(insert.input);
        insert.output.connect(meter).connect(context.destination);
        src.start();
        await new Promise(resolve=>setTimeout(resolve,140));
        const measurements=new Float32Array(meter.fftSize);
        meter.getFloatTimeDomainData(measurements);
        if(!measurements.some(n=>Math.abs(n)>.001))throw Error('Silent NAM worklet');
        src.stop();await insert.dispose();
      } finally{await context.close();}
    }
    const repeat=runs.pop();
    return {code,count:runs.length,distinct:new Set(runs).size,repeat:runs[0]===repeat};
  },{json:capture,wasm});
  assert.equal(result.code,'RENDER_CANCELED');
  assert.equal(result.count,capture?7:6);
  assert.equal(result.distinct,result.count);
  assert(result.repeat);
  assert.deepEqual(external,[]);
  assert.deepEqual(errors,[]);
  // Mount a deliberately corrupt response under an explicit host asset URL.
  await page.route(origin+'broken/deluxe.nam',r=>r.fulfill({body:'{}'}));
  const message=await page.evaluate(async()=>{
    const {applyNeuralAmp}=await import('./dist/rnr_engine.esm.js');
    const x=Float32Array.of(1,0,0,0);
    return applyNeuralAmp({left:x,right:x,peak:1},48000,
      {preset:'deluxe',driveDb:0,cabinet:'none'}, {assetBaseUrl:'broken/'})
      .then(()=>null,e=>e.message);
  });
  assert.match(message,/integrity failure/);
  console.log('PASS NAM worklet and worker, model and IR differentiation, rate conversion, exact replay, invalid models and cancellation.');
  if (process.env.NAM_MODULE_ONLY!=='1'){
    page.setDefaultTimeout(120000);
    await page.goto(origin+'index.html');
    const ready=()=>page.waitForFunction(()=>window.RNR_WORKSHOP?.state.mixedMaster?.metrics?.passed);
    await ready();
    const peak=()=>page.evaluate(()=>RNR_WORKSHOP.state.stemBundle.stems.lead.peak);
    const before=await peak();
    // An empty HTTP cache cannot mask missing offline assets. Cold-load the
    // amp worker, its module imports and its WASM after severing the network.
    await page.locator('#saveOffline').evaluate(button=>button.click());
    await page.waitForFunction(()=>navigator.serviceWorker.controller &&
      document.querySelector('#offlineStatus').textContent==='Saved for offline use.');
    await page.context().setOffline(true);
    await page.locator('[data-tab="tab-recording"]').click();
    await page.locator('#neuralRack > details > summary').click();
    await page.selectOption('#namPreset','copper');
    await page.click('#namPrint');
    await page.waitForFunction(()=>document.querySelector('#namStatus').textContent.startsWith('Applied'));
    await ready();
    assert.notEqual(await peak(),before);
    assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.song.spec.neuralAmp.preset),'copper');
    await page.click('#namOff');
    await ready();
    assert.equal(await peak(),before);
    assert.deepEqual(external,[]);
    assert.deepEqual(errors,[]);
    console.log('PASS disconnected NAM lead insert and bypass restore the original SF3 playback.');
  }
}finally{await browser.close();server.close();}
