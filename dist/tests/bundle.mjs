// Repack local ESM sources when npm dependencies are unavailable.
// Only named imports/exports are supported. Worker built separately.
import fs from 'node:fs';
const modules=['constants','set18','banks','guitar','amp18','garage','tone19','studio','catalog','arrangement','rhythm','idioms','pocket','players','answers19','drums19','studies','composer','instrument_map','winds','performance','midi','eras','dsp','engine','app'];
let text='';let publicKeys=[];
for(const id of modules){
 const keys=new Set();
 let source=fs.readFileSync('src/'+id+'.js','utf8')
 .replace(/^import\s*\{([^}]+)\}\s*from\s*["']\.\/(\w+)\.js["'];?/gm,(_,list,file)=>'const {'+list+'}=mod_'+file+';')
 .replace(/^\s*export\s+((?:async )?(?:function|const|class))\s+(\w+)/gm,(_,type,name)=>{keys.add(name);return '\n'+type+' '+name})
 .replace(/^export\s*\{([^}]+)\};?/gm,(_,list)=>{list.split(',').map(x=>x.trim()).filter(Boolean).forEach(k=>keys.add(k));return ''});
 text+='\nconst mod_'+id+'=(()=>{\n'+source+'\nreturn {'+[...keys]+'};})();\n';
 if(id==='engine'){
   publicKeys=[...keys];
   fs.writeFileSync('dist/rnr_engine.esm.js', text+'\nexport const {'+publicKeys+'}=mod_engine;\n');
 }
}
fs.writeFileSync('dist/app.bundle.js','(()=>{\n'+text+'})();\n');
