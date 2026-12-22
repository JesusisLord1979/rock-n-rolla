// Test the actual prebuilt synth worker on both velocity layers and long holds.
import fs from 'node:fs';
import assert from 'node:assert/strict';
globalThis.self=globalThis;
globalThis.fetch=async path=>new Response(fs.readFileSync(path));
let result;
self.postMessage=msg=>{result=msg;if(msg.type.includes('error'))throw Error(JSON.stringify(msg))};
await import('../dist/spessa_worker.bundle.js');
await self.onmessage({data:{type:'init',jobId:1,bankUrl:'assets/soundfonts/Workshop.sf3'}});
const presets=result.presets;
assert.deepEqual(presets.map(p=>p.program),[25,27,66,73]);
for (const preset of presets){
  const events=[{type:'program',tick:0,order:0,channel:0,program:preset.program}];
  for (const [i,pitch] of [62,62,65,67,69,72].entries()){
    events.push({tick:i*480,order:1,type:'noteOn',pitch,velocity:i===0?62:110,channel:0});
    events.push({tick:i*480+(i===5?3120:350),order:0,type:'noteOff',pitch,velocity:0,channel:0});
  }
  const lead={name:'Test',channel:0,events,patch:preset,noteCount:6};
  const silent={silent:true,noteCount:0};
  const perf={ppq:480,tempo:120,meterNum:4,meterDenPow:2,endTick:5760,room:'none',
    tracks:{lead,chords:silent,bass:silent,drums:silent}};
  await self.onmessage({data:{type:'render',jobId:preset.program,performance:perf,options:{sampleRate:44100,releaseSec:.5}}});
  const b=result.bundle;
  assert.equal(b.actualPresets.lead,preset.name);
  const x=b.stems.lead.left;
  const rms=(t)=>Math.sqrt(x.slice(Math.round(t*44100),Math.round((t+.1)*44100)).reduce((s,v)=>s+v*v,0)/4410);
  assert(x.every(Number.isFinite)&&b.stems.lead.peak>0&&b.stems.lead.peak<1);
  assert(rms(0)>.001&&rms(.5)>rms(0));
  if(preset.program>60)assert(rms(4.8)>rms(.5)*.25);
  console.log(preset.name,'peak',b.stems.lead.peak,'quiet/loud/held RMS',...[0,.5,4.8].map(t=>rms(t).toFixed(4)));
}
