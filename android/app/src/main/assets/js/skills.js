/* WYRM OS — hacker yetenek ağacı (12 dal), komut kapıları, eğitim */
'use strict';

(function () {
  /* dil anahtarlarını garantiye al */
  try {
    I18N.tr['app.skills'] = 'Yetenekler';
    I18N.tr['app.skills.s'] = 'beceri ağacı';
    I18N.en['app.skills'] = 'Skills';
    I18N.en['app.skills.s'] = 'skill tree';
  } catch (e) {}

  const TREE = [
    {
      id: 'recon', name: 'Keşif & Bilgi', icon: '◎',
      nodes: [
        { id: 'recon.passive', name: 'Pasif Keşif', cost: 1, req: [], atk: 'WHOIS, DNS (A/MX/TXT), subdomain, SSL CT logları, Google dorking, Shodan, OSINT, GitHub sızıntısı, Wayback, e-posta header, metadata, iş ilanı analizi.', def: 'Bu verilerin çoğu herkese açıktır; savunma: metadata temizliği, sızıntı taraması, CT log izleme.' },
        { id: 'recon.active', name: 'Aktif Keşif', cost: 1, req: ['recon.passive'], atk: 'TCP/UDP port tarama, SYN/FIN/XMAS/NULL, banner grabbing, OS fingerprint, ping sweep, SNMP, SMB/NFS, LDAP, SMTP VRFY, vhost, API endpoint, WAF tespiti.', def: 'IDS/IPS bu taramaları görür; savunma: rate-limit, port knocking, honeypot, WAF imzaları.' },
        { id: 'recon.osint', name: 'İnsan & Kurum OSINT', cost: 2, req: ['recon.passive'], atk: 'Çalışan isimleri, e-posta formatı, sosyal medya, organizasyon şeması, tedarikçi ilişkileri.', def: 'Savunma: çalışan farkındalığı, e-posta formatı gizleme, yayınlanan dokümanları temizleme.' }
      ]
    },
    {
      id: 'vuln', name: 'Zafiyet Analizi', icon: '△',
      nodes: [
        { id: 'vuln.scan', name: 'Otomatik Tarama', cost: 1, req: ['recon.active'], atk: 'Nessus/OpenVAS/Nikto, CVE eşleştirme, CVSS skorlama, eski yazılım, açık yönetim panelleri, varsayılan kimlik denemesi.', def: 'Savunma: düzenli tarama, yama yönetimi, varsayılan parola değişimi.' },
        { id: 'vuln.manual', name: 'Manuel Analiz', cost: 2, req: ['vuln.scan'], atk: 'İş akışı hataları, race condition, IDOR, yetki matrisi, parametre pollution, request smuggling, cache poisoning.', def: 'Savunma: sunucu tarafı yetki kontrolü, idempotency, istek normalizasyonu.' }
      ]
    },
    {
      id: 'web', name: 'Web Saldırıları', icon: '⌘',
      nodes: [
        { id: 'web.injection', name: 'Enjeksiyon', cost: 2, req: ['recon.active'], atk: 'SQLi (union/blind/time), NoSQL, command injection, LDAP, XPath, SSTI, XXE, CRLF, header/log injection.', def: 'Savunma: parametreli sorgu, input doğrulama, WAF, en az yetki.' },
        { id: 'web.xss', name: 'XSS & İstemci', cost: 1, req: ['recon.active'], atk: 'Reflected/Stored/DOM XSS, filtre atlatma, CSRF, clickjacking, CORS, postMessage, prototype pollution.', def: 'Savunma: CSP, HttpOnly, SameSite, çıktı kaçışlama.' },
        { id: 'web.auth', name: 'Kimlik & Oturum', cost: 1, req: [], atk: 'Brute-force, credential stuffing, password spraying, session fixation/hijacking, JWT (none/weak/kid), OAuth, MFA bypass, reset poisoning, cookie tampering.', def: 'Savunma: MFA, rate-limit, oturum rotasyonu, güçlü JWT imzası.' },
        { id: 'web.files', name: 'Dosya & Erişim', cost: 2, req: ['web.injection'], atk: 'Upload bypass, path traversal, LFI/RFI, dosya okuma/yazma, deserialization, SSRF, open redirect.', def: 'Savunma: dosya türü doğrulama, chroot, URL allowlist.' },
        { id: 'web.api', name: 'API Güvenliği', cost: 2, req: ['web.auth'], atk: 'BOLA/BFLA, mass assignment, rate-limit bypass, GraphQL introspection/injection, key leakage, version bypass.', def: 'Savunma: nesne düzeyi yetki, şema doğrulama, sürüm politikası.' }
      ]
    },
    {
      id: 'net', name: 'Ağ Saldırıları', icon: '⌁',
      nodes: [
        { id: 'net.mitm', name: 'MITM & Zehirleme', cost: 2, req: ['recon.active'], atk: 'ARP/DNS spoofing, DHCP starvation, VLAN hopping, STP, LLMNR/NBT-NS, WPAD, IPv6 RA, BGP (sim).', def: 'Savunma: DAI, DHCP snooping, port security, DNSSEC, 802.1X.' },
        { id: 'net.smb', name: 'SMB & Kimlik Aktarımı', cost: 2, req: ['net.mitm'], atk: 'SMB relay, NTLM relay, pass-the-hash, pass-the-ticket, Kerberoasting, AS-REP, golden/silver ticket, DCSync.', def: 'Savunma: SMB imzalama, NTLM kapatma, tiered admin, KRBTGT rotasyonu.' }
      ]
    },
    {
      id: 'wifi', name: 'Kablosuz', icon: '◉',
      nodes: [
        { id: 'wifi.basics', name: 'Kablosuz Temeller', cost: 1, req: [], atk: 'WEP/WPA/WPA2 handshake yakalama, WPA3 downgrade, PMKID, evil twin, deauth, captive portal phishing.', def: 'Savunma: WPA3, PMF, 802.1X, rogue AP tespiti.' },
        { id: 'wifi.iot', name: 'IoT & Kısa Menzil', cost: 2, req: ['wifi.basics'], atk: 'Bluetooth/BLE, RFID/NFC klonlama (yetkili), Zigbee/IoT protokolleri.', def: 'Savunma: pairing sertleştirme, şifreli protokol, segmentasyon.' }
      ]
    },
    {
      id: 'priv', name: 'Yetki Yükseltme', icon: '↑',
      nodes: [
        { id: 'priv.linux', name: 'Linux', cost: 2, req: ['recon.active'], atk: 'SUID/SGID, sudo -l, cron, PATH, capabilities, kernel, /etc/passwd, NFS no_root_squash, Docker escape, LD_PRELOAD, PAM.', def: 'Savunma: en az yetki, dosya izinleri, sudo kısıtları, konteyner izolasyonu.' },
        { id: 'priv.windows', name: 'Windows', cost: 2, req: ['recon.active'], atk: 'Unquoted service path, zayıf servis izinleri, AlwaysInstallElevated, SeImpersonate, DLL hijack, registry, scheduled task, UAC bypass, LSASS/SAM dump.', def: 'Savunma: servis ACL, LAPS, Credential Guard, UAC ayarları.' }
      ]
    },
    {
      id: 'post', name: 'Sızma Sonrası', icon: '⤴',
      nodes: [
        { id: 'post.exfil', name: 'Sızdırma & Kalıcılık', cost: 1, req: [], atk: 'Kalıcılık, yanal hareket (PsExec/WMI/WinRM), pivot/tünel (SSH/SOCKS), DNS/ICMP/HTTPS exfil, kimlik toplama, keylog, ekran, log temizleme, C2.', def: 'Savunma: EDR, ağ segmentasyonu, log bütünlüğü, çıkış filtreleme.' },
        { id: 'post.anon', name: 'Anonimlik & İz', cost: 1, req: ['post.exfil'], atk: 'VPN zinciri, Tor, proxy rotasyonu, kimlik yakma, MO çeşitlendirme.', def: 'Savunma: trafik korelasyonu, zamanlama analizi.' }
      ]
    },
    {
      id: 'social', name: 'Sosyal Mühendislik', icon: '✉',
      nodes: [
        { id: 'social.phish', name: 'Phishing & Pretext', cost: 2, req: ['recon.osint'], atk: 'E-posta kampanyası, spear phishing, vishing, smishing, pretexting, USB drop, tailgating, watering hole, sahte giriş sayfası.', def: 'Savunma: farkındalık eğitimi, e-posta kimlik doğrulama (SPF/DKIM/DMARC), MFA.' }
      ]
    },
    {
      id: 'mal', name: 'Malware & RE', icon: '☣',
      nodes: [
        { id: 'mal.static', name: 'Statik/Dinamik Analiz', cost: 2, req: ['tools.programming'], atk: 'strings, PE header, hash, sandbox, debugger, packing/unpacking, obfuscation, shellcode.', def: 'Savunma: imza + davranış analizi, sandbox, YARA.' },
        { id: 'mal.exploit', name: 'Exploit & Fuzzing', cost: 3, req: ['mal.static'], atk: 'Exploit geliştirme, AFL/boofuzz, 0-day, rootkit, polymorphic.', def: 'Savunma: ASLR/DEP, CFG, yama hızı, bug bounty.' }
      ]
    },
    {
      id: 'cloud', name: 'Bulut & Konteyner', icon: '☁',
      nodes: [
        { id: 'cloud.aws', name: 'Bulut Kimliği', cost: 2, req: ['recon.active'], atk: 'IAM yanlış yapılandırma, public S3, metadata servisi (SSRF→cred), Azure AD yolları, GCP service account.', def: 'Savunma: least privilege, IMDSv2, bucket policy, PIM.' },
        { id: 'cloud.k8s', name: 'Kubernetes & Docker', cost: 2, req: ['cloud.aws'], atk: 'RBAC abuse, kubelet API, container escape, image scanning, secret yönetimi, serverless injection.', def: 'Savunma: RBAC sıkılaştırma, admission controller, imaj imzalama.' }
      ]
    },
    {
      id: 'blue', name: 'Adli Bilişim & Mavi Takım', icon: '◈',
      nodes: [
        { id: 'forensics.logs', name: 'Log & Olay Müdahale', cost: 1, req: [], atk: 'Log analizi, timeline, IOC, IR, threat hunting, honeypot, IDS/IPS kuralı, YARA/Sigma.', def: 'Bu dalın tamamı savunmadır: tespit, kapsam, kanıt zinciri.' },
        { id: 'forensics.rules', name: 'Kural Yazımı', cost: 2, req: ['forensics.logs'], atk: 'Sigma/YARA kuralı, SIEM korelasyonu, alarm eşiği.', def: 'Yanlış pozitif yönetimi, MITRE ATT&CK eşlemesi.' }
      ]
    },
    {
      id: 'tools', name: 'Araç & Programlama', icon: '⚒',
      nodes: [
        { id: 'tools.programming', name: 'Programlama', cost: 1, req: [], atk: 'Python, Bash/PowerShell, JavaScript, C/C++, Assembly, SQL, Go/Rust.', def: 'Savunma: kod incelemesi, güvenli geliştirme.' },
        { id: 'tools.cracking', name: 'Kırma Araçları', cost: 1, req: [], atk: 'Hydra, John, Hashcat, wordlist, kural seti, mask saldırısı.', def: 'Savunma: uzun parola, Argon2, rate-limit, MFA.' },
        { id: 'tools.frameworks', name: 'Çerçeveler', cost: 2, req: ['tools.programming'], atk: 'Nmap, Burp, Metasploit, Wireshark, tcpdump, SQLmap, Nikto, Gobuster, Mimikatz, Responder, Impacket, Ghidra, IDA, x64dbg, Aircrack, Bettercap, Docker/K8s CLI.', def: 'Savunma: araç imzalarını tanıma, EDR tespiti.' }
      ]
    }
  ];


  const QUIZ = {
    recon: { q: 'E-posta sunucusunu gösteren DNS kaydı hangisi?', o: ['A', 'MX', 'CNAME', 'TXT'], a: 1 },
    vuln: { q: 'CVSS neyi ölçer?', o: ['Trafik hızı', 'Zafiyet ciddiyeti', 'Şifre uzunluğu', 'Port sayısı'], a: 1 },
    web: { q: 'SQL enjeksiyonuna karşı en etkili savunma?', o: ['WAF', 'Parametreli sorgu', 'Uzun parola', 'CAPTCHA'], a: 1 },
    net: { q: 'SMB relay saldırısını en iyi engelleyen?', o: ['SMB imzalama', 'DNS', 'DHCP', 'NAT'], a: 0 },
    wifi: { q: 'WPA3 downgrade saldırısını engelleyen?', o: ['WEP', 'PMF', 'SSID gizleme', 'MAC filtresi'], a: 1 },
    priv: { q: 'Linux SUID biti ne yapar?', o: ['Dosyayı gizler', 'Sahibinin yetkisiyle çalıştırır', 'Şifreler', 'Ağ açar'], a: 1 },
    post: { q: 'Log temizlemenin riski?', o: ['Hiç yok', 'Bütünlük izi bırakır', 'Yavaşlatır', 'IP değiştirir'], a: 1 },
    social: { q: "Phishing'e karşı en iyi savunma?", o: ['MFA + farkındalık', 'Daha uzun şifre', 'Antivirüs', 'VPN'], a: 0 },
    mal: { q: 'ASLR neyi engeller?', o: ['Ağ taraması', 'Sabit adresli exploit', 'Hash kırma', 'Log yazma'], a: 1 },
    cloud: { q: 'SSRF ile bulut kimliği en çok nereden çalınır?', o: ['S3', 'Metadata servisi', 'DNS', 'IAM konsolu'], a: 1 },
    blue: { q: 'Sigma kuralı ne için yazılır?', o: ['Log tespiti', 'Exploit', 'Şifre kırma', 'Port tarama'], a: 0 },
    tools: { q: 'Hashcat ne yapar?', o: ['Port tarar', 'Hash kırar', 'Paket dinler', 'Web tarar'], a: 1 }
  };

  const QUIZ2 = {
    recon: { q: 'Shodan neyi arar?', o: ['Açık cihazları', 'Şifreleri', 'Logları', 'E-postaları'], a: 0 },
    vuln: { q: 'Nikto neyi tarar?', o: ['Web sunucu zafiyetleri', 'Wi-Fi', 'SMB', 'DNS'], a: 0 },
    web: { q: 'XSS e karşı hangi başlık?', o: ['CSP', 'ETag', 'CORS', 'Referer'], a: 0 },
    net: { q: 'Kerberoasting neyi hedefler?', o: ['Servis hesapları', 'Router', 'DNS', 'Wi-Fi'], a: 0 },
    wifi: { q: 'Evil twin nedir?', o: ['Sahte erişim noktası', 'Güçlü şifre', 'VPN', 'Firewall'], a: 0 },
    priv: { q: 'sudo -l ne gösterir?', o: ['Kullanılabilir sudo komutları', 'Açık portlar', 'Disk', 'Kullanıcılar'], a: 0 },
    post: { q: 'Pivot ne için kullanılır?', o: ['İç ağa geçiş', 'Şifre kırma', 'Log silme', 'Ekran görüntüsü'], a: 0 },
    social: { q: 'DMARC ne yapar?', o: ['E-posta kimlik doğrulama', 'Şifreleme', 'Yedekleme', 'Port tarama'], a: 0 },
    mal: { q: 'YARA ne için kullanılır?', o: ['İmza/tespit', 'Ağ tarama', 'Şifre kırma', 'Web tarama'], a: 0 },
    cloud: { q: 'IMDSv2 neyi engeller?', o: ['SSRF ile metadata erişimi', 'S3 erişimi', 'IAM', 'DNS'], a: 0 },
    blue: { q: 'SIEM ne yapar?', o: ['Log korelasyonu', 'Exploit', 'Hash kırma', 'Port tarama'], a: 0 },
    tools: { q: 'Gobuster ne yapar?', o: ['Dizin brute force', 'Hash kırma', 'Paket dinleme', 'Şifreleme'], a: 0 }
  };

  const START = ['recon.passive', 'recon.active', 'tools.programming', 'tools.cracking', 'web.auth', 'post.exfil', 'forensics.logs'];

  function sk() {
    if (!S.skills) {
      S.skills = { points: 3, unlocked: {}, quiz: {}, quiz2: {} };
      S.skills.quiz = S.skills.quiz || {};
      S.skills.quiz2 = S.skills.quiz2 || {};
      START.forEach(id => { S.skills.unlocked[id] = Date.now(); });
      save();
    }
    return S.skills;
  }
  function has(id) { return !!sk().unlocked[id]; }
  function node(id) {
    for (const b of TREE) for (const n of b.nodes) if (n.id === id) return n;
    return null;
  }
  function canUnlock(id) {
    const n = node(id);
    if (!n) return 'yok';
    if (has(id)) return 'zaten açık';
    if (sk().points < n.cost) return 'puan yetersiz (' + n.cost + ')';
    for (const r of n.req) if (!has(r)) return 'önce: ' + (node(r) ? node(r).name : r);
    return null;
  }
  function unlock(id) {
    const err = canUnlock(id);
    if (err) return err;
    const n = node(id);
    sk().points -= n.cost;
    sk().unlocked[id] = Date.now();
    save();
    toast('beceri açıldı: ' + n.name + ' (−' + n.cost + ' puan)');
    return null;
  }

  /* komut kapıları */
  const GATE = {
    portscope: 'recon.active',
    finger: 'recon.active',
    subscan: 'recon.passive',
    dirhunter: 'recon.active',
    hydra: 'web.auth',
    sqlmap: 'web.injection',
    smb: 'net.smb',
    snmpwalk: 'recon.active',
    wifi: 'wifi.basics',
    vpn: 'post.anon',
    kube: 'cloud.k8s',
    exfil: 'post.exfil',
    logwipe: 'post.exfil',
    security: 'forensics.logs'
  };

  window.SKILL_GATE = GATE;
  window.hasSkill = has;
  window.skillNode = node;

  /* terminal kapısı: hacking.js dağıtıcısından çağrılır */
  window.skillGate = function (cmd, print) {
    const need = GATE[cmd];
    if (!need || has(need)) return true;
    const n = node(need);
    print('[!] bu komut için beceri gerekli: ' + (n ? n.name : need), 'err');
    print('    açmak için: skills uygulaması → ' + (n ? n.name : need) + ' (' + (n ? n.cost : 1) + ' puan)', 'dim');
    return false;
  };

  /* görev ödülü: beceri puanı */
  window.onMissionComplete = function (m) {
    const add = m.tier >= 3 ? 2 : 1;
    sk().points += add;
    save();
    toast('+' + add + ' beceri puanı');
  };

  /* ---------------- skill app ---------------- */
  function renderSkills(body) {
    body.innerHTML = '';
    const wrap = el('div', 'sk');
    const head = el('div', 'sk-head');
    head.innerHTML = '<div><b>YETENEK AĞACI</b> <span class="muted">· 12 dal · saldırı + savunma</span></div>' +
      '<div class="sk-points">⚡ ' + sk().points + ' puan</div>';
    const main = el('div', 'sk-main');
    const detail = el('div', 'sk-detail');
    wrap.append(head, main, detail);
    body.appendChild(wrap);

    const showDetail = (n) => {
      detail.innerHTML = '<div class="sk-dt">' + n.name + '</div>' +
        '<div class="sk-cost">' + n.cost + ' puan · ' + (n.req.length ? 'önce: ' + n.req.map(r => node(r) ? node(r).name : r).join(', ') : 'ön koşul yok') + '</div>' +
        '<div class="sk-sec"><b>SALDIRI</b><p>' + n.atk + '</p></div>' +
        '<div class="sk-sec"><b>SAVUNMA</b><p>' + n.def + '</p></div>' +
        (has(n.id) ? '<div class="sk-owned">✔ açık</div>' : '<button class="sk-buy" data-node="' + n.id + '">AÇ (' + n.cost + ' puan)</button>');
      const b = detail.querySelector('.sk-buy');
      if (b) b.addEventListener('click', () => {
        const err = unlock(n.id);
        if (err) toast(err); else { renderSkills(body); }
      });
    };

    const openQuiz = (branch) => {
      const first = QUIZ[branch.id];
      const second = QUIZ2[branch.id];
      const q = !sk().quiz[branch.id] ? first : (!sk().quiz2[branch.id] ? second : null);
      if (!q) { detail.innerHTML = '<div class="sk-sec"><b>SINAV</b><p>bu dalın iki sınavı da tamamlandı.</p></div>'; return; }
      const round = sk().quiz[branch.id] ? 2 : 1;
      const done = false;
      const ov = el('div', 'sk-quiz');
      ov.innerHTML = '<div class="sk-q-h">' + branch.name + ' · SINAV' + (done ? ' (tamamlandı)' : '') + '</div>' +
        '<div class="sk-q-q">' + q.q + '</div>' +
        q.o.map((o, i) => '<button class="sk-q-o" data-i="' + i + '">' + o + '</button>').join('') +
        '<div class="sk-q-r"></div>';
      detail.innerHTML = '';
      detail.appendChild(ov);
      ov.querySelectorAll('.sk-q-o').forEach(btn => btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.i, 10);
        const res = ov.querySelector('.sk-q-r');
        if (i === q.a) {
          if (round === 1 && !sk().quiz[branch.id]) { sk().quiz[branch.id] = true; sk().points += 1; save(); }
          if (round === 2 && !sk().quiz2[branch.id]) { sk().quiz2[branch.id] = true; sk().points += 1; save(); }
          const pe = document.querySelector('.sk-points');
          if (pe) pe.textContent = '⚡ ' + sk().points + ' puan';
          res.textContent = '✔ doğru · +1 beceri puanı';
          res.className = 'sk-q-r ok';
        } else {
          res.textContent = '✘ yanlış · tekrar dene';
          res.className = 'sk-q-r bad';
        }
      }));
    };

    TREE.forEach(branch => {
      const col = el('div', 'sk-branch');
      const bh = el('div', 'sk-bh', '<span>' + branch.icon + '</span>' + branch.name);
      const qb = el('button', 'sk-quizbtn', 'SINAV');
      qb.addEventListener('click', () => openQuiz(branch));
      bh.appendChild(qb);
      col.appendChild(bh);
      branch.nodes.forEach(n => {
        const state = has(n.id) ? 'on' : (canUnlock(n.id) === null ? 'ready' : 'locked');
        const b = el('button', 'sk-node ' + state, '<b>' + n.name + '</b><span>' + n.cost + ' puan</span>');
        b.addEventListener('click', () => showDetail(n));
        col.appendChild(b);
      });
      main.appendChild(col);
    });
    const first = TREE[0].nodes[0];
    showDetail(first);
  }

  if (!APPS.find(a => a.id === 'skills')) {
    APPS.splice(3, 0, { id: 'skills', icon: '✦', name: 'app.skills', sub: 'app.skills.s', w: 1040, h: 640 });
    RENDERERS.skills = renderSkills;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  /* ---------------- terminal komutları ---------------- */
  const EXT = window.EXT || (window.EXT = {});
  EXT.skills = ctx => {
    const s = sk();
    ctx.print('BECERİ AĞACI · ⚡' + s.points + ' puan · açık: ' + Object.keys(s.unlocked).length + '/' + TREE.reduce((a, b) => a + b.nodes.length, 0));
    TREE.forEach(b => {
      ctx.print('');
      ctx.print('  ' + b.icon + ' ' + b.name);
      b.nodes.forEach(n => {
        const on = has(n.id);
        ctx.print('    ' + (on ? '[x]' : canUnlock(n.id) === null ? '[ ]' : '[·]') + ' ' + n.name.padEnd(22) +
          n.cost + 'p' + (on ? '' : (canUnlock(n.id) ? '  (' + canUnlock(n.id) + ')' : '  açılabilir')));
      });
    });
    ctx.print('');
    ctx.print('  açmak için: skill open <id>   ·  ayrıntı: skill info <id>', 'dim');
  };
  EXT.skill = ctx => {
    const sub = ctx.a0 || 'list';
    if (sub === 'open') {
      const err = unlock(ctx.a1 || '');
      if (err) ctx.print('[!] ' + err, 'err');
      else ctx.print('[+] açıldı: ' + node(ctx.a1).name, 'ok');
      return;
    }
    if (sub === 'info') {
      const n = node(ctx.a1 || '');
      if (!n) { ctx.print('bilinmeyen beceri: ' + ctx.a1, 'err'); return; }
      ctx.print(n.name + ' · ' + n.cost + ' puan · ' + (has(n.id) ? 'AÇIK' : 'kapalı'));
      ctx.print('SALDIRI: ' + n.atk);
      ctx.print('SAVUNMA: ' + n.def);
      return;
    }
    return EXT.skills(ctx);
  };

  sk();
  window.WYRM_SKILLS = { TREE, has, unlock, canUnlock, sk };
})();
