import io, glob, os

root = r"C:\Users\Administrator\Desktop\WYRM-OS"

# faction id ASCII
p = root + r"\prototype\js\v4data.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("{ id: 'suç', name: 'Dark Syndicate'", "{ id: 'crime', name: 'Dark Syndicate'")
s = s.replace("const RIVAL_FACTIONS = ['suç'", "const RIVAL_FACTIONS = ['crime'")
s = s.replace(", 'suç', 'aktivist'", ", 'crime', 'aktivist'")
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\prototype\js\v4.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("fac() === 'suç'", "fac() === 'crime'")
s = s.replace("faction: 'suç'", "faction: 'crime'")
# eski kayıtlardaki Türkçe adları ASCII'ye çevir
if "function asciiName" not in s:
    s = s.replace("  function H() {", """  function asciiName(str) {
    const m = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'İ': 'I', 'ö': 'o', 'ş': 's', 'ü': 'u', 'Ç': 'C', 'Ğ': 'G', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U' };
    return String(str || '').replace(/[çğıİöşüÇĞÖŞÜ]/g, x => m[x] || x);
  }
  function H() {""")
    s = s.replace("    ready = true;", """    try {
      if (S.city) {
        S.city.companies.forEach(c => { c.name = asciiName(c.name); });
        S.city.npcs.forEach(n => { n.name = asciiName(n.name); });
        const dmap = {};
        (D.DISTRICTS || []).forEach(d => { dmap[d.id] = d.name; });
        S.city.districts.forEach(d => { if (dmap[d.id]) d.name = dmap[d.id]; });
      }
      if (S.player && S.player.faction === 'suç') S.player.faction = 'crime';
    } catch (e) {}
    ready = true;""")
io.open(p, "w", encoding="utf-8").write(s)

# README görsel linkleri
for f in glob.glob(root + r"\README*.md") + glob.glob(root + r"\docs\*.md"):
    s = io.open(f, encoding="utf-8").read(); o = s
    s = s.replace("docs/screenshots/city-v5.png", "docs/screenshots/city-global.png")
    s = s.replace("docs/screenshots/dark-v5.png", "docs/screenshots/dark-global.png")
    s = s.replace("docs/screenshots/base-v5.png", "docs/screenshots/base-global.png")
    s = s.replace("docs/screenshots/wyrms-v5.png", "docs/screenshots/wyrms-global.png")
    if s != o: io.open(f, "w", encoding="utf-8").write(s)
print("ok")
