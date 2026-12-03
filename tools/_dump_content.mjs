import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'tr'));
const page = await ctx.newPage();
await page.goto(BASE + '?shot=desktop');
await page.waitForTimeout(600);
const data = await page.evaluate(() => {
  const out = new Set();
  (window.MS_API ? MS_API.list : []).forEach(m => {
    out.add(m.title); out.add(m.brief);
    m.steps.forEach(s => out.add(s.label));
  });
  if (window.WYRM_SKILLS) {
    WYRM_SKILLS.TREE.forEach(b => {
      out.add(b.name);
      b.nodes.forEach(n => { out.add(n.name); out.add(n.atk); out.add(n.def); });
    });
  }
  if (window.WYRM_IRC) {
    Object.values(WYRM_IRC.NPCS).forEach(n => { out.add(n.role); out.add(n.perk); n.lines.forEach(l => out.add(l)); });
  }
  return [...out].filter(s => s && s.length < 400);
});
fs.writeFileSync('C:/Users/Administrator/Desktop/WYRM-OS/tools/content_strings.json', JSON.stringify(data, null, 1));
console.log('content strings:', data.length);
await browser.close();
