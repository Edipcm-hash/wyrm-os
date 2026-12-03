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
await page.click('.term-line input');

async function cmd(c, wait = 450) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}

await cmd('update', 3400);
console.log('sfx exists:', await page.evaluate(() => typeof Sfx === 'object' && typeof Sfx.ok === 'function'));
await cmd('sound off');
console.log('sound off:', await page.evaluate(() => WYRM.state.settings.sound));
await cmd('sound on');

// prestij hazırla
await page.evaluate(() => {
  WYRM.state.ms.done.m11 = Date.now();
  WYRM.state.ms.unlocked.push('m11');
  WYRM.state.onFbiList = true;
  save();
});
await cmd('prestige');
let out = await page.textContent('.term-out');
console.log('warn shown:', /YENİ KİMLİK #1/.test(out));
await cmd('prestige confirm');
const st = await page.evaluate(() => ({
  prestige: WYRM.state.prestige, money: WYRM.state.money, rep: WYRM.state.rep,
  lvl: WYRM.state.level, missions: Object.keys(WYRM.state.ms.done), skills: Object.keys(WYRM.state.skills.unlocked).length
}));
console.log('after prestige:', JSON.stringify(st));

// yeni tur: m01 (ödül +%10)
await cmd('accept m01');
await cmd('portscope 10.20.4.11');
await cmd('report');
const money = await page.evaluate(() => WYRM.state.money);
console.log('m01 money (1500 + 275 beklenir):', money);
await page.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/55-prestige.png' });

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
