import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# --- guide: manuel modda komut gizle ---
p = root + r"\js\guide.js"
s = io.open(p, encoding="utf-8").read()
if "gdCmd').style.display" not in s:
    s = s.replace("""    p.dataset.cmd = a.cmd;""",
"""    p.dataset.cmd = a.cmd;
    const man = !!(S.settings && S.settings.manual);
    const cmdBtn = p.querySelector('#gdCmd');
    if (cmdBtn) cmdBtn.style.display = man ? 'none' : 'block';""")
io.open(p, "w", encoding="utf-8").write(s)

# --- browser: view-source ---
p = root + r"\js\sites.js"
s = io.open(p, encoding="utf-8").read()
if "view-source:" not in s:
    s = s.replace("""    function paint(key, push) {""",
"""    function escHtml(x) {
      return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function paint(key, push) {
      if (key.indexOf('view-source:') === 0) {
        const target = key.slice(12);
        const tsite = resolveSite(target);
        view.innerHTML = '<div class="site"><div class="url">view-source:' + escHtml(target) + '</div>' +
          '<h2>SOURCE</h2><pre class="raw">' + escHtml(tsite.html) + '</pre></div>';
        addr.value = 'view-source:' + target;
        if (push !== false) { hist.splice(hi + 1); hist.push(key); hi = hist.length - 1; }
        wire();
        return;
      }""")
io.open(p, "w", encoding="utf-8").write(s)

# --- i18n ---
p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
tr_keys = """    'srv.nothing': 'talep edilecek coin yok',
    'app.wyrms': "WYRM'ler", 'app.wyrms.s': 'rakip düğümler',
    'app.notes': 'Notlar', 'app.notes.s': 'elle not al',
    'wyrm.note': 'bağlan, hackle, çal, arka kapı bırak',
    'wyrm.unknown': 'bilinmiyor', 'wyrm.scanned': 'tarandı',
    'wyrm.hackedState': 'HACKLENDİ', 'wyrm.backdoored': 'BACKDOOR',
    'wyrm.already': 'zaten hacklendi', 'wyrm.scanFirst': 'önce tara',
    'wyrm.hacked': 'erişim sağlandı', 'wyrm.failed': 'başarısız · risk +12',
    'wyrm.needAccess': 'önce hackle', 'wyrm.stolen': 'zaten çalındı',
    'wyrm.backdoor': 'arka kapı bırakıldı',
    'manual.head': 'MANUEL MOD', 'manual.toggle': 'elle yazma',
    'manual.commands': 'komut ustalığı', 'manual.paste': 'yapıştırma',
    'manual.blocked': 'ENGELLİ', 'manual.allowed': 'serbest',
    'manual.on': 'manuel mod açık', 'manual.off': 'manuel mod kapalı',
    'manual.noPaste': 'manuel mod: yapıştırma kapalı',
    'notes.title': 'NOT DEFTERİ', 'notes.hint': 'ipuçlarını elle yaz',
    'notes.ph': 'IP, parola, fikir…',"""
en_keys = """    'srv.nothing': 'nothing to claim',
    'app.wyrms': 'WYRMs', 'app.wyrms.s': 'rival nodes',
    'app.notes': 'Notes', 'app.notes.s': 'write by hand',
    'wyrm.note': 'connect, hack, steal, plant a backdoor',
    'wyrm.unknown': 'unknown', 'wyrm.scanned': 'scanned',
    'wyrm.hackedState': 'HACKED', 'wyrm.backdoored': 'BACKDOOR',
    'wyrm.already': 'already hacked', 'wyrm.scanFirst': 'scan first',
    'wyrm.hacked': 'access granted', 'wyrm.failed': 'failed · risk +12',
    'wyrm.needAccess': 'hack it first', 'wyrm.stolen': 'already stolen',
    'wyrm.backdoor': 'backdoor planted',
    'manual.head': 'MANUAL MODE', 'manual.toggle': 'manual typing',
    'manual.commands': 'command mastery', 'manual.paste': 'paste',
    'manual.blocked': 'BLOCKED', 'manual.allowed': 'allowed',
    'manual.on': 'manual mode on', 'manual.off': 'manual mode off',
    'manual.noPaste': 'manual mode: paste disabled',
    'notes.title': 'NOTEBOOK', 'notes.hint': 'write hints by hand',
    'notes.ph': 'IPs, passwords, ideas…',"""
if "'app.wyrms'" not in s:
    s = s.replace("    'srv.nothing': 'talep edilecek coin yok',", tr_keys)
    s = s.replace("    'srv.nothing': 'nothing to claim',", en_keys)
io.open(p, "w", encoding="utf-8").write(s)

# --- scripts ---
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/wyrms.js" not in s:
    s = s.replace('  <script src="js/server.js"></script>',
                  '  <script src="js/server.js"></script>\n  <script src="js/wyrms.js"></script>\n  <script src="js/manual.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# --- CSS ---
p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".wy-card" not in s:
    s += """

/* 3.0 rakip WYRM'ler */
.wyrm-app{display:flex;flex-direction:column;gap:8px;height:100%;overflow:auto}
.wy-head{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;letter-spacing:.08em}
.wy-head b{color:var(--amber)}
.wy-card{border:1px solid #14231b;background:#060b0f;padding:9px}
.wy-card.own{border-color:#2f6b4a}
.wy-top{display:flex;justify-content:space-between;align-items:baseline}
.wy-top b{font-size:13px;color:var(--txt)}
.wy-top span{font-size:9px;color:var(--txt-dim)}
.wy-status{font-size:9.5px;color:var(--txt-soft);margin-top:4px}
.wy-wallet{font-size:11px;color:var(--amber);margin-top:2px}
.wy-btns{display:flex;gap:6px;margin-top:7px}
.wy-btns button{border:1px solid #24402f;color:var(--txt);font-size:8.5px;padding:5px 8px;letter-spacing:.08em}
.wy-btns button:disabled{opacity:.4}

/* not defteri */
.notes{display:flex;flex-direction:column;gap:8px;height:100%}
.nt-h{display:flex;justify-content:space-between;align-items:baseline;font-size:10px}
.nt-h b{color:var(--amber);letter-spacing:.12em}
.notes textarea{flex:1;min-height:0;background:#040806;border:1px solid #14231b;color:var(--txt);
  font-family:var(--mono);font-size:12px;padding:10px;resize:none;line-height:1.6}
.nt-foot{font-size:9px;color:var(--txt-dim)}
"""
io.open(p, "w", encoding="utf-8").write(s)

# --- kayıt v4 ---
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("const SAVE_KEY = 'wyrm.save.v3';", "const SAVE_KEY = 'wyrm.save.v4';")
s = s.replace("const LEGACY_KEYS = ['wyrm.save.v2', 'wyrm.save.v1'];",
              "const LEGACY_KEYS = ['wyrm.save.v3', 'wyrm.save.v2', 'wyrm.save.v1'];")
s = s.replace("const SAVE_VERSION = 3;", "const SAVE_VERSION = 4;")
io.open(p, "w", encoding="utf-8").write(s)

# --- sürüm ---
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 103", "versionCode 200").replace("versionName '1.0.3'", "versionName '3.0.0-alpha1'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
