// Inspect the published SF3 zone tables and compressed samples. No audio context or rendering.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bankPath, selectSpecialist, specialistBanks} from '../../src/banks.js';
import {parseSoundBankFromBuffer} from '../../src/spessa_core_renderer.js';
import {DRUM_HIT_MAP} from '../../src/instrument_map.js';

const expected = [
  ['archtop',     65,25,37,84, 68,[32,64,96,127]],
  ['livingPiano', 65, 0,21,108,66,[80,127]],
  ['spanish',     65,24,40,84, 39,[127]],
  ['fingerYR',    65,33,28,60, 12,[127]],
  ['pickYR',      65,34,28,60, 13,[127]],
  ['uprightBass',66,32,28,67,30,[58,93,127],44100],
  ['brushKit',128,40,35,59,84,[40,68,96,127],44100],
  ['honk',66,66,44,88,40,[91,127],48000],
  ['alto',66,65,49,81,66,[78,127],48000],
  ['bari',66,67,36,69,102,[54,94,127],48000],
  ['harp',66,22,60,96,30,[65,96,127],44100],
  ['b3',67,16,33,98,16,[127],44100],
  ['acousticKit',128, 0,35,59,125,[32,55,79,104,127]]
];

for(const [id,msb,program,lo,hi,count,velocityLimits,rate=24000] of expected){
  test(id+' instrument has complete, non-overlapping recorded layers',async ()=>{
    const file=await readFile(new URL('../../'+bankPath(id),import.meta.url));
    const {bank,presets}=parseSoundBankFromBuffer(file.buffer.slice(file.byteOffset,file.byteOffset+file.length));
    const [,patch,,label,min,max,,bankNumber]=specialistBanks[id];
    assert.deepEqual([bankNumber,patch,min,max],[msb,program,lo,hi]);
    const preset=selectSpecialist(presets,id);
    assert.equal(preset.name,label);
    const zones=bank.presets[presets.indexOf(preset)].zones[0].child.zones;
    assert.equal(zones.length,count);
    const hashes=new Map();
    for(const z of zones){
      assert.equal(z.sample.sampleRate,rate);
      const raw=z.sample.rawData;
      assert.equal(Buffer.from(raw.subarray(0,4)).toString('ascii'),'OggS');
      hashes.set(z,createHash('sha256').update(raw).digest('hex'));
    }
    for(let key=lo;key<=hi;key++){
      const layers=zones.filter(z=>z.keyRange.min<=key && z.keyRange.max>=key)
        .sort((a,b)=>a.velRange.min-b.velRange.min);
      if(id==='brushKit'&&[39,54,56,58].includes(key)){
        assert.equal(layers.length,0);continue;
      }
      assert.deepEqual(layers.map(z=>[z.velRange.min,z.velRange.max]),
        velocityLimits.map((max,i)=>[i?velocityLimits[i-1]+1:1,max]),'velocity gaps or overlaps at key '+key);
      const samples=layers.map(z=>hashes.get(z));
      if(id==='harp'&&key>=66&&key<=69){
        // VCSL has no Normal G4. Use its straight G4 at both velocities,
        // never an extended E4 or a vibrato attack for the normal layer.
        assert.equal(samples[0],samples[1]);
        assert.notEqual(samples[1],samples[2]);
      }else assert.equal(new Set(samples).size,layers.length,'duplicate layers at key '+key);
    }
    if(id==='acousticKit'){
      // The source has no tambourine. Its documented alias is the open hat at key 46.
      const hits=key=>zones.filter(z=>z.keyRange.min===key).map(z=>hashes.get(z));
      assert.equal(DRUM_HIT_MAP.tambourine,54);
      assert.deepEqual(hits(54),hits(46));
      for(const name of ['kick','snare','hihat_closed','ride','crash','rim','clap','lowtom',
                          'midtom','hightom','tambourine','ride_bell','pedal_hat']){
        assert.equal(hits(DRUM_HIT_MAP[name]).length,5,name+' must have five layers');
      }
    }
  });
}
