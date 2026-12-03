import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Desktop/WYRM-OS';
const BASE = 'file:///' + ROOT + '/prototype/index.html';
const OUT = path.join(ROOT, 'shots');
fs.mkdirSync(OUT, { recursive: true });

const shots = [
  ['01-boot', '?shot=boot'],
  ['02-login', '?shot=login'],
  ['03-desktop', '?shot=desktop'],
  ['04-playbook', '?shot=desktop&app=playbook'],
  ['05-terminal', '?shot=desktop&app=terminal'],
  ['06-jobs', '?shot=desktop&app=jobs'],
  ['07-mail', '?shot=desktop&app=mail'],
  ['08-tools', '?shot=desktop&app=tools'],
  ['14-market', '?shot=desktop&app=shop'],
  ['15-files', '?shot=desktop&app=files'],
  ['16-browser', '?shot=desktop&app=browser']
];

const browser = await chromium.launch();
const errors = [];

const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

for (const [name, q] of shots) {
  await page.goto(BASE + q);
  await page.waitForTimeout(650);
  await page.screenshot({ path: path.join(OUT, name + '.png') });
  console.log('shot', name);
}

// İngilizce masaüstü
const ctx2 = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
await ctx2.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const p2 = await ctx2.newPage();
p2.on('pageerror', e => errors.push('pageerror(en): ' + e.message));
await p2.goto(BASE + '?shot=desktop&app=playbook');
await p2.waitForTimeout(650);
await p2.screenshot({ path: path.join(OUT, '09-desktop-en.png') });
console.log('shot 09-desktop-en');

await browser.close();
if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exitCode = 1; }
else console.log('no page errors');
