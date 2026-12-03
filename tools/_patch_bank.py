import io

# i18n anahtarları
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.js"
s = io.open(p, encoding="utf-8").read()

tr_keys = """    'set.lang': 'dil',
    'app.bank': 'Banka', 'app.bank.s': 'güvenli kasa',
    'bank.title': 'WYRM Bank', 'bank.safe': 'cezalardan korunur',
    'bank.wallet': 'cüzdan', 'bank.vault': 'kasa', 'bank.amount': 'tutar',
    'bank.deposit': 'YATIR', 'bank.withdraw': 'ÇEK',
    'bank.note': 'Kasadaki para yakalanma ve savunma cezalarından etkilenmez; günlük %0,5 faiz işler.',
    'bank.log': 'hareketler', 'bank.empty': 'henüz hareket yok', 'bank.interest': 'faiz',
    'bank.err': 'geçersiz tutar veya yetersiz bakiye',"""
en_keys = """    'set.lang': 'language',
    'app.bank': 'Bank', 'app.bank.s': 'secure vault',
    'bank.title': 'WYRM Bank', 'bank.safe': 'protected from penalties',
    'bank.wallet': 'wallet', 'bank.vault': 'vault', 'bank.amount': 'amount',
    'bank.deposit': 'DEPOSIT', 'bank.withdraw': 'WITHDRAW',
    'bank.note': 'Money in the vault is safe from capture and defense penalties; earns 0.5% daily interest.',
    'bank.log': 'transactions', 'bank.empty': 'no transactions yet', 'bank.interest': 'interest',
    'bank.err': 'invalid amount or insufficient balance',"""

if "'app.bank'" not in s:
    s = s.replace("    'set.lang': 'dil',", tr_keys)
    s = s.replace("    'set.lang': 'language',", en_keys)
io.open(p, "w", encoding="utf-8").write(s)

# script + CSS + sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/bank.js" not in s:
    s = s.replace('  <script src="js/economy.js"></script>',
                  '  <script src="js/economy.js"></script>\n  <script src="js/bank.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".bk-card" not in s:
    s += """

/* banka */
.bank{display:flex;flex-direction:column;gap:10px;height:100%;overflow:auto}
.bk-head{display:flex;justify-content:space-between;align-items:baseline;font-size:11px}
.bk-head b{letter-spacing:.14em;color:var(--amber)}
.bk-cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.bk-card{border:1px solid #14231b;background:#060b0f;padding:10px;display:flex;flex-direction:column;gap:4px}
.bk-card span{font-size:9px;letter-spacing:.14em;color:var(--txt-dim)}
.bk-card b{font-size:18px;color:var(--txt)}
.bk-card.vault{border-color:#2f6b4a}
.bk-form{border:1px solid #14231b;padding:9px;background:#060b0f}
.bk-form label{display:flex;align-items:center;gap:8px;font-size:10px;color:var(--txt-dim)}
.bk-form input{flex:1;background:#040806;border:1px solid #14231b;color:var(--txt);padding:6px;font-size:12px}
.bk-btns{display:flex;gap:8px;margin-top:8px}
.bk-btns button{flex:1;border:1px solid #2f6b4a;color:var(--txt);font-size:9.5px;padding:7px;letter-spacing:.12em}
.bk-quick{display:flex;gap:6px;margin-top:6px}
.bk-quick button{border:1px solid #24402f;color:var(--txt-dim);font-size:8.5px;padding:3px 8px}
.bk-note{font-size:9.5px;color:var(--amber);line-height:1.5}
.bk-log{border-top:1px solid #14231b;padding-top:6px}
.bk-h{font-size:9px;letter-spacing:.16em;color:var(--txt-dim);margin-bottom:4px}
.bk-row{display:flex;gap:8px;font-size:10px;color:var(--txt-soft);padding:3px 0;border-bottom:1px solid #0d1a14}
.bk-row em{font-style:normal;color:var(--txt);margin-left:auto}
.bk-row i{font-style:normal;color:var(--txt-dim);font-size:8.5px;width:62px;text-align:right}
"""
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 101", "versionCode 102").replace("versionName '1.0.1'", "versionName '1.0.2'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
