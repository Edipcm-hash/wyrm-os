import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\sites.js"
s = io.open(p, encoding="utf-8").read()

# --- sekmeler + arama ---
if "bw-tabs" not in s:
    s = s.replace("""    const wrap = el('div', 'bw');
    const bar = el('div', 'bw-bar');""",
"""    const wrap = el('div', 'bw');
    const tabBar = el('div', 'bw-tabs');
    const bar = el('div', 'bw-bar');""")
    s = s.replace("""    wrap.append(bar, view);""", """    wrap.append(tabBar, bar, view);""")
    s = s.replace("""    const hist = ['start'];
    let hi = 0;""",
"""    const tabs = [{ hist: ['start'], hi: 0 }];
    let active = 0;
    const cur = () => tabs[active];""")
    s = s.replace("""    function paint(key, push) {""",
"""    function drawTabs() {
      tabBar.innerHTML = '';
      tabs.forEach((t, i) => {
        const b = el('button', 'bw-tab' + (i === active ? ' on' : ''), String(i + 1));
        b.addEventListener('click', () => { active = i; paint(cur().hist[cur().hi], false); drawTabs(); });
        tabBar.appendChild(b);
      });
      const add = el('button', 'bw-tab add', '+');
      add.addEventListener('click', () => {
        tabs.push({ hist: ['start'], hi: 0 }); active = tabs.length - 1;
        paint('start', false); drawTabs();
      });
      tabBar.appendChild(add);
    }

    function paint(key, push) {""")
    s = s.replace("""      if (push !== false) { hist.splice(hi + 1); hist.push(key); hi = hist.length - 1; }""",
"""      const t = cur();
      if (push !== false) { t.hist.splice(t.hi + 1); t.hist.push(key); t.hi = t.hist.length - 1; }""")
    s = s.replace("""    back.addEventListener('click', () => { if (hi > 0) { hi--; paint(hist[hi], false); } });
    fwd.addEventListener('click', () => { if (hi < hist.length - 1) { hi++; paint(hist[hi], false); } });""",
"""    back.addEventListener('click', () => { const t = cur(); if (t.hi > 0) { t.hi--; paint(t.hist[t.hi], false); } });
    fwd.addEventListener('click', () => { const t = cur(); if (t.hi < t.hist.length - 1) { t.hi++; paint(t.hist[t.hi], false); } });""")
    s = s.replace("""    home.addEventListener('click', () => paint('start'));
    paint('start', false);""",
"""    home.addEventListener('click', () => paint('start'));
    drawTabs();
    paint('start', false);""")

# view-source dalında hist kullanımı
    s = s.replace("""        if (push !== false) { hist.splice(hi + 1); hist.push(key); hi = hist.length - 1; }
        wire();
        return;""",
"""        const t0 = cur();
        if (push !== false) { t0.hist.splice(t0.hi + 1); t0.hist.push(key); t0.hi = t0.hist.length - 1; }
        wire();
        return;""")

# arama formu bağlama
    s = s.replace("""      const admin = view.querySelector('[data-admin]');""",
"""      const sf = view.querySelector('form[data-search]');
      if (sf) sf.addEventListener('submit', e => {
        e.preventDefault();
        const q = (sf.querySelector('input').value || '').trim();
        if (q) paint('search.wyrm?q=' + encodeURIComponent(q));
      });
      const admin = view.querySelector('[data-admin]');""")

# başlangıç sayfası + arama sonuçları
    s = s.replace("""  Object.assign(SITES, SITE);""",
"""  SITE['start'] = {
    title: 'WYRM Start',
    html: '<div class="site"><div class="url">wyrm://start</div><div class="site-home"><h2>WYRM Start</h2>' +
      '<p class="muted">çevrimdışı intranet · simüle ağ</p>' +
      '<form class="bw-form" data-search="1"><label>ara<input placeholder="gov, banka, otel…" autocomplete="off" /></label>' +
      '<button class="bw-btn" type="submit">ARA</button></form>' +
      '<p><a data-go="coretek.local">coretek.local — Coretek Lojistik</a></p>' +
      '<p><a data-go="10.20.4.11">10.20.4.11 — yönetim arayüzü</a></p>' +
      '<p><a data-go="news.wyrm">news.wyrm — haber</a></p></div></div>'
  };
  Object.assign(SITES, SITE);""")

