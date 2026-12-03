import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.js"
s = io.open(p, encoding="utf-8").read()

tr_keys = """    'bank.err': 'geçersiz tutar veya yetersiz bakiye',
    'app.server': 'Sunucu', 'app.server.s': 'özel düğüm',
    'srv.online': 'bağlı', 'srv.offline': 'kapalı',
    'srv.files': 'DOSYALAR', 'srv.mining': 'MADENCİLİK',
    'srv.note': 'Gizli depolar; indirilenler ~/tools altına düşer.',
    'srv.get': 'İNDİR', 'srv.taken': 'zaten alındı', 'srv.noFile': 'dosya yok',
    'srv.got': 'indirildi',
    'srv.effects': 'Etkiler: gizlilik kiti risk −10 · miner-boost hız +%10 · 0-day +1 beceri puanı',
    'srv.rate': 'hız', 'srv.pending': 'bekleyen', 'srv.total': 'toplam',
    'srv.start': 'BAŞLAT', 'srv.stop': 'DURDUR', 'srv.claim': 'TALEP ET',
    'srv.mineNote': 'Madencilik riski çok az artırır; kazanç cüzi (1 WRC ≈ ₿0,02).',
    'srv.started': 'madencilik başladı', 'srv.stopped': 'madencilik durdu',
    'srv.claimed': 'talep edildi', 'srv.nothing': 'talep edilecek coin yok',"""
en_keys = """    'bank.err': 'invalid amount or insufficient balance',
    'app.server': 'Server', 'app.server.s': 'private node',
    'srv.online': 'online', 'srv.offline': 'offline',
    'srv.files': 'FILES', 'srv.mining': 'MINING',
    'srv.note': 'Secret storage; downloads land in ~/tools.',
    'srv.get': 'GET', 'srv.taken': 'already taken', 'srv.noFile': 'no such file',
    'srv.got': 'downloaded',
    'srv.effects': 'Effects: stealth kit risk −10 · miner-boost +10% rate · 0-day +1 skill point',
    'srv.rate': 'rate', 'srv.pending': 'pending', 'srv.total': 'total',
    'srv.start': 'START', 'srv.stop': 'STOP', 'srv.claim': 'CLAIM',
    'srv.mineNote': 'Mining raises risk slightly; payout is tiny (1 WRC ≈ ₿0.02).',
    'srv.started': 'mining started', 'srv.stopped': 'mining stopped',
    'srv.claimed': 'claimed', 'srv.nothing': 'nothing to claim',"""

if "'app.server'" not in s:
    s = s.replace("    'bank.err': 'geçersiz tutar veya yetersiz bakiye',", tr_keys)
    s = s.replace("    'bank.err': 'invalid amount or insufficient balance',", en_keys)
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/server.js" not in s:
    s = s.replace('  <script src="js/bank.js"></script>',
                  '  <script src="js/bank.js"></script>\n  <script src="js/server.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".srv-row" not in s:
    s += """

/* özel sunucu */
.srv{display:flex;flex-direction:column;gap:8px;height:100%;overflow:auto}
.srv-head{display:flex;justify-content:space-between;align-items:baseline;font-size:11px}
.srv-head b{letter-spacing:.1em;color:var(--amber);font-size:10px}
.srv-head .ok{color:var(--txt)}
.srv-head .dim{color:var(--txt-dim)}
.srv-tabs{display:flex;gap:6px}
.srv-tabs button{border:1px solid #24402f;color:var(--txt-dim);font-size:9px;padding:5px 10px;letter-spacing:.1em}
.srv-tabs button.on{color:var(--txt);border-color:var(--txt)}
.srv-body{flex:1;min-height:0;overflow:auto}
.srv-note{font-size:9.5px;color:var(--txt-dim);margin:6px 0;line-height:1.5}
.srv-row{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid #14231b;background:#060b0f;padding:8px;margin-bottom:6px}
.srv-row b{display:block;font-size:11px;color:var(--txt)}
.srv-row span{display:block;font-size:9px;color:var(--txt-dim);margin-top:2px}
.srv-row button{border:1px solid #2f6b4a;color:var(--txt);font-size:9px;padding:5px 10px;flex:none}
.srv-row.done{opacity:.55}
.srv-mine{border:1px solid #14231b;background:#060b0f;padding:10px}
.srv-mrow{display:flex;justify-content:space-between;font-size:11px;color:var(--txt-soft);padding:5px 0;border-bottom:1px solid #0d1a14}
.srv-mrow b{color:var(--txt)}
.srv-btns{display:flex;gap:8px;margin-top:10px}
.srv-btns button{flex:1;border:1px solid #2f6b4a;color:var(--txt);font-size:9.5px;padding:7px;letter-spacing:.1em}
"""
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 102", "versionCode 103").replace("versionName '1.0.2'", "versionName '1.0.3'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
