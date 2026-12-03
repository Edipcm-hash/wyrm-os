import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(700);

await p.evaluate(() => {
  WYRM.state.money = 5000; save();
  WYRM_EMP.phish('ceo', 'banka');
  WYRM.state.phish[0].at = Date.now() - 60000; save();
});
await p.waitForTimeout(6000);
const ph = await p.evaluate(() => WYRM.state.phish[0]);
console.log('phish:', JSON.stringify(ph));

await p.evaluate(() => openApp('server'));
await p.waitForTimeout(500);
await p.click('[data-get="stealth-kit"]');
await p.waitForTimeout(400);
console.log('folders:', JSON.stringify(await p.evaluate(() => WYRM.state.srv.folders)));

await p.evaluate(() => { WYRM.state.srv.wear = 90; WYRM.state.money = 1000; save(); openApp('terminal'); });
await p.waitForTimeout(300);
await p.click('.term-line input');
await p.keyboard.type('server fix');
await p.keyboard.press('Enter');
await p.waitForTimeout(500);
console.log('wear:', await p.evaluate(() => WYRM.state.srv.wear), 'errors:', errs.slice(0, 2));
await b.close();
