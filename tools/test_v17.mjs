import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

// 1) v2 -> v3 göçü
await page.goto(BASE);
await page.evaluate(() => {
  localStorage.clear();
  localStorage.setItem('wyrm.save.v2', JSON.stringify({ schema: 2, nick: 'old', pass: 'x', money: 999, rep: 50, level: 3 }));
});
await page.reload();
await page.waitForTimeout(700);
const mig = await page.evaluate(() => ({
  schema: WYRM.state.schema, money: WYRM.state.money, nick: WYRM.state.nick,
  v3: !!localStorage.getItem('wyrm.save.v3'), v2: !!localStorage.getItem('wyrm.save.v2')
}));
console.log('migration:', JSON.stringify(mig));

// 2) dışa/içe aktarma
const io = await page.evaluate(() => {
  const txt = WYRM_SAVEIO.exportText();
  const o = JSON.parse(txt);
  o.money = 4242;
  const err = WYRM_SAVEIO.importText(JSON.stringify(o));
  return { len: txt.length, err, money: WYRM.state.money };
});
console.log('save io:', JSON.stringify(io));

// 3) görev günlüğü
await page.goto(BASE + '?shot=desktop&app=missionlog');
await page.waitForTimeout(700);
const log = await page.textContent('.mlog');
console.log('mission log:', /GÖREV GÜNLÜĞÜ/.test(log), /m01/.test(log));

// 4) savunma modu
await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(600);
async function cmd(c, wait = 400) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}
const rep0 = await page.evaluate(() => WYRM.state.rep);
await cmd('defense start');
const banner = await page.locator('#defbanner').isVisible();
await cmd('defense patch');
let out = await page.textContent('.term-out');
const blocked = /önce defense scan/.test(out);
await cmd('defense scan');
await cmd('defense patch');
const rep1 = await page.evaluate(() => WYRM.state.rep);
const hidden = await page.locator('#defbanner').isHidden();
console.log('defense:', JSON.stringify({ banner, blocked, rep0, rep1, hidden }));
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/69-v17.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
