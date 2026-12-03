import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(BASE + '?shot=desktop&app=browser');
await page.waitForTimeout(700);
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

console.log('vergi:', await login('vergi.wyrm', 'vergi', '7788', 'vergi', 'vergi-beyan-2026.txt'));
console.log('noter:', await login('noter.wyrm', 'noter', '4411', 'noter', 'noter-belge-4411.txt'));

await go('emlak.wyrm/ilan/305');
await page.click('[data-act="proof"]');
await page.waitForTimeout(400);
const loot = await page.evaluate(() => WYRM.state.hack.loot || []);
console.log('emlak:', loot.some(l => l.includes('emlak-ilan-305.txt')));

// NPC paslama
await page.evaluate(() => {
  const H = WYRM.state.hack;
  H.disc['10.20.4.23'] = true;
  H.loot = (H.loot || []).concat(['10.20.4.23:leak.txt']);
  WYRM.state.irc.trust.kurye = 80;
  WYRM.state.irc.allies.kurye = true;
  save(); openApp('irc');
});
await page.waitForTimeout(700);
await page.click('.irc-user:has-text("kurye")');
await page.waitForTimeout(300);
const t0 = await page.evaluate(() => ({ ...WYRM.state.irc.trust }));
await page.click('.irc-job button');
await page.waitForTimeout(700);
const t1 = await page.evaluate(() => ({ ...WYRM.state.irc.trust }));
const passed = Object.keys(t1).some(k => k !== 'kurye' && t1[k] > (t0[k] || 0));
console.log('pass lead:', passed, JSON.stringify(t0), '->', JSON.stringify(t1));

// a11y
const tab = await page.evaluate(() => document.querySelector('.dicon') && document.querySelector('.dicon').getAttribute('tabindex'));
console.log('a11y tabindex:', tab);
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/67-v16.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
