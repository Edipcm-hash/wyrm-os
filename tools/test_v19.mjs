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
  WYRM.state.ms.done.m14 = Date.now();
  WYRM.state.ms.unlocked.push('m15', 'm16');
  save();
});

// m15
await cmd('accept m15');
await page.evaluate(() => { WYRM.state.heat = 10; WYRM.state.defense = { wins: 1, losses: 0, active: false, log: [] }; save(); });
const m0 = await page.evaluate(() => WYRM.state.money);
await cmd('report');
const m1 = await page.evaluate(() => WYRM.state.money);
console.log('m15:', m1 - m0);

// m16
await cmd('accept m16');
await page.evaluate(() => {
  WYRM.state.net = WYRM.state.net || {}; WYRM.state.net.authed = true;
  WYRM.state.hack.flags.camera = true;
  WYRM.state.rival = { score: 0, wins: 1, losses: 0, msg: '' };
  save();
});
await cmd('report');
const m2 = await page.evaluate(() => WYRM.state.money);
console.log('m16:', m2 - m1);

// ekonomi
await cmd('economy');
const e0 = await page.evaluate(() => WYRM.state.money);
await cmd('economy charge');
const e1 = await page.evaluate(() => WYRM.state.money);
await page.evaluate(() => { WYRM.state.economy.durability = 40; save(); });
await cmd('repair');
const dur = await page.evaluate(() => WYRM.state.economy.durability);
console.log('economy:', e0 - e1, 'durability:', dur);

// yeni kurumlar
await page.evaluate(() => openApp('browser'));
await page.waitForTimeout(400);
async function go(u) { await page.fill('.bw-addr', u); await page.press('.bw-addr', 'Enter'); await page.waitForTimeout(400); }
async function login(url, key, u, p, file) {
  await go(url);
  await page.fill(`form[data-login="${key}"] [name=u]`, u).catch(() => {});
  await page.fill(`form[data-login="${key}"] [name=p]`, p).catch(() => {});
  await page.click(`form[data-login="${key}"] button[type=submit]`);
  await page.waitForTimeout(450);
  await page.click('[data-act="proof"]');
  await page.waitForTimeout(350);
  const l = await page.evaluate(() => WYRM.state.hack.loot || []);
  return l.some(x => x.includes(file));
}
console.log('kargo:', await login('kargo.wyrm', 'kargo', '5521', 'kargo', 'kargo-gonderi-5521.txt'));
console.log('telekom:', await login('telekom.wyrm', 'tel', '8842', 'telekom', 'telekom-hat-8842.txt'));
await go('enerji.wyrm/sayac/4411');
await page.click('[data-act="proof"]');
await page.waitForTimeout(350);
const loot = await page.evaluate(() => WYRM.state.hack.loot || []);
console.log('enerji:', loot.some(x => x.includes('enerji-sayac-4411.txt')));

await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/73-v19.png' });
console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
