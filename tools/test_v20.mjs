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
async function cmd(c, wait = 420) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}
await cmd('update', 3400);
await page.evaluate(() => {
  WYRM.state.ms.done.m16 = Date.now();
  WYRM.state.ms.unlocked.push('m17', 'm18', 'm19', 'm20', 'm21', 'm22', 'm23');
  save();
});

async function money() { return page.evaluate(() => WYRM.state.money); }
async function flags(obj) { await page.evaluate(o => { Object.assign(WYRM.state.hack.flags, o); save(); }, obj); }

let m0 = await money();
await cmd('accept m17');
for (const ip of ['10.20.4.60', '10.20.4.90', '10.20.4.100']) await cmd('portscope ' + ip);
await cmd('report');
console.log('m17:', (await money()) - m0);

m0 = await money();
await cmd('accept m18');
await flags({ gov_admin: true, gov_login: true });
await cmd('report');
console.log('m18:', (await money()) - m0);

m0 = await money();
await cmd('accept m19');
await flags({ k8s: true });
await page.evaluate(() => { WYRM.state.net = WYRM.state.net || {}; WYRM.state.net.authed = true; WYRM.state.defense = { wins: 3, losses: 0, active: false, log: [] }; save(); });
await cmd('report');
console.log('m19:', (await money()) - m0);

m0 = await money();
await cmd('accept m20');
await flags({ camera: true, printer: true, db: true, k8s: true });
await page.evaluate(() => { WYRM.state.heat = 5; save(); });
await cmd('report');
console.log('m20:', (await money()) - m0);

// final A
await cmd('accept m21');
await flags({ gov_admin: true, campus_git: true });
await cmd('report');
const end = await page.evaluate(() => WYRM.state.ending);
const lockErr = await page.evaluate(() => acceptMission('m22'));
console.log('final:', end, 'locked:', lockErr);

// quiz 2. tur
await page.evaluate(() => openApp('skills'));
await page.waitForTimeout(500);
const p0 = await page.evaluate(() => WYRM.state.skills.points);
await page.click('.sk-quizbtn');
await page.waitForTimeout(200);
await page.click('.sk-q-o[data-i="1"]');
await page.waitForTimeout(250);
await page.click('.sk-quizbtn');
await page.waitForTimeout(250);
await page.click('.sk-q-o[data-i="0"]');
await page.waitForTimeout(300);
const p1 = await page.evaluate(() => WYRM.state.skills.points);
const q2 = await page.evaluate(() => WYRM.state.skills.quiz2);
console.log('quiz2:', p1 - p0, JSON.stringify(q2));

await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/75-v20.png' });
console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
