import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(700);

// tarayıcı sekmeleri
await p.evaluate(() => openApp('browser'));
await p.waitForTimeout(500);
const t0 = await p.locator('.bw-tab').count();
await p.locator('.bw-tab.add').click();
await p.waitForTimeout(300);
const t1 = await p.locator('.bw-tab').count();
await p.fill('.bw-addr', 'gov.wyrm');
await p.press('.bw-addr', 'Enter');
await p.waitForTimeout(400);
await p.locator('.bw-tab').first().click();
await p.waitForTimeout(300);
const tab1 = await p.evaluate(() => (document.querySelector('.bw-view')?.innerText || '').slice(0, 40));
console.log('tabs:', t0, '->', t1, 'tab1:', tab1.replace(/\n/g, ' '));

// arama
await p.fill('.bw-addr', 'search.wyrm?q=gov');
await p.press('.bw-addr', 'Enter');
await p.waitForTimeout(500);
const search = await p.evaluate(() => (document.querySelector('.bw-view')?.innerText || ''));
console.log('search:', /gov\.wyrm/.test(search), search.split('\n').slice(0, 4).join(' | '));

// wyrm connect/ally
await p.evaluate(() => {
  WYRM_RIVALS.state('hex').scanned = true;
  Math.random = () => 0.01;
  WYRM_RIVALS.hack(WYRM_RIVALS.RIVALS[0]);
  save(); openApp('terminal');
});
await p.waitForTimeout(300);
await p.click('.term-line input');
await p.keyboard.type('wyrm connect 10.66.0.11');
await p.keyboard.press('Enter');
await p.waitForTimeout(500);
await p.keyboard.type('wyrm ally 10.66.0.11');
await p.keyboard.press('Enter');
await p.waitForTimeout(500);
const ally = await p.evaluate(() => WYRM_RIVALS.state('hex').ally);
const out = await p.evaluate(() => document.querySelector('.term-out')?.innerText || '');
console.log('ally:', ally, 'out has WYRM@:', /WYRM@10\.66\.0\.11/.test(out));
await p.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/95-browser-tabs.png' });
console.log('errors:', errs.length ? errs[0] : 'none');
await b.close();
