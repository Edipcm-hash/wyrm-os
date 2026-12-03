import { chromium } from 'playwright';

const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

await page.goto(BASE + '?shot=desktop&app=terminal');
await page.waitForTimeout(600);
await page.click('.term-line input');

const POOL = [
  'help', 'ls', 'pwd', 'cat readme.txt', 'whoami', 'date', 'ps', 'free', 'df', 'ifconfig', 'neofetch',
  'netdiscover', 'hosts', 'creds', 'loot', 'graph', 'ids', 'vpn up', 'vpn down', 'wifi scan',
  'wifi connect 1', 'wifi connect 99', 'portscope', 'portscope 10.20.4.23', 'portscope 999.1.1.1',
  'finger 10.20.4.23', 'dirhunter 10.20.4.23', 'dirhunter', 'hashmate', 'hashmate 0000',
  'hydra 10.20.4.70', 'sqlmap 10.20.4.50', 'smb 10.20.4.100', 'snmpwalk 10.20.4.100',
  'ssh', 'ssh admin@10.20.4.23', 'ssh nobody@10.20.4.23', 'exfil /etc/passwd', 'exfil',
  'logwipe', 'logwipe', 'mission', 'accept m02', 'report', 'contracts', 'contract accept 0',
  'update', 'security', 'security --clean', 'matrix', 'force', 'wiki', 'clear',
  'cat /etc/passwd', 'cat /var/log/auth.log | grep sshd', 'cd /', 'cd /home/operator', 'cd ../../..',
  'sudo -i', 'exit', 'curl http://10.20.4.70/snapshot.jpg', 'curl http://10.20.4.80/status',
  'curl http://10.20.4.23/backup/users.db', 'curl http://10.13.37.1:1337'
];

function rnd(n) { return Math.floor(Math.random() * n); }

let bad = 0;
for (let i = 0; i < 70; i++) {
  const c = POOL[rnd(POOL.length)];
  await page.evaluate(() => { try { for (const [id] of Array.from(openWins)) { if (id !== 'terminal') closeApp(id); } if (!openWins.has('terminal')) openApp('terminal'); } catch (e) {} });
  await page.waitForTimeout(120);
  await page.click('.term-line input');
  await page.keyboard.type(c);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(140);
  const st = await page.evaluate(() => ({
    money: WYRM.state.money, rep: WYRM.state.rep, heat: WYRM.state.heat,
    active: WYRM.state.ms ? WYRM.state.ms.active : null,
    loot: (WYRM.state.hack && WYRM.state.hack.loot) ? WYRM.state.hack.loot.length : 0
  }));
  const issues = [];
  if (!Number.isFinite(st.money) || st.money < 0) issues.push('money=' + st.money);
  if (!Number.isFinite(st.rep) || st.rep < 0) issues.push('rep=' + st.rep);
  if (!Number.isFinite(st.heat) || st.heat < 0 || st.heat > 100) issues.push('heat=' + st.heat);
  if (issues.length) { bad++; console.log('INVARIANT', c, issues.join(',')); }
}
console.log('commands run: 70 · invariant failures:', bad);
console.log('errors:', errors.length ? errors.slice(0, 5).join(' | ') : 'none');
await browser.close();
