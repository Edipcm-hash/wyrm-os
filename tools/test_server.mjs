import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));

await page.goto(BASE + '?shot=desktop&app=server');
await page.waitForTimeout(700);
console.log('server app:', (await page.locator('.win[data-app="server"]').count()) > 0);

// stealth kit
await page.evaluate(() => { WYRM.state.heat = 50; save(); });
await page.click('[data-get="stealth-kit"]');
await page.waitForTimeout(500);
const heat = await page.evaluate(() => WYRM.state.heat);
const fileOk = await page.evaluate(() => !!(FSROOT.children.home.children.operator.children.tools || {}).children['stealth-kit.tar']);
console.log('stealth heat:', heat, 'file:', fileOk);

// mining
await page.click('.srv-tabs button[data-t="mine"]');
await page.waitForTimeout(300);
await page.click('#srvToggle');
const mining = await page.evaluate(() => WYRM.state.srv.mining);
await page.evaluate(() => { WYRM.state.srv.pending = 100; save(); });
const m0 = await page.evaluate(() => WYRM.state.money);
await page.click('#srvClaim');
await page.waitForTimeout(400);
const m1 = await page.evaluate(() => WYRM.state.money);
console.log('mining:', mining, 'claim +', m1 - m0);

// commands
await page.evaluate(() => openApp('terminal'));
await page.waitForTimeout(300);
async function cmd(c) { await page.click('.term-line input'); await page.keyboard.type(c); await page.keyboard.press('Enter'); await page.waitForTimeout(450); }
await cmd('server ls');
await cmd('server get miner-boost');
const boost = await page.evaluate(() => WYRM.state.srv.boost);
console.log('boost:', boost);
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/88-server.png' });
console.log('errors:', errors.length ? errors[0] : 'none');
await browser.close();
