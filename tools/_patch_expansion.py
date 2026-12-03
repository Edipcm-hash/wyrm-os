import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# ---- risk: polis baskını ----
p = root + r"\js\risk.js"
s = io.open(p, encoding="utf-8").read()
if "S.police" not in s:
    s = s.replace("""    t.caught++;""",
"""    t.caught++;
    if (!S.police) S.police = { strikes: 0, raids: 0 };
    S.police.strikes++;
    if (S.police.strikes >= 3) {
      S.police.strikes = 0; S.police.raids++;
      S.money = Math.round((S.money || 0) * 0.85);
      if (S.economy) S.economy.durability = Math.max(0, (S.economy.durability || 100) - 25);
      S.rep = Math.max(0, (S.rep || 0) - 200);
      setTimeout(() => toast('◈ POLİS BASKINI · para −%15 · donanım −25 · rep −200'), 1400);
    }""")
io.open(p, "w", encoding="utf-8").write(s)

# ---- jobs: slot + araç seviyesi ----
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
if "jobFull" not in s:
    s = s.replace("""function startJob(type, target) {
  const spec = JOB_TYPES[type];
  if (!spec) return null;
  const id = ++jobSeq;
  const speed = Math.max(0.35, (1 - (S.level - 1) * 0.02) * (window.hwSpeed ? hwSpeed() : 1));""",
"""function startJob(type, target) {
  const spec = JOB_TYPES[type];
  if (!spec) return null;
  const running = JOBS.filter(j => j.status === 'running').length;
  const slots = 1 + ((S.upg && S.upg.slots) || 0);
  if (running >= slots) { window.__jobFull = true; return null; }
  window.__jobFull = false;
  const id = ++jobSeq;
  const toolMap = { recon: 'portscope', dirb: 'portscope', handshake: 'hydra', auth: 'hydra', server: 'sqlmap', corp: 'sqlmap' };
  const tlvl = (S.toolLvl && S.toolLvl[toolMap[type]]) || 1;
  const speed = Math.max(0.35, (1 - (S.level - 1) * 0.02) * (window.hwSpeed ? hwSpeed() : 1) * (1 - 0.05 * (tlvl - 1)));""")
io.open(p, "w", encoding="utf-8").write(s)

# ---- server: klasör + aşınma ----
p = root + r"\js\server.js"
s = io.open(p, encoding="utf-8").read()
if "folders" not in s:
    s = s.replace("""    if (!S.srv) S.srv = { connected: false, files: FILES.map(f => f.id), mining: false, pending: 0, total: 0, boost: 0, taken: {} };""",
"""    if (!S.srv) S.srv = { connected: false, files: FILES.map(f => f.id), mining: false, pending: 0, total: 0, boost: 0, taken: {}, wear: 0, folders: { exploits: [], creds: [], docs: [], backups: [] } };
    if (!S.srv.folders) S.srv.folders = { exploits: [], creds: [], docs: [], backups: [] };
    if (S.srv.wear == null) S.srv.wear = 0;""")
    s = s.replace("""    const perSec = rate() / 3600;""",
"""    const wearRate = 0.05 * (1 - Math.min(0.6, (S.srv.folders ? 0 : 0) + (S.hideout ? S.hideout.cooling * 0.15 : 0)));
    s.wear = Math.min(100, (s.wear || 0) + wearRate);
    const perSec = (rate() * (s.wear > 80 ? 0.5 : 1)) / 3600;""")
    s = s.replace("""    s.taken[id] = true;
    toolsDir().children[f.name] = fsLeaf('WYRM private server · ' + f.name + '\\n' + f.desc);""",
"""    s.taken[id] = true;
    const folder = f.kind === 'exploit' || f.kind === 'script' ? 'exploits' : f.kind === 'secret' ? 'creds' : f.kind === 'wordlist' ? 'backups' : 'docs';
    if (!s.folders[folder]) s.folders[folder] = [];
    s.folders[folder].push(f.name);
    toolsDir().children[f.name] = fsLeaf('WYRM private server · ' + f.name + '\\n' + f.desc);""")
    s = s.replace("""        '  <div class="srv-mrow"><span>' + tr('srv.total') + '</span><b>' + Math.floor(s.total) + ' WRC</b></div>' +""",
"""        '  <div class="srv-mrow"><span>' + tr('srv.total') + '</span><b>' + Math.floor(s.total) + ' WRC</b></div>' +
        '  <div class="srv-mrow"><span>aşınma</span><b>%' + Math.round(s.wear || 0) + '</b></div>' +""")
    s = s.replace("""      view.querySelector('#srvClaim').addEventListener('click', () => {""",
"""      view.querySelector('#srvFix') && view.querySelector('#srvFix').addEventListener('click', () => {
        if ((S.money || 0) < 200) { toast('yetersiz bakiye'); return; }
        S.money -= 200; s.wear = 0; save(); renderStatus(); toast('rig bakımı yapıldı'); mineTab();
      });
      view.querySelector('#srvClaim').addEventListener('click', () => {""")
    s = s.replace("""        '  <div class="srv-btns"><button id="srvToggle">' + (s.mining ? tr('srv.stop') : tr('srv.start')) + '</button>' +""",
"""        '  <div class="srv-btns"><button id="srvFix">BAKIM (₿200)</button><button id="srvToggle">' + (s.mining ? tr('srv.stop') : tr('srv.start')) + '</button>' +""")
    s = s.replace("""      view.innerHTML = '<div class="srv-note">' + tr('srv.note') + '</div>' +""",
"""      view.innerHTML = '<div class="srv-note">' + tr('srv.note') + '</div>' +
        Object.keys(s.folders || {}).map(k => '<div class="srv-row"><div><b>' + k + '/</b><span>' + ((s.folders[k] || []).join(', ') || 'boş') + '</span></div></div>').join('') +""")
    s = s.replace("""  EXT.server = ctx => {""",
"""  EXT.server = ctx => {
    if ((ctx.a0 || '') === 'fix') {
      const s = sv();
      if ((S.money || 0) < 200) { ctx.print('[!] yetersiz bakiye', 'err'); return; }
      S.money -= 200; s.wear = 0; save(); renderStatus();
      ctx.print('[+] rig bakımı: aşınma %0', 'ok');
      return;
    }""")
