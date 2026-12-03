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

async function go(app) {
  await page.goto(BASE + '?shot=desktop&app=' + app);
  await page.waitForTimeout(500);
}

// 1) terminal neofetch
await go('terminal');
const termText = await page.textContent('.term-out');
console.log('neofetch has CPU:', /i3-12100F/.test(termText), '| has RAM:', /16GB/.test(termText));

// 2) dosya yöneticisi: readme seç
await go('files');
await page.click('.fm-row:has-text("readme.txt")');
await page.waitForTimeout(200);
const preview = await page.textContent('.fm-view');
console.log('file preview ok:', /WYRM OS 2.4/.test(preview));

// 3) tarayıcı: router paneli
await go('browser');
await page.fill('.bw-addr', '10.20.4.11');
await page.press('.bw-addr', 'Enter');
await page.waitForTimeout(300);
await page.fill('#rUser', 'admin');
await page.fill('#rPass', 'c0rek!2026');
await page.click('.bw-form button[type=submit]');
await page.waitForTimeout(500);
const panel = await page.textContent('.bw-view');
console.log('router login ok:', /Router Paneli/.test(panel));
await page.screenshot({ path: path.join(ROOT, 'shots', '17-router-admin.png') });

// 4) blackmarket: uyumlu RAM satın al
await go('shop');
const before = await page.evaluate(() => ({ money: WYRM.state.money, ram: WYRM.state.hw.ram }));
await page.click('.mk-tab:has-text("RAM")');
await page.waitForTimeout(250);
await page.click('.mk-card:has-text("8GB DDR4-2666") .mk-buy');
await page.waitForTimeout(400);
const after = await page.evaluate(() => ({ money: WYRM.state.money, ram: WYRM.state.hw.ram }));
console.log('purchase:', before, '->', after);

// uyumsuz CPU engeli
const blocked = await page.evaluate(() => {
  const err = window.hwCheck ? window.hwCheck('cpu', 'cpu_r5_5600') : 'n/a';
  return err;
});
console.log('incompatible check:', blocked);
await page.screenshot({ path: path.join(ROOT, 'shots', '18-market-buy.png') });

console.log('errors:', errors.length ? errors.join(' | ') : 'none');
await browser.close();
