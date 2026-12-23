import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {specialistBanks, bankPath, selectSpecialist, specialistPerformance} from '../../src/banks.js';
import {parseSoundBankFromBuffer, renderPerformanceCore} from '../../src/spessa_core_renderer.js';

const manifest=JSON.parse(await readFile(new URL('../../assets/soundfonts/manifest.json',import.meta.url)));
const banks=new Map();
const hashes=new Set();

function probe(role,pitch) {
  const tracks={};
  for(const [key,channel] of [['lead',0],['chords',1],['bass',2],['drums',9]]){
    const events=[
      {tick:0,order:2,type:'cc',channel,controller:0,value:0},
      {tick:0,order:3,type:'cc',channel,controller:32,value:0},
      {tick:0,order:4,type:'program',channel,program:0}
    ];
    for(const [tick,velocity] of [[0,68],[480,102]]){
      events.push({tick,order:30,type:'noteOn',channel,pitch,velocity},
        {tick:tick+390,order:20,type:'noteOff',channel,pitch,velocity:0});
    }
    tracks[key]={name:role,channel,events,patch:{},noteCount:2};
  }
  return {tracks,ppq:480,tempo:120,endTick:960,meterNum:4,meterDenPow:2};
}

for (const [id,[name,,,label,,,stem]] of Object.entries(specialistBanks)){
  test('specialist '+label,async ()=>{
    const path=bankPath(id);
    const row=manifest.banks.find(r=>r.path===path);
    assert.equal(row.id,name.toLowerCase());
    if(!banks.has(path)){
      const data=await readFile(new URL('../../'+path,import.meta.url));
      banks.set(path,parseSoundBankFromBuffer(data.buffer.slice(data.byteOffset,data.byteOffset+data.length)));
    }
    const {bank,presets}=banks.get(path);
    const choice=selectSpecialist(presets,id);
    assert.throws(()=>selectSpecialist([{...choice,bankLSB:1}],id),/Missing specialist/);
    if(!stem)return;
    const phrase=probe(stem,stem==='drums'?(id==='latinKit'?63:36):stem==='bass'?36:62);
    const perf=specialistPerformance(phrase,choice,id);
    assert.equal(phrase.tracks[stem].events[2].program,0,'mutated original arrangement');
    const result=await renderPerformanceCore(bank,perf,{sampleRate:22050,releaseSec:.05});
    assert.equal(result.actualPresets[stem],choice.name);
    const {left,peak}=result.stems[stem];
    assert.ok(peak>.0001&&peak<1, String(peak));
    assert.ok(left.subarray(0,10000).some(x=>Math.abs(x)>.0001),'quiet attack');
    assert.ok(left.subarray(12000,19500).some(x=>Math.abs(x)>.0001),'hard attack');
    const hash=createHash('sha256').update(left).digest('hex');
    assert.ok(!hashes.has(hash),'duplicate waveform');
    hashes.add(hash);
    for(const [key,track] of Object.entries(result.stems)){
      if(key!==stem)assert.equal(track.peak,0);
    }
  });
}
