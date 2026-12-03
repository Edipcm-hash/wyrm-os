import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.runtime.js"
s = io.open(p, encoding="utf-8").read()

# 1) önbellek + yazma koruması + işlenmiş düğüm takibi
s = s.replace("""  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION']);""",
"""  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION']);
  const CACHE = new Map();
  const DONE = new WeakMap();
  let writing = false;""")

# 2) trText başında önbellek
s = s.replace("""  function trText(s) {
    if (!s) return s;
    const key = s.trim();""",
"""  function trText(s) {
    if (!s) return s;
    const cached = CACHE.get(s);
    if (cached !== undefined) return cached;
    const res = trTextRaw(s);
    if (CACHE.size < 4000) CACHE.set(s, res);
    return res;
  }

  function trTextRaw(s) {
    if (!s) return s;
    const key = s.trim();""")

# 3) CONTENT taramasını kısa metinlerle ve Türkçe varlığıyla sınırla
s = s.replace("""    if (out === s) {
      for (let i = 0; i < CONTENT.length; i++) {""",
"""    if (out === s && key.length <= 180 && /[çğıöşüÇĞİÖŞÜ ]/.test(key)) {
      for (let i = 0; i < CONTENT.length; i++) {""")

# 4) walk: zaten işlenmiş düğümü atla, yazarken observer'ı sustur, duvar kağıdını atla
s = s.replace("""    if (node.nodeType === 3) {
      const p = node.parentNode;
      if (!p || SKIP.has(p.tagName)) return;
      const raw = node.nodeValue;""",
"""    if (node.nodeType === 3) {
      const p = node.parentNode;
      if (!p || SKIP.has(p.tagName)) return;
      if (p.closest && p.closest('.wall')) return;
      const raw = node.nodeValue;
      if (DONE.get(node) === raw) return;""")

s = s.replace("""      if (whole && MAP[whole]) {
        node.nodeValue = raw.replace(whole, MAP[whole]);
        return;
      }""",
"""      if (whole && MAP[whole]) {
        writing = true;
        node.nodeValue = raw.replace(whole, MAP[whole]);
        writing = false;
        DONE.set(node, node.nodeValue);
        return;
      }""")

s = s.replace("""      if (nv !== node.nodeValue) node.nodeValue = nv;
      return;""",
"""      if (nv !== node.nodeValue) {
        writing = true;
        node.nodeValue = nv;
        writing = false;
      }
      DONE.set(node, node.nodeValue);
      return;""")

# 5) observer: kendi yazdığımız değişiklikleri yoksay
s = s.replace("""  const obs = new MutationObserver(muts => {
    for (let i = 0; i < muts.length; i++) {""",
"""  const obs = new MutationObserver(muts => {
    if (writing) return;
    for (let i = 0; i < muts.length; i++) {""")

# 6) periyodik tam taramayı kaldır
s = s.replace("""    walk(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    setInterval(() => walk(document.body), 2500);
    try { document.title = trText(document.title); } catch (e) {}""",
"""    walk(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    try { document.title = trText(document.title); } catch (e) {}""")

io.open(p, "w", encoding="utf-8").write(s)
print("runtime optimized")
