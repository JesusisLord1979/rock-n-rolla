import {createHash} from 'node:crypto';
import {cp, mkdir, readFile, readdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const output = fileURLToPath(new URL('../../docs/', import.meta.url));

// GitHub Pages supports main /docs. Publish only the static runtime and notices.
await mkdir(output, {recursive:true});
for (const name of ['index.html', 'sw.js', 'dist', 'assets', 'licenses', 'package.json']) {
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
