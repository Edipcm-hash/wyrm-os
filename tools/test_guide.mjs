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

await page.goto(BASE + '?shot=desktop&fresh=1');
await page.waitForTimeout(800);

async function clickGuideAndRun(wait = 700) {
  await page.click('#gdCmd');
  await page.waitForTimeout(300);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}

const rep0 = await page.evaluate(() => WYRM.state.rep);
console.log('task1:', await page.textContent('#gdTask'));
await clickGuideAndRun(4200);
console.log('task2:', await page.textContent('#gdTask'));
await clickGuideAndRun(1100);
console.log('task3:', await page.textContent('#gdTask'));
await clickGuideAndRun(1100);
console.log('task4:', await page.textContent('#gdTask'));
await clickGuideAndRun(1100);

const st = await page.evaluate(() => ({
  done: Object.keys(WYRM.state.ms.done),
  tour: WYRM.state.tour,
  rep: WYRM.state.rep,
  ach: document.querySelector('#gdAch').textContent
}));
console.log('after:', JSON.stringify(st), 'rep+', st.rep - rep0);
await page.screenshot({ path: path.join(ROOT, 'shots', '51-guide-flow.png') });

// next komutu
await page.evaluate(() => closeApp('mail'));
await page.click('.term-line input').catch(() => {});
console.log('errors:', errors.length ? errors.slice(0, 3).join(' | ') : 'none');
await browser.close();
