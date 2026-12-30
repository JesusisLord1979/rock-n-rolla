import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {specialistBanks,bankPath} from '../banks.js';
import {validateGenre, patchKey} from './schema.js';
import {buildPerformance} from '../performance.js';
import {bindRoutes,checkKit} from '../routing.js';
import {composeGenreSong,GENRE_CATALOG, ARCHETYPE_PROFILES} from './catalog_361.js';

// Read the directory of presets directly from RIFF's pdta/phdr chunk. The
// percussion bank is 128 in SF3 storage (channel 10 selects it on MIDI).
function chunks(data, start, end) {
  const list = [];
  while (start < end) {
    if (start + 8 > end) throw new Error('Truncated RIFF chunk header');
    const tag = data.toString('ascii', start, start + 4);
    const size = data.readUInt32LE(start + 4);
    const body = start + 8;
    start = body + size + (size & 1);
    if (start > end) throw new Error('Truncated RIFF chunk ' + tag);
    list.push({tag, body, size});
  }
  return list;
}

export function inspectPresets(data) {
  if (data.length < 12 || data.toString('ascii', 0,4) !== 'RIFF' ||
      data.toString('ascii', 8,12) !== 'sfbk' || data.readUInt32LE(4) !== data.length - 8) {
    throw new Error('Invalid SoundFont RIFF header');
  }
  const pdta = chunks(data,12,data.length).find(c => c.tag === 'LIST' && data.toString('ascii',c.body,c.body+4) === 'pdta');
  if (!pdta) throw new Error('Missing SoundFont pdta');
  const phdr = chunks(data,pdta.body+4,pdta.body+pdta.size).find(c => c.tag === 'phdr');
  if (!phdr || phdr.size < 76 || phdr.size % 38) throw new Error('Invalid preset headers');
  const result = [];
  for (let p = phdr.body; p < phdr.body+phdr.size-38; p += 38) {
    const name = data.toString('latin1',p,p+20).split('\0')[0].trim();
    result.push({name, msb:data.readUInt16LE(p+22), lsb:0, patch:data.readUInt16LE(p+20)});
  }
  return result;
}

export async function auditBanks(root = new URL('../../', import.meta.url)) {
  const manifest = JSON.parse(await readFile(new URL('assets/soundfonts/manifest.json', root)));
  let bytes=0;
  const presets = new Set(), banks = new Set();
  for (const bank of manifest.banks) {
    if (!bank.id || bank.bank_id !== bank.id || banks.has(bank.id)) throw new Error('Duplicate or missing bank ID ' + bank.id);
    banks.add(bank.id);
    if (![bank.source_upstream,bank.commit_or_version,bank.license,bank.licenseFile].every(Boolean)) throw new Error('Missing provenance for ' + bank.id);
    await readFile(new URL(bank.licenseFile,root));
    if (bank.provenanceFile) await readFile(new URL(bank.provenanceFile,root));
    if (bank.sourceBank) {
      const source=manifest.banks.find(b=>b.id===bank.sourceBank);
      if (!source || !bank.sourceLicenseFile || source.licenseFile!==bank.sourceLicenseFile) {
        throw new Error('Unverified specialist source: ' + bank.id);
      }
      await readFile(new URL(bank.sourceLicenseFile,root));
    }
    const data = await readFile(new URL(bank.path,root));
    if (data.length !== bank.size_compressed_bytes || data.length !== bank.sizeBytes ||
        createHash('sha256').update(data).digest('hex') !== bank.sha256) throw new Error('Bank checksum/size mismatch: ' + bank.id);
    bytes+=data.length;
    const rows = inspectPresets(data);
    if (rows.length !== bank.instruments.length) throw new Error('Preset count mismatch: ' + bank.id);
    rows.forEach((row,i) => {
      if (!['name','msb','lsb','patch'].every(k => row[k] === bank.instruments[i][k])) throw new Error('Preset mismatch: ' + bank.id + ' ' + row.name);
      const key = patchKey({bank:bank.id,msb:row.msb,lsb:row.lsb,program:row.patch});
      if (presets.has(key)) throw new Error('Duplicate exact preset: ' + key);
      presets.add(key);
    });
  }
  if(banks.size!==24||bytes>100_000_000)throw Error('SoundFont budget: '+banks.size+' banks, '+bytes+' bytes');
  for(const [id,[name,program,,label,,,,msb=0]] of Object.entries(specialistBanks)) {
    const entry=manifest.banks.find(b=>b.id===name.toLowerCase() && b.path===bankPath(id));
    if(!entry?.instruments.some(i=>i.msb===msb && i.lsb===0 && i.patch===program && (!msb||i.name===label))) {
      throw new Error('Missing specialist binding: '+id);
    }
  }
  for (const [id,profile] of Object.entries(ARCHETYPE_PROFILES)) validateGenre(profile,presets,id);
  // Check the resolved score as well. Technique choices and recorded-bank
  // routing can alter the actual patches after the registry is compiled.
  for (const entry of GENRE_CATALOG){
    validateGenre(entry.profile,presets,entry.id);
    const perf=buildPerformance(composeGenreSong(entry.id,30109));
    const bindings=bindRoutes(perf.routes,manifest);
    checkKit(bindings.drums?.id,perf.tracks.drums);
    if(entry.releaseTier==='launch'&&entry.id!=='surf_rock'){
      if(!bindings.lead||!bindings.chords||bindings.bass?.id!=='uprightBass'||
         !['acousticKit','brushKit'].includes(bindings.drums?.id))throw Error(entry.id+' unexpected GM routing');
      for(const stem of Object.values(perf.tracks))for(const v of stem.voices||[]){
        if(v.id==='oohsPad'){
          if(entry.id!=='doo_wop'||v.channel!==10||v.patch.program!==53||v.patch.bankMSB!==0||
             v.patch.bankLSB!==0||!presets.has(patchKey({bank:'generaluser-gs-2.0.3',msb:0,lsb:0,program:53})))
            throw Error('Invalid backing voice');
          continue;
        }
        if(!bindings[v.id]||(v.id==='harp'&&v.patch.program!==22))throw Error(entry.id+' missing '+v.id);
      }
    }
    for(const [role,track] of Object.entries(perf.tracks)){
      if(track.silent)continue;
      const {bankMSB,bankLSB,program}=track.patch;
      const tuple=patchKey({bank:'generaluser-gs-2.0.3',msb:role==='drums'?128:bankMSB,lsb:bankLSB,program});
      if(!track.patch.resolved||!presets.has(tuple))throw Error(entry.id+' '+role+' unresolved '+tuple);
    }
    for(const d of perf.diagnostics)if(d.severity==='error'||d.code==='UNRECOGNIZED_DRUM_HIT')
      throw Error(entry.id+' '+d.message);
  }
  return {banks:banks.size,presets:presets.size,genres:GENRE_CATALOG.length};
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  console.log(JSON.stringify(await auditBanks()));
}
