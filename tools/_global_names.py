import io, re, glob

root = r"C:\Users\Administrator\Desktop\WYRM-OS"

# ---- v4data: global ASCII isimler ----
p = root + r"\prototype\js\v4data.js"
s = io.open(p, encoding="utf-8").read()

s = re.sub(r"const DISTRICTS = \[.*?\];", """const DISTRICTS = [
    { id: 'merkez', name: 'Central', x: 2, y: 0 },
    { id: 'liman', name: 'Harbor', x: 0, y: 1 },
    { id: 'sanayi', name: 'Industry', x: 1, y: 1 },
    { id: 'kampus', name: 'University', x: 2, y: 1 },
    { id: 'banliyo', name: 'Suburbs', x: 0, y: 2 },
    { id: 'eskisehir', name: 'Old Town', x: 2, y: 2 }
  ];""", s, flags=re.S)

s = re.sub(r"const CO_A = \[.*?\];", "const CO_A = ['Nova','Vertex','Helix','Orion','Atlas','Vanta','Quant','Lumen','Cobalt','Astra','Nexus','Vireo','Zephyr','Onyx','Kite'];", s, flags=re.S)
s = re.sub(r"const CO_B = \[.*?\];", "const CO_B = ['tech','net','soft','line','port','bank','health','energy','media','logistics','group','holdings','systems','data','comms'];", s, flags=re.S)
s = re.sub(r"const F_NAMES = \[.*?\];", "const F_NAMES = ['Vesper','Rook','Nova','Cipher','Onyx','Kite','Drift','Lynx','Mako','Quill','Wraith','Sable','Echo','Ghost','Viper','Rune','Flint','Ash','Crow','Jinx','Nyx','Hex','Zero','Pixel','Neon','Void','Storm','Frost','Blade','Riot','Saint','Wolf','Owl','Hawk','Fox','Raven','Ember','Slate','Orion','Vega'];", s, flags=re.S)
s = re.sub(r"const L_NAMES = \[.*?\];", "const L_NAMES = ['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20'];", s, flags=re.S)
s = re.sub(r"const FACTIONS = \[.*?\];", """const FACTIONS = [
    { id: 'sirket', name: 'Corporate Bloc', bonus: 'hisse geliri +%10' },
    { id: 'devlet', name: 'State Bureau', bonus: 'polis ısısı −%15' },
    { id: 'aktivist', name: 'Activist Collective', bonus: 'ifşa rep +%20' },
    { id: 'suç', name: 'Dark Syndicate', bonus: 'kara borsa fiyat −%10' }
  ];""", s, flags=re.S)

# NPC adı: global handle
s = s.replace("name: F_NAMES[Math.floor(r() * F_NAMES.length)] + ' ' + L_NAMES[Math.floor(r() * L_NAMES.length)],",
              "name: F_NAMES[Math.floor(r() * F_NAMES.length)] + '-' + L_NAMES[Math.floor(r() * L_NAMES.length)],")
io.open(p, "w", encoding="utf-8").write(s)

# ---- v5story: ekip adları ----
p = root + r"\prototype\js\v5story.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("ece: { name: 'Ece'", "ece: { name: 'LYRA'")
s = s.replace("baran: { name: 'Baran'", "baran: { name: 'RIVET'")
s = s.replace("naz: { name: 'Naz'", "naz: { name: 'VERA'")
s = s.replace("Ece’yi", "LYRA’yı").replace("Ece’ye", "LYRA’ya").replace("Ece", "LYRA")
s = s.replace("Baran’ı", "RIVET’ı").replace("Baran’ın", "RIVET’ın").replace("Baran", "RIVET")
s = s.replace("Naz’ı", "VERA’yı").replace("Naz", "VERA")
io.open(p, "w", encoding="utf-8").write(s)

# ---- EN sözlüğü ve dokümanlar ----
files = glob.glob(root + r"\prototype\js\i18n*.js") + glob.glob(root + r"\docs\*.md") + glob.glob(root + r"\README*.md")
for f in files:
    try:
        s = io.open(f, encoding="utf-8").read(); o = s
    except Exception:
        continue
    s = s.replace("Ece’yi", "LYRA’yı").replace("Ece’ye", "LYRA’ya").replace("Ece", "LYRA")
    s = s.replace("Baran", "RIVET").replace("Naz", "VERA")
    if s != o:
        io.open(f, "w", encoding="utf-8").write(s)

print("global names ok")
