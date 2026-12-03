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

async function login(url, key, u, p, file) {
  await go(url);
  await page.fill(`form[data-login="${key}"] [name=u]`, u).catch(() => {});
  await page.fill(`form[data-login="${key}"] [name=p]`, p).catch(() => {});
  await page.click(`form[data-login="${key}"] button[type=submit]`);
  await page.waitForTimeout(500);
  await page.click('[data-act="proof"]');
  await page.waitForTimeout(400);
  const loot = await page.evaluate(() => WYRM.state.hack.loot || []);
  return loot.some(l => l.includes(file));
}

console.log('ihale:', await login('ihale.belediye.wyrm', 'ihale', '501', 'ihale', 'ihale-teklif-501.txt'));
console.log('lab:', await login('lab.saglikzinciri.com', 'lab', '991', 'lab', 'lab-sonuc-991.txt'));
console.log('otogar:', await login('otogar.wyrm', 'oto', '7781', 'otogar', 'otogar-bilet-7781.txt'));

// prestij barları
await page.evaluate(() => {
  WYRM.state.prestigeLog = [{ lvl: 1, at: Date.now(), missions: 2, money: 1200 }, { lvl: 2, at: Date.now(), missions: 6, money: 6400 }];
  save(); openApp('settings');
});
await page.waitForTimeout(600);
console.log('p-bars:', await page.locator('.p-bar').count());

// ortak görev
await page.evaluate(() => {
  const H = WYRM.state.hack;
  H.disc['10.20.4.23'] = true;
  H.flags.db = true;
  WYRM.state.heat = 10;
  WYRM.state.irc.trust.kurye = 80; WYRM.state.irc.trust.ghostline = 80;
  WYRM.state.irc.allies.kurye = true; WYRM.state.irc.allies.ghostline = true;
  save(); openApp('irc');
});
await page.waitForTimeout(700);
const joint = await page.locator('.irc-job.joint').count();
const m0 = await page.evaluate(() => WYRM.state.money);
await page.click('.irc-job.joint button');
await page.waitForTimeout(500);
const m1 = await page.evaluate(() => WYRM.state.money);
console.log('joint:', joint > 0, 'money:', m0, '->', m1);
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/63-v15-joint.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
