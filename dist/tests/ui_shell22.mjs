// Silent browser smoke test of built HTML, CSS and UI bindings.
// Usage: node tests/ui_shell22.mjs ../docs [--legacy]  (--legacy for v0.21 only)
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';

const legacy=process.argv.includes('--legacy');
const root=path.resolve(process.argv.slice(2).find(v=>!v.startsWith('--')) ??
  fileURLToPath(new URL('../',import.meta.url)));
const base='https://workshop.test/rock-n-rolla/';
const app=await fs.readFile(path.join(root,'dist/app.bundle.js'),'utf8');
// Replace the composition and render entry point only in the intercepted response.
// Fail closed if bundling changes these boundaries. No real worker or bank is served.
const start=app.indexOf('async function generateAndRender(');
const end=app.indexOf('async function runFourCandidateRerank(',start);
assert.ok(start>=0 && end>start && app.indexOf('async function generateAndRender(',start+1)<0,
  'Revisit the silent UI harness after a bundler or controller change');
const shell=app.slice(0,start)+`
  async function generateAndRender() {
    const spec=buildCurrentSpec();
    state.song={spec,seed:state.seed,effDNA:{lead:'silent'},tonic:0,totalBars:1,
      totalEighths:8,durationSec:4,bpm:spec.bpm,meter:spec.meter,
      sections:[{chords:[],chordNames:[],bars:1,gridEighths:8,eighthsPerBar:8,
        name:'Silent fixture',leadEvents:[],drumEvents:[],bassEvents:[],compEvents:[]}]};
    refreshAllViews();
  }
`+app.slice(end);
const files=new Map([
  [base,['text/html',await fs.readFile(path.join(root,'index.html'),'utf8')]],
  [base+'dist/styles.css',['text/css',await fs.readFile(path.join(root,'dist/styles.css'),'utf8')]],
  [base+'dist/app.bundle.js',['text/javascript',shell]]
]);
const browser=await chromium.launch({
  executablePath:process.env.CHROME17||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage']
});
try {
  const page=await browser.newPage({serviceWorkers:'block'});
  page.setDefaultTimeout(6000);
  const errors=[],unexpected=[];
  page.on('pageerror',e=>errors.push(e.stack||e.message));
  await page.addInitScript(()=>{
    const forbidden=class { constructor(){throw Error('No engine or playback in UI shell check');} };
    window.Worker=window.AudioContext=window.OfflineAudioContext=forbidden;
  });
  await page.route('**/*',route=>{
    const url=route.request().url();
    const file=files.get(url);
    if(!file){unexpected.push(url);return route.abort();}
    const [contentType,body]=file;
    return route.fulfill({contentType,body});
  });
  await page.goto(base);
  assert.deepEqual(errors,[]);
  assert.equal(await page.locator('#canonicalGenre option').count(),361);
  assert.equal(await page.locator('#song18 option').count(),105);
  assert.equal(await page.locator('#tab-studio details[open]').count(),0);
  assert.match(await page.locator('#deskInfo').innerText(),/1 bar/);
  const tab=async name=>{
    await page.click('[data-tab="tab-'+name+'"]');
    assert.equal(await page.locator('.tab-pane.active').getAttribute('id'),'tab-'+name);
  };
  for(const width of [1366,320,390]){
    await page.setViewportSize({width,height:720});
    for(const name of ['studio','recording','editor','mixer','recipes','qa']){
      await tab(name);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),
        'Horizontal overflow on '+name+' at '+width);
      if(name!=='studio')continue;
      for(const id of ['genBtn','playBtn','exportDawBtn']){
        const b=await page.locator('#'+id).boundingBox();
        assert(b && b.x>=0 && b.y>=0 && b.x+b.width<=width && b.y+b.height<=720,
          'Offscreen control '+id+' at '+width);
      }
    }
  }
  const choose=async (query,id)=>{
    await tab('studio');
    await page.fill('#findGenre',query);
    await page.selectOption('#subgenreSelect','game:'+id);
    assert.equal(await page.inputValue('#canonicalGenre'),id);
    assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.song.spec.genreId),id);
  };
  await choose('singer','singer_songwriter_folk');
  await tab('recording');
  const selects=legacy?['library17']:['library17','soundMode','routeChords','routeBass','routeDrums'];
  for(const id of selects){
    assert(await page.locator('#'+id).isVisible(),'Missing Recording selector '+id);
    assert(await page.locator('#'+id+' option').count()>=2,'No choices in '+id);
  }
  if(!legacy){
    const modes=await page.locator('#soundMode option').evaluateAll(nodes=>nodes.map(n=>n.value));
    assert(modes.includes('auto') && modes.includes('base'));
  }
  await tab('editor');
  assert.equal(await page.locator('#takeBoard [data-lane]').count(),4);
  await page.click('#viewTab');
  assert.equal(await page.getAttribute('#viewTab','aria-pressed'),'true');
  assert(await page.isDisabled('#applyNote'),'No note should be editable in the silent fixture');
  await tab('qa');
  const text='The transition could use more space.';
  await page.fill('#listenerNotes [name="change"]',text);
  await page.click('#markMoment');
  assert.match(await page.locator('#noteStatus').innerText(),/saved/i);
  const download=page.waitForEvent('download');
  await page.click('#listenerNotes button[type=submit]:not(#copyNotes)');
  const notes=JSON.parse(await fs.readFile(await (await download).path(),'utf8'));
  assert.equal(notes.genreId,'singer_songwriter_folk');
  assert.equal(notes.notes.change,text);
  assert.equal(notes.notes.seconds,'0.0');
  await choose('surf','surf_rock');
  if(!legacy){
    assert(await page.isVisible('#surfChoice'));
    assert.match(await page.innerText('#surfDetail'),/Melodic|Noir|Stomp|Driving|♭III/);
    await page.selectOption('#surfVoice','keys');
    const variable=await page.locator('#tempoFeel').count();
    if(variable)await page.selectOption('#tempoFeel','slow');
    else assert.equal(await page.inputValue('#tempoRange'),'152');
    await page.selectOption('#surfVoice','acoustic');
    assert.match(await page.innerText('#surfDetail'),/IV – I/);
    if(variable)assert(+await page.inputValue('#tempoRange')<=112);
    else assert.equal(await page.inputValue('#tempoRange'),'92');
    await page.selectOption('#surfScale','interchange');
    assert.match(await page.innerText('#surfDetail'),/♭III/);
    if(variable)assert.equal(await page.inputValue('#tempoFeel'),'slow');
    else assert.equal(await page.inputValue('#tempoRange'),'152');
    assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.song.spec.surfChart),'interchange');
    await page.selectOption('#surfScale','double_harmonic_major');
    assert.equal(await page.inputValue('#modeSelect'),'double_harmonic_major');
  }
  await tab('qa');
  assert.equal(await page.inputValue('#listenerNotes [name="change"]'),'');
  await choose('singer','singer_songwriter_folk');
  await tab('qa');
  assert.equal(await page.inputValue('#listenerNotes [name="change"]'),text);
  assert.deepEqual(errors,[]);
  if(!legacy && await page.locator('#tempoFeel').count()){
    // Exercise the real preset and composer bindings without starting audio.
    for(let i=0;i<29;i++){
      const id='session_'+String(i+1).padStart(2,'0');
      const fixture=new URL('./fixtures/v019_baseline/'+id+'.json.gz',import.meta.url);
      const saved=JSON.parse(gunzipSync(await fs.readFile(fixture)));
      const actual=await page.evaluate(index=>{
        document.getElementById('song18').value=String(index);
        document.getElementById('cue18').click();
        const {song,seed}=RNR_WORKSHOP.state;
        return JSON.stringify(RockNRollaEngine.composeFullSong(song.spec,seed).sections);
      },i);
      assert(actual===JSON.stringify(saved.sections),id+' changed its written parts on recall');
    }
    console.log('PASS all 29 original preset controls reconstruct their archived score sections.');
  }
  assert.deepEqual(errors,[]);
  assert.deepEqual(unexpected,[]);
  console.log('PASS silent Studio UI, responsive tabs, style selection, Recording controls, empty editor, feedback drafts and JSON export.');
} finally {await browser.close();}
