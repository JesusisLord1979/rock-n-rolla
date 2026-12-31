// Exercise real installation, offline playback, failed update rollback, and cache retirement.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { buildOffline } from '../scripts/build_offline.mjs';

const root = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL('../', import.meta.url));
const temp = await mkdtemp(join(tmpdir(), 'rnr-offline-test-'));
const route = '/workshop/';
let corrupt = false;
const requests = [];
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1');
  if (url.pathname === '/') { response.writeHead(200, {'content-type':'text/html'}).end('<title>Cache check</title>'); return; }
  if (!url.pathname.startsWith(route)) { response.writeHead(404).end(); return; }
  const path = resolve(temp, decodeURIComponent(url.pathname.slice(route.length) || 'index.html'));
  if (!path.startsWith(temp + sep)) { response.writeHead(400).end(); return; }
  try {
    requests.push(url.pathname);
    const mime = path.endsWith('.js') ? 'text/javascript' : path.endsWith('.css') ? 'text/css' : path.endsWith('.html') ? 'text/html' : path.endsWith('.wav') ? 'audio/wav' : path.endsWith('.json') ? 'application/json' : 'application/octet-stream';
    const data = corrupt && path.endsWith('Workshop.sf3') ? Buffer.from('invalid') : await readFile(path);
    response.writeHead(200, { 'content-type': mime, 'cache-control': 'no-store' }).end(data);
  } catch { response.writeHead(404).end(); }
});
let browser;
try {
  for (const name of ['dist', 'assets', 'licenses', 'listen26', 'chicago', 'index.html']) await cp(join(root, name), join(temp, name), {recursive:true});
  const initial = await buildOffline(temp);
  assert.deepEqual(await readFile(join(temp, 'sw.js')), await readFile(join(root, 'sw.js')),
    'Shipped worker is stale. Rebuild after changing runtime assets.');
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const origin = `http://127.0.0.1:${port}`;
  const url = origin + route;
  browser = await chromium.launch({ executablePath: process.env.CHROME17 || '/usr/bin/chromium', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--mute-audio'] });
  const context = await browser.newContext();
  const external = [];
  context.on('request', request => { if (request.url().startsWith('http') && new URL(request.url()).origin !== origin) external.push(request.url()); });
  let page = await context.newPage();
  page.setDefaultTimeout(180000);
  await page.goto(url);
  await page.waitForFunction(() => window.RNR_WORKSHOP?.state.mixedMaster?.metrics?.passed);
  assert.equal(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length), 0, 'first play should be independent of installation');
  await page.locator('#saveOffline').evaluate(button => button.click());
  await page.waitForFunction(() => navigator.serviceWorker.controller && document.querySelector('#offlineStatus').textContent === 'Saved for offline use.');
  const keys = () => page.evaluate(() => caches.keys());
  assert.ok((await keys()).some(key => key.endsWith(initial.id)));
  console.log('Installed complete offline cache after first playback');
  // Chromium can probe sw.js for updates even when Playwright emulates offline.
  // Stop the HTTP listener as well so no request can obtain bytes from the origin.
  const disconnected = new Promise(resolve => server.close(resolve));
  server.closeAllConnections();
  await disconnected;
  await context.setOffline(true);
  const before = requests.length;
  await page.reload();
  await page.waitForFunction(() => window.RNR_WORKSHOP?.state.mixedMaster?.metrics?.passed);
  // Cue the session using the optional direct lead SoundFont to exercise cold add-on loading offline.
  await page.click('[data-tab="tab-recipes"]');
  await page.selectOption('#song18','7');
  await page.locator('#cue18').evaluate(button => button.click());
  await page.waitForFunction(() => RNR_WORKSHOP.state.seed === 183313 && RNR_WORKSHOP.getTransportState().transportState === 'playing');
  await page.evaluate(() => RNR_WORKSHOP.stopPlay());
  const playback = await page.evaluate(async () => {
    const chicago=await (await fetch('chicago/')).text();
    const riff=await fetch('chicago/b.wav',{headers:{Range:'bytes=0-3'}});
    if(!chicago.includes('Four openings')||riff.status!==206||await riff.text()!=='RIFF')
      throw Error('Chicago blind check is unavailable offline');
    const panel = await (await fetch('listen26/')).text();
    const clip = panel.match(/[a-f0-9]{22}/)[0];
    const path = 'listen26/audio/'+clip+'.wav';
    const part = await fetch(path, { headers: { Range: 'bytes=0-3' } });
    const suffix = await fetch(path, { headers: { Range: 'bytes=-2' } });
    const pastEnd = await fetch(path, { headers: { Range: 'bytes=1000000-' } });
    return [part.status,await part.text(),suffix.status,(await suffix.arrayBuffer()).byteLength,pastEnd.status];
  });
  assert.deepEqual(playback,[206,'RIFF',206,2,416]);
  assert.deepEqual(requests.slice(before), [], 'offline playback contacted the local host');
  await new Promise(resolve => server.listen(port, '127.0.0.1', resolve));
  console.log('Passed disconnected session with direct specialist lead');
  await context.setOffline(false);
  const indexPath = join(temp, 'index.html');
  const html = await readFile(indexPath, 'utf8');
  await writeFile(indexPath, html.replace('</head>', '<meta name="offline-version" content="upgrade"></head>'));
  const update = await buildOffline(temp);
  assert.notEqual(update.id, initial.id);
  corrupt = true;
  await page.locator('#saveOffline').evaluate(button => button.click());
  await page.waitForFunction(() => document.querySelector('#offlineStatus').textContent.includes('installation failed'));
  assert.deepEqual((await keys()).filter(key => key.endsWith(update.id)), []);
  assert.ok((await keys()).some(key => key.endsWith(initial.id)), 'failed update removed working version');
  console.log('Corrupt update rejected; original cache retained');
  corrupt = false;
  await page.locator('#saveOffline').evaluate(button => button.click());
  await page.waitForFunction(() => document.querySelector('#offlineStatus').textContent.includes('Close all Workshop tabs'));
  assert.ok((await keys()).some(key => key.endsWith(initial.id)), 'in-use version evicted early');
  console.log('New version staged, awaiting closure of old client');
  const active = await context.newPage();
  active.setDefaultTimeout(180000);
  // A same-origin, out-of-scope document can wait for activation without retaining the old worker.
  await active.goto(origin + '/');
  await page.close();
  page = active;
  // Cache retirement starts during activation. Wait for the new worker to
  // finish taking control before disconnecting the origin again.
  await page.waitForFunction(async ({scope, oldId}) => {
    const reg = await navigator.serviceWorker.getRegistration(scope);
    return reg?.active?.state === 'activated' && !reg.waiting && !reg.installing &&
      !(await caches.keys()).some(key => key.endsWith(oldId));
  }, {scope:url, oldId:initial.id});
  const updatedCache = (await keys()).find(key => key.endsWith(update.id));
  assert.ok(updatedCache);
  const cachedHtml = await page.evaluate(async ({key, scope}) =>
    (await (await caches.open(key)).match(scope + 'index.html')).text(),
  {key:updatedCache, scope:url});
  assert.match(cachedHtml, /name="offline-version" content="upgrade"/);
  await context.setOffline(true);
  const navigation = await page.goto(url);
  assert.ok(navigation.fromServiceWorker(), 'offline navigation bypassed the new worker');
  assert.equal(await navigation.text(), cachedHtml);
  await page.waitForFunction(() => window.RNR_WORKSHOP?.state.mixedMaster?.metrics?.passed);
  assert.equal(await page.locator('meta[name=offline-version]').getAttribute('content'), 'upgrade');
  assert.deepEqual(external, []);
  console.log('PASS fresh playback, opt-in, all assets offline, specialist playback, corrupt update rollback and upgrade');
} finally {
  await browser?.close();
  if (server.listening) await new Promise(resolve => server.close(resolve));
  await rm(temp, {recursive:true,force:true});
}
