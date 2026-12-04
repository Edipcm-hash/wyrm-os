import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS"

tr = io.open(root + r"\README.tr.md", encoding="utf-8").read()
tr = tr.replace("3.0.1", "4.0.0")
tr = tr.replace("WYRM-OS-4.0.0.apk", "WYRM-OS-4.0.0.apk")
tr = tr.replace("## 3.0 — Yaşayan Ağ",
"""## 4.0 — Kırmızı Şehir

- **Canlı şehir**: 6 bölge, 40 şirket, 120 NPC; günlük yama/hisse/kesinti.
- **NPC 2.0**: 10 rakip WYRM, hafıza, ilişki, fraksiyon, 6 yay.
- **Üs 2.0**: 6×4 ızgara, enerji, oda kurma, baskın.
- **Ekonomi 3.0**: borsa, müzayede, 5 aşamalı soygun.
- **Karanlık Ağ**: VPN, onion, forum, pazar.
- **Script + 0-day**: WYRM Script motoru, mod yükleyici.
- **43 görev, 5 final**, sezon + NG+ hayaleti, Save v5.

## 3.0 — Yaşayan Ağ (temel)""")
io.open(root + r"\README.tr.md", "w", encoding="utf-8").write(tr)

en = io.open(root + r"\README.en.md", encoding="utf-8").read()
en = en.replace("3.0.1", "4.0.0")
en = en.replace("## 3.0 — Living Network",
"""## 4.0 — Red City

- **Living city**: 6 districts, 40 companies, 120 NPCs; daily patches/stocks/outages.
- **NPC 2.0**: 10 rival WYRMs, memory, relations, factions, 6 arcs.
- **Base 2.0**: 6×4 grid, power, rooms, raids.
- **Economy 3.0**: stocks, auction, 5-stage heist.
- **Dark web**: VPN, onion, forum, market.
- **Script + 0-day**: WYRM Script engine, mod loader.
- **43 missions, 5 endings**, seasons + NG+ ghost, Save v5.

## 3.0 — Living Network (base)""")
io.open(root + r"\README.en.md", "w", encoding="utf-8").write(en)

st = root + r"\dist\store\README.md"
s = io.open(st, encoding="utf-8").read()
s = s.replace("3.0.1", "4.0.0").replace("WYRM-OS-3.0.0", "WYRM-OS-4.0.0")
io.open(st, "w", encoding="utf-8").write(s)
print("readmes ok")
