import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));

await page.goto(BASE + '?shot=desktop');
await page.waitForTimeout(700);
await page.evaluate(() => openApp('wyrms'));
await page.waitForTimeout(500);
console.log('wyrm app:', (await page.locator('.win[data-app="wyrms"]').count()) > 0);

await page.evaluate(() => { Math.random = () => 0.01; });
const card = page.locator('.wy-card').first();
await card.locator('[data-a="scan"]').click();
await page.waitForTimeout(300);
await card.locator('[data-a="hack"]').click();
await page.waitForTimeout(400);
const hacked = await page.evaluate(() => WYRM_RIVALS.state('hex').hacked);
await card.locator('[data-a="steal"]').click();
await page.waitForTimeout(400);
const stolen = await page.evaluate(() => ({
  stolen: WYRM_RIVALS.state('hex').stolen,
  file: !!(FSROOT.children.home.children.operator.children.tools || {}).children['hex-scanner.tool'],
  money: WYRM.state.money
}));
await card.locator('[data-a="backdoor"]').click();
await page.waitForTimeout(300);
const bd = await page.evaluate(() => WYRM_RIVALS.state('hex').backdoor);
console.log('hack/steal/backdoor:', hacked, JSON.stringify(stolen), bd);

await page.evaluate(() => { WYRM.state.settings.manual = true; save(); openApp('settings'); });
await page.waitForTimeout(500);
const manBtn = await page.locator('#manBtn').count();
await page.evaluate(() => { closeApp('settings'); openApp('terminal'); });
await page.waitForTimeout(1700);
const guideHidden = await page.evaluate(() => {
  const b = document.querySelector('#gdCmd');
  return b ? getComputedStyle(b).display === 'none' : false;
});
const pasteBlocked = await page.evaluate(() => {
  const i = document.querySelector('.term-line input');
  if (!i) return false;
  const ev = new ClipboardEvent('paste', { bubbles: true, cancelable: true });
  i.dispatchEvent(ev);
  return ev.defaultPrevented;
});
console.log('manual:', manBtn > 0, 'guide hidden:', guideHidden, 'paste blocked:', pasteBlocked);

await page.evaluate(() => openApp('notes'));
await page.waitForTimeout(400);
await page.fill('#ntArea', 'hex 10.66.0.11 parola: test');
await page.waitForTimeout(300);
const note = await page.evaluate(() => WYRM.state.notes);
console.log('notes saved:', note.includes('10.66.0.11'));

await page.evaluate(() => { closeApp('notes'); openApp('browser'); });
await page.waitForTimeout(400);
await page.fill('.bw-addr', 'view-source:gov.wyrm');
await page.press('.bw-addr', 'Enter');
await page.waitForTimeout(600);
const src = await page.evaluate(() => document.querySelector('.bw-view')?.innerText || '');
console.log('view-source:', /SOURCE/.test(src) && /class="site"/.test(src), src.slice(0, 50).replace(/\n/g, ' '));
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/90-wyrms.png' });

console.log('errors:', errors.length ? errors[0] : 'none');
await browser.close();

const b2 = await chromium.launch();
const c2 = await b2.newContext();
const p2 = await c2.newPage();
await p2.goto(BASE);
await p2.evaluate(() => { localStorage.clear(); localStorage.setItem('wyrm.save.v3', JSON.stringify({ schema: 3, nick: 'old', pass: 'x', money: 777 })); });
await p2.reload();
await p2.waitForTimeout(600);
console.log('migration v4:', JSON.stringify(await p2.evaluate(() => ({ schema: WYRM.state.schema, money: WYRM.state.money, v4: !!localStorage.getItem('wyrm.save.v4') }))));
await b2.close();
