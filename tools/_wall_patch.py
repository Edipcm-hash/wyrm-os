import io, re

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# index: wall-logo.js app.js'den önce
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/wall-logo.js" not in s:
    s = s.replace('<script src="js/app.js"></script>',
                  '<script src="js/wall-logo.js"></script>\n  <script src="js/app.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# app.js: dragonArt -> ASCII logo + ölçekli renderWall
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
start = s.index("function dragonArt(")
end = s.index("function wallpaperTier()")
new_fn = """function dragonArt() {
  return (window.WALL_LOGO || []).join('\\n');
}
"""
s = s[:start] + new_fn + s[end:]

old_render = """function renderWall() {
  const art = $('#wallart');
  if (!art) return;
  const w = window.innerWidth, h = window.innerHeight;
  const cols = Math.max(70, Math.floor(w / 9.2));
  const rows = Math.max(40, Math.floor(h / 10.8));
  art.innerHTML = dragonArt(cols, rows, wallpaperTier());
}"""
new_render = """function renderWall() {
  const art = $('#wallart');
  if (!art) return;
  const w = window.innerWidth, h = window.innerHeight;
  const rows = Math.max(1, (window.WALL_LOGO || []).length);
  const cols = (window.WALL_LOGO && window.WALL_LOGO[0]) ? window.WALL_LOGO[0].length : 120;
  const font = Math.max(4, Math.min((w * 0.98) / (cols * 0.62), (h * 0.92) / (rows * 1.04), 24));
  art.style.fontSize = font.toFixed(2) + 'px';
  art.innerHTML = dragonArt();
}"""
if old_render not in s:
    raise SystemExit("renderWall bulunamadi")
s = s.replace(old_render, new_render)
io.open(p, "w", encoding="utf-8").write(s)

# CSS: kırmızı, ölçek JS'ten
p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
s = re.sub(r"\.wallart\{[^}]*\}", ".wallart{margin:0;color:#8e2f2f;font-size:10px;line-height:1.04;white-space:pre;opacity:.8;text-shadow:0 0 20px rgba(210,50,50,.22)}", s)
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
