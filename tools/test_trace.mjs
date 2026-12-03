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

await page.goto(BASE + '?shot=desktop');
await page.waitForTimeout(600);

// trace başlat
await page.evaluate(() => { WYRM.state.heat = 100; });
await page.waitForTimeout(1200);
const tb = await page.locator('#tracebar').isVisible();
const t1 = await page.textContent('#trTime').catch(() => '');
console.log('trace visible:', tb, 'time:', t1);
await page.screenshot({ path: path.join(ROOT, 'shots', '47-trace.png') });

// risk düşür -> trace iptal
await page.evaluate(() => { WYRM.state.heat = 10; save(); renderStatus(); });
await page.waitForTimeout(800);
console.log('trace cancelled:', await page.locator('#tracebar').isHidden());

// yakalanma
const before = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep, lvl: WYRM.state.level }));
await page.evaluate(() => {
  WYRM.state.heat = 100; save(); renderStatus();
  WYRM_TRACE.start();
  WYRM_TRACE.state().until = Date.now() - 1000;
});
await page.waitForTimeout(1200);
const after = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep, lvl: WYRM.state.level, heat: WYRM.state.heat }));
console.log('caught:', JSON.stringify(before), '->', JSON.stringify(after));

// quiz
await page.evaluate(() => openApp('skills'));
await page.waitForTimeout(500);
const pts0 = await page.evaluate(() => WYRM.state.skills.points);
await page.click('.sk-quizbtn');
await page.waitForTimeout(200);
await page.click('.sk-q-o[data-i="1"]'); // recon: MX
await page.waitForTimeout(300);
const pts1 = await page.evaluate(() => WYRM.state.skills.points);
console.log('quiz +point:', pts0, '->', pts1);
await page.screenshot({ path: path.join(ROOT, 'shots', '48-quiz.png') });

// irc ittifak
await page.evaluate(() => { WYRM.state.irc.trust.ghostline = 80; save(); openApp('irc'); });
await page.waitForTimeout(500);
await page.click('.irc-user:has-text("ghostline")');
await page.waitForTimeout(200);
await page.click('.irc-actions button:has-text("İTTİFAK")');
await page.waitForTimeout(300);
const ally = await page.evaluate(() => WYRM.state.irc.allies);
console.log('alliance:', JSON.stringify(ally), 'traceSeconds:', await page.evaluate(() => window.traceSeconds()));

console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
