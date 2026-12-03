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

// sınav
await go('sinav.kampus.wyrm.edu');
await page.fill('form[data-login="sinav"] [name=u]', '2026001');
await page.fill('form[data-login="sinav"] [name=p]', 'kampus');
await page.click('form[data-login="sinav"] button[type=submit]');
await page.waitForTimeout(500);
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
let loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('sinav:', loot.some(l => l.includes('sinav-cevap-42.txt')));

// belediye API
await go('belediye.wyrm/api/borc?vatandas=1043');
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('belediye api:', loot.some(l => l.includes('belediye-api-bola.txt')));

// lojistik API
await go('lojistik.hizli/api/takip?no=TR8843');
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
loot = await page.evaluate(() => WYRM.state.hack.loot);
console.log('lojistik api:', loot.some(l => l.includes('lojistik-api-bola.txt')));

// prestij grafiği + ayarlar
await page.evaluate(() => {
  WYRM.state.ms.done.m11 = Date.now();
  WYRM.state.prestigeLog = [{ lvl: 1, at: Date.now(), missions: 3, money: 1200 }, { lvl: 2, at: Date.now(), missions: 5, money: 6400 }];
  save(); openApp('settings');
});
await page.waitForTimeout(600);
const st = await page.textContent('.win[data-app="settings"]');
console.log('ambient toggle:', /ortam sesi/.test(st));
await page.evaluate(() => openApp('terminal'));
await page.waitForTimeout(300);
await page.click('.term-line input');
await page.keyboard.type('career');
await page.keyboard.press('Enter');
await page.waitForTimeout(400);
const out = await page.textContent('.term-out');
console.log('graph:', /grafik/.test(out) && /█/.test(out));
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/61-v14.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
