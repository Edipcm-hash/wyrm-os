import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(BASE + '?shot=desktop&app=browser');
await page.waitForTimeout(600);

async function go(u) {
  await page.fill('.bw-addr', u);
  await page.press('.bw-addr', 'Enter');
  await page.waitForTimeout(400);
}

// sağlık zinciri
await go('saglikzinciri.com');
await page.fill('form[data-login="sag"] [name=u]', '7788');
await page.fill('form[data-login="sag"] [name=p]', 'saglik');
await page.click('form[data-login="sag"] button[type=submit]');
await page.waitForTimeout(500);
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
let loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('saglik:', loot.some(l => l.includes('saglik-rapor-7788.txt')));

// KOBİ ERP
await go('erp.kobi.tekstil');
await page.fill('form[data-login="erp"] [name=u]', 'admin');
await page.fill('form[data-login="erp"] [name=p]', 'admin');
await page.click('form[data-login="erp"] button[type=submit]');
await page.waitForTimeout(500);
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('erp:', loot.some(l => l.includes('erp-fatura-145.txt')));

// kampüs API BOLA
await go('kampus.wyrm.edu/api/notlar?ogrenci=2026002');
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('kampus api:', loot.some(l => l.includes('kampus-api-bola.txt')));

// IRC chatter
await page.evaluate(() => openApp('irc'));
await page.waitForTimeout(600);
const c0 = await page.locator('.irc-msg').count();
await page.waitForTimeout(19500);
const c1 = await page.locator('.irc-msg').count();
console.log('chatter:', c0, '->', c1);

// prestij geçmişi
await page.evaluate(() => { WYRM.state.ms.done.m11 = Date.now(); save(); });
await page.click('.term-line input').catch(() => {});
await page.evaluate(() => openApp('terminal'));
await page.waitForTimeout(300);
await page.click('.term-line input');
await page.keyboard.type('prestige confirm');
await page.keyboard.press('Enter');
await page.waitForTimeout(600);
await page.keyboard.type('career');
await page.keyboard.press('Enter');
await page.waitForTimeout(400);
const out = await page.textContent('.term-out');
console.log('prestige log:', /geçmiş/.test(out));
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/59-v13-sites.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
