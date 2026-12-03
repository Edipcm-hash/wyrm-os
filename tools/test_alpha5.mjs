import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(700);

// WYRM ls/cat
await p.evaluate(() => {
  Math.random = () => 0.01;
  WYRM_RIVALS.state('hex').scanned = true;
  WYRM_RIVALS.hack(WYRM_RIVALS.RIVALS[0]);
  save();
});
const ls = await p.evaluate(() => WYRM_RIVALS.state('hex').hacked && WYRM_RIVALS.RIVALS[0].files[0].content);
await p.evaluate(() => openApp('terminal'));
await p.waitForTimeout(300);
async function cmd(c) { await p.click('.term-line input'); await p.keyboard.type(c); await p.keyboard.press('Enter'); await p.waitForTimeout(400); }
await cmd('wyrm ls 10.66.0.11');
await cmd('wyrm cat 10.66.0.11 hex-scanner.tool');
const out = await p.evaluate(() => document.querySelector('.term-out').innerText);
console.log('wyrm ls/cat:', /hex-scanner\.tool/.test(out) && /module: scan/.test(out));

// captcha
await p.evaluate(() => { closeApp('terminal'); openApp('browser'); });
await p.waitForTimeout(400);
await p.fill('.bw-addr', 'gov.wyrm');
await p.press('.bw-addr', 'Enter');
await p.waitForTimeout(500);
const code = await p.textContent('.cap b');
console.log('captcha code:', code);
await p.fill('form[data-login="gov"] [name=u]', '12345678901');
await p.fill('form[data-login="gov"] [name=p]', 'Edevlet!2026');
await p.fill('form[data-login="gov"] [name=c]', 'XXXX');
await p.click('form[data-login="gov"] button[type=submit]');
await p.waitForTimeout(400);
const err = await p.textContent('form[data-login="gov"] [data-err]');
const code2 = await p.textContent('.cap b');
await p.fill('form[data-login="gov"] [name=c]', code2);
await p.click('form[data-login="gov"] button[type=submit]');
await p.waitForTimeout(500);
const logged = await p.evaluate(() => (document.querySelector('.bw-view')?.innerText || '').includes('Hoş geldiniz'));
console.log('captcha:', err.trim(), '| relogin:', logged);

// sözleşme modifier
await p.evaluate(() => { closeApp('browser'); openApp('terminal'); WYRM.state.heat = 0; WYRM.state.money = 0; save(); });
await p.waitForTimeout(300);
await cmd('contracts');
const ctext = await p.evaluate(() => document.querySelector('.term-out').innerText);
const m = ctext.match(/(\d+)\)\s+.*?(\d+\.\d+\.\d+\.\d+)/s);
console.log('contract parsed:', m ? m[1] + ' ' + m[2] : ctext.slice(-120));
if (m) {
  await cmd('portscope ' + m[2]);
  await cmd('contract accept ' + m[1] + ' sessiz');
  const t2 = await p.evaluate(() => document.querySelector('.term-out').innerText);
  console.log('contract pay:', /sessiz/.test(t2) ? 'sessiz OK' : t2.slice(-100));
}
await p.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/97-captcha.png' });
console.log('errors:', errs.length ? errs[0] : 'none');
await b.close();
