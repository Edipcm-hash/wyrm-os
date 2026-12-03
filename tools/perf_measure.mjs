import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => {
  window.__lt = [];
  try {
    new PerformanceObserver(list => {
      for (const e of list.getEntries()) window.__lt.push(e.duration);
    }).observe({ type: 'longtask', buffered: true });
  } catch (e) {}
});
const page = await ctx.newPage();
const t0 = Date.now();
await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(2000);
const loadMs = Date.now() - t0;

const before = await page.evaluate(() => ({
  nodes: document.querySelectorAll('*').length,
  heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576 * 10) / 10 : -1,
  longtasks: window.__lt.length,
  longTotal: Math.round(window.__lt.reduce((a, b) => a + b, 0))
}));

// idle 5s, FPS
await page.evaluate(() => { window.__f = 0; const loop = () => { window.__f++; requestAnimationFrame(loop); }; requestAnimationFrame(loop); });
await page.waitForTimeout(5000);
const after = await page.evaluate(() => ({
  nodes: document.querySelectorAll('*').length,
  heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576 * 10) / 10 : -1,
  longtasks: window.__lt.length,
  longTotal: Math.round(window.__lt.reduce((a, b) => a + b, 0)),
  fps: Math.round(window.__f / 5)
}));
console.log(JSON.stringify({ loadMs, before, after }, null, 1));
await browser.close();
