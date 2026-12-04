/* WYRM OS 4.0 — şehir verisi: bölgeler, şirketler, NPC'ler, rakipler, karanlık ağ */
'use strict';

(function () {
  const DISTRICTS = [
    { id: 'merkez', name: 'Merkez', x: 2, y: 0 },
    { id: 'liman', name: 'Liman', x: 0, y: 1 },
    { id: 'sanayi', name: 'Sanayi', x: 1, y: 1 },
    { id: 'kampus', name: 'Üniversite', x: 2, y: 1 },
    { id: 'banliyo', name: 'Banliyö', x: 0, y: 2 },
    { id: 'eskisehir', name: 'Eski Şehir', x: 2, y: 2 }
  ];

  const SECTORS = ['lojistik', 'finans', 'sağlık', 'kamu', 'teknoloji', 'enerji', 'medya', 'eğitim'];
  const CO_A = ['Ak', 'Kara', 'Mavi', 'Demir', 'Yıldız', 'Gümüş', 'Kızıl', 'Kuzey', 'Güney', 'Doğu', 'Batı', 'Orta', 'Yeni', 'Eski', 'Ulu'];
  const CO_B = ['tek', 'net', 'soft', 'line', 'port', 'bank', 'sağlık', 'enerji', 'medya', 'lojistik', 'group', 'holdings', 'sistem', 'veri', 'iletişim'];
  const F_NAMES = ['Deniz', 'Ece', 'Mert', 'Zeynep', 'Kerem', 'Selin', 'Arda', 'Derya', 'Can', 'İrem', 'Bora', 'Sude', 'Efe', 'Naz', 'Kaan', 'Elif', 'Ozan', 'Yaz', 'Umut', 'Aylin'];
  const L_NAMES = ['Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Aydın', 'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kurt', 'Öztürk', 'Erdem', 'Polat', 'Tekin', 'Acar', 'Güneş'];
  const ROLES = ['sysadmin', 'muhasebe', 'CEO', 'güvenlik', 'stajyer', 'gazeteci', 'avukat', 'teknik', 'depo', 'müşteri'];
  const INTERESTS = ['para', 'kargo', 'oyun', 'sağlık', 'haber', 'eğitim', 'kariyer'];

  const FACTIONS = [
    { id: 'sirket', name: 'Şirket Bloku', bonus: 'hisse geliri +%10' },
    { id: 'devlet', name: 'Devlet Dairesi', bonus: 'polis ısısı −%15' },
    { id: 'aktivist', name: 'Aktivist Kollektif', bonus: 'ifşa rep +%20' },
    { id: 'suç', name: 'Karanlık Sendika', bonus: 'kara borsa fiyat −%10' }
  ];

  const RIVAL_NAMES = ['hex', 'nyx', 'c0re', 'vanta', 'kira', 'r0ot', 'echo', 'sable', 'null', 'grit'];
  const RIVAL_FACTIONS = ['suç', 'aktivist', 'sirket', 'devlet', 'suç', 'aktivist', 'sirket', 'devlet', 'suç', 'aktivist'];
  const RIVAL_FILES = [
    { id: 'scanner', name: 'hex-scanner.tool', desc: 'tarama aracı', content: 'module: scan\nthreads: 64' },
    { id: 'proxy', name: 'nyx-proxy.bin', desc: 'proxy zinciri', content: 'chain: 4 hop\nexit: NL' },
    { id: 'miner', name: 'core-miner.py', desc: 'madenci', content: '# wrc miner v3' }
  ];

  const DARK_SITES = [
    { addr: 'pazar.onion', title: 'Karanlık Pazar', desc: 'exploit, kimlik, proxy; escrow zorunlu' },
    { addr: 'forum.onion', title: 'Gece Forumu', desc: 'NPC tartışmaları, iş ilanları' },
    { addr: 'sızıntı.onion', title: 'Sızıntı Platformu', desc: 'ifşa edilen dosyalar' },
    { addr: 'kirala.onion', title: 'Kiralık Düğüm', desc: 'saatlik proxy ve sunucu' },
    { addr: 'borsa.onion', title: 'Gölge Borsa', desc: 'hisse ve kripto arbitrajı' },
    { addr: 'kimlik.onion', title: 'Kimlik Atölyesi', desc: 'sahte kimlik ve belge' }
  ];

  const MARKET = [
    { id: 'exp1', name: 'SQLi paketi', price: 1200, desc: 'bir hedefte +%15 başarı' },
    { id: 'exp2', name: 'Proxy zinciri', price: 600, desc: 'risk −8' },
    { id: 'id1', name: 'Sahte kimlik', price: 2400, desc: 'polis ısısı −20' },
    { id: 'wl1', name: 'Sözlük 10M', price: 400, desc: 'hydra +%10' },
    { id: 'zero', name: '0-day parçası', price: 5000, desc: 'araştırmada +1 aşama' }
  ];

  const FORUM_SEED = [
    { id: 't1', title: 'Kırmızı Çağ geliyor mu?', author: 'vanta', body: 'Elektrik şebekesinde hareket var. Hazır olun.', replies: [{ who: 'kira', text: 'şehir karartması = kameralar off' }] },
    { id: 't2', title: 'Meridyen hissesi düştü', author: 'nyx', body: 'dünkü sızıntı sonrası %12 düştü. alan var mı?', replies: [] },
    { id: 't3', title: 'Yeni başlayanlar için rota', author: 'hex', body: 'önce portscope, sonra dirhunter; acele etme.', replies: [{ who: 'grit', text: 'katılıyorum, ısı yönetimi her şey' }] }
  ];

  function rng(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let x = t;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildCity(seed) {
    const r = rng(seed || 1337);
    const companies = [];
    for (let i = 0; i < 40; i++) {
      const sector = SECTORS[Math.floor(r() * SECTORS.length)];
      const district = DISTRICTS[Math.floor(r() * DISTRICTS.length)].id;
      const name = CO_A[Math.floor(r() * CO_A.length)] + CO_B[Math.floor(r() * CO_B.length)];
      companies.push({
        id: 'c' + (i + 1), name: name, sector: sector, district: district,
        security: 1 + Math.floor(r() * 5), patch: 0, stock: 80 + Math.floor(r() * 160),
        reputation: 40 + Math.floor(r() * 50), vulns: 1 + Math.floor(r() * 3),
        hacked: false, breachLog: []
      });
    }
    const npcs = [];
    for (let i = 0; i < 120; i++) {
      const c = companies[Math.floor(r() * companies.length)];
      npcs.push({
        id: 'n' + (i + 1),
        name: F_NAMES[Math.floor(r() * F_NAMES.length)] + ' ' + L_NAMES[Math.floor(r() * L_NAMES.length)],
        role: ROLES[Math.floor(r() * ROLES.length)],
        company: c.id,
        interest: INTERESTS[Math.floor(r() * INTERESTS.length)],
        trust: 30 + Math.floor(r() * 40),
        memory: []
      });
    }
    return { districts: DISTRICTS, companies: companies, npcs: npcs, day: 1, events: [], news: [], hacked: {} };
  }

  function buildRivals(seed) {
    const r = rng((seed || 1337) + 99);
    return RIVAL_NAMES.map((name, i) => ({
      id: name, name: name, ip: '10.66.0.' + (11 + i),
      host: name + '-node', sec: 1 + Math.floor(r() * 5),
      wallet: 800 + Math.floor(r() * 4200),
      faction: RIVAL_FACTIONS[i],
      aggression: 0.2 + r() * 0.7,
      caution: 0.2 + r() * 0.7,
      files: RIVAL_FILES.map(f => ({ ...f, id: name + '-' + f.id }))
    }));
  }

  window.WYRM_V4DATA = { DISTRICTS, SECTORS, FACTIONS, RIVAL_NAMES, DARK_SITES, MARKET, FORUM_SEED, buildCity, buildRivals, rng };
})();
