import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const page = await ctx.newPage();
await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(900);
async function cmd(c, w = 450) { await page.click('.term-line input'); await page.keyboard.type(c); await page.keyboard.press('Enter'); await page.waitForTimeout(w); }
await cmd('update', 3600);
const lines = await page.evaluate(() =>
  Array.from(document.querySelectorAll('body *'))
    .filter(e => e.children.length === 0)
    .map(e => e.textContent.trim())
    .filter(t => t && /[çğıöşüÇĞİÖŞÜ]/.test(t)));
console.log(JSON.stringify([...new Set(lines)].slice(0, 20), null, 0));
await browser.close();
