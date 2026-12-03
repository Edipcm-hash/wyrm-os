import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const page = await ctx.newPage();
await page.goto(BASE + '?shot=desktop&app=browser');
await page.waitForTimeout(900);
const keys = await page.evaluate(() => Object.keys(SITES));
const residual = new Set();
function tr(t) { return (t.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length; }
for (const k of keys) {
  await page.fill('.bw-addr', k);
  await page.press('.bw-addr', 'Enter');
  await page.waitForTimeout(200);
  const lines = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.bw-view *'))
      .filter(e => e.children.length === 0)
      .map(e => e.textContent.trim())
      .filter(t => t && /[çğıöşüÇĞİÖŞÜ]/.test(t)));
  lines.forEach(l => residual.add(l));
}
// uygulamalar
const apps = await page.evaluate(() => APPS.map(a => a.id));
for (const id of apps) {
  await page.evaluate(x => { for (const [w] of Array.from(openWins)) closeApp(w); openApp(x); }, id);
  await page.waitForTimeout(350);
  const lines = await page.evaluate(() =>
    Array.from(document.querySelectorAll('body *'))
      .filter(e => e.children.length === 0)
      .map(e => e.textContent.trim())
      .filter(t => t && /[çğıöşüÇĞİÖŞÜ]/.test(t)));
  lines.forEach(l => residual.add(l));
}
const arr = [...residual].filter(s => s.length <= 300);
fs.writeFileSync('C:/Users/Administrator/Desktop/WYRM-OS/tools/en_residual.json', JSON.stringify(arr, null, 1));
console.log('residual strings:', arr.length);
console.log(JSON.stringify(arr.slice(0, 40), null, 0).slice(0, 1800));
await browser.close();
