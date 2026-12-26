// Complete run_distinctiveness_matrix.mjs with the browser's real spring
// and speaker impulses. The CLI and browser use exactly the same written
// performance, audition seed, master settings, sample rate and FFT.
import {chromium} from 'playwright-core';
import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {distanceMatrix} from './features.mjs';
import {GENRE_CATALOG} from '../../dist/rnr_engine.esm.js';

const {values:args}=parseArgs({options:{
  source:{type:'string'},output:{type:'string'},cache:{type:'string'},warm:{type:'boolean'},
  styles:{type:'string'}
}});
if(!args.cache||!args.warm&&(!args.source||!args.output||args.styles))
  throw Error('Use --source REPORT --output FULL_REPORT --cache DIR or --warm --cache DIR [--styles id,id]');
const root=fileURLToPath(new URL('../../',import.meta.url));
const read=name=>fs.readFileSync(join(root,name));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const version=digest(read('dist/rnr_engine.esm.js'));
const worker=digest(read('dist/spessa_worker.bundle.js'));
const fromDisk=file=>file.endsWith('.gz')?gunzipSync(fs.readFileSync(file)):fs.readFileSync(file);
const source=args.source&&fromDisk(args.source);
const prior=source&&JSON.parse(source);
const roster=GENRE_CATALOG.map(row=>row.id);
if(prior&&(prior.engineSha256!==version||prior.rendererSha256!==worker||
    prior.seed!==12345||prior.targetBars!==100||prior.study||prior.sampleRate!==22050||
    prior.errors.length||prior.rows.length!==roster.length||!prior.rosterChecked||
    prior.rows.some((row,i)=>row.id!==roster[i]||row.failures.length||row.bars<100||!row.clipSha256)))
  throw Error('Run the complete 100-bar catalog check for this build first');
const selected=args.styles?.split(',')||roster;
if(selected.some(id=>!roster.includes(id)))throw Error('Unknown style');
const captures=JSON.parse(read('assets/captures/manifest.json'));
for(const [name,entry] of Object.entries(captures))
  if(digest(read('assets/captures/'+name))!==entry.sha256)throw Error('Bad capture '+name);
const banks=JSON.parse(read('assets/soundfonts/manifest.json'));
for(const bank of banks.banks)
  if(digest(read(bank.path))!==bank.sha256)throw Error('Bad bank '+bank.id);
const analysis=(await build({entryPoints:[join(root,'tests/acoustics/features.mjs')],bundle:true,write:false,format:'esm'})).outputFiles[0].contents;
const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--mute-audio']});
const shared=read('dist/rnr_engine.esm.js').toString().split(/(?=^\/\/ src\/)/m)
  .filter(s=>!/^\/\/ src\/genres\/(?:canonical|archetypes\/[\w-]+)\.json\r?\n/.test(s)).join('');
const fingerprint=digest(JSON.stringify([digest(fs.readFileSync(new URL(import.meta.url))),browser.version(),
  digest(analysis),digest(shared),worker,banks,captures]));
const cache=join(args.cache,fingerprint);
fs.mkdirSync(cache,{recursive:true});
const page=await browser.newPage();
const origin='https://workshop.test';
const allow=new Set(['/dist/rnr_engine.esm.js','/dist/spessa_worker.bundle.js','/assets/soundfonts/manifest.json',
  ...banks.banks.map(b=>'/'+b.path),...Object.keys(captures).map(k=>'/assets/captures/'+k)]);
