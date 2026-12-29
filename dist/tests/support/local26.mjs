import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium} from 'playwright-core';

// Use a real loopback origin so fetches made from module workers and nested
// workers exercise the same URL resolution and origin rules as Pages.
export async function testStudio(root,fixtures=new Map()){
  const errors=[];
  const server=createServer(async(req,res)=>{
    const path=new URL(req.url,'http://localhost').pathname;
    if(path==='/favicon.ico'){res.writeHead(204).end();return}
    if(!path.startsWith('/workshop/')){res.writeHead(404).end();return}
    const name=decodeURIComponent(path.slice(10))||'index.html';
    const file=resolve(root,name);
    if(!file.startsWith(root+sep)){res.writeHead(403).end();return}
    const mime=({'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json',
       '.wasm':'application/wasm','.wav':'audio/wav'})[extname(name)]||'application/octet-stream';
    try{const bytes=fixtures.get(name)??(name==="probe.html"?Buffer.from("<!doctype html><title>Studio QA</title>"):await readFile(file));res.writeHead(200,{'Content-Type':mime,'Content-Length':bytes.length}).end(bytes)}
    catch{errors.push('Missing '+name);res.writeHead(404).end()}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port+'/workshop/';
  const browser=await chromium.launch({executablePath:process.env.CHROME17||'/usr/bin/chromium',
    args:['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-proxy-server','--mute-audio']});
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  page.on('pageerror',e=>{errors.push(e.message);console.log('PAGE ERROR',e.message)});
  page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log('CONSOLE',m.text().slice(0,250))}});
  await page.context().route('**/*',r=>{
    const url=r.request().url();
    if(!url.startsWith('http')||url.startsWith(base))return r.continue();
    errors.push(url);return r.abort();
  });
  page.setDefaultTimeout(120000);
  return {base,page,errors,async close(){await browser.close();server.close()}};
}
