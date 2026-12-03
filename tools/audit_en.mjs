import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const page = await ctx.newPage();
page.on('pageerror', e => console.log('PAGEERR', e.message));

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(900);

function tr(t) { return (t.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length; }
const bad = {};
async function scan(label) {
  const lines = await page.evaluate(() =>
    Array.from(document.querySelectorAll('body *'))
      .filter(e => e.children.length === 0)
      .map(e => e.textContent.trim())
      .filter(t => t && /[çğıöşüÇĞİÖŞÜ]/.test(t)));
  if (lines.length) bad[label] = [...new Set(lines)].slice(0, 12);
  return lines.length;
}

const apps = await page.evaluate(() => APPS.map(a => a.id));
for (const id of apps) {
  await page.evaluate(x => {
    for (const [w] of Array.from(openWins)) closeApp(w);
    openApp(x);
  }, id);
  await page.waitForTimeout(450);
  const n = await scan('app:' + id);
  console.log('app', id, 'tr-lines', n);
}

// komutlar
async function cmd(c, w = 500) {
  await page.evaluate(() => { for (const [x] of Array.from(openWins)) closeApp(x); openApp('terminal'); });
  await page.waitForTimeout(250);
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(w);
  return scan('cmd:' + c.split(' ')[0]);
}
for (const c of ['help', 'portscope 10.20.4.11', 'hydra 10.20.4.60', 'sqlmap 10.20.4.50', 'defense', 'economy', 'rival', 'career', 'mission', 'contracts', 'skills', 'logbook']) {
  await cmd(c, c === 'sqlmap 10.20.4.50' ? 900 : 700);
}
await cmd('wiki', 700);

// siteler
for (const url of ['gov.wyrm', 'meridyenbank.com', 'egehastane.gov', 'kargo.wyrm', 'vergi.wyrm']) {
  await page.evaluate(() => { for (const [x] of Array.from(openWins)) closeApp(x); openApp('browser'); });
  await page.waitForTimeout(300);
  await page.fill('.bw-addr', url);
  await page.press('.bw-addr', 'Enter');
  await page.waitForTimeout(500);
  console.log('site', url, 'tr-lines', await scan('site:' + url));
}

console.log('TOTAL bad screens:', Object.keys(bad).length);
fs.writeFileSync('C:/Users/Administrator/Desktop/WYRM-OS/tools/en_left.json', JSON.stringify(bad, null, 1));
console.log(JSON.stringify(Object.entries(bad).slice(0, 12), null, 0).slice(0, 2000));
await browser.close();
