// Real offline responses and the bundled UI. No public service is contacted.
import assert from 'node:assert/strict';
import {testStudio} from './support/local26.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';

const root=resolve(process.argv[2]??'../docs');
const {page,base,errors,close}=await testStudio(root);
const change=(id,val)=>page.evaluate(([id,val])=>{
 const el=document.getElementById(id);
 el.value=val;
 if(el.value!==val)throw Error('Missing '+val+' in '+id);
 el.dispatchEvent(new Event('change',{bubbles:true}));
},[id,val]);
const ready=async()=>{
  await page.waitForFunction(()=>window.RNR_WORKSHOP &&
    (RNR_WORKSHOP.state.engineStatus==='failed'||(RNR_WORKSHOP.state.mixedMaster&&RNR_WORKSHOP.state.engineStatus==='ready')));
  assert.equal(await page.evaluate(()=>RNR_WORKSHOP.state.engineError),null);
};
const click=id=>page.locator('#'+id).evaluate(el=>el.click());
const digest=async f=>createHash('sha256').update(await readFile(resolve(root,f))).digest('hex');
try{
  await page.goto(base);await ready();
  console.log('Ready',await page.title());
  assert.equal(await page.locator('#song18 option').count(),105);
  assert.equal(await page.locator('#canonicalGenre option').count(),361);
  await change('releaseTier','launch');
  assert.equal(await page.locator('#subgenreSelect option').count(),5);
  assert(await page.evaluate(()=>innerWidth>=document.documentElement.scrollWidth));
  assert.equal(await page.inputValue('#qaGroup'),'cluster');
  await click('runDistinctivenessBtn');
  await page.waitForFunction(()=>!document.getElementById('runDistinctivenessBtn').disabled);
  const report=await page.evaluate(()=>RNR_WORKSHOP.state.lastQaReport);
  console.log(await page.innerText('#qaConsoleBox'));
  assert(report?.passed);
  assert.equal(report.pairs.length,6);
  assert(report.pairs.every(p=>p.distance>=.28&&p.grooveDelta>0&&p.chordDelta>0));
  for(const r of report.pilotFingerprints){
    assert(r.sampleRate===48000&&r.releaseSec===3.2&&r.peak>0&&r.peak<1);
    assert(Math.abs(r.lufs+14)<=.5,r.id+' '+r.lufs);
    assert.equal(r.presets.bass,'Upright Bass');
    assert.equal(r.presets.drums,r.routes.drums==='brushKit'?'Brush Kit':'Muldjord Acoustic');
    if(r.id==='jump_blues'){
      assert.equal(r.presets.honk,'Tenor Honk');assert.equal(r.presets.lead,'Tenor Saxophone');
      assert.deepEqual(r.laneInserts.honk,['reed_drive']);
    }
    if(r.id==='rhythm_and_blues_original'){
      assert.deepEqual(r.inserts,['deluxe.nam','vintage-us.wav']);
      assert.deepEqual(r.laneInserts.lead,['deluxe.nam','lowpass','vintage-us.wav']);
    }
    if(r.id==='chicago_blues'){
      assert(r.harpTweed&&r.inserts.includes('vintage-us.wav'));
      assert(Object.values(r.presets).includes('Hohner Special 20'));
      const train=r.flavor==='smokestack';
      assert.deepEqual(r.laneInserts.lead,['harp_tweed','vintage-us.wav','slapback']);
      assert.deepEqual(r.laneInserts.direct,train?undefined:['presence','deluxe.nam','vintage-us.wav']);
    }
    if(r.id==='doo_wop'){
      assert(r.inserts.includes('spring-akg.wav'));
      assert.deepEqual(r.laneInserts.oohsPad,['ribbon','hall']);
    }
  }
  for(const file of ['dist/app.bundle.js','dist/spessa_worker.bundle.js','assets/soundfonts/manifest.json'])
    (report.checksums??={})[file]=await digest(file);
  await writeFile('tests/reports/v026-pillar2.json',JSON.stringify(report,null,2)+'\n');
  if(!process.env.QA_ONLY){
    await change('subgenreSelect','game:doo_wop');
    await change('tightness','raw');await ready();
    const state=()=>page.evaluate(()=>{
      const {song,performance,stemBundle,engineStatus}=RNR_WORKSHOP.state;
      return [song.spec.genreId,song.spec.flavor,song.spec.tightness,song.meter,song.bpm,performance.tempo,
              stemBundle?.actualPresets,stemBundle?.inserts,engineStatus,song.spec.recording];
    });
    const [id,flavor,skill,meter,bpm,tempo,presets]=await state();
    assert.equal(id,'doo_wop');assert.equal(skill,'raw');
    assert.equal(meter,flavor==='ballad'?'12/8':'4/4');assert.equal(tempo,bpm*(meter==='12/8'?1.5:1));
    assert.equal(presets.tenor,'Tenor Saxophone');assert.equal(presets.drums,'Brush Kit');
    assert.equal(presets.oohsPad,'Voice Oohs');
    assert(!await page.locator('#dooChoices').evaluate(el=>el.hidden));
    await change('dooLead','clean');await ready();
    assert.equal((await state())[6].lead,'EGuitar Cl. Br. Sm.');
    await click('dooBacking');await ready();
    assert.equal((await state())[6].oohsPad,undefined);
    await change('tightness','tight');await ready();
    assert.equal((await state())[2],'tight');
    assert.equal(await page.inputValue('#performance'),'96');
    for(const [session,variant] of [[90,'smokestack'],[91,'spoonful'],[92,'darlin'],[93,'spoonful'],[95,'honk'],[99,'guitar_sting'],[102,'ballad']]){
      await change('song18',String(session-1));await click('cue18');await ready();
      const row=await state();
      console.log('Session',session,row);
      assert.equal(row[1],variant);assert.equal(row[8],'ready');
      if(session===102){
        assert.equal(row[4],74);
        assert.equal(row[6].oohsPad,'Voice Oohs');
        assert.equal(row[6].lead,'EGuitar Cl. Br. Sm.');
      }
      await click('stopBtn');
    }
    await change('releaseTier','all');
    assert.equal(await page.locator('#subgenreSelect option').count(),361);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS Cluster 1A, real 48 kHz SpessaSynth, no external calls or uncaught errors');
}finally{await close()}
