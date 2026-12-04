import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# --- save v5 ---
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("const SAVE_KEY = 'wyrm.save.v4';", "const SAVE_KEY = 'wyrm.save.v5';")
s = s.replace("const LEGACY_KEYS = ['wyrm.save.v3', 'wyrm.save.v2', 'wyrm.save.v1'];",
              "const LEGACY_KEYS = ['wyrm.save.v4', 'wyrm.save.v3', 'wyrm.save.v2', 'wyrm.save.v1'];")
s = s.replace("const SAVE_VERSION = 4;", "const SAVE_VERSION = 5;")
io.open(p, "w", encoding="utf-8").write(s)

# --- index: v4 scriptleri ---
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "js/v4.js" not in s:
    s = s.replace('  <script src="js/expansion.js"></script>',
                  '  <script src="js/expansion.js"></script>\n  <script src="js/v4data.js"></script>\n  <script src="js/v4.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# --- i18n app adları ---
p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "'app.city'" not in s:
    s = s.replace("    'app.empire': 'İmparatorluk', 'app.empire.s': 'ritim · depo · sosyal',",
                  "    'app.empire': 'İmparatorluk', 'app.empire.s': 'ritim · depo · sosyal',\n"
                  "    'app.city': 'Kırmızı Şehir', 'app.city.s': 'harita · şirket · haber',\n"
                  "    'app.dark': 'Karanlık Ağ', 'app.dark.s': 'onion · forum · pazar',\n"
                  "    'app.script': 'WYRM Script', 'app.script.s': 'otomasyon · 0day',\n"
                  "    'app.base': 'Üs 2.0', 'app.base.s': 'ızgara · enerji · savunma',")
    s = s.replace("    'app.empire': 'Empire', 'app.empire.s': 'rhythm · storage · social',",
                  "    'app.empire': 'Empire', 'app.empire.s': 'rhythm · storage · social',\n"
                  "    'app.city': 'Red City', 'app.city.s': 'map · companies · news',\n"
                  "    'app.dark': 'Dark Web', 'app.dark.s': 'onion · forum · market',\n"
                  "    'app.script': 'WYRM Script', 'app.script.s': 'automation · 0day',\n"
                  "    'app.base': 'Base 2.0', 'app.base.s': 'grid · power · defense',")
io.open(p, "w", encoding="utf-8").write(s)

# --- missions: yeni adım tipleri ---
p = root + r"\js\missions.js"
s = io.open(p, encoding="utf-8").read()
if "cityScan" not in s:
    s = s.replace("""      case 'doneCount': return Object.keys(ms().done).length >= step.value;""",
"""      case 'doneCount': return Object.keys(ms().done).length >= step.value;
      case 'cityScan': return !!(S.city && S.city.companies.some(c => c.scanned || c.hacked));
      case 'cityHack': return !!(S.city && S.city.companies.filter(c => c.hacked).length >= (step.value || 1));
      case 'stock': return !!(S.econ && S.econ.trades >= (step.value || 1));
      case 'onion': return !!(S.dark && S.dark.visited.length >= (step.value || 1));
      case 'forum': return !!(S.dark && S.dark.posts >= (step.value || 1));
      case 'market': return !!(S.dark && S.dark.buys >= (step.value || 1));
      case 'base': return !!(S.hide2 && S.hide2.grid.some(Boolean));
      case 'power': return !!(window.WYRM_V4 && WYRM_V4.baseStats().cap >= (step.value || 30));
      case 'basesec': return !!(S.hide2 && S.hide2.raidWins >= (step.value || 1));
      case 'script': return !!(S.script && S.script.runs >= (step.value || 1));
      case 'zeroday': return !!(S.zero && S.zero.done >= (step.value || 1));
      case 'heist': return !!(S.econ && S.econ.heist && (S.econ.heist.done || S.econ.heist.stage >= (step.value || 1)));
      case 'faction': return !!(S.player && S.player.faction);
      case 'seasonScore': return !!(window.WYRM_V4 && WYRM_V4.seasonInfo().score >= (step.value || 100));
      case 'arc': return !!(S.arcs && Object.values(S.arcs).some(v => v >= (step.value || 1)));""")

# --- 20 yeni görev ---
missions = """    },
    {
      id: 'm24', title: 'Şehir Turu', client: 'vera', tier: 3, req: 'm20',
      brief: 'Kırmızı Şehir açıldı. Bir şirketi tara, haritayı gör.',
      steps: [
        { t: 'cityScan', label: 'bir şirketi tara (city scan)' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 700, rep: 300 }
    },
    {
      id: 'm25', title: 'İlk Hisse', client: 'kurye', tier: 4, req: 'm24',
      brief: 'Borsa açıldı. Bir hisse al, piyasayı öğren.',
      steps: [
        { t: 'stock', value: 1, label: 'borsada işlem yap' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 900, rep: 350 }
    },
    {
      id: 'm26', title: 'Onion Kapısı', client: 's0bek', tier: 4, req: 'm25',
      brief: 'VPN aç, onion ağına gir. Karanlık ağ seni bekliyor.',
      steps: [
        { t: 'onion', value: 1, label: 'bir onion sitesi aç' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1100, rep: 400 }
    },
    {
      id: 'm27', title: 'Forum Sesi', client: 'ghostline', tier: 4, req: 'm26',
      brief: 'Forumda bir konu aç; kimse seni tanımıyor, ama artık izliyorlar.',
      steps: [
        { t: 'forum', value: 1, label: 'forumda konu aç' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1200, rep: 450 }
    },
    {
      id: 'm28', title: 'Pazar Alışverişi', client: 'kurye', tier: 5, req: 'm27',
      brief: 'Karanlık pazardan bir araç al. Emanet sistemi güvenli mi, test et.',
      steps: [
        { t: 'market', value: 1, label: 'pazardan ürün al' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1400, rep: 500 }
    },
    {
      id: 'm29', title: 'Üs Kur', client: 'ghostline', tier: 5, req: 'm28',
      brief: 'Yeni üs ızgarası. İlk odayı kur; güç ve soğutmayı unutma.',
      steps: [
        { t: 'base', label: 'üsse bir oda kur' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1600, rep: 600 }
    },
    {
      id: 'm30', title: 'Enerji Bütçesi', client: 's0bek', tier: 5, req: 'm29',
      brief: 'Güç kapasitesini 30 üstüne çıkar; sunucular aç kalmayacak.',
      steps: [
        { t: 'power', value: 30, label: 'güç kapasitesi 30+' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1800, rep: 650 }
    },
    {
      id: 'm31', title: 'Baskın Savunması', client: 'vera', tier: 6, req: 'm30',
      brief: 'Üssüne asenkron baskın. Savunmayı test et ve kazan.',
      steps: [
        { t: 'basesec', value: 1, label: 'bir baskını savuştur' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 2200, rep: 800 }
    },
    {
      id: 'm32', title: 'İlk Script', client: 's0bek', tier: 6, req: 'm31',
      brief: 'WYRM Script ile taramayı otomatikleştir. 10 satır yeter.',
      steps: [
        { t: 'script', value: 1, label: 'bir script çalıştır' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 2400, rep: 900 }
    },
    {
      id: 'm33', title: 'Sıfırıncı Gün', client: 'ghostline', tier: 7, req: 'm32',
      brief: 'Kendi 0-day\'ini üret: fuzz, crash, analiz, exploit, silahlandır.',
      steps: [
        { t: 'zeroday', value: 1, label: 'bir 0-day tamamla' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 3000, rep: 1100 }
    },
    {
      id: 'm34', title: 'Soygun Provası', client: 'kurye', tier: 7, req: 'm33',
      brief: 'Beş aşamalı soygunun ilk iki aşamasını geç. Alarm çalarsa kaç.',
      steps: [
        { t: 'heist', value: 2, label: 'soygun aşama 2+' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 3400, rep: 1200 }
    },
    {
      id: 'm35', title: 'Kasa', client: 'vera', tier: 7, req: 'm34',
      brief: 'Soygunu tamamla. Şehir seni konuşacak.',
      steps: [
        { t: 'heist', value: 5, label: 'soygunu tamamla' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 4000, rep: 1500 }
    },
    {
      id: 'm36', title: 'Taraf Tut', client: '???', tier: 8, req: 'm35',
      brief: 'Dört fraksiyon var. Birine katıl; bedeli ve ödülü var.',
      steps: [
        { t: 'faction', label: 'bir fraksiyona katıl' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 3600, rep: 1600 }
    },
    {
      id: 'm37', title: 'Ortak', client: 'hex', tier: 8, req: 'm36',
      brief: 'Bir rakip WYRM ile yay başlat. İttifak mı, ihanet mi?',
      steps: [
        { t: 'arc', value: 1, label: 'bir NPC yayı başlat (arc next)' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 3800, rep: 1700 }
    },
    {
      id: 'm38', title: 'Sezon Skoru', client: 's0bek', tier: 8, req: 'm37',
      brief: 'Sezon skorunu 500 üstüne çıkar. Şehirde adın duyulsun.',
      steps: [
        { t: 'seasonScore', value: 500, label: 'sezon skoru 500+' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 4200, rep: 1800 }
    },
    {
      id: 'm39', title: 'Beş İhlal', client: 'ghostline', tier: 8, req: 'm38',
      brief: 'Beş şirketi ihlal et. Haritada kırmızı noktalar çoğalsın.',
      steps: [
        { t: 'cityHack', value: 5, label: '5 şirket ihlal et' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 5000, rep: 2000 }
    },
    {
      id: 'm40', title: 'Kırmızı Şehir', client: '???', tier: 8, req: 'm39',
      brief: 'On ihlal, bir üs, bir soygun. Şehir artık senin adını biliyor.',
      steps: [
        { t: 'cityHack', value: 10, label: '10 şirket ihlal et' },
        { t: 'basesec', value: 1, label: 'baskın savuştur' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 6000, rep: 2400 }
    },
    {
      id: 'm41', title: 'Fraksiyon Sonu', client: '???', tier: 9, req: 'm40', exclusive: true, ending: 'faction',
      brief: 'FİNAL D: fraksiyonun için şehri ele geçir. Güç, bedel ister.',
      steps: [
        { t: 'faction', label: 'bir fraksiyona bağlı ol' },
        { t: 'heist', value: 5, label: 'soygunu tamamla' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 8000, rep: 3000 }
    },
    {
      id: 'm42', title: 'Şehri Kurtar', client: 'vera', tier: 9, req: 'm40', exclusive: true, ending: 'savior',
      brief: 'FİNAL E: kanıtları yayınla, şehri kurtar. Kahraman olmak yalnız kalmaktır.',
      steps: [
        { t: 'cityHack', value: 12, label: '12 şirket ihlal et' },
        { t: 'basesec', value: 2, label: '2 baskın savuştur' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 9000, rep: 3500 }
    }
  ];"""
s = s.replace("""    }
  ];

  function ms() {""", missions + """

  function ms() {""")
io.open(p, "w", encoding="utf-8").write(s)
print("patched")
