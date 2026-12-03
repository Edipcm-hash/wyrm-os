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

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(600);

async function cmd(c, wait = 420) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}
async function state() {
  return page.evaluate(() => ({
    money: WYRM.state.money, rep: WYRM.state.rep,
    active: WYRM.state.ms && WYRM.state.ms.active,
    done: WYRM.state.ms ? Object.keys(WYRM.state.ms.done) : [],
    unlocked: WYRM.state.ms ? WYRM.state.ms.unlocked : [],
    heat: WYRM.state.heat
  }));
}

const log = [];
async function step(name, fn) {
  const before = await state();
  await fn();
  const after = await state();
  const ok = after.done.length >= before.done.length;
  log.push({ name, ok, before: before.done.length, after: after.done.length, money: after.money });
}

await page.evaluate(() => { WYRM.state.sys.updated = true; WYRM.state.sys.security = 70; });
await page.reload();
await page.waitForTimeout(700);
await cmd('update', 3200);
await cmd('skill open web.injection');

const missions = [
  ['m01', async () => { await cmd('accept m01'); await cmd('portscope 10.20.4.11'); await cmd('report'); }],
  ['m02', async () => {
    await cmd('accept m02'); await cmd('portscope 10.20.4.23'); await cmd('dirhunter 10.20.4.23');
    await cmd('hashmate 5f4dcc3b5aa765d61d8327deb882cf99'); await cmd('ssh admin@10.20.4.23');
    await cmd('exfil /home/archive/leak.txt'); await cmd('exit'); await cmd('logwipe'); await cmd('report');
  }],
  ['m03', async () => { await cmd('accept m03'); await cmd('portscope 10.20.4.70'); await cmd('curl http://10.20.4.70/snapshot.jpg'); await cmd('report'); }],
  ['m04', async () => {
    await cmd('accept m04'); await cmd('portscope 10.20.4.60'); await cmd('hydra 10.20.4.60 25');
    await cmd('ssh mailadmin@10.20.4.60'); await cmd('exfil /var/mail/ceo.eml'); await cmd('exit'); await cmd('report');
  }],
  ['m05', async () => { await cmd('accept m05'); await cmd('portscope 10.20.4.50'); await cmd('sqlmap 10.20.4.50', 700); await cmd('report'); }],
  ['m06', async () => {
    await cmd('skill open net.mitm');
    await cmd('skill open net.smb');
    await cmd('accept m06'); await cmd('portscope 10.20.4.100'); await cmd('smb 10.20.4.100');
    await cmd('ssh admin@10.20.4.100'); await cmd('exfil /backups/backup.tar'); await cmd('exit'); await cmd('report');
  }],
  ['m07', async () => { await cmd('accept m07'); await cmd('portscope 172.16.5.20'); await cmd('smb 172.16.5.20'); await cmd('report'); }],
  ['m08', async () => {
    await cmd('skill open cloud.aws');
    await cmd('skill open cloud.k8s');
    await cmd('accept m08'); await cmd('portscope 10.20.4.90'); await cmd('ssh admin@10.20.4.90');
    await cmd('kube'); await cmd('exit'); await cmd('report');
  }],
  ['m09', async () => { await cmd('accept m09'); await cmd('portscope 10.20.4.80'); await cmd('curl http://10.20.4.80/status'); await cmd('report'); }]
];

for (const [id, fn] of missions) {
  const before = await state();
  try { await fn(); } catch (e) { errors.push('step ' + id + ': ' + e.message); }
  const after = await state();
  const grew = after.done.length > before.done.length;
  console.log(id, grew ? 'OK' : 'FAIL', 'done=' + after.done.length, 'money=' + after.money, 'active=' + after.active);
  if (!grew) {
    const txt = await page.textContent('.term-out');
    console.log('  tail:', txt.slice(-260).replace(/\n/g, ' '));
  }
}

// m10: risk düşür + 5 görev
await cmd('accept m10');
for (let i = 0; i < 8; i++) await cmd('logwipe');
await cmd('vpn up');
await cmd('report');

// final: ORACLE
await cmd('accept m11');
await cmd('matrix', 600);
await cmd('report', 600);
const fbi = await page.evaluate(() => ({ fbi: WYRM.state.onFbiList, done: Object.keys(WYRM.state.ms.done) }));
console.log('final mission:', JSON.stringify(fbi));
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(ROOT, 'shots', '30-oracle.png') });
const fin = await state();
console.log('final', JSON.stringify(fin));
await page.screenshot({ path: path.join(ROOT, 'shots', '29-mission-board.png') });
console.log('errors:', errors.length ? errors.slice(0, 6).join(' | ') : 'none');
await browser.close();
