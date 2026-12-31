// Exercise the player, feedback form and automatic organ route. The scripted
// guesses are deliberately all the same and never count as listener evidence.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {testStudio} from './support/local26.mjs';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]??'../docs');
const {base,page,errors,close}=await testStudio(root);
try{
  await page.goto(base+'probe.html');
  const result=await page.evaluate(async()=>{
    const game=await import('./dist/rnr_engine.esm.js');
    const engine=game.createSpessaAudioEngine({parallel:false});
    try{
      await engine.initBank();
      const song=game.composeGenreSong('soul_jazz',79,{structure:'simple',library17:'b3',routeChords:'livingPiano'});
      song.sections=song.sections.slice(0,1);
      const perf=engine.buildPerformance(song);
      const bundle=await engine.renderPerformance(perf);
      const lead=bundle.stems.lead;
      return {lead:bundle.actualPresets.lead,keys:bundle.actualPresets.chords,amp:perf.studio.capture,
        peak:lead.peak,stereo:lead.left.some((v,i)=>Math.abs(v-lead.right[i])>.0001)};
    }finally{engine.dispose()}
  });
  console.log('Organ playback',result);
  assert.equal(result.lead,'B3 Drawbar');
  assert.equal(result.keys,'Living Room Piano');
  assert.equal(result.amp,'off');assert(result.stereo&&result.peak>0);
  await page.goto(base+'chicago/index.html');
  const trials=new Set();
  await page.setViewportSize({width:375,height:735});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  for(let i=0;i<4;i++){
    assert(await page.isDisabled('#next'));
    assert(!await page.isVisible('#result'));
    const src=await page.locator('audio').evaluate(async a=>{
      a.playbackRate=4;
      await a.play();
      return a.currentSrc;
    });
    trials.add(src);
    await page.waitForFunction(()=>document.querySelector('audio').ended);
    assert.equal(await page.locator('audio').evaluate(a=>a.duration),4.8);
    await page.selectOption('#groove',{label:'Unsure'});
    await page.selectOption('#pitch',{label:'Unsure'});
    await page.fill('#notes','Question '+i);
    if(i===1){
      await page.click('#back');
      assert.equal(await page.inputValue('#notes'),'Question 0');
      await page.click('#next');
      assert.equal(await page.inputValue('#notes'),'Question 1');
    }
    await page.click('#next');
  }
  assert.equal(trials.size,4);
  assert.equal(await page.innerText('#summary'),'0 of 4 grooves identified');
  const receipt=await page.inputValue('#report');
  for(const n of [90,91,92,93])assert(receipt.includes('Session '+n));
  console.log('PASS four Chicago samples, mobile controls, local feedback and reveal');
  await checkPanel(base+'listen26/index.html');
  // Chromium normally supplies Web Crypto even to a locally opened file.
  await page.addInitScript(()=>Object.defineProperty(globalThis,'crypto',{value:undefined}));
  await checkPanel(base+'listen26/index.html',true);
  // Managed Chromium builds may disallow file: navigation. Run this
  // additional transport check where the local file scheme is available.
  if(process.env.CHECK_FILE_PANEL==='1')
    await checkPanel(pathToFileURL(resolve(root,'listen26/index.html')).href,true);
  assert.deepEqual(errors,[]);
  console.log('PASS mobile and local blind panel mechanics, including scoring retry. Human review still required.');
}finally{await close()}

async function checkPanel(address,retry=false){
  await page.goto(address);
  if(retry)assert(await page.evaluate(()=>globalThis.crypto===undefined));
  const trials=[];
  for(let i=0;i<12;i++){
    assert(await page.locator('#result').isHidden());
    const choice=page.locator('#choices button').first();
    assert(await choice.isDisabled());
    await page.click('#play');
    await page.waitForFunction(()=>!document.querySelector('#choices button').disabled);
    const [url,secs]=await page.evaluate(()=>[document.querySelector('audio').src,document.querySelector('audio').duration]);
    const match=url.match(/\/([0-9a-f]+)\.wav$/);
    assert(match);assert.equal(secs,4.8);
    trials.push(match[1]);
    await choice.click();
    await page.fill('#note','test entry '+i);
    if(retry&&i===11){
      // Interrupt scoring once. Do not change the deck or the submitted picks.
      await page.evaluate(()=>{
        const original=window.digestLocal;
        window.digestLocal=()=>{
          window.digestLocal=original;
          throw Error('Simulated scoring failure');
        };
      });
    }
    await page.click('#next');
    if(retry&&i===11){
      const retryButton=page.getByRole('button',{name:'Retry results'});
      await retryButton.waitFor({timeout:5000});
      assert(await page.locator('#result').isHidden());
      assert.match(await page.innerText('#status'),/12 choices are saved/);
      assert.equal(await choice.getAttribute('aria-pressed'),'true');
      assert.equal(await page.inputValue('#note'),'test entry 11');
      await retryButton.click();
    }
  }
  assert.equal(new Set(trials).size,12);
  await page.waitForSelector('#report');
  assert.match(await page.innerText('#score'),/^3 of 12/);
  const lines=(await page.inputValue('#report')).split('\n').slice(2);
  assert.equal(lines.length,24);
  for(const [i,name] of trials.entries()){
    assert(lines[2*i].startsWith(name.slice(0,7)+' · Chicago Blues → '));
    assert.equal(lines[2*i+1],'test entry '+i);
  }
}
