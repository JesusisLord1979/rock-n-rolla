// Exercise the player, feedback form and automatic organ route. The scripted
// guesses are deliberately all the same and never count as listener evidence.
import {resolve} from 'node:path';
import {testStudio} from './support/local26.mjs';
import assert from 'node:assert/strict';
const {base,page,errors,close}=await testStudio(resolve(process.argv[2]??'../docs'));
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
  await page.goto(base+'listen26/index.html');
  const trials=new Set();
  for(let i=0;i<12;i++){
    assert(await page.locator('#result').isHidden());
    const choice=page.locator('#choices button').first();
    assert(await choice.isDisabled());
    await page.click('#play');
    await page.waitForFunction(()=>!document.querySelector('#choices button').disabled);
    const [url,secs]=await page.evaluate(()=>[document.querySelector('audio').src,document.querySelector('audio').duration]);
    assert(/\/[0-9a-f]+\.wav$/.test(url));assert.equal(secs,4.8);
    trials.add(url);
    await choice.click();
    await page.fill('#note','test entry '+i);
    await page.click('#next');
  }
  assert.equal(trials.size,12);
  await page.waitForSelector('#report');
  assert.match(await page.innerText('#score'),/^3 of 12/);
  assert.match(await page.inputValue('#report'),/test entry 11/);
  assert.deepEqual(errors,[]);
  console.log('PASS mobile blind panel mechanics only. Human review still required.');
}finally{await close()}
