import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 800 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop');
await p.waitForTimeout(1200);
const r = await p.evaluate(() => {
  const out = {};
  out.schema = WYRM.state.schema;
  out.ops = WYRM_OPS.OPS.length;
  out.storylets = WYRM_STORYLET.all().length;
  WYRM.state.money = 20000; save();
  WYRM_V6.crewAssign('ece', 'ops');
  out.crew = WYRM.state.v6.crew.ece;
  out.districts = Object.keys(WYRM_V6.v6().districts).length;
  // operasyon zinciri
  const o = WYRM_OPS;
  o.start('op1'); o.intel(); o.plan('sosyal');
  const a = o.answer(1);
  out.pay = a.pay;
  out.opDone = Object.keys(WYRM.state.ops.done).length;
  // storylet
  WYRM_STORYLET.trigger();
  const ch = WYRM_STORYLET.choose(1);
  out.storyletDone = Object.keys(WYRM.state.storylets.done).length;
  out.storyletOk = ch.ok;
  // mahkeme
  WYRM_V6.openCourt('test');
  const c = WYRM_V6.court('evidence');
  out.court = c.ok;
  // profil
  out.profile = WYRM_V6.profile().known;
  return out;
});
console.log(JSON.stringify(r, null, 1));
console.log('errors:', errs.slice(0, 2));
await b.close();
