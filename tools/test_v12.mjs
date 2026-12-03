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
await cmd('portscope 10.20.4.23');
await cmd('dirhunter 10.20.4.23');
await cmd('hashmate 5f4dcc3b5aa765d61d8327deb882cf99');
await cmd('ssh admin@10.20.4.23');
await cmd('exfil /home/archive/leak.txt');
await cmd('exit');
await cmd('career');

// ittifak görevi
await page.evaluate(() => {
  WYRM.state.irc.trust.kurye = 80;
  WYRM.state.irc.allies.kurye = true;
  save(); openApp('irc');
});
await page.waitForTimeout(600);
await page.click('.irc-user:has-text("kurye")');
await page.waitForTimeout(300);
const hasJob = await page.locator('.irc-job').count();
const m0 = await page.evaluate(() => WYRM.state.money);
await page.click('.irc-job button');
await page.waitForTimeout(500);
const m1 = await page.evaluate(() => WYRM.state.money);
console.log('job card:', hasJob > 0, 'money:', m0, '->', m1);
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/57-irc-job.png' });

// trace shake
await page.evaluate(() => { WYRM.state.heat = 100; save(); });
await page.waitForTimeout(900);
const shake = await page.evaluate(() => document.querySelector('.wall').classList.contains('shaking'));
await page.evaluate(() => { WYRM.state.heat = 10; save(); });
await page.waitForTimeout(900);
const noShake = await page.evaluate(() => !document.querySelector('.wall').classList.contains('shaking'));
console.log('shake on:', shake, 'off:', noShake);

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
