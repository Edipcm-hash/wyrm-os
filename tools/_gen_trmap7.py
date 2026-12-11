import re, os, io, json, time, html, urllib.parse, urllib.request

ROOT = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js"
OUT = os.path.join(ROOT, "i18n.trmap7.js")

def load_map(fn):
    p = os.path.join(ROOT, fn)
    if not os.path.exists(p):
        return {}
    s = io.open(p, encoding="utf-8").read()
    try:
        return json.loads(s[s.find("{"):s.rfind("}") + 1])
    except Exception:
        return {}

existing = {}
for fn in ("i18n.trmap.js", "i18n.trmap2.js", "i18n.content.js", "i18n.trmap3.js", "i18n.trmap4.js", "i18n.trmap5.js", "i18n.trmap6.js"):
    existing.update(load_map(fn))
print("existing", len(existing))

def unesc(s):
    return (s.replace('\\n', '\n').replace('\\t', '\t').replace("\\'", "'").replace('\\"', '"').replace('\\\\', '\\'))

cands = set()
strpat = re.compile(r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"")
for fn in sorted(os.listdir(ROOT)):
    if not fn.endswith('.js') or fn.startswith('i18n.'):
        continue
    s = io.open(os.path.join(ROOT, fn), encoding='utf-8').read()
    for m in strpat.finditer(s):
        v = unesc(m.group(1) if m.group(1) is not None else m.group(2)).strip()
        if not v:
            continue
        if '<' in v:
            for seg in re.findall(r">([^<>]{2,400})<", v):
                seg = html.unescape(seg).strip()
                if seg and re.search(r"[çğıöşüÇĞİÖŞÜ]", seg):
                    cands.add(seg)
        elif re.search(r"[çğıöşüÇĞİÖŞÜ]", v) and len(v) >= 2:
            cands.add(v)

new = sorted(x for x in cands if x not in existing)
print("new", len(new))
if not new:
    io.open(OUT, "w", encoding="utf-8").write("/* v6 ek sozluk yok */\n")
    raise SystemExit

def translate(batch):
    q = ''.join('&q=' + urllib.parse.quote(x) for x in batch)
    url = 'https://translate.googleapis.com/translate_a/t?client=gtx&sl=tr&tl=en' + q
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=40) as r:
        data = json.loads(r.read().decode('utf-8'))
    return data if isinstance(data, list) else [data]

out = {}
for i in range(0, len(new), 15):
    b = new[i:i+15]
    for attempt in range(3):
        try:
            res = translate(b)
            if len(res) != len(b):
                raise ValueError('len')
            for a, c in zip(b, res):
                out[a] = c
            break
        except Exception:
            if attempt == 2:
                for a in b:
                    out[a] = a
            time.sleep(1.2)
    time.sleep(0.2)

io.open(OUT, 'w', encoding='utf-8').write(
    "/* 6.0 v6 ek sozluk */\nObject.assign(window.TR_EN_MAP, " +
    json.dumps(out, ensure_ascii=False, indent=0) + ");\n")
print("wrote", len(out))
