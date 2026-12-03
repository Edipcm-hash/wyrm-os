import re, os, io, json

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js"
strings = {}
for fn in sorted(os.listdir(root)):
    if not fn.endswith('.js'):
        continue
    s = io.open(os.path.join(root, fn), encoding='utf-8').read()
    for m in re.finditer(r"'([^'\\\n]{3,140})'|\"([^\"\\\n]{3,140})\"", s):
        v = (m.group(1) or m.group(2)).strip()
        if re.search(r"[çğıöşüÇĞİÖŞÜ]", v):
            strings[v] = strings.get(v, 0) + 1

print("unique turkish literals:", len(strings))
out = os.path.join(r"C:\Users\Administrator\Desktop\WYRM-OS\tools", "tr_strings.json")
io.open(out, "w", encoding="utf-8").write(json.dumps(sorted(strings.keys()), ensure_ascii=False, indent=1))
print("written:", out)
for k in sorted(strings, key=lambda x: -len(x))[:40]:
    print(len(k), "|", k[:120])