const failed=[];
try{
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin){failed.push(url.href);return route.abort();}
    const file=url.pathname;
    if(file==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Recorded rig check</title>'});
    if(file==='/analysis.js')return route.fulfill({contentType:'text/javascript',body:Buffer.from(analysis)});
    if(!allow.has(file)){failed.push(file);return route.abort();}
    const contentType=file.endsWith('.js')?'text/javascript':file.endsWith('.json')?'application/json':
      file.endsWith('.wav')?'audio/wav':'application/octet-stream';
    return route.fulfill({contentType,body:read(file.slice(1))});
  });
  await page.goto(origin+'/');
  await page.evaluate(async()=>{
    window.e=await import('./dist/rnr_engine.esm.js');
    window.qa=await import('./analysis.js');
    window.engine=e.createSpessaAudioEngine({parallel:false});
    await engine.initBank();
  });
  const rows=[];
  let wet=0;
  for(const id of selected){
    const base=prior?.rows.find(row=>row.id===id);
    const plan=await page.evaluate(async id=>{
      let bars=0;
      window.takes=[];
      const program=[];
      while(bars<100){
        const seed=(12345+Math.imul(0x9e3779b9,program.length))>>>0;
        const song=e.composeGenreSong(id,seed);
        const perf=engine.buildPerformance(song),s=perf.studio;
        if(!perf.resolvedPrograms.allResolved||!song.totalBars)throw Error('Invalid performance '+id);
        bars+=song.totalBars;
        const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(perf)));
        program.push({seed,bars:song.totalBars,performanceSha256:Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join(''),
          spring:s.spring||0,capture:!s.bypassLeadAmp&&s.capture&&s.capture!=='off'?s.capture:null});
        takes.push(perf);
      }
      return program;
    },id);
    if(base&&(plan.length!==base.takes.length||plan.some((t,i)=>t.performanceSha256!==base.takes[i].performanceSha256||
      base.takes[i].seed!==t.seed||base.takes[i].bars!==t.bars)))throw Error('Browser and CLI scores disagree for '+id);
    if(plan.every(t=>!t.capture&&!t.spring)){
      if(base)rows.push(base);
      continue;
    }
    wet++;
    const key=digest(JSON.stringify([id,plan]));
    const file=join(cache,key+'.json'),wav=join(cache,key+'.wav');
    let result=fs.existsSync(file)&&JSON.parse(fs.readFileSync(file));
    if(!result||!fs.existsSync(wav)||digest(fs.readFileSync(wav))!==result.clipSha256){
      result=await page.evaluate(async plan=>{
        const sr=22050;
        const stats=qa.accumulator(),out={takes:[],failures:[]};
        for(const [i,perf] of takes.entries()){
          const b=await engine.renderPerformance(perf,{sampleRate:sr,releaseSec:2});
          const m=e.mixAndMasterStems(b,{matchLevel:true,targetLufs:-14,normalizeLufs:true});
          const {peak,clips}=qa.pcmHealth(m);
          for(const [role,stem] of Object.entries(b.stems)){
            const h=qa.pcmHealth(stem);
            if(h.clips||(!perf.tracks[role].silent&&!(h.peak>1e-7)))throw Error('Unhealthy stem '+role);
          }
          if(clips||m.metrics.nanCount||!Number.isFinite(m.metrics.lufs)||Math.abs(m.metrics.lufs+14)>.5)
            throw Error('Invalid captured master');
          const frames=Math.min(m.left.length,Math.floor(sr*perf.musicalDurationSec));
          qa.addSpectrum(stats,m,frames);
          qa.addStemEnergy(stats,b.stems,frames);
          qa.addScore(stats,perf);
          out.takes.push({...plan[i],seconds:perf.musicalDurationSec,lufs:m.metrics.lufs,peak,clips,
            routes:perf.routes,actualPresets:b.actualPresets,rendererMs:b.renderTimeMs});
          if(!i){
            const start=Math.floor((frames-30*sr)/2);
            if(start<0)throw Error('Audition shorter than 30 seconds');
            const wav=new Uint8Array(e.encodeStereoWAV(m.left.subarray(start,start+30*sr),m.right.subarray(start,start+30*sr),sr));
            let encoded='';
            for(let j=0;j<wav.length;j+=24576)encoded+=btoa(String.fromCharCode(...wav.subarray(j,j+24576)));
            out.clip=encoded;
          }
        }
        out.features=qa.summarize(stats);
        return out;
      },plan);
      const bytes=Buffer.from(result.clip,'base64');
      if(bytes.length!==44+30*22050*4)throw Error('Invalid clip length');
      result.clipSha256=digest(bytes);
      delete result.clip;
      fs.writeFileSync(wav,bytes);
      fs.writeFileSync(file,JSON.stringify(result));
      console.log(id,plan.reduce((s,p)=>s+p.bars,0),'bars with captures');
    }
    if(failed.length)throw Error('Unexpected requests '+failed);
    if(base){
      if(result.takes.some((t,i)=>Object.entries(t.actualPresets).some(([k,v])=>v!==base.takes[i].actualPresets[k])))
        throw Error('Preset disagreement for '+id);
      rows.push({...base,...result,rigCache:key});
    }
  }
  if(!prior){console.log('Cached browser measurements for',wet,'styles. No decision made.');}
  else{
    const matrix=distanceMatrix(rows);
    const passed=matrix.pairs.every(p=>p.pass);
    const report={...prior,processing:'Default automatic signal path including AKG tank and Vintage US / UK cabinets. Optional custom and neural inserts off.',
      scope:'catalog-with-captures',captureEvidence:{baseSha256:digest(source),fingerprint,browser:browser.version(),wet,
        capturesSha256:digest(read('assets/captures/manifest.json'))},rows,matrix,passed};
    fs.writeFileSync(args.output,JSON.stringify(report,null,2)+'\n');
    console.log(passed?'PASS':'FAIL',wet,'styles printed through recorded responses,',matrix.pairs.length,'comparisons');
    if(!passed)process.exitCode=1;
  }
}finally{await browser.close();}
