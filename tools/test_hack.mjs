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

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(600);

async function cmd(c) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(350);
}

const start = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep }));
await cmd('portscope 10.20.4.11');
await cmd('dirhunter 10.20.4.23');
await cmd('curl http://10.20.4.23/backup/users.db');
await cmd('hashmate 5f4dcc3b5aa765d61d8327deb882cf99');
await cmd('ssh admin@10.20.4.23');
await cmd('cat /home/archive/leak.txt');
await cmd('exfil /home/archive/leak.txt');
await cmd('logwipe');
await page.screenshot({ path: path.join(ROOT, 'shots', '22-exploit-chain.png') });

const mid = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep, loot: WYRM.state.hack.loot, missions: WYRM.state.hack.missions }));

await cmd('exit');
await cmd('matrix');
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(ROOT, 'shots', '23-matrix.png') });
await page.waitForTimeout(3200);

const end = await page.evaluate(() => ({ money: WYRM.state.money, rep: WYRM.state.rep, missions: WYRM.state.hack.missions, flags: WYRM.state.hack.flags }));
console.log('start', start);
console.log('after chain', mid);
console.log('after matrix', end);
console.log('errors:', errors.length ? errors.slice(0, 4).join(' | ') : 'none');
await browser.close();
