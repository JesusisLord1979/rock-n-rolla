// Render an original session excerpt through the same SpessaSynth and DSP
// used by the Workshop. The score and all source recordings remain untouched.
import {resolve} from 'node:path';
import {writeFile} from 'node:fs/promises';
import {testStudio} from '../tests/support/local26.mjs';
import assert from 'node:assert/strict';
const n=Number(process.argv[2]||95),outfile=process.argv[3]||('session-'+n+'.wav');
if(!Number.isInteger(n)||n<90||n>105)throw Error('Choose a Cluster 1A session from 90 through 105');
const {base,page,errors,close}=await testStudio(resolve('../docs'));
try{
  await page.goto(base+'probe.html');
  const result=await page.evaluate(async n=>{
    const g=await import('./dist/rnr_engine.esm.js');
    const engine=g.createSpessaAudioEngine({parallel:false});
    try{
      await engine.initBank();
      const spec=g.studioSessionSpec(n);
      const song=g.composeGenreSong(spec.genreId,spec.seed,spec);
      song.sections=song.sections.slice(0,1);
      const perf=engine.buildPerformance(song);
      const bundle=await engine.renderPerformance(perf);
      const mix=g.mixAndMasterStems(bundle,{normalizeLufs:true});
      const frames=Math.min(mix.left.length,Math.round((perf.musicalDurationSec+.8)*48000));
      const left=mix.left.slice(0,frames),right=mix.right.slice(0,frames);
      for(let i=0;i<12000;i++){
        const gain=.5-.5*Math.cos(Math.PI*i/12000);
        left[frames-1-i]*=gain;right[frames-1-i]*=gain;
      }
      const wav=new Uint8Array(g.encodeStereoWAV(left,right,48000));
      let bytes='';
      for(let i=0;i<wav.length;i+=16384)bytes+=String.fromCharCode(...wav.subarray(i,i+16384));
      return {bytes:btoa(bytes),title:spec.title,seconds:frames/48000,presets:bundle.actualPresets,
        peak:bundle.stems.lead.peak,lufs:mix.metrics.lufs};
    }finally{engine.dispose()}
  },n);
  const {bytes,...info}=result;
  console.log(info);
  assert.deepEqual(errors,[]);
  assert(info.peak>0&&Math.abs(info.lufs+14)<=.5);
  if(n===95){
    assert.equal(info.presets.honk,'Tenor Honk');
    assert.equal(info.presets.lead,'Tenor Saxophone');
  }
  const data=Buffer.from(bytes,'base64');
  assert.equal(data.toString('ascii',0,4),'RIFF');
  assert.equal(data.readUInt32LE(24),48000);
  await writeFile(outfile,data);
}finally{await close()}
