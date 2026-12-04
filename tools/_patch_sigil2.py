import io, re

head = 'M16 54 L20 42 L24 34 L12 22 L26 30 L22 12 L32 28 L40 24 L54 30 L56 36 L48 38 L46 41 L44 38 L48 46 L40 46 L36 42 L34 52 L24 56 Z'
brand = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\brand.js"
s = io.open(brand, encoding="utf-8").read()
s = re.sub(r'M19 45 L24 34 L20 27 L28 29 L31 18 L36 28 L44 26 L41 34 L49 38 L43 41 L46 47 L37 45 L33 52 L29 45 Z', head, s)
s = s.replace('M31 18 L26 11 M36 28 L43 20', '')
s = s.replace('M34 34 l8 0 l-5 6 z', 'M40 31 L47 33 L43 37 Z')
s = s.replace('<circle cx="36.4" cy="35.6" r="1.1" fill="#ffd166"/>',
              '<circle cx="43.5" cy="34" r="1.1" fill="#ffd166"/><circle cx="51" cy="33" r="0.8" fill="#05070a"/>')
s = s.replace('<path d="M24 34 L19 45 M41 34 L46 47" stroke="#05070a" stroke-width=".8" fill="none" opacity=".55"/>',
              '<path d="M36 42 L46 41" stroke="#05070a" stroke-width=".8" fill="none" opacity=".6"/>')
io.open(brand, "w", encoding="utf-8").write(s)

r = r"C:\Users\Administrator\Desktop\WYRM-OS\tools\render_brand.mjs"
t = io.open(r, encoding="utf-8").read()
t = re.sub(r'M19 45 L24 34 L20 27 L28 29 L31 18 L36 28 L44 26 L41 34 L49 38 L43 41 L46 47 L37 45 L33 52 L29 45 Z', head, t)
t = t.replace('<path d="M31 18 L26 11 M36 28 L43 20" stroke="#7cffb2" stroke-width="2" stroke-linecap="round" fill="none"/>\n', '')
t = t.replace('<path d="M34 34 l8 0 l-5 6 z" fill="#05070a"/>', '<path d="M40 31 L47 33 L43 37 Z" fill="#05070a"/>')
t = t.replace('<circle cx="36.4" cy="35.6" r="1.1" fill="#ffd166"/>',
              '<circle cx="43.5" cy="34" r="1.1" fill="#ffd166"/><circle cx="51" cy="33" r="0.8" fill="#05070a"/>')
t = t.replace('<path d="M24 34 L19 45 M41 34 L46 47" stroke="#05070a" stroke-width=".8" fill="none" opacity=".55"/>',
              '<path d="M36 42 L46 41" stroke="#05070a" stroke-width=".8" fill="none" opacity=".6"/>')
io.open(r, "w", encoding="utf-8").write(t)
print("ok")
