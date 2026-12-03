import { chromium } from 'playwright';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Desktop/WYRM-OS';
const BASE = 'file:///' + ROOT + '/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(400);
const before = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep }));
console.log('before:', before);

await page.click('.term-line input');
await page.keyboard.type('job start recon 10.20.4.11');
await page.keyboard.press('Enter');
await page.waitForTimeout(2200);
await page.screenshot({ path: path.join(ROOT, 'shots', '10-job-running.png') });

await page.evaluate(() => WYRM.openApp('jobs'));
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(ROOT, 'shots', '11-jobs-running.png') });

let done = false;
for (let i = 0; i < 80; i++) {
  await page.waitForTimeout(400);
  done = await page.evaluate(() => WYRM.JOBS.some(j => j.status === 'done'));
  if (done) break;
}
await page.waitForTimeout(400);
const after = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep, heat: WYRM.state.heat, jobs: WYRM.JOBS.length }));
await page.screenshot({ path: path.join(ROOT, 'shots', '12-after-job.png') });
console.log('after:', after, 'done:', done);
console.log('errors:', errors.length ? errors.join(' | ') : 'none');
await browser.close();
process.exitCode = done ? 0 : 2;
