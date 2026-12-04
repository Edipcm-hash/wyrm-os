import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const out = {};

async function page() {
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '?shot=desktop');
  await p.waitForTimeout(1100);
  return { p, errs };
}

// endings
{
  const { p, errs } = await page();
  out.faction = await p.evaluate(() => {
    WYRM.state.money = 99999;
    WYRM.state.ms.done.m40 = Date.now();
    ['m41', 'm42'].forEach(x => { if (!WYRM.state.ms.unlocked.includes(x)) WYRM.state.ms.unlocked.push(x); });
    WYRM.state.player.faction = 'aktivist';
    WYRM.state.econ.heist.stage = 5; WYRM.state.econ.heist.done = true;
    save();
    const a = acceptMission('m41');
    const r = reportMission();
    return { a, ending: WYRM.state.ending, ok: !!(r && r.ok) };
  });
  out.endingsCmd = await p.evaluate(() => {
    openApp('terminal');
    return true;
  });
  await p.waitForTimeout(300);
  await p.click('.term-line input');
  await p.keyboard.type('endings');
  await p.keyboard.press('Enter');
  await p.waitForTimeout(300);
  out.endingsOut = await p.evaluate(() => document.querySelector('.term-out').innerText.includes('FİNALLER'));
  out.err1 = errs.slice(0, 2);
  await p.close();
}

// savior
{
  const { p } = await page();
  out.savior = await p.evaluate(() => {
    WYRM.state.ms.done.m40 = Date.now();
    ['m41', 'm42'].forEach(x => { if (!WYRM.state.ms.unlocked.includes(x)) WYRM.state.ms.unlocked.push(x); });
    WYRM.state.city.companies.slice(0, 12).forEach(c => { c.hacked = true; });
    WYRM.state.hide2.raidWins = 2;
    save();
    const a = acceptMission('m42');
    const r = reportMission();
    return { a, ending: WYRM.state.ending, ok: !!(r && r.ok) };
  });
  await p.close();
}

// EN coverage
{
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
  const p = await ctx.newPage();
  await p.goto(BASE + '?shot=desktop');
  await p.waitForTimeout(900);
  for (const id of ['city', 'dark', 'script', 'base']) { await p.evaluate(x => openApp(x), id); await p.waitForTimeout(250); }
  const t = await p.evaluate(() => document.body.innerText);
  out.enTr = (t.match(/[çğıöşüÇĞİÖŞÜ]/g) || []).length;
  await p.close();
  await ctx.close();
}

// ui + base UI build
{
  const { p } = await page();
  out.ui = await p.evaluate(() => {
    WYRM.state.money = 5000; save();
    WYRM_V4.joinFaction('suç');
    openApp('base');
    return true;
  });
  await p.waitForTimeout(400);
  await p.click('.v4-btns [data-room="power"]');
  await p.waitForTimeout(300);
  out.baseBuilt = await p.evaluate(() => WYRM.state.hide2.grid.filter(Boolean).length);
  await p.evaluate(() => { closeApp('base'); openApp('city'); });
  await p.waitForTimeout(300);
  await p.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/106-v4-city-app.png' });
  await p.close();
}

console.log(JSON.stringify(out, null, 1));
await b.close();
