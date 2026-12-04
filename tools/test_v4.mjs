import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(1200);

const out = {};
out.init = await p.evaluate(() => ({
  city: WYRM.state.city.companies.length,
  npc: WYRM.state.city.npcs.length,
  rivals: WYRM_RIVALS.RIVALS.length,
  schema: WYRM.state.schema
}));

out.city = await p.evaluate(() => {
  WYRM.state.money = 50000; save();
  const c = WYRM_V4.scanCity('c1');
  const h = WYRM_V4.hackCity('c1');
  return { scanned: !!(c && c.scanned), hacked: !!(h && h.ok), pay: h.pay };
});

out.stock = await p.evaluate(() => {
  const r = WYRM_V4.buyStock('c1', 2);
  const s = WYRM_V4.sellStock('c1', 1);
  return { buy: !r.err, sell: !s.err, trades: WYRM.state.econ.trades };
});

out.dark = await p.evaluate(() => {
  const off = WYRM_V4.onion('pazar.onion');
  WYRM.state.dark.vpn = true;
  const on = WYRM_V4.onion('pazar.onion');
  const post = WYRM_V4.forumPost('test', 'body');
  const buy = WYRM_V4.marketBuy('wl1');
  return { offErr: !!off.err, on: !on.err, post: !!post.id, buy: !buy.err };
});

out.script = await p.evaluate(() => {
  const lines = WYRM_V4.runScript('let ip = "10.20.4.11"\nscan(ip)\nlog("ok")');
  return { lines, runs: WYRM.state.script.runs };
});

out.zero = await p.evaluate(() => {
  WYRM_V4.zeroStart('10.20.4.23');
  let last;
  for (let i = 0; i < 12; i++) { last = WYRM_V4.zeroNext(); if (last && last.done) break; if (last && last.err) continue; }
  return { done: WYRM.state.zero.done, last };
});

out.base = await p.evaluate(() => {
  WYRM.state.money = 50000; save();
  const r1 = WYRM_V4.baseBuild('power', 0);
  const r2 = WYRM_V4.baseBuild('server', 1);
  const st = WYRM_V4.baseStats();
  const raid = WYRM_V4.baseRaid();
  return { r1: !!r1.ok, r2: !!r2.ok, cap: st.cap, use: st.use, raid: !!raid };
});

out.faction = await p.evaluate(() => {
  const f = WYRM_V4.joinFaction('aktivist');
  const arc = WYRM_V4.arcNext('arc0');
  return { faction: WYRM.state.player.faction, arc: !!arc.ok };
});

out.season = await p.evaluate(() => {
  const info = WYRM_V4.seasonInfo();
  const n = WYRM_V4.seasonNew();
  return { before: info.week, after: n.week, seed: n.seed };
});

// mission chain test
out.mission = await p.evaluate(() => {
  WYRM.state.ms.done.m20 = Date.now();
  ['m24', 'm25', 'm26', 'm27', 'm28', 'm29', 'm30', 'm31', 'm32', 'm33', 'm34', 'm35', 'm36', 'm37', 'm38', 'm39', 'm40'].forEach(x => { if (!WYRM.state.ms.unlocked.includes(x)) WYRM.state.ms.unlocked.push(x); });
  save();
  const a = acceptMission('m24');
  WYRM_V4.scanCity('c2');
  const r = reportMission();
  return { acceptErr: a, ok: !!(r && r.ok), err: r && r.err };
});

// UI apps
for (const id of ['city', 'dark', 'script', 'base']) {
  await p.evaluate((x) => openApp(x), id);
  await p.waitForTimeout(350);
  out['ui_' + id] = await p.locator('.v4').count();
}
await p.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/105-v4-city.png' });
console.log(JSON.stringify(out, null, 1));
console.log('errors:', errs.length ? errs.slice(0, 2) : 'none');
await b.close();
