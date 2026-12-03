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
async function cmd(c, wait = 380) {
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(wait);
}

await cmd('update', 3400);
const sys = await page.evaluate(() => WYRM.state.sys);
console.log('update:', sys.updated, 'sec:', sys.security);

await cmd('security');
await cmd('wifi scan');
await cmd('wifi connect 2');
await cmd('hosts');
await cmd('vpn up');
await cmd('ids');
await cmd('curl http://10.20.4.70/snapshot.jpg');
await cmd('sqlmap 10.20.4.50', 600);
await cmd('smb 10.20.4.100');
await cmd('graph');
await page.screenshot({ path: path.join(ROOT, 'shots', '26-updated-terminal.png') });

await cmd('portscope 10.20.4.23');
await cmd('dirhunter 10.20.4.23');
await cmd('hashmate 5f4dcc3b5aa765d61d8327deb882cf99');
await cmd('ssh admin@10.20.4.23');
await cmd('privcheck');
await cmd('sudo -i');
await page.waitForTimeout(300);
console.log('prompt:', await page.locator('.term-line .ps1').textContent());
await cmd('cat /home/archive/leak.txt');
await page.screenshot({ path: path.join(ROOT, 'shots', '27-sudo-root.png') });

const missions = await page.evaluate(() => WYRM.state.hack.missions);
console.log('missions:', JSON.stringify(missions));

// IDE
await page.evaluate(() => openApp('ide'));
await page.waitForTimeout(500);
await page.fill('.ide-editor', '# wyrm script\nimport os\nprint("merhaba dunya")\n');
await page.click('.ide-btn:has-text("kaydet")');
await page.waitForTimeout(300);
const ide = await page.evaluate(() => {
  const p = FSX['/'].children.home.children.operator.children.projects.children;
  return { files: Object.keys(p), hello: p['hello.py'] ? p['hello.py'].text.slice(0, 40) : null };
});
console.log('ide:', JSON.stringify(ide));
await page.screenshot({ path: path.join(ROOT, 'shots', '28-ide.png') });

console.log('errors:', errors.length ? errors.slice(0, 5).join(' | ') : 'none');
await browser.close();
