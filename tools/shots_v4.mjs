import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(1200);
for (const id of ['city', 'dark', 'script', 'base']) {
  await p.evaluate(x => openApp(x), id);
  await p.waitForTimeout(500);
  await p.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/v4-' + id + '.png' });
  await p.evaluate(x => closeApp(x), id);
  await p.waitForTimeout(200);
}
console.log('shots ok');
await b.close();
