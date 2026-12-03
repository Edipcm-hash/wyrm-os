import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const page = await ctx.newPage();
await page.goto(BASE + '?shot=desktop&app=browser');
await page.waitForTimeout(900);

const keys = await page.evaluate(() => Object.keys(SITES));
let bad = 0;
for (const k of keys) {
  await page.fill('.bw-addr', k);
  await page.press('.bw-addr', 'Enter');
  await page.waitForTimeout(220);
  const lines = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.bw-view *'))
      .filter(e => e.children.length === 0)
      .map(e => e.textContent.trim())
      .filter(t => t && /[çğıöşüÇĞİÖŞÜ]/.test(t)));
  if (lines.length) { bad++; console.log('BAD', k, JSON.stringify([...new Set(lines)].slice(0, 4))); }
}
console.log('sites:', keys.length, 'bad:', bad);
console.log('auth check…');
await page.goto(BASE);
await page.waitForTimeout(500);
const auth = await page.evaluate(() => document.body.innerText);
console.log('auth tr chars:', (auth.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length);
await browser.close();
