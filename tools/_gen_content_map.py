import json, io, time, urllib.parse, urllib.request

SRC = r"C:\Users\Administrator\Desktop\WYRM-OS\tools\content_strings.json"
OUT = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.content.js"

items = json.load(io.open(SRC, encoding='utf-8'))

def translate(batch):
    q = ''.join('&q=' + urllib.parse.quote(x) for x in batch)
    url = 'https://translate.googleapis.com/translate_a/t?client=gtx&sl=tr&tl=en' + q
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=40) as r:
        data = json.loads(r.read().decode('utf-8'))
    return data if isinstance(data, list) else [data]

out = {}
for i in range(0, len(items), 15):
    batch = items[i:i+15]
    for attempt in range(3):
        try:
            res = translate(batch)
            if len(res) != len(batch):
                raise ValueError('len')
            for a, b in zip(batch, res):
                out[a] = b
            break
        except Exception as e:
            if attempt == 2:
                print('FAIL', i, e)
                for a in batch:
                    out[a] = a
            time.sleep(1.5)
    time.sleep(0.25)

io.open(OUT, 'w', encoding='utf-8').write(
    "/* gorev/beceri/IRC icerik sozlugu */\nObject.assign(window.TR_EN_MAP, " +
    json.dumps(out, ensure_ascii=False, indent=0) + ");\n")
print('translated', len(out))
for k in ['web sunucusunu tara', 'gizli dizini bul', 'shell al', 'snapshot al', 'kamerayı tara', 'İlk Kapı']:
    print(k, '=>', out.get(k))
