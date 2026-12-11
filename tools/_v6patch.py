import io
root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# save v6
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("const SAVE_KEY = 'wyrm.save.v5';", "const SAVE_KEY = 'wyrm.save.v6';")
s = s.replace("const LEGACY_KEYS = ['wyrm.save.v4', 'wyrm.save.v3', 'wyrm.save.v2', 'wyrm.save.v1'];",
              "const LEGACY_KEYS = ['wyrm.save.v5', 'wyrm.save.v4', 'wyrm.save.v3', 'wyrm.save.v2', 'wyrm.save.v1'];")
s = s.replace("const SAVE_VERSION = 5;", "const SAVE_VERSION = 6;")
io.open(p, "w", encoding="utf-8").write(s)

# index
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/v6ops.js" not in s:
    s = s.replace('  <script src="js/v5story.js"></script>',
                  '  <script src="js/v5story.js"></script>\n  <script src="js/v6ops.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# i18n app
p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "'app.ops'" not in s:
    s = s.replace("    'app.story': 'Sıfırıncı Gece', 'app.story.s': 'hikâye · seçim · sonuç',",
                  "    'app.story': 'Sıfırıncı Gece', 'app.story.s': 'hikâye · seçim · sonuç',\n    'app.ops': 'Operasyonlar', 'app.ops.s': 'istihbarat · plan · kaçış',")
    s = s.replace("    'app.story': 'Night Zero', 'app.story.s': 'story · choice · consequence',",
                  "    'app.story': 'Night Zero', 'app.story.s': 'story · choice · consequence',\n    'app.ops': 'Operations', 'app.ops.s': 'intel · plan · escape',")
io.open(p, "w", encoding="utf-8").write(s)

# CSS
p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".v6-row" not in s:
    s += """

/* v6 operasyon */
.v6{display:flex;flex-direction:column;gap:8px;height:100%;overflow:auto}
.v6-head{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;letter-spacing:.08em}
.v6-head b{color:var(--amber)}
.v6-head .muted{font-size:8px;color:var(--txt-dim)}
.v6-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border-bottom:1px solid #0d1a14;padding:7px 0;font-size:9.5px;color:var(--txt-soft)}
.v6-row small{color:var(--txt-dim);font-size:8px}
.v6-brief{font-size:10px;color:var(--txt-soft)}
.v6-intel{border-left:2px solid #2f6b4a;padding:6px 9px;font-size:9px;color:var(--txt-dim);background:#040806}
.v6-approaches{display:flex;gap:5px;flex-wrap:wrap}
.v6-a{border:1px solid #1d3a2c;background:#05100b;color:var(--txt-soft);font-size:9px;padding:6px 9px;text-align:left}
.v6-a small{display:block;color:var(--txt-dim);font-size:7.5px}
.v6-a.on{border-color:var(--txt);color:var(--txt)}
.v6-q b{font-size:10px;color:var(--txt)}
.v6-opts{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}
.v6-opts button{border:1px solid #24402f;background:#05100b;color:var(--txt-soft);font-size:9px;padding:5px 9px}
.v6-note{font-size:8px;color:var(--txt-dim)}
"""
io.open(p, "w", encoding="utf-8").write(s)
print("v6 integrated")