# resolveSite: dinamik arama
    s = s.replace("""    const hit = Object.keys(SITE).find(x => x.toLowerCase() === k);""",
"""    if (k.indexOf('search.wyrm') === 0) {
      const q = (raw.split('q=')[1] || '').replace(/\\+/g, ' ').trim().toLowerCase();
      const hits = Object.keys(SITES).filter(x => x !== 'start' && x.indexOf(q) !== -1).slice(0, 10);
      return {
        title: 'search · ' + q,
        html: '<div class="site"><div class="url">search.wyrm?q=' + q + '</div><h2>Arama: ' + q + '</h2>' +
          (hits.length ? hits.map(x => '<p><a data-go="' + x + '">' + x + '</a></p>').join('') : '<p>sonuç yok</p>') +
          '<p class="muted"><a data-go="start">başlangıç</a></p></div>'
      };
    }
    const hit = Object.keys(SITE).find(x => x.toLowerCase() === k);""")
io.open(p, "w", encoding="utf-8").write(s)

# --- rakip WYRM: connect + ally ---
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wyrms.js"
s = io.open(p, encoding="utf-8").read()
if "ally" not in s:
    s = s.replace("""      if (!S.wyrms[r.id]) S.wyrms[r.id] = { scanned: false, hacked: false, backdoor: false, stolen: [], relation: 0, hits: 0 };""",
"""      if (!S.wyrms[r.id]) S.wyrms[r.id] = { scanned: false, hacked: false, backdoor: false, stolen: [], relation: 0, hits: 0, ally: false };""")
    s = s.replace("""      if (s.hacked && !s.backdoor && s.relation < 0 && Math.random() < 0.25) {""",
"""      if (s.hacked && !s.backdoor && !s.ally && s.relation < 0 && Math.random() < 0.25) {""")
    s = s.replace("""  function backdoor(r) {""",
"""  function ally(r) {
    const st = state(r.id);
    if (!st.hacked) return tr('wyrm.needAccess');
    if (st.ally) return tr('wyrm.already');
    st.ally = true; st.relation = 1;
    S.rep += 60; save(); renderStatus();
    return tr('wyrm.allyOk');
  }

  function backdoor(r) {""")
    s = s.replace("""        '<button data-a="backdoor"' + (s.hacked && !s.backdoor ? '' : ' disabled') + '>BACKDOOR</button>' +""",
"""        '<button data-a="backdoor"' + (s.hacked && !s.backdoor ? '' : ' disabled') + '>BACKDOOR</button>' +
        '<button data-a="ally"' + (s.hacked && !s.ally ? '' : ' disabled') + '>ALLY</button>' +""")
    s = s.replace("""        if (a === 'backdoor') { toast(backdoor(r)); renderWyrms(body); }""",
"""        if (a === 'backdoor') { toast(backdoor(r)); renderWyrms(body); }
        if (a === 'ally') { toast(ally(r)); renderWyrms(body); }""")
    s = s.replace("""    if (sub === 'backdoor') {""",
"""    if (sub === 'connect') {
      if (!s.hacked && !s.backdoor) { ctx.print('[!] ' + tr('wyrm.needAccess'), 'err'); return; }
      ctx.print('WYRM@' + r.ip + ' · ' + r.host);
      ctx.print('  cüzdan: ₿' + r.wallet + ' · savunma: ' + r.sec + ' · ittifak: ' + (s.ally ? 'var' : 'yok'));
      ctx.print('  dosyalar: ' + r.files.map(f => f.name + (s.stolen.includes(f.id) ? ' (alındı)' : '')).join(', '));
      return;
    }
    if (sub === 'ally') {
      ctx.print('[+] ' + ally(r), 'ok');
      return;
    }
    if (sub === 'backdoor') {""")
    s = s.replace("""    ctx.print('wyrm scan|hack|steal|backdoor <ip>', 'dim');""",
"""    ctx.print('wyrm scan|hack|steal|backdoor|connect|ally <ip>', 'dim');""")
io.open(p, "w", encoding="utf-8").write(s)

# i18n ally
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "wyrm.allyOk" not in s:
    s = s.replace("    'wyrm.backdoor': 'arka kapı bırakıldı',", "    'wyrm.backdoor': 'arka kapı bırakıldı',\n    'wyrm.allyOk': 'ittifak kuruldu',")
    s = s.replace("    'wyrm.backdoor': 'backdoor planted',", "    'wyrm.backdoor': 'backdoor planted',\n    'wyrm.allyOk': 'alliance formed',")
io.open(p, "w", encoding="utf-8").write(s)

# CSS
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".bw-tabs" not in s:
    s += """

/* tarayıcı sekmeleri */
.bw-tabs{display:flex;gap:4px;padding:0 0 5px;border-bottom:1px solid #12201a;margin-bottom:5px}
.bw-tab{border:1px solid #1d3a2c;color:var(--txt-dim);font-size:8.5px;padding:2px 9px}
.bw-tab.on{color:var(--txt);border-color:var(--txt)}
.bw-tab.add{color:var(--amber)}
"""
io.open(p, "w", encoding="utf-8").write(s)

# sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 202", "versionCode 203").replace("versionName '3.0.0-alpha3'", "versionName '3.0.0-alpha4'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
