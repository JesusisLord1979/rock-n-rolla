import {readFile} from 'node:fs/promises';
import {auditBanks} from '../src/genres/audit_banks.mjs';
const manifest=JSON.parse(await readFile(new URL('../assets/soundfonts/manifest.json',import.meta.url)));
const bytes=manifest.banks.reduce((n,b)=>n+b.sizeBytes,0);
console.log(JSON.stringify({...await auditBanks(),bytes,limit:100_000_000}));
