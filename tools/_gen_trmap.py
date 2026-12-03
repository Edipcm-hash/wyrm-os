import re, os, io, json, time, html, urllib.parse, urllib.request

ROOT = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js"
OUT = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.trmap.js"

def unesc(s):
    return (s.replace('\\n', '\n').replace('\\t', '\t')
             .replace("\\'", "'").replace('\\"', '"').replace('\\\\', '\\'))

cands = set()
strpat = re.compile(r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"")
for fn in sorted(os.listdir(ROOT)):
    if not fn.endswith('.js') or fn.startswith('i18n.trmap'):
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

cands = sorted(cands)
print("candidates:", len(cands))

def translate(batch):
    q = ''.join('&q=' + urllib.parse.quote(x) for x in batch)
    url = 'https://translate.googleapis.com/translate_a/t?client=gtx&sl=tr&tl=en' + q
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.loads(r.read().decode('utf-8'))
    if isinstance(data, str):
        data = [data]
    return data

out = {}
B = 20
for i in range(0, len(cands), B):
    batch = cands[i:i+B]
    for attempt in range(3):
        try:
            res = translate(batch)
            if len(res) != len(batch):
                raise ValueError('len mismatch')
            for a, b in zip(batch, res):
                out[a] = b
            break
        except Exception as e:
            if attempt == 2:
                print('FAIL', i, e)
                for a in batch:
                    out[a] = a
            time.sleep(1.5)
    time.sleep(0.2)
    if i % 200 == 0:
        print('...', i)

io.open(OUT, 'w', encoding='utf-8').write(
    "/* otomatik uretildi: TR -> EN sozlugu */\nwindow.TR_EN_MAP = " +
    json.dumps(out, ensure_ascii=False, indent=0) + ";\n")
print("wrote", OUT, len(out))
