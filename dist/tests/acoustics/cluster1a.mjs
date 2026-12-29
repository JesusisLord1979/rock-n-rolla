// Re-run with the report's recorded seeds. Use --fresh to create a new panel.
import {build} from 'esbuild';
import {randomInt,createHash} from 'node:crypto';
import {readFile,writeFile,mkdir,unlink} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {testStudio} from '../support/local26.mjs';
import {auditPairs,launchIds} from '../../src/qa/launch.js';
import {roots} from '../../src/genres/idioms/profiles.js';
import {createGenreSpec} from '../../src/genres/catalog_361.js';
import {APP_VERSION} from '../../src/constants.js';

const fresh=process.argv.includes('--fresh'),report='tests/reports/v026-cluster1a.json';
const previous=fresh?null:JSON.parse(await readFile(report));
const hash=data=>createHash('sha256').update(data).digest('hex');
const unique=new Set();
function draw(id,flavor){
  let seed;
  do{seed=randomInt(1,0x7fffffff)}while(unique.has(seed)||flavor&&createGenreSpec(id,{seed}).flavor!==flavor);
  unique.add(seed);return seed;
}
const plan=previous?.plan??launchIds.map(id=>{
  const flavors=Object.keys(roots[id].flavors);
  return {id,seeds:Array.from({length:10},(_,i)=>draw(id,flavors[i]))};
});
const trials=[],rows=[];
const {base,page,close,errors}=await testStudio(resolve('../docs'));
try{
  const source=(await build({entryPoints:['src/qa/launch.js'],bundle:true,write:false,format:'iife',globalName:'QA26'})).outputFiles[0].text;
  await page.goto(base+'probe.html');
  await page.addScriptTag({content:source});
  await page.evaluate(async()=>{
    const g=await import('./dist/rnr_engine.esm.js');
    window.engine=g.createSpessaAudioEngine({parallel:false});
    await engine.initBank();
  });
  for(let i=0;i<10;i++)for(const {id,seeds} of plan){
    const seed=seeds[i];
    const result=await page.evaluate(async({id,seed,sample})=>{
      const {row,master}=await QA26.renderStudy(engine,id,seed,8,{tightness:'working'});
      if(!sample)return {row};
      // 4.8 seconds from the opening mono master, with a short click-free exit.
      const frames=230400,pcm=new DataView(new ArrayBuffer(frames*2));
      for(let j=0;j<frames;j++){
        if(master.left[j]!==master.right[j])throw Error('Expected mono '+id);
        pcm.setInt16(j*2,Math.round(master.left[j]*32767*Math.min(1,(frames-1-j)/1440)),true);
      }
      const bytes=new Uint8Array(pcm.buffer);
      let s='';
      for(let k=0;k<bytes.length;k+=16384)s+=String.fromCharCode(...bytes.subarray(k,k+16384));
      return {row,data:btoa(s)};
    },{id,seed,sample:i<3});
    const r=result.row;
    console.log(i+1,id,r.flavor,r.bpm,r.lufs,r.peak.toFixed(3),r.presets.lead);
    assert(r.peak>0&&r.peak<1&&r.sampleRate===48000&&r.releaseSec===3.2);
    assert.equal(r.presets.bass,'Upright Bass');
    assert.equal(r.presets.drums,r.routes.drums==='brushKit'?'Brush Kit':'Muldjord Acoustic');
    assert(Math.abs(r.lufs+14)<=.5);
    if(id==='chicago_blues')assert(r.harpTweed&&r.inserts.includes('vintage-us.wav'));
    if(id==='jump_blues')assert.equal(r.presets.honk,'Tenor Honk');
    if(id==='rhythm_and_blues_original')assert.deepEqual(r.inserts,['deluxe.nam','vintage-us.wav']);
    if(result.data){
      const pcm=Buffer.from(result.data,'base64');
      const h=Buffer.alloc(44);
      h.write('RIFF');h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);
      h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(48000,24);
      h.writeUInt32LE(96000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
      const file=Buffer.concat([h,pcm]);
      const name=hash(file).slice(0,22);
      trials.push({name,answer:hash(name+'/'+launchIds.indexOf(id)),file});
    }
    rows.push(r);
  }
  assert.deepEqual(errors,[]);
}finally{await close()}
function meanMap(rows,key){
  const data={};
  for(const r of rows)for(const [k,val] of Object.entries(r[key]))data[k]=(data[k]||0)+val/rows.length;
  return data;
}
const averages=launchIds.map(id=>{
  const group=rows.filter(r=>r.id===id);
  return {id,bpm:group.reduce((n,r)=>n+r.bpm,0)/group.length,
    lead:[...new Set(group.map(r=>r.lead))].sort().join('/'),
    ...Object.fromEntries(['features','pocket','progression'].map(k=>[k,meanMap(group,k)]))};
});
const matrix=auditPairs(averages);
for(const pair of matrix.pairs){
  assert(pair.differentLead&&pair.grooveDelta>0&&pair.chordDelta>0&&pair.centroidDeltaHz>0&&pair.densityDelta>0);
}
assert(matrix.passed);
const rounds=Array.from({length:10},(_,i)=>auditPairs(rows.slice(i*4,i*4+4)).pairs[0]);
assert(rounds.every(p=>p.pass));
const trialIds=trials.map(t=>t.name).sort();
const assets={};
for(const name of ['assets/soundfonts/manifest.json','dist/spessa_worker.bundle.js','dist/rnr_engine.esm.js'])
  assets[name]=hash(await readFile('../docs/'+name));
const diagnostics={version:APP_VERSION,plan,assets,trialIds,averages,matrix,closestPerRound:rounds,rows};
const update=process.argv.includes("--update");
if(previous&&!update)assert.deepEqual(trialIds,previous.trialIds,'Audition WAVs differ from the current reference');
if(fresh||update){
  await mkdir('listen26/audio',{recursive:true});
  for(const {name,file} of trials)await writeFile('listen26/audio/'+name+'.wav',file);
  const html=await readFile('tests/acoustics/panel26.html','utf8');
  const lookup=trials.map(({name,answer})=>({name,answer})).sort((a,b)=>a.name.localeCompare(b.name));
  await writeFile('listen26/index.html',html.replace('__TRIALS__',JSON.stringify(lookup)));
  const stale=previous??await readFile(report,'utf8').then(JSON.parse).catch(()=>null);
  await writeFile(report,JSON.stringify(diagnostics,null,2)+'\n');
  for(const name of stale?.trialIds??[]){
    if(/^[0-9a-f]{22}$/.test(name)&&!trialIds.includes(name)){
      await unlink('listen26/audio/'+name+'.wav').catch(e=>{if(e.code!=='ENOENT')throw e});
    }
  }
}
console.log('40 masters, 12 blind trials. Nearest mean pair',matrix.pairs[0]);
