import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 800 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(900);
await p.evaluate(() => { WYRM.state.money = 5000; save(); openApp('terminal'); });
await p.waitForTimeout(300);
async function cmd(c) { await p.click('.term-line input'); await p.keyboard.type(c); await p.keyboard.press('Enter'); await p.waitForTimeout(350); }
await cmd('deadman on');
await cmd('mod import {"name":"test","sites":[{"key":"mod.local","title":"Mod","html":"<h1>hi</h1>"}]}');
const res = await p.evaluate(() => ({
  dead: WYRM.state.player.deadman,
  mods: (WYRM.state.mods || []).length,
  site: typeof SITES !== 'undefined' && !!SITES['mod.local'],
  out: document.querySelector('.term-out').innerText.slice(-220)
}));
console.log(JSON.stringify(res, null, 1));
console.log('errors:', errs.slice(0, 2));
await b.close();
