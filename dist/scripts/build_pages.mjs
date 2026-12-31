import {createHash} from 'node:crypto';
import {cp, mkdir, readFile, readdir, unlink, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const output = fileURLToPath(new URL('../../docs/', import.meta.url));

// GitHub Pages supports main /docs. Publish only the static runtime and notices.
await mkdir(output, {recursive:true});
for (const name of ['index.html', 'sw.js', 'dist', 'assets', 'licenses', 'package.json', 'listen', 'listen26', 'chicago', 'blueprints']) {
  // The iOS download distributes the older 30-second panel separately.
  if(name==='listen'&&!(await readdir(project)).includes('listen'))continue;
  if(name==='chicago'){
    const files=await readdir(join(project,name));
    if(files.sort().join(',')!=='a.wav,b.wav,c.wav,d.wav,index.html')throw Error('Incomplete Chicago blind check');
  }
  if(name==='listen'||name==='listen26'){
    // Opaque WAV names change with each panel. Never publish evaluation
    // keys or leave old samples in circulation across listening rounds.
    const source=join(project,name);
    const targets=new Set(await readdir(source,{recursive:true}));
    if(name==='listen26'&&(!targets.has('index.html')||[...targets].filter(s=>s.endsWith('.wav')).length!==12))
      throw Error('Cluster 1A needs exactly 12 blind trials');
    for(const file of targets){
      if(!/^(?:index\.html|session-[1-5]\.html|audio(?:\/[0-9a-f-]+\.wav)?)$/.test(file))
        throw Error('Unexpected listening panel file '+file);
    }
    for(const file of await readdir(join(output,name,'audio')).catch(e=>{
      if(e.code==='ENOENT')return [];throw e;
    })){
      if(/^[0-9a-f-]+\.wav$/.test(file)&&!targets.has('audio/'+file))
        await unlink(join(output,name,'audio',file));
    }
  }
  await cp(join(project, name), join(output, name), {recursive:true});
}
await writeFile(join(output, '.nojekyll'), '');
const checksums = [];
for (const file of (await readdir(output, {recursive:true, withFileTypes:true}))) {
  if (!file.isFile() || file.name === 'CHECKSUMS.sha256') continue;
  const path = join(file.parentPath, file.name);
  const hash = createHash('sha256').update(await readFile(path)).digest('hex');
  checksums.push(hash + '  ' + path.slice(output.length).replaceAll('\\', '/'));
}
await writeFile(join(output, 'CHECKSUMS.sha256'), checksums.sort().join('\n')+'\n');
console.log('Prepared GitHub Pages in docs/ with '+checksums.length+' verified files');
