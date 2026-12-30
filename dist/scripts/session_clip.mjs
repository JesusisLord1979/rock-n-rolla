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
  const result=await page.evaluate(async ({n,full})=>{
    const g=await import('./dist/rnr_engine.esm.js');
    const engine=g.createSpessaAudioEngine({parallel:false});
    try{
      await engine.initBank();
      const spec=g.studioSessionSpec(n);
      const song=g.composeGenreSong(spec.genreId,spec.seed,spec);
      if(!full)song.sections=song.sections.slice(0,1);
      const perf=engine.buildPerformance(song);
      const bundle=await engine.renderPerformance(perf);
      const mix=g.mixAndMasterStems(bundle,{normalizeLufs:true});
      const frames=full?mix.left.length:Math.min(mix.left.length,Math.round((perf.musicalDurationSec+.8)*48000));
      const left=mix.left.slice(0,frames),right=mix.right.slice(0,frames);
      if(!full)for(let i=0;i<12000;i++){
        const gain=.5-.5*Math.cos(Math.PI*i/12000);
        left[frames-1-i]*=gain;right[frames-1-i]*=gain;
      }
      let wav=new Uint8Array(g.encodeStereoWAV(left,right,48000));
      // All four rooms are mono. The full preview keeps the entire release
      // and stores one lossless copy of the common channel.
      if(full){
        if(left.some((v,i)=>!Number.isFinite(v)||v!==right[i]||Math.abs(v)>=1))throw Error('Invalid mono preview');
        const header=new DataView(wav.buffer);
        header.setUint32(4,36+frames*2,true);
        header.setUint16(22,1,true);
        header.setUint32(28,96000,true);
        header.setUint16(32,2,true);
        header.setUint32(40,frames*2,true);
        for(let i=0;i<frames;i++)header.setInt16(44+i*2,header.getInt16(44+i*4,true),true);
        wav=wav.subarray(0,44+frames*2);
      }
      let bytes='';
      for(let i=0;i<wav.length;i+=16384)bytes+=String.fromCharCode(...wav.subarray(i,i+16384));
      return {bytes:btoa(bytes),title:spec.title,seconds:frames/48000,presets:bundle.actualPresets,
        peak:bundle.stems.lead.peak,lufs:mix.metrics.lufs};
    }finally{engine.dispose()}
  },{n,full:process.argv.includes('--full')});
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
