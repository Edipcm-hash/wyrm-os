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

await page.goto(BASE + '?shot=desktop&app=browser');
await page.waitForTimeout(700);

async function go(url) {
  await page.fill('.bw-addr', url);
  await page.press('.bw-addr', 'Enter');
  await page.waitForTimeout(400);
}

// 1) KOBİ .env
await go('kobi.tekstil/.env');
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
let loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('kobi loot:', loot.some(l => l.includes('kobi-env.txt')));

// 2) belediye login + IDOR
await go('belediye.wyrm');
await page.fill('form[data-login="bel"] [name=u]', '1042');
await page.fill('form[data-login="bel"] [name=p]', 'vatandas');
await page.click('form[data-login="bel"] button[type=submit]');
await page.waitForTimeout(500);
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('belediye loot:', loot.some(l => l.includes('belediye-imar-88.txt')));

// 3) sigorta + lojistik sayfaları açılıyor mu
await go('sigorta.anadolu/police/1001');
console.log('sigorta page:', (await page.textContent('.bw-view')).includes('Poliçe #1001'));
await go('lojistik.hizli/takip/TR8842');
console.log('lojistik page:', (await page.textContent('.bw-view')).includes('TR8842'));

const rep = await page.evaluate(() => WYRM.state.rep);
console.log('rep:', rep);
await page.screenshot({ path: path.join(ROOT, 'shots', '53-v1-sites.png') });
console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
