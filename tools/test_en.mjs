import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const page = await ctx.newPage();
page.on('pageerror', e => console.log('PAGEERR', e.message));

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(900);
async function cmd(c, wait = 450) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}
await cmd('update', 3600);
function tr(t) { return (t.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length; }

const desk = await page.evaluate(() => document.body.innerText);
console.log('desktop tr chars:', tr(desk));
await page.evaluate(() => openApp('mail'));
await page.waitForTimeout(700);
const mail = await page.evaluate(() => document.querySelector('.win[data-app="mail"]')?.innerText || '');
console.log('mail tr chars:', tr(mail));
await page.evaluate(() => { closeApp('mail'); openApp('skills'); });
await page.waitForTimeout(600);
const sk = await page.evaluate(() => document.querySelector('.win[data-app="skills"]')?.innerText || '');
console.log('skills tr chars:', tr(sk));
await page.evaluate(() => { closeApp('skills'); openApp('browser'); });
await page.waitForTimeout(500);
await page.fill('.bw-addr', 'gov.wyrm');
await page.press('.bw-addr', 'Enter');
await page.waitForTimeout(700);
const gov = await page.evaluate(() => document.querySelector('.bw-view')?.innerText || '');
console.log('gov tr chars:', tr(gov));
const miss = await page.evaluate(() => Array.from(window.__EN_MISSING || []).slice(0, 25));
console.log('MISSING sample:', JSON.stringify(miss, null, 0));
console.log('mail sample:', mail.split('\n').filter(Boolean).slice(4, 10).join(' | '));
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/78-en-mail.png' });
await browser.close();
