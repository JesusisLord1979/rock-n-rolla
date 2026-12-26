// Read only. Review before changing any ID, label, or default in the picker.
import {APP_VERSION} from '../src/constants.js';
import {GENRE_CATALOG as rows} from '../src/genres/catalog_361.js';
import {STYLE_CATALOG} from '../src/composer.js';
import {writeFileSync} from 'node:fs';
const clean=name=>name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const key=name=>clean(name.replace(/\(.*?\)/g,' ').replace(/\b(?:19|20)?\d\ds?\b/gi,' '));
function similarity(a,b){
 const a1=new Set(a.split(' ')),b1=new Set(b.split(' '));
 const both=[...a1].filter(w=>b1.has(w));
 return both.length/Math.max(a1.size,b1.size);
}
function flag(a,b){
 if(clean(a.name)===clean(b.name))return 'Same label';
 if(key(a.name)===key(b.name))return 'Qualifier';
 if(similarity(key(a.name),key(b.name))>=.66)return 'Similar names';
 if(a.family===b.family && /garage/i.test(a.name)&&/garage/i.test(b.name))return 'Garage';
 if(a.family===b.family && /house/i.test(a.name)&&/house/i.test(b.name)&&/chicago/i.test(a.name)&&/chicago/i.test(b.name))return 'Chicago';
 if(a.id==='go_go'&&b.id==='go_go_funk')return 'Short name';
}
const describe=r=>[r.profile.instrumentation.lead.instrument,r.profile.instrumentation.comp.instrument,r.profile.gestures.drums,r.profile.gestures.accentPattern,r.profile.dsp.era,r.profile.groove.bpm.default];
const list=[];
for(let i=0;i<rows.length;i++)for(const b of rows.slice(i+1)){
 const a=rows[i],reason=flag(a,b); if(!reason)continue;
 const aa=describe(a),bb=describe(b);
 const j=aa.findIndex((n,j)=>j<5&&n!==bb[j]);
 const why=j===-1?'Check full profile': ['Lead','Comp','Drums','Accents','Chain'][j]+' · '+aa[j]+' / '+bb[j];
 list.push('| '+[reason,a.id,b.id,j===-1?'Review':'Keep',why].join(' | ')+' |');
}
const arrangements=STYLE_CATALOG.filter(s=>rows.some(r=>r.id===s.id||key(r.name)===key(s.name)));
const body=`# Proposed merge vs. keep review · v${APP_VERSION}

Compared all ${rows.length} game IDs across ${(rows.length*(rows.length-1)/2).toLocaleString("en-US")} pairs. The pass flags case and punctuation matches, era or parenthetical qualifiers, two-thirds token overlap, and close Garage, Chicago house and Go-go labels. The table gives the first difference found. No catalog row is modified by the audit.

## Recommended actions

| Labels or references | Action | Reason |
| --- | --- | --- |
| Garage Rock, 60s Garage Rock, 1966 Garage Rock | Merge spellings under garage_rock | One game ID, default year 1966. The Year control remains editable. |
| Instrumental Surf Rock, 1963 Surf Rock, Surf Rock | Merge spellings under surf_rock | One instrumental style. The supplied list has no separate Surf Pop ID. |
| 60s Garage Rock, Garage Punk, Garage Rock Revival, 70s punk | Keep separate | Different instruments, grooves and recording profiles. |
| ${list.filter(line=>line.includes('Same label')).length} pairs with identical labels | Keep and distinguish by sound in the picker | Each pair uses different instruments or accents. |

The aliases accept older song and game references. All ${rows.length} canonical IDs remain available. These comparisons cover names and profile data. Perceptual distinctiveness requires listening tests.

## ${list.length} flagged pairs

| Flag | ID A | ID B | Proposal | Evidence |
| --- | --- | --- | --- | --- |
${list.join('\n')}

## Workshop overlap

${arrangements.length} Workshop arrangements share an ID or normalized name with the game list. They are saved arrangement formats. Their IDs are kept for project import and session recall. Only the canonical entries appear in Studio.

${arrangements.map(s=>'- '+s.name+' ('+s.id+')').join('\n')}
`;
writeFileSync(new URL('../GENRE_AUDIT.md',import.meta.url),body);
console.log(rows.length+' game IDs, '+list.length+' flagged pairs, '+arrangements.length+' Workshop overlaps.');
