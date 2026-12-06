/* WYRM OS — çalışma zamanı EN çeviri katmanı (TR metinleri İngilizceye çevirir) */
'use strict';

(function () {
  if (window.LANG !== 'en') return;
  const MAP = Object.assign({}, window.TR_EN_MAP || {});

  /* düzeltmeler: makine çevirisinin tutarsız terimleri */
  const OVER = {
    'Saygınlık': 'Reputation', 'saygınlık': 'reputation',
    'Görev': 'Mission', 'görev': 'mission',
    'Beceri': 'Skill', 'beceri': 'skill',
    'Puan': 'Points', 'puan': 'points',
    'Seviye': 'Level', 'seviye': 'level',
    'Para': 'Money', 'para': 'money',
    'Kanıt': 'Evidence', 'kanıt': 'evidence',
    'Risk': 'Risk', 'risk': 'risk',
    'Isı': 'Heat', 'ısı': 'heat',
    'İz sürme': 'Trace', 'iz sürme': 'trace',
    'Saldırı': 'Attack', 'saldırı': 'attack',
    'Savunma': 'Defense', 'savunma': 'defense',
    'İttifak': 'Alliance', 'ittifak': 'alliance',
    'Güven': 'Trust', 'güven': 'trust',
    'Sözleşme': 'Contract', 'sözleşme': 'contract',
    'Güncelleme': 'Update', 'güncelleme': 'update',
    'Donanım': 'Hardware', 'donanım': 'hardware',
    'Tamir': 'Repair', 'tamir': 'repair',
    'Ödeme': 'Payment', 'ödeme': 'payment',
    'Hedef': 'Target', 'hedef': 'target',
    'Oturum': 'Session', 'oturum': 'session',
    'Kimlik': 'Identity', 'kimlik': 'identity',
    'Şifre': 'Password', 'şifre': 'password',
    'Kullanıcı': 'User', 'kullanıcı': 'user',
    'Dosya': 'File', 'dosya': 'file',
    'Klasör': 'Folder', 'klasör': 'folder',
    'Güvenlik': 'Security', 'güvenlik': 'security',
    'Rapor': 'Report', 'rapor': 'report',
    'Kırmızı Çağ': 'Red Age', 'Kamu Hizmet Kapısı': 'Public Service Gateway',
    'pencereleri düzenle': 'tile windows', 'küçült': 'minimize',
    'numarası': 'number', 'gerekir': 'is required',
    'İnternet Şubesi': 'Internet Branch', 'Hasta Portalı': 'Patient Portal',
    'Mükellef': 'Taxpayer', 'Gönderi': 'Shipment', 'Randevu': 'Appointment',
    'tahlil': 'test', 'sonuçları': 'results', 'tıkla → tara': 'click → scan',
    'ağ · sv': 'network · sv', 'süresi': 'duration', 'girişi': 'login',
    'evidenceı': 'evidence', 'ağ hayaleti': 'net ghost', 'Müşteri': 'Customer',
    'Doğrudan kayıt: /hasta/42': 'Direct access: /hasta/42',
    'Kanıtı al': 'Get evidence', 'Giriş': 'Sign in', 'Giriş Yap': 'Sign in',
    'İlanı aç': 'Open listing', 'shell al': 'get a shell'
  };
  Object.assign(MAP, OVER);

  /* terminal çıktısındaki çekim ekleri ve kısa parçalar */
  const FRAG = [
    [' tarandı', ' scanned'], [' bulundu', ' found'], [' alındı', ' captured'],
    [' gönderildi', ' sent'], [' başlatıldı', ' started'], [' tamamlandı', ' completed'],
    [' başarısız', ' failed'], [' gerekli', ' required'], [' açıldı', ' opened'],
    [' kapatıldı', ' closed'], [' yakalandın', ' you were caught'],
    [' iz sürme', ' trace'], [' iz sürme başladı', ' trace started'],
    [' saldırı altındasın', ' under attack'], [' savunma', ' defense'],
    [' saldırı', ' attack'], [' kanıt', ' evidence'], [' hedef', ' target'],
    [' oturum', ' session'], [' kimlik', ' identity'], [' şifre', ' password'],
    [' kullanıcı', ' user'], [' dosya', ' file'], [' klasör', ' folder'],
    [' güncelleme', ' update'], [' güvenlik', ' security'], [' donanım', ' hardware'],
    [' tamir', ' repair'], [' ittifak', ' alliance'], [' güven', ' trust'],
    [' sözleşme', ' contract'], [' ödeme', ' payment'], [' saygınlık', ' reputation'],
    [' görev', ' mission'], [' rapor', ' report'], [' beceri', ' skill'],
    [' puan', ' points'], [' seviye', ' level'], [' para', ' money'],
    [' risk', ' risk'], [' ısı', ' heat'], [' yok', ' none'],
    [' hata', ' error'], [' uyarı', ' warning'], [' açık', ' open'],
    [' kapalı', ' closed'], [' bağlantı', ' connection'],
    ['sistem güncel', 'system up to date'], ['son update', 'last update'],
    ['rehber adımı', 'guide step'], [' için ', ' for '], [' ve ', ' and '],
    ['tarama', 'scan'], ['raporu', 'report'], ['gönder', 'send'],
    ['portlarını', 'ports'], ['çıkar', 'extract'], [' sn', 's']
  ].sort((a, b) => b[0].length - a[0].length);

  /* içerik adları (görev başlığı, etiket) gömülü geçtiğinde de çevrilsin */
  const CONTENT = Object.keys(MAP)
    .filter(k => k.length >= 3 && k.length <= 80 && !/[<>\n]/.test(k))
    .sort((a, b) => b.length - a.length)
    .map(k => [k, MAP[k]]);

  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION']);
  const CACHE = new Map();
  const DONE = new WeakMap();
  let writing = false;
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const MISS = window.__EN_MISSING = new Set();

  /* kelime düzeyi: <pre> blokları ve karışık satırlar için */
  const WORD = {
    'Matrah': 'Base', 'beyan': 'declaration', 'sıralı': 'sequential', 'gizli': 'hidden',
    'taraf': 'party', 'bilgileri': 'info', 'açık': 'open', 'abone': 'subscriber',
    'sayaç': 'meter', 'sayacı': 'meter', 'tüketim': 'consumption', 'adres': 'address',
    'alıcı': 'recipient', 'gönderici': 'sender', 'tarife': 'plan', 'belge': 'document',
    'vekaletname': 'power of attorney', 'ilan': 'listing', 'ilanı': 'listing',
    'başka': 'another', 'abonenin': 'subscriber', 'portalı': 'portal',
    'müşteri': 'customer', 'kayıt': 'record', 'doğrudan': 'direct', 'hasta': 'patient',
    'randevu': 'appointment', 'tahlil': 'test', 'sonuçları': 'results',
    'giriş': 'login', 'şifre': 'password', 'kullanıcı': 'user', 'parola': 'password',
    'firma': 'company', 'tutar': 'amount', 'teklif': 'bid', 'rakip': 'rival',
    'adet': 'count', 'hat': 'line', 'numune': 'sample', 'sonuç': 'result',
    'police': 'policy', 'poliçe': 'policy', 'teminat': 'coverage', 'sigortalı': 'insured',
    'malik': 'owner', 'parsel': 'parcel', 'ruhsat': 'permit', 'yolcu': 'passenger',
    'sefer': 'trip', 'bilet': 'ticket', 'gönderi': 'shipment', 'takip': 'tracking',
    'durum': 'status', 'yolda': 'in transit', 'teslim': 'delivered',
    'kamera': 'camera', 'yazıcı': 'printer', 'durumu': 'status', 'toner': 'toner',
    'hasta no': 'patient no', 'müşteri no': 'customer no', 'poliçe no': 'policy no',
    'takip no': 'tracking no', 'belge no': 'document no', 'fatura': 'invoice',
    'mükellef': 'taxpayer', 'beyanname': 'return', 'vergi': 'tax', 'ihale': 'tender',
    'laboratuvar': 'laboratory', 'otogar': 'bus station', 'kargo': 'cargo',
    'telekom': 'telecom', 'enerji': 'energy', 'emlak': 'real estate',
    'İlan': 'Listing', 'teklifler': 'bids', 'bileti': 'ticket',
    'tuketim': 'consumption', 'kontrolü': 'control', 'açılıyor': 'is opened',
    'görünüyor': 'is visible', 'ile': 'with', 'detay': 'detail',
    'şubesi': 'branch', 'portali': 'portal', 'girişi': 'login',
    'doğrudan kayıt': 'direct record', 'müşteri girişi': 'customer login',
    'sayaç no': 'meter no', 'kayıt no': 'record no', 'belge no': 'document no',
    'Tanı': 'Diagnosis', 'Doktor': 'Doctor', 'öğrenci': 'student',
    'öğrencinin': 'student', 'notları': 'grades', 'Cevap anahtarı': 'Answer key',
    'Cevap': 'Answer', 'Sınav': 'Exam', 'Süre': 'Duration', 'Cevaplar': 'Answers',
    'dk': 'min', 'Borç': 'Debt', 'Sorgu': 'Query', 'vatandaş': 'citizen',
    'vatandaşı': 'citizen', 'vatandaşın': 'citizen', 'numara': 'number',
    'nesne': 'object', 'düzeyinde': 'level', 'yetki': 'authorization',
    'sessionuna': 'session', 'gibi': 'like', 'dene': 'try', 'değiştir': 'change',
    'Kampüs': 'Campus', 'İmar': 'Zoning', 'Tekstil': 'Textile',
    'Kurumsal': 'Corporate', 'ürün': 'product', 'kataloğu': 'catalog',
    'Üretim': 'Production', 'ortam': 'environment', 'değişkenleri': 'variables',
    'herkese': 'publicly', 'görüntüleme': 'viewing', 'numarayı': 'number'
  };

  function trWords(s) {
    let out = s;
    const keys = Object.keys(WORD).sort((a, b) => b.length - a.length);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const safe = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp('(?<![\\p{L}])' + safe + '(?![\\p{L}])', 'giu');
      out = out.replace(re, WORD[k]);
    }
    return out;
  }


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


  Object.assign(WORDS, {'FRAKSİYONLAR':'FACTIONS','FİNALLER':'ENDINGS','BECERİ':'SKILL','AĞACI':'TREE','polis':'police','ifşa':'expose','ifşaat':'disclosure','suç':'crime','kara':'black','parçası':'piece','çerçeveler':'frameworks','fotoğraf':'photograph','bulut':'cloud','kimliği':'identity','ısı':'heat','ısısı':'heat','rota':'route','yeni':'new','başlayanlar':'beginners','heatsı':'heat'});
  WPHRASES.push(['Kırmızı Çağ','Red Age'],['Erişim evidenceı','Access proof'],['Erişim kanıtı','Access proof'],['Bulut Kimliği','Cloud Identity'],['Yeni başlayanlar için rota','Beginner route'],['polis ısısı','police heat'],['kara borsa','black market'],['ifşa rep','expose rep'],['Fotoğraf','Photograph']);

  function trText(s) {
    if (!s) return s;
    const cached = CACHE.get(s);
    if (cached !== undefined) return cached;
    let res = trTextRaw(s);
    try { res = wordPass(res); } catch (e) {}
    if (CACHE.size < 4000) CACHE.set(s, res);
    return res;
  }

  function trTextRaw(s) {
    if (!s) return s;
    const key = s.trim();
    if (!key) return s;
    if (MAP[key]) return s.replace(key, MAP[key]);

    /* süs/ön ek temizleyerek dene: "○ etiket", "· m01 · Başlık", "[+] mesaj" */
    const cands = [
      key.replace(/^[^\p{L}\p{N}]+/u, ''),
      key.replace(/^.*?·\s*/u, ''),
      key.replace(/^\[[^\]]+\]\s*/, '')
    ];
    for (let c = 0; c < cands.length; c++) {
      const k2 = cands[c].trim();
      if (k2 && MAP[k2]) return s.replace(k2, MAP[k2]);
    }

    let out = s;
    for (let i = 0; i < FRAG.length; i++) {
      const a = FRAG[i][0];
      if (out.indexOf(a) !== -1) out = out.split(a).join(FRAG[i][1]);
    }
    if (out === s && key.length <= 180 && /[çğıöşüÇĞİÖŞÜ ]/.test(key)) {
      for (let i = 0; i < CONTENT.length; i++) {
        const a = CONTENT[i][0];
        if (out.indexOf(a) !== -1) { out = out.split(a).join(CONTENT[i][1]); break; }
      }
    }
    if (out === s) out = trWords(s);
    if (out === s && /[çğıöşüÇĞİÖŞÜ]/.test(s) && s.length > 2) MISS.add(key.slice(0, 160));
    return out;
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const p = node.parentNode;
      if (!p || SKIP.has(p.tagName)) return;
      if (p.closest && p.closest('.wall')) return;
      const raw = node.nodeValue;
      if (DONE.get(node) === raw) return;
      const whole = raw.trim();
      if (whole && MAP[whole]) {
        writing = true;
        node.nodeValue = raw.replace(whole, MAP[whole]);
        writing = false;
        DONE.set(node, node.nodeValue);
        return;
      }
      let nv;
      if (p.tagName === 'PRE' && raw.indexOf('\n') !== -1) {
        nv = raw.split('\n').map(trText).join('\n');
      } else {
        nv = trText(raw);
      }
      if (nv !== node.nodeValue) {
        writing = true;
        node.nodeValue = nv;
        writing = false;
      }
      DONE.set(node, node.nodeValue);
      return;
    }
    if (node.nodeType !== 1) return;
    for (let i = 0; i < ATTRS.length; i++) {
      const a = ATTRS[i];
      if (node.hasAttribute(a)) {
        const v = node.getAttribute(a);
        const nv = trText(v);
        if (nv !== v) node.setAttribute(a, nv);
      }
    }
    for (let i = 0; i < node.childNodes.length; i++) walk(node.childNodes[i]);
  }

  const obs = new MutationObserver(muts => {
    if (writing) return;
    for (let i = 0; i < muts.length; i++) {
      const m = muts[i];
      if (m.type === 'childList') {
        for (let j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      } else if (m.type === 'characterData') {
        walk(m.target);
      }
    }
  });

  function start() {
    try { document.documentElement.lang = 'en'; } catch (e) {}
    walk(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    try { document.title = trText(document.title); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  window.WYRM_I18N = { trText };
})();
