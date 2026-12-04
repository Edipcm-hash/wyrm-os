import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# script sırası
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/brand.js" not in s:
    s = s.replace('  <script src="js/a11y.js"></script>',
                  '  <script src="js/a11y.js"></script>\n  <script src="js/brand.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# CSS
p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".brand-mark" not in s:
    s += """

/* marka: wyrm sigili */
.start-btn.icon-only{width:40px;height:30px;padding:0;justify-content:center;gap:0}
.start-btn.icon-only .brand-mark{width:22px;height:22px}
.brand-mark{display:inline-flex;width:20px;height:20px;color:var(--txt)}
.brand-mark svg{width:100%;height:100%;display:block;filter:drop-shadow(0 0 6px rgba(124,255,178,.45))}
.brand-mark.big{width:54px;height:54px;flex:none}
.auth-logo{display:flex;align-items:center;gap:14px}
.auth-logo .brand-word{line-height:1}
.brand-mark.watermark{width:240px;height:240px;color:#123d29;opacity:.55}
.auth-dragon{display:flex;align-items:center;justify-content:center}
"""
io.open(p, "w", encoding="utf-8").write(s)

# sürüm 3.0.1
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 320", "versionCode 321").replace("versionName '3.0.0'", "versionName '3.0.1'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
