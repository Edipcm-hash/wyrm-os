import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));

await page.goto(BASE + '?shot=desktop');
await page.waitForTimeout(700);

// Empire app
await page.evaluate(() => openApp('empire'));
await page.waitForTimeout(500);
const tabs = await page.locator('.emp-tabs button').count();
console.log('empire tabs:', tabs);
// wifi hop
const ssid0 = await page.evaluate(() => WYRM.state.wifi2.ssid);
await page.click('#hop');
await page.waitForTimeout(300);
const ssid1 = await page.evaluate(() => ({ s: WYRM.state.wifi2.ssid, e: WYRM.state.wifi2.exposure }));
console.log('wifi hop:', ssid0, '->', JSON.stringify(ssid1));

// kargo
await page.click('.emp-tabs button[data-t="kargo"]');
await page.waitForTimeout(300);
const m0 = await page.evaluate(() => WYRM.state.money);
await page.click('#ord');
await page.waitForTimeout(300);
await page.evaluate(() => { WYRM.state.orders[0].ready = true; save(); });
await page.click('#pick');
await page.waitForTimeout(300);
const cargo = await page.evaluate(() => ({ money: WYRM.state.money, orders: WYRM.state.orders.length }));
console.log('cargo:', m0, '->', JSON.stringify(cargo));

// phishing
await page.click('.emp-tabs button[data-t="phish"]');
await page.waitForTimeout(300);
await page.evaluate(() => { WYRM.state.money = 5000; save(); });
await page.click('[data-p="ceo:banka"]');
await page.waitForTimeout(300);
await page.evaluate(() => { WYRM.state.phish.forEach(p => { p.at = Date.now() - 60000; }); save(); });
await page.waitForTimeout(1200);
const ph = await page.evaluate(() => WYRM.state.phish[0]);
console.log('phish:', ph.done, ph.success);

// hideout + rank
await page.click('.emp-tabs button[data-t="hide"]');
await page.waitForTimeout(300);
await page.click('[data-h="desk:1500"]');
await page.waitForTimeout(300);
await page.click('#hire');
await page.waitForTimeout(300);
const hide = await page.evaluate(() => ({ desk: WYRM.state.hideout.desk, crew: WYRM.state.crew.length }));
console.log('hideout:', JSON.stringify(hide));

// terminal sekmeleri
await page.evaluate(() => { closeApp('empire'); openApp('terminal'); });
await page.waitForTimeout(500);
const tab0 = await page.locator('.term-tab').count();
await page.locator('.term-tab.add').click();
await page.waitForTimeout(300);
const tab1 = await page.locator('.term-tab').count();
await page.click('.term-line input');
await page.keyboard.type('whoami');
await page.keyboard.press('Enter');
await page.waitForTimeout(400);
await page.locator('.term-tab').first().click();
await page.waitForTimeout(300);
const tabText = await page.evaluate(() => document.querySelector('.term-out').innerText.slice(-80));
console.log('term tabs:', tab0, '->', tab1, 'tab1 tail:', tabText.replace(/\n/g, ' ').slice(-40));

// polis baskını
await page.evaluate(() => {
  WYRM.state.police = { strikes: 2, raids: 0 };
  WYRM.state.money = 5000;
  WYRM.state.heat = 100; save();
  WYRM_TRACE.start();
  WYRM_TRACE.state().until = Date.now() - 1000;
});
await page.waitForTimeout(1200);
const police = await page.evaluate(() => ({ p: WYRM.state.police, money: WYRM.state.money }));
console.log('police raid:', JSON.stringify(police));

// iş slotu
const jobsRes = await page.evaluate(() => {
  WYRM.state.upg.slots = 1; save();
  const a = startJob('recon', '10.20.4.11');
  const b = startJob('recon', '10.20.4.12');
  return { a: !!a, b: !!b, full: !!window.__jobFull };
});
console.log('job slots:', JSON.stringify(jobsRes));

await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/92-empire.png' });
console.log('errors:', errors.length ? errors[0] : 'none');
await browser.close();
