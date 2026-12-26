// node tests/acoustics/audition.mjs prepare REPORT CLIP_DIR NEW_PANEL_DIR [PAIRS_JSON [CAPTURE_CACHE]]
// node tests/acoustics/audition.mjs score KEY RESULT_1 ... RESULT_5
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import { createHash, randomInt, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function scorePanel(key, submissions) {
  const sessions = new Map(key.sessions.map(s => [s.id, s]));
  const seen = new Set();
  let total = 0, correct = 0;
  const scores = [], feedback = [];
  for (const response of submissions) {
    const session = sessions.get(response.session);
    if (!session || seen.has(session.id) || response.panel !== key.id) {
      throw Error('Unrecognized panel, session, or duplicate response');
    }
    seen.add(session.id);
    const answers = response.answers;
    if (!answers || Object.keys(answers).length !== session.trials.length) throw Error('Incomplete response');
    let matches = 0;
    for (const trial of session.trials) {
      const answer = answers[trial.id];
      if (!trial.options.includes(answer)) throw Error('Missing or invalid trial answer');
      if (answer === trial.answer) matches++;
      const notes=response.feedback?.[trial.id];
      if(notes && typeof notes==='object'){
        const clipB=trial.options.find(name=>name!==trial.answer);
        const fields=['clip','moment','confidence','works','issue','change'];
        feedback.push({session:session.id,clipA:trial.answer,clipB,answer,
          ...Object.fromEntries(fields.map(k=>[k,typeof notes[k]==='string'?notes[k].slice(0,1500):'']))});
      }
    }
    correct += matches;
    total += session.trials.length;
    scores.push({ session: session.id, correct: matches, total: session.trials.length });
  }
  const accuracy = total ? correct / total : 0;
  return { scores, ...(feedback.length?{feedback}:{}), correct, total, accuracy, passed: seen.size === key.sessions.length && seen.size >= 5 && accuracy >= 0.85 };
}

function facilitator(dest,key){
  const page=fs.readFileSync(new URL('./evaluator.html',import.meta.url),'utf8');
  const css=fs.readFileSync(new URL('./panel.css',import.meta.url),'utf8');
  fs.writeFileSync(path.join(dest,'evaluate.html'),page
    .replace('/*PANEL_STYLE*/',()=>css)
    .replace('/*PANEL_KEY*/null',()=>JSON.stringify(key).replaceAll('<','\\u003c'))
    .replace('/*SCORER*/',()=>scorePanel.toString()));
  fs.writeFileSync(path.join(dest,'evaluator-key.json'),JSON.stringify(key,null,2));
}

// Rebuild only the private score sheet when the original facilitator ZIP
// is unavailable. Clip digests bind every answer to measured audio.
function restore(reportPath,pub,dest){
  const file=fs.readFileSync(reportPath);
  const bytes=reportPath.endsWith('.gz')?gunzipSync(file):file;
  const sha=contents=>createHash('sha256').update(contents).digest('hex');
  const rows=new Map(JSON.parse(bytes).rows.map(r=>[r.clipSha256,r.name]));
  const key={id:null,matrixSha256:sha(bytes),sessions:[]};
  const seen=new Set();
  for(let n=1;n<=5;n++){
    const html=fs.readFileSync(path.join(pub,'session-'+n+'.html'),'utf8');
    const page=JSON.parse(html.match(/const data = (\{.*\});/)[1]);
    if(key.id==null)key.id=page.panel;
    if(page.panel!==key.id||seen.has(page.session)||n!==page.number)throw Error('Mixed panels');
    seen.add(page.session);
    const trials=page.trials.map(({id,files,options})=>{
      const [answer,b]=files.map(name=>{
        if(!/^[0-9a-f-]+\.wav$/.test(name))throw Error('Bad clip file');
        return rows.get(sha(fs.readFileSync(path.join(pub,'audio',name))));
      });
      if(!answer||!b||answer===b||!options.includes(answer)||!options.includes(b))throw Error('Clip and report disagree');
      return {id,options,answer};
    });
    key.sessions.push({id:page.session,trials});
  }
  fs.mkdirSync(dest);
  facilitator(dest,key);
}

function prepare(reportPath, clipDir, dest, pairsPath, captured) {
  const fileData=fs.readFileSync(reportPath);
  const bytes=reportPath.endsWith('.gz')?gunzipSync(fileData):fileData;
  const report=JSON.parse(bytes);
  if (!report.matrix || report.errors.length) throw Error('A complete acoustic matrix is required');
  const rowById = new Map(report.rows.map(r => [r.id, r]));
  const knownSiblings = [
    ['delta_blues', 'chicago_blues'], ['garage_punk_60s', 'punk_77'], ['bebop', 'cool_jazz'],
    ['appalachian_folk', 'bluegrass'], ['honky_tonk', 'bakersfield_country'], ['boom_bap', 'g_funk'],
    ['motown_sound', 'neo_soul'], ['sanctified_gospel', 'urban_gospel']
  ].filter(pair => pair.every(id => rowById.has(id)));
  // Include a near neighbor from every release wave represented in the report.
  for (const wave of new Set(report.rows.filter(r => r.parent).map(r => r.wave))) {
    const pair = report.matrix.pairs.find(({ a, b }) => {
      const x = rowById.get(a), y = rowById.get(b);
      return x.wave === wave && y.wave === wave && x.parent === y.parent && x.name !== y.name;
    });
    if (pair && !knownSiblings.some(p => p.includes(pair.a) && p.includes(pair.b))) knownSiblings.push([pair.a, pair.b]);
  }
  const pairs = pairsPath ? JSON.parse(fs.readFileSync(pairsPath, 'utf8')) : knownSiblings;
  if (!Array.isArray(pairs) || pairs.length < 1 || pairs.some(p => !Array.isArray(p) || p.length !== 2 ||
    p[0] === p[1] || p.some(id => !rowById.has(id)))) throw Error('Supply sibling pairs as arrays of two distinct, implemented IDs');
  const ids = [...new Set(pairs.flat())], clips = new Map();
  for (const id of ids) {
    const row=rowById.get(id),fingerprint=report.captureEvidence?.fingerprint;
    if(row.rigCache && (!captured||![row.rigCache,fingerprint].every(s=>/^[0-9a-f]{64}$/.test(s))))
      throw Error('Expected the matching browser capture cache for '+id);
    const buffer=fs.readFileSync(row.rigCache ? path.join(captured,fingerprint,row.rigCache+'.wav') :
      path.join(clipDir,id+'.wav'));
    if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE' ||
        buffer.toString('ascii', 36, 40) !== 'data' || buffer.readUInt16LE(20) !== 1 || buffer.readUInt16LE(22) !== 2 ||
        buffer.readUInt16LE(34) !== 16 || buffer.length !== 44 + 30 * buffer.readUInt32LE(24) * 4) {
      throw Error('Expected plain 30-second stereo PCM WAV: ' + id);
    }
    const expected = rowById.get(id).clipSha256;
    if (expected && createHash('sha256').update(buffer).digest('hex') !== expected) throw Error('Clip does not match the matrix render for ' + id);
    clips.set(id, { name: randomUUID() + '.wav', buffer });
  }
  fs.mkdirSync(dest); // Refuse to overwrite an existing answer key or listener package.
  const pub = path.join(dest, 'listeners'), sounds = path.join(pub, 'audio');
  fs.mkdirSync(sounds, { recursive: true });
  for (const clip of clips.values()) fs.writeFileSync(path.join(sounds, clip.name), clip.buffer);
  const key = { id: randomUUID(), matrixSha256: createHash('sha256').update(bytes).digest('hex'), sessions: [] };
  const css=fs.readFileSync(new URL('./panel.css',import.meta.url),'utf8');
  const page=name=>fs.readFileSync(new URL(name, import.meta.url),'utf8').replace('/*PANEL_STYLE*/',()=>css);
  const html=page('./listener.html');
  const links=[];
  for (let n = 1; n <= 5; n++) {
    const session = { id: randomUUID(), trials: [] };
    const trials = [];
    for (const pair of shuffle([...pairs])) {
      const [a, b] = shuffle([...pair]), options = shuffle([...pair]).map(id => rowById.get(id).name);
      if (new Set(options).size !== 2) throw Error('Ambiguous genre labels');
      const trial = { id: randomUUID(), files: [clips.get(a).name, clips.get(b).name], options };
      trials.push(trial);
      session.trials.push({ id: trial.id, options, answer: rowById.get(a).name });
    }
    links.push('<a href="session-'+n+'.html">Session '+n+'<span>'+trials.length+' pairs →</span></a>');
    const data = { panel: key.id, session: session.id, number:n, trials };
    fs.writeFileSync(path.join(pub, 'session-' + n + '.html'), html.replace('/*PANEL_DATA*/null', () => JSON.stringify(data).replaceAll('<', '\\u003c')));
    key.sessions.push(session);
  }
  fs.writeFileSync(path.join(pub,'index.html'),page('./panel.html')
    .replace('<!--MINUTES-->',String(Math.ceil(pairs.length*1.5)))
    .replace('<!--SESSIONS-->',links.join('\n')));
  facilitator(dest,key);
  console.log('Five listener sessions prepared. Distribute the listeners folder only. Keep evaluate.html and evaluator-key.json with the panel facilitator.');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'prepare' && args.length >= 3 && args.length <= 5) prepare(...args);
  else if (command === 'restore' && args.length===3) restore(...args);
  else if (command === 'score' && args.length >= 2) {
    const [key, ...submissions] = args.map(p => JSON.parse(fs.readFileSync(p, 'utf8')));
    const result = scorePanel(key, submissions);
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = result.passed ? 0 : 1;
  } else throw Error('Use prepare REPORT CLIP_DIR NEW_PANEL_DIR [PAIRS_JSON [CAPTURE_CACHE]], restore REPORT LISTENERS NEW_DIR or score KEY RESULT...');
}
