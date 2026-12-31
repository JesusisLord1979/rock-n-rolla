// Reference recording uses the unchanged release tagged by the caller.
// Fix the chart generation to v0.25, including the archived humanization.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {readFile,writeFile} from 'node:fs/promises';
import {testStudio} from './support/local26.mjs';
const root=resolve(process.argv[2]??'../docs');
const reference=process.argv[3]??'tests/reports/v026-surf-reference.json';
const {page,base,close,errors}=await testStudio(root);
try{
  await page.goto(base+'probe.html');
  const rows=[];
  for(const feel of ['fast','mid','slow']){
    const row=await page.evaluate(async tempoFeel=>{
      const g=await import('./dist/rnr_engine.esm.js');
      const engine=g.createSpessaAudioEngine({parallel:false});
      const hash=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('');
      try{
        await engine.initBank();
        const seed=23456;
        const song=g.composeGenreSong('surf_rock',seed,{blueprintVersion:25,tempoFeel,surfVoice:'electric'});
        const score=await hash(new TextEncoder().encode(JSON.stringify(song.sections)));
        if(tempoFeel!=='fast')song.sections=song.sections.slice(0,1);
        const toms=song.sections.flatMap(s=>s.drumEvents).filter(n=>n.type.endsWith('tom')).length;
        const perf=engine.buildPerformance(song);
        const b=await engine.renderPerformance(perf,{sampleRate:48000,releaseSec:3.2});
        const m=g.mixAndMasterStems(b,{normalizeLufs:true});
        let peak=0,tail=0;
        for(const channel of [m.left,m.right]){
          const cut=Math.round(perf.musicalDurationSec*48000);
          for(let i=0;i<channel.length;i++){
            peak=Math.max(peak,Math.abs(channel[i]));
            if(i>=cut)tail=Math.max(tail,Math.abs(channel[i]));
          }
        }
        return {tempoFeel,bpm:song.bpm,seed,score,full:tempoFeel==='fast',toms,peak,tail,
          spring:perf.studio.spring>0&&performance.getEntriesByType('resource').some(e=>e.name.endsWith('/spring-akg.wav')),left:await hash(m.left),right:await hash(m.right)};
      }finally{engine.dispose()}
    },feel);
    console.log(feel,row.bpm,row.peak,row.tail,row.toms,row.left);
    assert(row.spring&&row.peak>0&&row.peak<1&&row.tail>0&&row.tail<1);
    if(feel==='fast')assert(row.toms>5);
    rows.push(row);
  }
  assert.deepEqual(errors,[]);
  if(process.argv.includes('--record'))await writeFile(reference,JSON.stringify(rows,null,2)+'\n');
  else assert.deepEqual(rows,JSON.parse(await readFile(reference,'utf8')));
}finally{await close()}
