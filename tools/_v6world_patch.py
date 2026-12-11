import io
root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# index
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/v6world.js" not in s:
    s = s.replace('  <script src="js/v6ops.js"></script>',
                  '  <script src="js/v6ops.js"></script>\n  <script src="js/v6world.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# v6ops: 9 operasyon + entegrasyon
p = root + r"\js\v6ops.js"
s = io.open(p, encoding="utf-8").read()
extra = """,
    {
      id: 'op4', name: 'Nova Health', target: 'Nova Health',
      brief: 'Hasta kayıtlarını al; katı ve VPN açığını doğru bil.',
      intel: 'Kayıtlar 3. katta. VPN zafiyeti var. Gece vardiyası.',
      q: 'Kayıtlar hangi katta?', opts: ['2', '3', '5'], c: 1,
      reward: 5200, heat: 10, news: 'Nova Health kayıtları sızdı.'
    },
    {
      id: 'op5', name: 'City Hall', target: 'City Hall',
      brief: 'İhale dosyasını al; doğru odayı bul.',
      intel: 'Dosya oda 12’de. Memur parolası 2026. Kamera yok.',
      q: 'Dosya hangi odada?', opts: ['12', '4', '9'], c: 0,
      reward: 4800, heat: 8, news: 'Belediye ihale dosyası kayıp.'
    },
    {
      id: 'op6', name: 'Port Authority', target: 'Port Authority',
      brief: 'Rıhtım kayıtlarını al; konteyneri doğrula.',
      intel: 'Konteyner 44, rıhtım 2. Kameralar kapalı.',
      q: 'Hangi rıhtım?', opts: ['1', '2', '4'], c: 1,
      reward: 5600, heat: 11, news: 'Liman kayıtlarında oynama.'
    },
    {
      id: 'op7', name: 'Campus Leak', target: 'University',
      brief: 'Öğrenci veritabanını al; .git açığını kullan.',
      intel: 'Veritabanı B binasında. .git açığı var.',
      q: 'Hangi bina?', opts: ['A', 'B', 'C'], c: 1,
      reward: 4400, heat: 7, news: 'Kampüs veritabanı ihlali.'
    },
    {
      id: 'op8', name: 'Grid Blackout', target: 'Energy Grid',
      brief: 'SCADA erişimini kanıtla; karartma saatini bil.',
      intel: 'Karartma 21:00. Alt istasyon 3. Jeneratör açık.',
      q: 'Karartma saati?', opts: ['18:00', '21:00', '03:00'], c: 1,
      reward: 6200, heat: 15, news: 'Enerji şebekesinde yetkisiz erişim.'
    },
    {
      id: 'op9', name: 'Media Hub', target: 'Media Hub',
      brief: 'Yayın sunucusuna gir; kanalı doğru seç.',
      intel: 'Canlı yayın 20:00. Kanal 7. Sunucu zayıf.',
      q: 'Hangi kanal?', opts: ['7', '2', '9'], c: 0,
      reward: 6800, heat: 16, news: 'Medya sunucusunda kesinti.'
    }
  ];"""
s = s.replace("      reward: 6400, heat: 14, news: 'KULE arşivinde yetkisiz erişim.'\n    }\n  ];",
              "      reward: 6400, heat: 14, news: 'KULE arşivinde yetkisiz erişim.'\n    }" + extra)
s = s.replace("    const pay = Math.round(op.reward * (s.approach === 'sosyal' ? 1.15 : s.approach === 'fiziksel' ? 1.25 : 1));",
              "    const bonus = window.WYRM_V6 ? WYRM_V6.opBonus() : 0;\n    const pay = Math.round(op.reward * (s.approach === 'sosyal' ? 1.15 : s.approach === 'fiziksel' ? 1.25 : 1) * (1 + bonus));")
s = s.replace("    news(op.news);", "    try { if (window.WYRM_V6) WYRM_V6.onOp(op, s.approach, pay); } catch (e) {}\n    news(op.news);")
io.open(p, "w", encoding="utf-8").write(s)

# risk: mahkeme aç
p = root + r"\js\risk.js"
s = io.open(p, encoding="utf-8").read()
if "openCourt" not in s:
    s = s.replace("  function caught() {", "  function caught() {\n    try { if (window.WYRM_V6) WYRM_V6.openCourt('trace'); } catch (e) {}")
io.open(p, "w", encoding="utf-8").write(s)
print("v6 world integrated")
