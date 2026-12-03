import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));

await page.goto(BASE + '?shot=desktop&app=bank');
await page.waitForTimeout(700);
const hasApp = await page.locator('.win[data-app="bank"]').count();
console.log('bank app:', hasApp > 0);

await page.evaluate(() => openApp('terminal'));
await page.waitForTimeout(300);
async function cmd(c, w = 500) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(w);
}
const before = await page.evaluate(() => ({ w: WYRM.state.money, b: WYRM.state.bank ? WYRM.state.bank.balance : 0 }));
await cmd('bank deposit 1000');
const afterDep = await page.evaluate(() => ({ w: WYRM.state.money, b: WYRM.state.bank.balance }));
console.log('deposit:', JSON.stringify(before), '->', JSON.stringify(afterDep));

// yakalanma: kasa korunmalı
await page.evaluate(() => {
  WYRM.state.heat = 100; save();
  WYRM_TRACE.start();
  WYRM_TRACE.state().until = Date.now() - 1000;
});
await page.waitForTimeout(1200);
const afterCatch = await page.evaluate(() => ({ w: WYRM.state.money, b: WYRM.state.bank.balance, caught: WYRM.state.trace.caught }));
console.log('after catch:', JSON.stringify(afterCatch));

await cmd('bank withdraw 500');
const afterWit = await page.evaluate(() => ({ w: WYRM.state.money, b: WYRM.state.bank.balance }));
console.log('withdraw:', JSON.stringify(afterWit));

// EN kontrolü
await page.evaluate(() => localStorage.setItem('wyrm.lang', 'en'));
await page.reload();
await page.waitForTimeout(700);
await page.evaluate(() => openApp('bank'));
await page.waitForTimeout(500);
const txt = await page.evaluate(() => document.querySelector('.win[data-app="bank"]').innerText);
console.log('EN bank:', /WYRM Bank/.test(txt) && /wallet/i.test(txt) && /vault/i.test(txt));
console.log('tr chars:', (txt.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length);
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/86-bank.png' });
console.log('errors:', errors.length ? errors[0] : 'none');
await browser.close();
