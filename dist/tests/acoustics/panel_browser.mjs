// Exercise the actual listener package and facilitator page. These synthetic
// submissions only test the handoff. They must never enter a listening report.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
import {resolve,join} from 'node:path';

if(!process.argv[2])throw Error('Pass the private panel directory produced by audition.mjs prepare');
const root=resolve(process.argv[2]);
const base='https://workshop.test/rock-n-rolla/';
const href=name=>base+name;
const key=JSON.parse(await readFile(join(root,'evaluator-key.json')));
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--mute-audio']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[];
page.on('pageerror',err=>errors.push(err.message));
await page.route('**/*',async route=>{
  const url=route.request().url();
  if(!url.startsWith(base)){errors.push('Unexpected URL '+url);return route.abort();}
  const name=url.slice(base.length);
  if(!/^(?:evaluate\.html|listeners\/(?:index\.html|session-[1-5]\.html|audio\/[0-9a-f-]+\.wav))$/.test(name)){
    errors.push('Invalid panel resource '+name);return route.abort();
  }
  return route.fulfill({body:await readFile(join(root,name)),contentType:name.endsWith('.wav')?'audio/wav':'text/html'});
});
const capture=async id=>{
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(process.env.PANEL_QA)await page.screenshot({path:process.env.PANEL_QA+'/'+id+'.png',fullPage:true});
};
try{
  await page.goto(href('listeners/index.html'));
  assert.equal(await page.locator('#sessions a').count(),5);
  await capture('lobby');
  await page.locator('#sessions a').first().click();
  await page.waitForFunction(()=>clipA.readyState>=1&&clipB.readyState>=1);
  assert.deepEqual(await page.evaluate(()=>[clipA.duration,clipB.duration]),[30,30]);
  assert(!(await page.content()).includes('"answer":'));
  await capture('pair');
  await page.evaluate(()=>clipA.play());
  await page.waitForFunction(()=>clipA.currentTime>.2);
  await page.evaluate(()=>clipB.play());
  await page.waitForFunction(()=>clipA.paused && !clipB.paused && clipB.currentTime>.3);
  await page.click('#markB');
  assert.equal(await page.inputValue('select[name=clip]'),'B');
  assert(+await page.inputValue('[name=moment]')>0);
  await page.fill('[name=issue]','QA fixture · <b>percussion</b>');
  await page.reload();
  assert.equal(await page.inputValue('[name=issue]'),'QA fixture · <b>percussion</b>');
  for(let i=0;i<key.sessions[0].trials.length;i++){
    await page.locator('#options label').first().click();
    await page.click('#next');
  }
  const download=page.waitForEvent('download');
  await page.click('#save');
  const response=JSON.parse(await readFile(await (await download).path()));
  assert.equal(response.session,key.sessions[0].id);
  assert.equal(Object.keys(response.answers).length,key.sessions[0].trials.length);
  assert.equal(response.feedback[key.sessions[0].trials[0].id].clip,'B');
  await page.goto(href('evaluate.html'));
  const entries=key.sessions.map((s,i)=>({name:'fixture-'+i+'.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify(i===0?response:{panel:key.id,session:s.id,
      answers:Object.fromEntries(s.trials.map(t=>[t.id,t.options[0]]))}))}));
  await page.setInputFiles('#responses',[entries[0],...entries.slice(0,4)]);
  await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('duplicate'));
  await page.setInputFiles('#responses',entries);
  await page.waitForSelector('#save:visible');
  assert((await page.innerText('#notes')).includes('<b>percussion</b>'));
  assert.equal(await page.locator('#notes b').count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS two 30-second clips, one playing at a time, timestamp, local draft, download and facilitator import. No listener scores recorded.');
}finally{await browser.close();}
