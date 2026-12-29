// Check held low, mid and high notes through the shipped Deluxe and US cabinet.
// Pin the exact v0.25 file and preserve every sample, transient and release.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {testStudio} from './support/local26.mjs';

const root=resolve(process.argv[2]??'../docs');
const manifest=JSON.parse(await readFile(resolve(root,'assets/soundfonts/manifest.json')));
const row=manifest.banks.find(b=>b.id==='direct');
const original=await readFile(resolve(root,row.path));
const sha256=createHash('sha256').update(original).digest('hex');
assert.equal(sha256,'b850573ebfea1b9bdefd836151836c91df7a5de9fceaaa6f98d1963fe4ca5487');
assert.equal(row.sha256,sha256);
const output={sha256,bytes:original.length};
const {page,base,errors,close}=await testStudio(root);
try{
  await page.goto(base+'probe.html');
  output.notes=await page.evaluate(async()=>{
    const g=await import('./dist/rnr_engine.esm.js');
    async function render(){
      const engine=g.createSpessaAudioEngine({parallel:false});
      try{
        await engine.initBank();
        const song=g.composeGenreSong('rhythm_and_blues_original',1,{flavor:'guitar_sting',tempoFeel:'manual',bpm:120,library17:'direct'});
        const part=song.sections[0];song.sections=[part];
        const leadEvents=[40,55,68].map((midi,i)=>({step8:i*24,duration8:23,velocity:.25,midi,pick:false,gateFactor:1}));
        Object.assign(part,{leadEvents,compEvents:[],drumEvents:[],bassEvents:[],gridEighths:72,bars:9});
        const perf=engine.buildPerformance(song);
        if(perf.routes.lead!=='direct')throw Error('Unexpected guitar route');
        const out=await engine.renderPerformance(perf,{sampleRate:48000,releaseSec:3.2});
        if(out.inserts.join()!=='deluxe.nam,vintage-us.wav')throw Error('Missing capture');
        return out.stems.lead.left;
      }finally{engine.dispose()}
    }
    const next=await render();
    return [40,55,68].map((key,n)=>{
      let peak=0,tail=0,attack=0;
      for(let i=n*288000;i<(n+1)*288000;i++){
        const t=i-n*288000;
        peak=Math.max(peak,Math.abs(next[i]));
        if(t<4800)attack+=next[i]**2;
        if(t>168000&&t<216000)tail+=next[i]**2;
      }
      return {key,peak,attackRms:Math.sqrt(attack/4800),tailRms:Math.sqrt(tail/48000)};
    });
  });
  console.log(output);
  assert.deepEqual(errors,[]);
  assert(output.notes.every(n=>n.attackRms>1e-5&&n.peak>0&&n.peak<1&&n.tailRms>1e-6));
  await writeFile('tests/reports/v026-guitar.json',JSON.stringify(output,null,2)+'\n');
}finally{await close()}
