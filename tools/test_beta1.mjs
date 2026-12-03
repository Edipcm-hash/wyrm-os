import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(700);

// hideout raid
await p.evaluate(() => { WYRM_EMP.ex(); WYRM.state.hideout.security = 3; WYRM.state.defense = { active: false, wins: 0, losses: 0, log: [] }; save(); });
const started = await p.evaluate(() => WYRM_EMP.hideoutAttack());
await p.waitForTimeout(500);
const active = await p.evaluate(() => WYRM.state.defense.active);
await p.evaluate(() => { WYRM_TRACE.state(); WYRM.state.defense.until = Date.now() - 1000; save(); });
await p.waitForTimeout(1200);
const after = await p.evaluate(() => ({ active: WYRM.state.defense.active, losses: WYRM.state.defense.losses, sec: WYRM.state.hideout.security }));
console.log('raid:', started, active, JSON.stringify(after));

// rival fight
const fight = await p.evaluate(() => {
  WYRM_EMP.ex();
  WYRM_RIVALS.RIVALS.forEach(r => { r.wallet = r.wallet || 1000; });
  const res = WYRM_RIVALS.rivalFight();
  return { res, news: WYRM.state.rivalNews, wallets: WYRM_RIVALS.RIVALS.map(r => r.wallet) };
});
console.log('rival fight:', JSON.stringify(fight));

await p.evaluate(() => openApp('terminal'));
await p.waitForTimeout(300);
await p.click('.term-line input');
await p.keyboard.type('wyrm news');
await p.keyboard.press('Enter');
await p.waitForTimeout(400);
const out = await p.evaluate(() => document.querySelector('.term-out').innerText);
console.log('news cmd:', /WYRM HABERLERİ/.test(out));
console.log('errors:', errs.length ? errs[0] : 'none');
await b.close();
