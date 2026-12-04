/* WYRM OS — çok katmanlı görev sistemi (story + prosedürel sözleşmeler) */
'use strict';

(function () {
  /* eski otomatik görev ödüllerini kapat — tek ödeme kaynağı bu dosya */
  try { HACK_MISSIONS.length = 0; } catch (e) {}
  window.EXT_CHECK = function () {};
  try { missionDone = function () {}; } catch (e) {}

  /* k8s kimliği */
  if (NET['10.20.4.90']) {
    NET['10.20.4.90'].creds = [{ u: 'admin', p: 'kubeadmin' }];
    NET['10.20.4.90'].weak = true;
  }

  const MS = [
    {
      id: 'm01', title: 'İlk Kapı', client: 'kurye', tier: 1, req: null,
      brief: 'Coretek router hâlâ açık. Sadece portlarını görmek istiyorum. Kanıt: port listesi.',
      steps: [
        { t: 'scan', ip: '10.20.4.11', label: 'router portlarını çıkar' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 250, rep: 120 }
    },
    {
      id: 'm02', title: 'Sızıntı', client: 'kurye', tier: 1, req: 'm01',
      brief: 'Web sunucusunda bir yedek klasörü var. İçindeki kullanıcı verisini al ve kanıtla.',
      steps: [
        { t: 'scan', ip: '10.20.4.23', label: 'web sunucusunu tara' },
        { t: 'path', ip: '10.20.4.23', path: '/backup', label: 'gizli dizini bul' },
        { t: 'hash', label: 'hash kır' },
        { t: 'shell', ip: '10.20.4.23', label: 'shell al' },
        { t: 'loot', name: 'leak.txt', label: 'leak.txt exfil' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 900, rep: 300 }
    },
    {
      id: 'm03', title: 'Gözetim', client: 'vera', tier: 2, req: 'm02',
      brief: 'Bir güvenlik kamerası hâlâ fabrika parolasıyla çalışıyor. Görüntü al, kimseye zarar verme.',
      steps: [
        { t: 'scan', ip: '10.20.4.70', label: 'kamerayı tara' },
        { t: 'flag', key: 'camera', label: 'snapshot al' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 450, rep: 180 }
    },
    {
      id: 'm04', title: 'Posta Kutusu', client: 'kurye', tier: 2, req: 'm03',
      brief: 'Mail sunucusunda CEO\'nun yazışması var. Kimliği hydra ile bul, mektubu al.',
      steps: [
        { t: 'scan', ip: '10.20.4.60', label: 'mail sunucusunu tara' },
        { t: 'cred', ip: '10.20.4.60', label: 'kimlik bul (hydra)' },
        { t: 'shell', ip: '10.20.4.60', label: 'mail shell' },
        { t: 'loot', name: 'ceo.eml', label: 'ceo.eml exfil' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 600, rep: 220 }
    },
    {
      id: 'm05', title: 'Veritabanı', client: 's0bek', tier: 3, req: 'm04',
      brief: 'Coretek DB zayıf kimlik doğrulaması kullanıyor. Tabloları dök, kanıt olarak getir.',
      steps: [
        { t: 'scan', ip: '10.20.4.50', label: 'DB sunucusunu tara' },
        { t: 'flag', key: 'db', label: 'SQL dump al' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1200, rep: 420 }
    },
    {
      id: 'm06', title: 'Yedekler', client: 'kurye', tier: 3, req: 'm05',
      brief: 'NAS açık SMB paylaşımı sunuyor. Yedek arşivini al.',
      steps: [
        { t: 'scan', ip: '10.20.4.100', label: 'NAS\'ı tara' },
        { t: 'smb', ip: '10.20.4.100', label: 'SMB paylaşımlarını listele' },
        { t: 'shell', ip: '10.20.4.100', label: 'NAS shell' },
        { t: 'loot', name: 'backup.tar', label: 'backup.tar exfil' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1500, rep: 520 }
    },
    {
      id: 'm07', title: 'Otel', client: 'vera', tier: 4, req: 'm06',
      brief: 'Otel PMS\'i eski SMB sürümü kullanıyor. Misafir verisinin açıkta olduğunu kanıtla.',
      steps: [
        { t: 'scan', ip: '172.16.5.20', label: 'PMS\'i tara' },
        { t: 'smb', ip: '172.16.5.20', label: 'PMS paylaşımları' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 1800, rep: 600 }
    },
    {
      id: 'm08', title: 'Küme', client: 's0bek', tier: 4, req: 'm07',
      brief: 'Kubernetes düğümünde kubelet token\'ı açıkta. Token\'ı al, kümeye giriş yap.',
      steps: [
        { t: 'scan', ip: '10.20.4.90', label: 'k8s düğümünü tara' },
        { t: 'shell', ip: '10.20.4.90', label: 'düğüme gir' },
        { t: 'flag', key: 'k8s', label: 'token oku' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 2200, rep: 700 }
    },
    {
      id: 'm09', title: 'Yazıcı', client: 'ghostline', tier: 1, req: 'm02',
      brief: 'Ağdaki yazıcı kimlik doğrulaması istemiyor. Durum sayfasını al — küçük ama önemli bir delil.',
      steps: [
        { t: 'scan', ip: '10.20.4.80', label: 'yazıcıyı tara' },
        { t: 'flag', key: 'printer', label: 'durum sayfasını al' },
        { t: 'report', label: 'raporu gönder' }
      ],
      reward: { money: 300, rep: 100 }
    },
    {
      id: 'm17', title: 'Ağ Haritası', client: 'ghostline', tier: 6, req: 'm16',
      brief: 'Posta, küme ve NAS aynı omurgada. Üçünü de haritala, topolojiyi çıkar.',
      steps: [
        { t: 'scan', ip: '10.20.4.60', label: 'mail sunucusunu tara' },
        { t: 'scan', ip: '10.20.4.90', label: 'k8s düğümünü tara' },
        { t: 'scan', ip: '10.20.4.100', label: 'NAS\'ı tara' },
        { t: 'report', label: 'topoloji raporu' }
      ],
      reward: { money: 3200, rep: 900 }
    },
    {
      id: 'm18', title: 'Devlet Kapısı', client: 'vera', tier: 7, req: 'm17',
      brief: 'e-Devlet yönetim paneli hâlâ varsayılan parolada. Kanıtı al, kapıyı göster.',
      steps: [
        { t: 'flag', key: 'gov_admin', label: 'yönetim paneline gir' },
        { t: 'flag', key: 'gov_login', label: 'vatandaş oturumu' },
        { t: 'report', label: 'devlet raporu' }
      ],
      reward: { money: 3600, rep: 1000 }
    },
    {
      id: 'm19', title: 'Kule', client: 's0bek', tier: 7, req: 'm18',
      brief: 'Küme tokenı, köprü ve savunma. Üçünü aynı gece kanıtla.',
      steps: [
        { t: 'flag', key: 'k8s', label: 'küme tokenı' },
        { t: 'net', label: 'router köprüsü' },
        { t: 'defwins', value: 3, label: '3 savunma galibiyeti' },
        { t: 'report', label: 'kule raporu' }
      ],
      reward: { money: 4000, rep: 1100 }
    },
    {
      id: 'm20', title: 'Son Gece', client: 'ghostline', tier: 8, req: 'm19',
      brief: 'Beş kanıt, tek gece, sıfıra yakın iz. Her şeyi birleştir.',
      steps: [
        { t: 'flags', keys: ['camera', 'printer', 'db', 'k8s'], label: 'dört kanıt (kamera, yazıcı, db, k8s)' },
        { t: 'riskBelow', value: 15, label: 'risk %15 altı' },
        { t: 'report', label: 'son gece dosyası' }
      ],
      reward: { money: 4500, rep: 1300 }
    },
    {
      id: 'm21', title: 'Kanıt Yayını', client: 'vera', tier: 8, req: 'm20', exclusive: true, ending: 'publish',
      brief: 'FİNAL A: her şeyi yayınla. Saygınlık patlar, ama adın listede kalır.',
      steps: [
        { t: 'flag', key: 'gov_admin', label: 'devlet kanıtı' },
        { t: 'flag', key: 'campus_git', label: 'kampüs sızıntısı' },
        { t: 'report', label: 'yayınla' }
      ],
      reward: { money: 1500, rep: 2200 }
    },
    {
      id: 'm22', title: 'Karanlık Anlaşma', client: 'kurye', tier: 8, req: 'm20', exclusive: true, ending: 'deal',
      brief: 'FİNAL B: kanıtı sat. Para gelir, saygınlık gider.',
      steps: [
        { t: 'flag', key: 'bank_sqli', label: 'banka dump kanıtı' },
        { t: 'flag', key: 'erp_login', label: 'ERP erişimi' },
        { t: 'report', label: 'anlaşmayı kapat' }
      ],
      reward: { money: 8000, rep: 300 }
    },
    {
      id: 'm23', title: 'Temiz Çıkış', client: 'ghostline', tier: 8, req: 'm20', exclusive: true, ending: 'clean',
      brief: 'FİNAL C: hiçbir iz bırakmadan çekil. Prestij bonusu kazan.',
      steps: [
        { t: 'riskBelow', value: 10, label: 'risk %10 altı' },
        { t: 'report', label: 'temiz çıkış' }
      ],
      reward: { money: 2500, rep: 1800 }
    },
    {
      id: 'm15', title: 'Baskın', client: 'ghostline', tier: 6, req: 'm14',
      brief: 'Razor peşinde. İzi sıfıra indir ve bir saldırıyı savuştur; sonra rapor ver.',
      steps: [
        { t: 'riskBelow', value: 20, label: 'riski %20 altına indir' },
        { t: 'defwins', value: 1, label: 'en az 1 savunma kazan' },
        { t: 'report', label: 'baskın raporunu gönder' }
      ],
      reward: { money: 3000, rep: 900 }
    },
    {
      id: 'm16', title: 'Kapanış', client: 'kurye', tier: 6, req: 'm15',
      brief: 'Perde II finali: köprü, kamera ağı ve rakip galibiyetini tek dosyada birleştir.',
      steps: [
        { t: 'net', label: 'router köprüsü aktif' },
        { t: 'flag', key: 'camera', label: 'kamera kanıtı' },
        { t: 'rivalWins', value: 1, label: 'razor karşısında galibiyet' },
        { t: 'report', label: 'kapanış dosyasını gönder' }
      ],
      reward: { money: 4000, rep: 1200 }
    },
    {
      id: 'm12', title: 'Köprü', client: 'ghostline', tier: 5, req: 'm11',
      brief: 'Router panelini aç, iç ağa köprü kur. Otel ağına ulaş, kapıyı kanıtla.',
      steps: [
        { t: 'net', label: 'router paneline gir (tarayıcı)' },
        { t: 'scan', ip: '172.16.5.20', label: 'iç ağdaki oteli tara' },
        { t: 'report', label: 'köprü raporunu gönder' }
      ],
      reward: { money: 1800, rep: 600 }
    },
    {
      id: 'm13', title: 'Kamera Ağı', client: 'vera', tier: 5, req: 'm12',
      brief: 'Kamera ve yazıcı aynı segmentte. İkisini de görüntüle, ağı haritala.',
      steps: [
        { t: 'scan', ip: '10.20.4.70', label: 'kamerayı tara' },
        { t: 'flag', key: 'camera', label: 'kamera görüntüsü' },
        { t: 'scan', ip: '10.20.4.80', label: 'yazıcıyı tara' },
        { t: 'flag', key: 'printer', label: 'yazıcı durumu' },
        { t: 'report', label: 'ağ haritası raporu' }
      ],
      reward: { money: 2200, rep: 700 }
    },
    {
      id: 'm14', title: 'Sızıntı Zinciri', client: 's0bek', tier: 6, req: 'm13',
      brief: 'Üç ayrı sızıntıyı birleştir: kampüs .git, e-Devlet oturumu ve kurumsal kanıt.',
      steps: [
        { t: 'flag', key: 'campus_git', label: 'kampüs .git sızıntısı' },
        { t: 'flag', key: 'gov_login', label: 'e-Devlet oturumu' },
        { t: 'report', label: 'zincir raporunu gönder' }
      ],
      reward: { money: 2600, rep: 800 }
    },
    {
      id: 'm11', title: 'ORACLE', client: '???', tier: 6, req: 'm10',
      brief: 'Son iş. Matrix kapısı, veritabanı ve küme erişimini birleştir. ORACLE seni bekliyor. Dönüşü yok.',
      steps: [
        { t: 'flag', key: 'matrix', label: 'beyaz tavşanı bul' },
        { t: 'flag', key: 'db', label: 'veritabanı kanıtı' },
        { t: 'flag', key: 'k8s', label: 'küme tokenı' },
        { t: 'report', label: 'ORACLE raporunu gönder' }
      ],
      reward: { money: 5000, rep: 2000 },
      final: true
    },
    {
      id: 'm10', title: 'Sessiz Çıkış', client: 'ghostline', tier: 5, req: 'm09',
      brief: 'Kanıtı olan bir iş bitir ama ağda iz bırakma. Risk %25\'in altında rapor ver.',
      steps: [
        { t: 'riskBelow', value: 25, label: 'riski %25 altına indir' },
        { t: 'doneCount', value: 5, label: 'en az 5 görev tamamla' },
        { t: 'report', label: 'sessiz raporu gönder' }
      ],
      reward: { money: 3000, rep: 1000 }
    },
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
      brief: 'Kendi 0-day araştırmanı üret: fuzz, crash, analiz, exploit, silahlandır.',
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
  ];

  function ms() {
    if (!S.ms) S.ms = { active: null, done: {}, unlocked: ['m01'] };
    return S.ms;
  }
  function byId(id) { return MS.find(m => m.id === id); }
  function unlocked(m) { return ms().unlocked.includes(m.id); }
  function done(m) { return !!ms().done[m.id]; }

  function stepDone(step) {
    const H = hackState();
    if (!step || step.t === 'report') return true;
    switch (step.t) {
      case 'scan': return !!(H.disc && H.disc[step.ip]);
      case 'path': return !!(H.paths && H.paths[step.ip] && H.paths[step.ip].includes(step.path));
      case 'hash': return !!(H.cracked && Object.keys(H.cracked).length);
      case 'shell': return !!(H.shells && H.shells[step.ip]);
      case 'cred': return !!(H.found && H.found.some(c => c.ip === step.ip)) || !!(H.cracked && Object.keys(H.cracked).length);
      case 'loot': return !!(H.loot && H.loot.some(l => l.includes(step.name)));
      case 'flag': return !!(H.flags && H.flags[step.key]);
      case 'smb': return !!(H.smb && H.smb[step.ip]);
      case 'net': return !!(S.net && S.net.authed);
      case 'defwins': return !!((S.defense && S.defense.wins) >= step.value);
      case 'rivalWins': return !!((S.rival && S.rival.wins) >= step.value);
      case 'flags': return (step.keys || []).every(k => !!(H.flags && H.flags[k]));
      case 'riskBelow': return S.heat < step.value;
      case 'doneCount': return Object.keys(ms().done).length >= step.value;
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
      case 'arc': return !!(S.arcs && Object.values(S.arcs).some(v => v >= (step.value || 1)));
      default: return false;
    }
  }
  function progress(m) { return m.steps.map(s => ({ label: s.label, done: stepDone(s) })); }
  function ready(m) {
    return m.steps.filter(s => s.t !== 'report').every(stepDone);
  }

  function acceptMission(id) {
    const m = byId(id);
    if (!m) return 'görev yok';
    if (done(m)) return 'zaten tamam';
    if (!unlocked(m)) return 'kilitli';
    if (ms().active && ms().active !== id) return 'önce aktif görevi bitir: ' + ms().active;
    if (m.exclusive && S.ending) return 'bu perde kapandı: ' + S.ending;
    ms().active = id; save();
    return null;
  }

  function reportMission() {
    const st = ms();
    if (!st.active) return { err: 'aktif görev yok · mail/board üzerinden kabul et' };
    const m = byId(st.active);
    if (!ready(m)) {
      const missing = progress(m).filter(p => !p.done).map(p => '· ' + p.label);
      return { err: 'görev tamamlanmadı:\n' + missing.join('\n') };
    }
    st.done[m.id] = Date.now();
    st.active = null;
    if (m.exclusive) {
      S.ending = m.ending;
      setTimeout(() => toast('FİNAL: ' + m.ending.toUpperCase() + ' · hikâye kapandı'), 900);
    }
    MS.forEach(x => { if ((!x.req || st.done[x.req]) && !st.unlocked.includes(x.id)) st.unlocked.push(x.id); });
    const next = MS.find(x => x.req === m.id && !st.done[x.id]);
    const mBonus = window.missionBonus ? window.missionBonus() : 0;
    const rBonus = window.missionRepBonus ? window.missionRepBonus() : 0;
    const pMul = 1 + 0.10 * (S.prestige || 0);
    const rMul = 1 + 0.05 * (S.prestige || 0);
    S.money += Math.round(m.reward.money * (1 + mBonus) * pMul);
    S.rep += Math.round(m.reward.rep * (1 + rBonus) * rMul);
    S.missions++;
    if (window.onMissionComplete) { try { window.onMissionComplete(m); } catch (e) {} }
    if (m.final) {
      S.onFbiList = true;
      try {
        WIKI.push({ id: 'oracle', cat: 'Sırlar', title: 'ORACLE', body: '<h3>ORACLE</h3><p>Onu buldun. Şimdi listede senin adın var. Yüzsüz poster, altında nickname.</p><p>Bundan sonrası sonsuz sözleşmeler: <code>contracts</code>.</p>' });
      } catch (e) {}
    }
    save(); renderStatus();
    toast('GÖREV TAMAM: ' + m.title + ' · ₿' + m.reward.money + ' · +' + m.reward.rep + ' rep');
    if (m.final) setTimeout(() => toast('☠ FBI EN ÇOK ARANANLAR LİSTESİNE GİRDİN'), 1600);
    if (m.final) setTimeout(() => toast('yeni kimlik için: prestige'), 3400);
    return { ok: m, next };
  }

  /* ---------------- komutlar ---------------- */
  const EXT = window.EXT || (window.EXT = {});

  EXT.mission = ctx => {
    const st = ms();
    ctx.print('GÖREVLER  ·  aktif: ' + (st.active || '—'));
    MS.forEach(m => {
      const status = done(m) ? '✔' : (st.active === m.id ? '▶' : (unlocked(m) ? '·' : '🔒'));
      ctx.print('  ' + status + ' ' + m.id + '  ' + m.title.padEnd(16) + '  tier ' + m.tier + '  ₿' + m.reward.money);
    });
    if (st.active) {
      ctx.print('');
      ctx.print('AKTİF: ' + byId(st.active).title);
      progress(byId(st.active)).forEach(p => ctx.print('   ' + (p.done ? '[x]' : '[ ]') + ' ' + p.label));
      ctx.print('   bitince: report');
    }
  };

  EXT.accept = ctx => {
    const id = ctx.a0 || '';
    const err = acceptMission(id);
    if (err) ctx.print('[!] ' + err, 'err');
    else {
      ctx.print('[+] kabul edildi: ' + byId(id).title, 'ok');
      progress(byId(id)).forEach(p => ctx.print('   [ ] ' + p.label, 'dim'));
    }
  };

  EXT.report = ctx => {
    const r = reportMission();
    if (r.err) { ctx.print('[!] ' + r.err, 'err'); return; }
    ctx.print('[+] rapor gönderildi: ' + r.ok.title, 'ok');
    ctx.print('    ödeme ₿' + r.ok.reward.money + ' · saygınlık +' + r.ok.reward.rep, 'ok');
    if (r.next) ctx.print('    yeni görev açıldı: ' + r.next.id + ' · ' + r.next.title, 'warn');
  };

  /* prosedürel sözleşmeler — günlük 3 iş */
  function contractSeed() {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }
  const CONTRACT_MODS = {
    silent: { mul: 0.8, heat: 0, label: 'sessiz' },
    fast: { mul: 1.2, heat: 8, label: 'hızlı' },
    loud: { mul: 1.5, heat: 20, label: 'yıkıcı' }
  };

  function contracts() {
    const seed = contractSeed();
    const hosts = Object.keys(NET).filter(ip => !NET[ip].hidden && !NET[ip].self);
    const out = [];
    for (let i = 0; i < 3; i++) {
      const ip = hosts[(seed + i * 7) % hosts.length];
      const h = NET[ip];
      const kind = i % 3;
      out.push({
        id: 'c' + (seed % 1000) + '-' + i,
        ip, host: h.host, kind,
        title: kind === 0 ? 'Port raporu' : kind === 1 ? 'Dizin raporu' : 'Erişim kanıtı',
        reward: 120 + h.risk * 18 + kind * 140
      });
    }
    return out;
  }
  EXT.contracts = ctx => {
    ctx.print('GÜNLÜK SÖZLEŞMELER (3)');
    contracts().forEach((c, i) => {
      ctx.print('  ' + i + ') ' + c.title.padEnd(16) + c.host.padEnd(18) + '₿' + c.reward + '  [' + c.ip + ']');
    });
    ctx.print('  kabul: contract accept <no> [sessiz|hizli|yikici]', 'dim');
  };
  EXT.contract = ctx => {
    if (ctx.a0 !== 'accept') { ctx.print('kullanım: contract accept <no> [sessiz|hizli|yikici]', 'warn'); return; }
    const c = contracts()[parseInt(ctx.a1, 10)];
    if (!c) { ctx.print('geçersiz sözleşme', 'err'); return; }
    const modKey = { sessiz: 'silent', hizli: 'fast', hızlı: 'fast', yikici: 'loud', yıkıcı: 'loud' }[ctx.a2] || 'fast';
    const mod = CONTRACT_MODS[modKey];
    const H = hackState();
    const pay = Math.round(c.reward * mod.mul);
    if (c.kind === 0 && H.disc[c.ip]) {
      S.money += pay; S.rep += Math.round(pay / 4); S.heat = Math.min(100, (S.heat || 0) + mod.heat); save(); renderStatus();
      ctx.print('[+] sözleşme tamam (' + mod.label + '): ₿' + pay, 'ok');
    } else if (c.kind === 1 && H.paths && H.paths[c.ip]) {
      S.money += pay; S.rep += Math.round(pay / 4); S.heat = Math.min(100, (S.heat || 0) + mod.heat); save(); renderStatus();
      ctx.print('[+] sözleşme tamam (' + mod.label + '): ₿' + pay, 'ok');
    } else if (c.kind === 2 && H.shells && H.shells[c.ip]) {
      S.money += pay; S.rep += Math.round(pay / 4); S.heat = Math.min(100, (S.heat || 0) + mod.heat); save(); renderStatus();
      ctx.print('[+] sözleşme tamam (' + mod.label + '): ₿' + pay, 'ok');
    } else {
      ctx.print('[!] koşul sağlanmadı: önce ' + c.host + ' üzerinde çalış', 'err');
    }
  };

  /* ---------------- mail / görev panosu ---------------- */
  function renderMailMissions(body) {
    body.innerHTML = '';
    const st = ms();
    const head = el('div', 'doc', '<h3>Tor Posta · görev panosu</h3>' +
      '<p class="muted">anonim müşteriler · ödeme emanette · tek aktif görev</p>');
    body.appendChild(head);
    MS.forEach(m => {
      const isDone = done(m), isActive = st.active === m.id, isUnlocked = unlocked(m);
      const card = el('div', 'msg' + (isActive ? ' active' : ''));
      const steps = progress(m).map(p => (p.done ? '✔ ' : '○ ') + p.label).join('<br>');
      card.innerHTML = '<h4>' + (isDone ? '✔ ' : isActive ? '▶ ' : isUnlocked ? '· ' : '🔒 ') + m.id + ' · ' + m.title +
        '</h4><div class="meta">' + m.client + ' · tier ' + m.tier + ' · ₿' + m.reward.money + ' · +' + m.reward.rep + ' rep</div>' +
        '<p>' + m.brief + '</p><div class="ms-steps">' + steps + '</div>';
      if (!isDone && isUnlocked && !isActive) {
        const b = el('button', 'btn', 'Görevi kabul et');
        b.style.width = 'auto'; b.style.padding = '8px 14px'; b.style.marginTop = '8px';
        b.addEventListener('click', () => {
          const err = acceptMission(m.id);
          if (err) toast(err); else { toast('kabul: ' + m.title); renderMailMissions(body); }
        });
        card.appendChild(b);
      }
      if (isActive) {
        const b = el('button', 'btn', 'Raporu gönder');
        b.style.width = 'auto'; b.style.padding = '8px 14px'; b.style.marginTop = '8px';
        b.addEventListener('click', () => {
          const r = reportMission();
          if (r.err) { toast(r.err.split('\n')[0]); }
          else { toast('tamam: ' + r.ok.title); renderMailMissions(body); }
        });
        card.appendChild(b);
      }
      body.appendChild(card);
    });
    if (ms().done.m11) {
      const fin = el('div', 'msg active');
      fin.innerHTML = '<h4>☠ ORACLE · son mesaj</h4><div class="meta">anonim · şimdi · tek seferlik</div>' +
        '<p>Bizi buldun. Artık listedesin: yüzsüz poster, altında senin nickin. Bundan sonrası sonsuz sözleşmeler ve kendi efsanen.</p>' +
        '<p class="muted">contracts yazarak günlük işleri gör.</p>';
      body.appendChild(fin);
    }
  }
  RENDERERS.mail = renderMailMissions;
  RENDERERS['mail'] = renderMailMissions;

  /* ilk açılışta m01 kabul edilebilir */
  ms();
  window.MS = MS;
  window.msState = ms;
  window.acceptMission = acceptMission;
  window.reportMission = reportMission;
  window.MS_API = { list: MS, state: ms, progress, stepDone, report: reportMission, accept: acceptMission };
})();
