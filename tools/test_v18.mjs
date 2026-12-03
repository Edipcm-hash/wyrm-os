import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(600);
async function cmd(c, wait = 450) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}
await cmd('update', 3400);
await page.evaluate(() => {
  WYRM.state.ms.done.m11 = Date.now();
  WYRM.state.ms.unlocked.push('m12', 'm13', 'm14');
  save();
});

// m12: köprü
await cmd('accept m12');
await page.evaluate(() => { WYRM.state.net = WYRM.state.net || {}; WYRM.state.net.authed = true; save(); });
const m0 = await page.evaluate(() => WYRM.state.money);
await cmd('portscope 172.16.5.20');
await cmd('report');
const m1 = await page.evaluate(() => WYRM.state.money);
console.log('m12:', m1 - m0);

// m13: kamera ağı
await cmd('accept m13');
await cmd('portscope 10.20.4.70');
await cmd('curl http://10.20.4.70/snapshot.jpg');
await cmd('portscope 10.20.4.80');
await cmd('curl http://10.20.4.80/status');
await cmd('report');
const m2 = await page.evaluate(() => WYRM.state.money);
console.log('m13:', m2 - m1);

// m14: zincir
await cmd('accept m14');
await page.evaluate(() => {
  const H = WYRM.state.hack;
  H.flags.campus_git = true;
  H.flags.gov_login = true;
  save();
});
await cmd('report');
const m3 = await page.evaluate(() => WYRM.state.money);
console.log('m14:', m3 - m2);

// rakip
await cmd('rival');
await cmd('rival challenge');
const rival = await page.evaluate(() => WYRM.state.rival);
console.log('rival:', JSON.stringify(rival));

// harita
await page.evaluate(() => openApp('map'));
await page.waitForTimeout(600);
const cards = await page.locator('.map-card').count();
await page.locator('.map-card').first().click();
await page.waitForTimeout(500);
const prefill = await page.inputValue('.term-line input').catch(() => '');
console.log('map cards:', cards, 'prefill:', prefill.slice(0, 30));
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/71-v18-map.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
