import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/v5story.js" not in s:
    s = s.replace('  <script src="js/v4.js"></script>',
                  '  <script src="js/v4.js"></script>\n  <script src="js/v5story.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "'app.story'" not in s:
    s = s.replace("    'app.base': 'Üs 2.0', 'app.base.s': 'ızgara · enerji · savunma',",
                  "    'app.base': 'Üs 2.0', 'app.base.s': 'ızgara · enerji · savunma',\n    'app.story': 'Sıfırıncı Gece', 'app.story.s': 'hikâye · seçim · sonuç',")
    s = s.replace("    'app.base': 'Base 2.0', 'app.base.s': 'grid · power · defense',",
                  "    'app.base': 'Base 2.0', 'app.base.s': 'grid · power · defense',\n    'app.story': 'Night Zero', 'app.story.s': 'story · choice · consequence',")
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".v5open" not in s:
    s += """

/* ===== v5: Sıfırıncı Gece ===== */
.v5open{position:fixed;inset:0;z-index:9999;background:#020504;display:flex;align-items:center;justify-content:center;font-family:var(--mono)}
.v5open-box{width:min(680px,86vw);border:1px solid #1d3a2c;background:#040806;padding:34px 38px;box-shadow:0 0 80px rgba(124,255,178,.08)}
.v5open-ts{color:#ff5d5d;font-size:12px;letter-spacing:.3em;margin-bottom:18px}
.v5open-text p{color:var(--txt-soft);font-size:14px;line-height:1.9;margin:0 0 6px;animation:v5in .5s ease}
@keyframes v5in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.v5open-btns{display:flex;gap:10px;margin-top:26px}
.v5open-btns button{border:1px solid #2f6b4a;color:var(--txt);font-size:10px;padding:9px 14px;letter-spacing:.12em;background:#05100b}
.v5open-btns button:hover{border-color:var(--txt);background:#071710}
.v5{display:flex;flex-direction:column;gap:8px;height:100%;overflow:auto}
.v5-head{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;letter-spacing:.1em}
.v5-head b{color:var(--amber)}
.v5-head .muted{font-size:8.5px}
.v5-body{flex:1;overflow:auto}
.v5-body h3{color:var(--txt);font-size:18px;letter-spacing:.08em;margin:4px 0 6px}
.v5-body p{color:var(--txt-soft);font-size:10.5px;line-height:1.7}
.v5-intel{border-left:2px solid #2f6b4a;padding:6px 10px;margin:10px 0;font-size:9.5px;color:var(--txt-dim);background:#040806}
.v5-appr{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.v5-approach{border:1px solid #1d3a2c;background:#05100b;color:var(--txt-soft);padding:7px 10px;font-size:9px;text-align:left}
.v5-approach small{display:block;color:var(--txt-dim);font-size:7.5px;margin-top:2px}
.v5-approach.on{border-color:var(--txt);color:var(--txt)}
.v5-q{margin-top:10px}
.v5-q b{font-size:11px;color:var(--txt)}
.v5-opts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.v5-opts button{border:1px solid #24402f;color:var(--txt-soft);font-size:9px;padding:6px 10px;background:#05100b}
.v5-opts button:hover{border-color:var(--txt);color:var(--txt)}
.v5-note{font-size:8.5px;color:var(--txt-dim);margin-top:8px}
.v5-clues{font-size:8.5px;color:var(--amber);margin-top:10px;border-top:1px solid #12201a;padding-top:6px}
.v5-log{font-size:8px;color:var(--txt-dim);margin-top:8px;line-height:1.7}
.v5-end{font-size:12px;color:var(--txt)}
"""
io.open(p, "w", encoding="utf-8").write(s)

# sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 400", "versionCode 500").replace("versionName '4.0.0'", "versionName '5.0.0'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
