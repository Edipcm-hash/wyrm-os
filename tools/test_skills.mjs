import { chromium } from 'playwright';
import path from 'node:path';

const ROOT = 'C:/Users/Administrator/Desktop/WYRM-OS';
const BASE = 'file:///' + ROOT + '/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

async function cmd(c, wait = 380) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(600);

// 1) kapı: sqlmap becerisiz
await cmd('sqlmap 10.20.4.50');
let txt = await page.textContent('.term-out');
console.log('gate block:', /beceri gerekli/.test(txt));

// 2) beceri aç
await cmd('skill open web.injection');
txt = await page.textContent('.term-out');
console.log('unlock ok:', /açıldı: Enjeksiyon/.test(txt));
await cmd('sqlmap 10.20.4.50', 700);
txt = await page.textContent('.term-out');
console.log('sqlmap runs:', /database: coretek/.test(txt));

// 3) skill app ekran görüntüsü
await page.evaluate(() => { closeApp('terminal'); openApp('skills'); });
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(ROOT, 'shots', '43-skills.png') });

// 4) tarayıcı: gov login
await page.evaluate(() => openApp('browser'));
await page.waitForTimeout(500);
await page.fill('.bw-addr', 'gov.wyrm/robots.txt');
await page.press('.bw-addr', 'Enter');
await page.waitForTimeout(400);
await page.fill('.bw-addr', 'gov.wyrm');
await page.press('.bw-addr', 'Enter');
await page.waitForTimeout(400);
await page.fill('form[data-login="gov"] [name=u]', '12345678901');
await page.fill('form[data-login="gov"] [name=p]', 'Edevlet!2026');
await page.click('form[data-login="gov"] button[type=submit]');
await page.waitForTimeout(500);
let body = await page.textContent('.bw-view');
console.log('gov login:', /Hoş geldiniz/.test(body));
await page.screenshot({ path: path.join(ROOT, 'shots', '44-gov-portal.png') });

// 5) IDOR kanıt
await page.click('[data-go="gov.wyrm/doc/1042"]');
await page.waitForTimeout(400);
await page.click('[data-act="gov-idor"]');
await page.waitForTimeout(400);
const loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('idor loot:', JSON.stringify(loot));

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
