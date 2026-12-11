import io
root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/v6storylets.js" not in s:
    s = s.replace('  <script src="js/v6world.js"></script>', '  <script src="js/v6world.js"></script>\n  <script src="js/v6storylets.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "'app.events'" not in s:
    s = s.replace("    'app.ops': 'Operasyonlar', 'app.ops.s': 'istihbarat · plan · kaçış',",
                  "    'app.ops': 'Operasyonlar', 'app.ops.s': 'istihbarat · plan · kaçış',\n    'app.events': 'Olaylar', 'app.events.s': '60 storylet · seçim · sonuç',")
    s = s.replace("    'app.ops': 'Operations', 'app.ops.s': 'intel · plan · escape',",
                  "    'app.ops': 'Operations', 'app.ops.s': 'intel · plan · escape',\n    'app.events': 'Events', 'app.events.s': '60 storylets · choice · consequence',")
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\js\v6ops.js"
s = io.open(p, encoding="utf-8").read()
if "WYRM_STORYLET" not in s:
    s = s.replace("    try { if (window.WYRM_V6) WYRM_V6.onOp(op, s.approach, pay); } catch (e) {}",
                  "    try { if (window.WYRM_V6) WYRM_V6.onOp(op, s.approach, pay); } catch (e) {}\n    try { if (window.WYRM_STORYLET) WYRM_STORYLET.trigger(); } catch (e) {}")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
