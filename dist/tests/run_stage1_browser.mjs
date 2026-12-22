import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();

const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
});

try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on('pageerror', err => console.error('PAGEERROR:', err));

  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname !== 'rnr-local.test') {
      return route.abort();
    }
    if (url.pathname === '/proof.html') {
      return route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<!doctype html><html><body><script src="/tests/stage1_bundle.js"></script></body></html>'
      });
    }
    const filePath = path.join(ROOT, url.pathname);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      const mime = ext === '.js' ? 'application/javascript' : ext === '.sf3' ? 'application/octet-stream' : 'text/plain';
      return route.fulfill({
        status: 200,
        contentType: mime,
        body: fs.readFileSync(filePath)
      });
    }
    return route.fulfill({ status: 404, body: 'Not found' });
  });

  await page.goto('https://rnr-local.test/proof.html', { waitUntil: 'load' });
  const result = await page.evaluate(() => window.runStage1Proof());
  console.log(JSON.stringify(result, null, 2));

  for (const [id, r] of Object.entries(result.results)) {
    if (r.nonFinite !== 0) throw new Error(`${id}: nonFinite=${r.nonFinite}`);
    if (r.peak <= 0.01) throw new Error(`${id}: peak too low (${r.peak})`);
    if (r.tailPeak >= r.peak * 0.1) throw new Error(`${id}: tail did not decay (${r.tailPeak} vs ${r.peak})`);
  }
  if (result.guitarVsOrganRmsDiff <= 0.01) throw new Error('Clean Guitar and Rock Organ are not audibly distinct');
  if (result.wavHeader !== 'RIFF/WAVE') throw new Error('Invalid WAV header: ' + result.wavHeader);
  console.log('STAGE 1 BROWSER PROOF: PASSED');
} finally {
  await browser.close();
}
