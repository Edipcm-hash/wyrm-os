import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# index: map6
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
if "i18n.trmap6.js" not in s:
    s = s.replace('  <script src="js/i18n.trmap5.js"></script>',
                  '  <script src="js/i18n.trmap5.js"></script>\n  <script src="js/i18n.trmap6.js"></script>')
io.open(p, "w", encoding="utf-8").write(s)

# runtime: kelime/ifade geçişi
p = root + r"\js\i18n.runtime.js"
s = io.open(p, encoding="utf-8").read()
if "wordPass" not in s:
    words = """
  const WPHRASES = [
    ['Eski Şehir', 'Old Town'], ['Şirket Bloku', 'Corporate Bloc'], ['Devlet Dairesi', 'State Bureau'],
    ['Aktivist Kollektif', 'Activist Collective'], ['Karanlık Sendika', 'Dark Syndicate'],
    ['Karanlık Pazar', 'Dark Market'], ['Gece Forumu', 'Night Forum'], ['Sızıntı Platformu', 'Leak Platform'],
    ['Kiralık Düğüm', 'Rent-a-Node'], ['Gölge Borsa', 'Shadow Exchange'], ['Kimlik Atölyesi', 'Identity Workshop'],
    ['BECERİ AĞACI', 'SKILL TREE'], ['Erişim kanıtı', 'Access proof'], ['Port raporu', 'Port report'],
    ['Dizin raporu', 'Directory report']
  ];
  const WORDS = {
    'ağ':'network','erişim':'access','diğer':'other','açılabilir':'available','önce':'requires','puan':'points','puanı':'points',
    'beceri':'skill','güç':'power','baskın':'raid','kazanma':'wins','kayıp':'losses','ihlal':'breach','elinde':'held',
    'perde':'act','gölge':'shadow','mevcut':'current','finaller':'endings','fraksiyonlar':'factions',
    'şirket':'corporate','devlet':'state','dairesi':'bureau','aktivist':'activist','kollektif':'collective',
    'karanlık':'dark','sendika':'syndicate','üniversite':'university','banliyö':'suburbs','eski':'old','şehir':'city',
    'merkez':'central','liman':'harbor','sanayi':'industry','kanıt':'proof','kanıtı':'proof','kimlik':'identity',
    'atölyesi':'workshop','pazar':'market','sızıntı':'leak','platformu':'platform','kirala':'rent','düğüm':'node',
    'borsa':'exchange','yok':'none','açık':'open','kapalı':'closed','zayıf':'weak','hedef':'target','görev':'mission',
    'para':'money','süre':'time','gün':'day','seviye':'level','savunma':'defense','saldırı':'attack',
    'başarılı':'successful','başarısız':'failed','yetersiz':'insufficient','bakiye':'balance','alındı':'taken',
    'satıldı':'sold','bekliyor':'pending','hazır':'ready','tamam':'done','kilitli':'locked','şifre':'password',
    'kullanıcı':'user','dosya':'file','klasör':'folder','sunucu':'server','soğutma':'cooling','güvenlik':'security',
    'atölye':'workshop','oda':'room','enerji':'energy','üs':'base','haber':'news','hisse':'stock','fiyat':'price',
    'adet':'qty','teklif':'bid','soygun':'heist','aşama':'stage','kaçış':'escape','kasa':'vault','ajan':'agent',
    'keşif':'recon','tarama':'scan','rapor':'report','ekip':'crew','sadakat':'loyalty','final':'ending','hikâye':'story',
    'bölüm':'episode','ipucu':'clue','istihbarat':'intel','yaklaşım':'approach','cevap':'answer','doğru':'correct',
    'yanlış':'wrong','tekrar':'retry','seçim':'choice','sonuç':'result'
  };
  function wordPass(s) {
    if (!s) return s;
    let out = s;
    for (let i = 0; i < WPHRASES.length; i++) out = out.split(WPHRASES[i][0]).join(WPHRASES[i][1]);
    return out.replace(/[A-Za-zÇĞİÖŞÜçğıöşü]+/g, m => {
      const k = m.toLowerCase();
      return WORDS[m] || WORDS[k] || m;
    });
  }
"""
    s = s.replace("  function trText(s) {", words + "\n  function trText(s) {")
    s = s.replace("    const res = trTextRaw(s);", "    let res = trTextRaw(s);\n    try { res = wordPass(res); } catch (e) {}")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
