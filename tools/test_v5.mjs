import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1500, height: 850 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto(BASE + '?shot=desktop&story=1');
await p.waitForTimeout(1500);

const out = {};
out.opening = await p.locator('#v5open').count();
await p.click('#v5a');
await p.waitForTimeout(400);
out.phase = await p.evaluate(() => WYRM.state.story.phase);

await p.evaluate(() => openApp('story'));
await p.waitForTimeout(400);
out.ep = await p.evaluate(() => WYRM.state.story.ep);

// e01 via UI
await p.click('#v5intel');
await p.waitForTimeout(300);
await p.click('[data-a="teknik"]');
await p.waitForTimeout(300);
await p.click('[data-q="2"]');
await p.waitForTimeout(400);
out.after1 = await p.evaluate(() => ({ ep: WYRM.state.story.ep, heat: WYRM.state.heat }));

// wrong answer on e02 (correct is 1, so pick 2)
await p.click('#v5intel');
await p.waitForTimeout(200);
await p.click('[data-a="sosyal"]');
await p.waitForTimeout(200);
await p.click('[data-q="2"]');
await p.waitForTimeout(300);
out.wrong = await p.evaluate(() => ({ ep: WYRM.state.story.ep, heat: WYRM.state.heat }));

// correct e02 (code 33 => option1)
await p.click('[data-q="1"]');
await p.waitForTimeout(400);
out.e02 = await p.evaluate(() => ({ ep: WYRM.state.story.ep, crew: Object.keys(WYRM.state.story.crew) }));

// commands for remaining episodes
await p.evaluate(() => closeApp('story'));
await p.evaluate(() => openApp('terminal'));
await p.waitForTimeout(300);
async function cmd(c) { await p.click('.term-line input'); await p.keyboard.type(c); await p.keyboard.press('Enter'); await p.waitForTimeout(250); }
await cmd('story intel'); await cmd('story approach teknik'); await cmd('story answer 2');
out.e03 = await p.evaluate(() => ({ ep: WYRM.state.story.ep, crew: Object.keys(WYRM.state.story.crew) }));

// run to episode 12 quickly through API
out.finish = await p.evaluate(() => {
  const s = WYRM.state.story;
  while (s.ep < 11) {
    const ep = WYRM_V5.EPS[s.ep];
    WYRM_V5.doIntel();
    WYRM_V5.doApproach('teknik');
    WYRM_V5.doAnswer((ep.c || 0) + 1);
  }
  WYRM_V5.doIntel();
  WYRM_V5.doApproach('teknik');
  const r = WYRM_V5.doAnswer(3); // devral
  return { ep: s.ep, phase: s.phase, ending: s.ending, r };
});
out.icon = await p.evaluate(() => !!document.querySelector('[aria-label="Sıfırıncı Gece"]'));
await p.screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/v5-story.png' });
console.log(JSON.stringify(out, null, 1));
console.log('errors:', errs.slice(0, 2));
await b.close();
