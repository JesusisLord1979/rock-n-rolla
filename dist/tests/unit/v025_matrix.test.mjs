import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {distanceMatrix} from '../acoustics/features.mjs';
import {APP_VERSION} from '../../src/constants.js';

const bytes=name=>readFileSync(new URL('../../'+name,import.meta.url));
const sha=buf=>createHash('sha256').update(buf).digest('hex');
const roster=JSON.parse(bytes('src/genres/canonical.json')).map(r=>r[0]);
const report=name=>gunzipSync(bytes('tests/reports/v025-'+name+'.json.gz'));
const active=APP_VERSION==='0.25.0-rc.1';

test('Current Lines acoustic evidence covers complete scores and all pairs before and after recorded responses',()=>{
  const first=report('before-captures');
  const dry=JSON.parse(first),printed=JSON.parse(report('acoustic-matrix'));
  assert.equal(printed.captureEvidence.baseSha256,sha(first));
  assert.equal(printed.scope,'catalog-with-captures');
  assert.equal(dry.scope,'pre-capture-catalog');
  if(active)assert.equal(printed.captureEvidence.capturesSha256,sha(bytes('assets/captures/manifest.json')));
  for(const r of [dry,printed]){
    if(active){
      assert.equal(r.engineSha256,sha(bytes('dist/rnr_engine.esm.js')));
      assert.equal(r.rendererSha256,sha(bytes('dist/spessa_worker.bundle.js')));
      assert.deepEqual(r.rows.map(row=>row.id),roster);
    }
    assert(r.passed&&r.rosterChecked&&!r.study&&!r.releaseCertified);
    assert.equal(r.rows.length,361);
    assert.deepEqual(r.errors,[]);
    for(const row of r.rows){
      assert(row.bars>=100&&row.takes.length>=2&&!row.failures.length,row.id);
      assert.equal(row.takes.reduce((sum,t)=>sum+t.bars,0),row.bars);
      assert.match(row.clipSha256,/^[0-9a-f]{64}$/);
      for(const take of row.takes){
        assert(take.clips===0&&take.peak>0&&take.peak<1&&Math.abs(take.lufs+14)<=.5,row.id);
        assert.match(take.performanceSha256,/^[0-9a-f]{64}$/);
      }
    }
    const matrix=distanceMatrix(r.rows,.28);
    assert.equal(matrix.pairs.length,64980);
    assert.equal(r.matrix.minimum,.28);
    assert.equal(matrix.pairs.length,r.matrix.pairs.length);
    for(const [i,pair] of matrix.pairs.entries()){
      const saved=r.matrix.pairs[i];
      assert.equal(pair.a,saved.a);
      assert.equal(pair.b,saved.b);
      assert(pair.pass&&saved.pass&&Math.abs(saved.distance-pair.distance)<1e-10);
    }
  }
  assert.equal(printed.rows.filter(r=>r.rigCache).length,printed.captureEvidence.wet);
  assert(printed.rows.some(r=>r.id==='surf_rock'&&r.takes.some(t=>t.spring>0&&t.capture==='us')));
  for(const [i,row] of printed.rows.entries()){
    const input=dry.rows[i];
    if(!row.rigCache)assert.deepEqual(row,input);
    else{
      assert.equal(input.id,row.id);
      assert.equal(input.takes.length,row.takes.length);
      row.takes.forEach((t,j)=>{
        assert.equal(t.performanceSha256,input.takes[j].performanceSha256);
        assert.deepEqual(t.actualPresets,input.takes[j].actualPresets);
      });
    }
  }
});

test('The five public sessions use the measured 30-second WAVs without publishing the key',{skip:!active},()=>{
  const evidence=JSON.parse(report('acoustic-matrix'));
  const pairs=JSON.parse(bytes('tests/acoustics/v025-pairs.json'));
  const expected=pairs.map(pair=>pair.slice().sort().join('/')).sort();
  const ids=new Map(evidence.rows.map(r=>[r.clipSha256,r.id]));
  const sessions=new Set();
  const audio=new Map();
  const published=readdirSync(new URL('../../listen/',import.meta.url)).sort();
  assert.deepEqual(published,['audio','index.html',...Array.from({length:5},(_,i)=>'session-'+(i+1)+'.html')]);
  for(let n=1;n<=5;n++){
    const html=bytes('listen/session-'+n+'.html').toString();
    const session=JSON.parse(html.match(/const data = (\{.*\});/)[1]);
    assert.equal(n,session.number);
    assert(!html.includes('"answer":'));
    sessions.add(session.session);
    const actual=session.trials.map(t=>{
      const names=t.files.map(f=>{
        assert.match(f,/^[0-9a-f-]+\.wav$/);
        if(!audio.has(f)){
          const wav=bytes('listen/audio/'+f);
          assert.equal(wav.length,44+30*22050*4);
          assert.equal(wav.toString('ascii',8,12),'WAVE');
          audio.set(f,ids.get(sha(wav)));
        }
        return audio.get(f);
      });
      assert.deepEqual(t.options.sort(),names.map(id=>evidence.rows.find(r=>r.id===id).name).sort());
      return names.sort().join('/');
    });
    assert.deepEqual(actual.sort(),expected);
  }
  assert.equal(sessions.size,5);
  assert.equal(audio.size,new Set(pairs.flat()).size);
  assert(!bytes('sw.js').toString().includes('listen/audio/'));
});