io.open(p, "w", encoding="utf-8").write(s)

# ---- terminal sekmeleri ----
p = root + r"\js\hacking.js"
s = io.open(p, encoding="utf-8").read()
if "term-tabs" not in s:
    s = s.replace("""  const term = el('div', 'term');
  const out = el('div', 'term-out');""",
"""  const term = el('div', 'term');
  let out = el('div', 'term-out');""")
    s = s.replace("""  const sess = { user: S.nick, host: 'wyrm', cwd: '/home/operator', root: FSX, sudo: false, remote: null };""",
"""  let sess = { user: S.nick, host: 'wyrm', cwd: '/home/operator', root: FSX, sudo: false, remote: null };""")
    s = s.replace("""  const hist = []; let hi = -1;""",
"""  let hist = []; let hi = -1;""")
    s = s.replace("""  print('');
  prompt();""",
"""  print('');
  prompt();

  const tabBar = el('div', 'term-tabs');
  term.prepend(tabBar);
  const tabState = [{ html: out.innerHTML, state: Object.assign({}, sess), hist: [], hi: -1 }];
  let activeTab = 0;
  const saveTab = () => {
    const t = tabState[activeTab];
    t.html = out.innerHTML; t.state = Object.assign({}, sess);
    t.hist = hist.slice(); t.hi = hi;
  };
  const loadTab = i => {
    activeTab = i;
    const t = tabState[i];
    out.innerHTML = t.html;
    Object.assign(sess, t.state);
    hist = t.hist.slice(); hi = t.hi; prompt();
  };
  const drawTabs = () => {
    tabBar.innerHTML = '';
    tabState.forEach((t, i) => {
      const b = el('button', 'term-tab' + (i === activeTab ? ' on' : ''), String(i + 1));
      b.addEventListener('click', () => { saveTab(); loadTab(i); drawTabs(); });
      tabBar.appendChild(b);
    });
    const add = el('button', 'term-tab add', '+');
    add.addEventListener('click', () => {
      saveTab();
      tabState.push({ html: '', state: { user: S.nick, host: 'wyrm', cwd: '/home/operator', root: FSX, sudo: false, remote: null }, hist: [], hi: -1 });
      loadTab(tabState.length - 1); drawTabs();
      print('<span class="dim">yeni terminal · help yaz</span>');
    });
    tabBar.appendChild(add);
  };
  drawTabs();""")
io.open(p, "w", encoding="utf-8").write(s)

# ---- script + css + i18n + sürüm ----
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/expansion.js" not in s:
    s = s.replace('  <script src="js/manual.js"></script>',
                  '  <script src="js/manual.js"></script>\n  <script src="js/expansion.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".emp-row" not in s:
    s += """

/* 3.0 genişleme: imparatorluk + terminal sekmeleri */
.emp{display:flex;flex-direction:column;gap:8px;height:100%;overflow:auto}
.emp-head{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;letter-spacing:.1em}
.emp-head b{color:var(--amber)}
.emp-tabs{display:flex;gap:5px;flex-wrap:wrap}
.emp-tabs button{border:1px solid #24402f;color:var(--txt-dim);font-size:8.5px;padding:4px 8px;letter-spacing:.08em}
.emp-tabs button.on{color:var(--txt);border-color:var(--txt)}
.emp-row{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:var(--txt-soft);padding:5px 0;border-bottom:1px solid #0d1a14}
.emp-row b{color:var(--txt);font-weight:400}
.emp-note{font-size:9px;color:var(--txt-dim);margin-top:4px;line-height:1.5}
.emp-btn{border:1px solid #2f6b4a;color:var(--txt);font-size:9px;padding:6px 10px;letter-spacing:.1em;margin-top:6px}
.emp-btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.mini{border:1px solid #24402f;color:var(--txt-dim);font-size:8px;padding:2px 6px;margin-left:4px}
.bar{height:5px;background:#0d1a14;border:1px solid #14231b}
.bar i{display:block;height:100%;background:linear-gradient(90deg,#2f6b4a,#7cffb2)}
.term-tabs{display:flex;gap:3px;padding:0 0 4px;border-bottom:1px solid #12201a;margin-bottom:4px}
.term-tab{border:1px solid #1d3a2c;color:var(--txt-dim);font-size:8px;padding:2px 8px}
.term-tab.on{color:var(--txt);border-color:var(--txt)}
.term-tab.add{color:var(--amber)}
"""
io.open(p, "w", encoding="utf-8").write(s)

# i18n app adı
p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "'app.empire'" not in s:
    s = s.replace("    'notes.ph': 'IP, parola, fikir…',", "    'notes.ph': 'IP, parola, fikir…',\n    'app.empire': 'İmparatorluk', 'app.empire.s': 'ritim · depo · sosyal',")
    s = s.replace("    'notes.ph': 'IPs, passwords, ideas…',", "    'notes.ph': 'IPs, passwords, ideas…',\n    'app.empire': 'Empire', 'app.empire.s': 'rhythm · storage · social',")
io.open(p, "w", encoding="utf-8").write(s)

# sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 200", "versionCode 201").replace("versionName '3.0.0-alpha1'", "versionName '3.0.0-alpha2'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
