/* WYRM OS — derin hacking katmanı: ağ modeli, exploit zinciri, wiki, easter egg */
'use strict';

/* ============================================================ Guy Fawkes */
const FAWKES = [
  '        ____________',
  '      .\'          \'.',
  '     /   .-\'\'\'\'-.   \\',
  '    |   /  o  o  \\   |',
  '    |  |    __    |  |',
  '    |   \\  \'--\'  /   |',
  '     \\   \'-....-\'   /',
  '      \'.          .\'',
  '        \'-.__.-\'',
  '          |    |',
  '         /      \\'
].join('\n');

/* ============================================================ ağ modeli */
const NET = {
  '10.0.4.1': {
    host: 'ev-router', os: 'OpenWrt 23.05', net: 'ev', risk: 0,
    ports: [{ n: 22, svc: 'ssh', ver: 'Dropbear 2022.83' }, { n: 80, svc: 'http', ver: 'LuCI' }, { n: 443, svc: 'https', ver: 'LuCI' }],
    creds: [{ u: 'root', p: 'admin' }],
    files: { '/etc/config/wireless': 'config wifi-iface\n\toption ssid \'EV-WYRM\'\n\toption encryption \'psk2\'\n\toption key \'********\'' }
  },
  '10.0.4.23': {
    host: 'operator-pc', os: 'WyrmOS 2.4', net: 'ev', risk: 0, self: true,
    ports: [{ n: 22, svc: 'ssh', ver: 'OpenSSH 9.6' }, { n: 8080, svc: 'http', ver: 'wyrm-shell' }]
  },
  '10.20.4.11': {
    host: 'coretek-router', os: 'RouterOS 7.11', net: 'coretek', risk: 12,
    ports: [
      { n: 22, svc: 'ssh', ver: 'Dropbear 2022.83' },
      { n: 80, svc: 'http', ver: 'lighttpd 1.4.59' },
      { n: 8080, svc: 'http-alt', ver: 'admin panel', vuln: 'default-cred' }
    ],
    creds: [{ u: 'admin', p: 'c0rek!2026' }],
    files: { '/etc/firmware.notes': 'default admin password: c0rek!2026\nDO NOT CHANGE' }
  },
  '10.20.4.23': {
    host: 'coretek-web', os: 'Debian 11', net: 'coretek', risk: 22,
    ports: [
      { n: 22, svc: 'ssh', ver: 'OpenSSH 8.4' },
      { n: 80, svc: 'http', ver: 'nginx 1.18' },
      { n: 443, svc: 'https', ver: 'nginx 1.18' },
      { n: 3306, svc: 'mysql', ver: 'MySQL 8.0.32', vuln: 'weak-auth' }
    ],
    webPaths: ['/', '/backup', '/admin', '/robots.txt'],
    creds: [{ u: 'admin', p: 'password' }],
    files: {
      '/var/www/html/index.html': '<h1>Coretek Lojistik</h1>',
      '/var/www/backup/users.db': 'admin:5f4dcc3b5aa765d61d8327deb882cf99\nkurye:e10adc3949ba59abbe56e057f20f883e',
      '/home/archive/leak.txt': 'MÜŞTERİ SIZINTISI\n42 kayıt\ncoretek / 2026',
      '/var/log/auth.log': 'sshd[812]: Failed password for admin from 10.0.4.23\nsshd[812]: Accepted password for admin from 10.0.4.23'
    }
  },
  '10.20.4.50': {
    host: 'coretek-db', os: 'Ubuntu 22.04', net: 'coretek', risk: 30,
    ports: [{ n: 22, svc: 'ssh', ver: 'OpenSSH 8.9' }, { n: 3306, svc: 'mysql', ver: 'MySQL 8.0.35', vuln: 'weak-auth' }],
    files: { '/var/lib/mysql/dump.sql': 'CREATE TABLE customers (...);\nINSERT INTO customers VALUES (...);' }
  },
  '172.16.5.10': {
    host: 'hilton-ap', os: 'AirOS 8.7', net: 'otel', risk: 8, honeypot: false,
    ports: [{ n: 80, svc: 'http', ver: 'AirOS' }, { n: 443, svc: 'https', ver: 'AirOS' }],
    creds: [{ u: 'ubnt', p: 'ubnt' }]
  },
  '10.13.37.1': {
    host: '???', os: 'unknown', net: 'void', risk: 60, hidden: true, matrix: true,
    ports: [{ n: 1337, svc: 'http', ver: 'custom', vuln: 'backdoor' }],
    files: {
      '/root/whitepaper.txt': 'THE MATRIX HAS YOU\nfollow the white rabbit.\nthe door is open: 10.13.37.1:1337\n\nwake up.'
    }
  }
};
const NETWORKS = {
  ev: ['10.0.4.1', '10.0.4.23'],
  coretek: ['10.20.4.11', '10.20.4.23', '10.20.4.50'],
  otel: ['172.16.5.10'],
  void: ['10.13.37.1']
};

/* ============================================================ dosya sistemi */
function fsLeaf(text) { return { type: 'file', text }; }
const FSX = {
  '/': { type: 'dir', children: {
    'etc': { type: 'dir', children: {
      'hosts': fsLeaf('127.0.0.1 localhost\n10.0.4.23 operator-pc\n10.20.4.11 coretek-router'),
      'passwd': fsLeaf('root:x:0:0:root:/root:/bin/bash\noperator:x:1000:1000::/home/operator:/bin/zsh'),
      'resolv.conf': fsLeaf('nameserver 10.0.4.1'),
      'os-release': fsLeaf('NAME="WyrmOS"\nVERSION="2.4 (Kırmızı Çağ)"\nID=wyrm')
    } },
    'var': { type: 'dir', children: {
      'log': { type: 'dir', children: {
        'auth.log': fsLeaf('sshd[812]: Connection from 10.20.4.23\nsu[901]: FAILED su for root by operator'),
        'syslog': fsLeaf('wyrm-shell[990]: session opened\nwyrm-ai[1024]: advisor ready')
      } }
    } },
    'home': { type: 'dir', children: {
      'operator': { type: 'dir', children: {
        'readme.txt': fsLeaf('WYRM OS 2.4\n1) playbook/ oku\n2) wiki/ oku\n3) netdiscover → portscope → dirhunter → ssh\n4) iz bırakma'),
        'playbook': { type: 'dir', children: {} },
        'targets': { type: 'dir', children: {
          'coretek.txt': fsLeaf('coretek-router 10.20.4.11\ncoretek-web 10.20.4.23\ncoretek-db 10.20.4.50'),
          '10.20.4.11.txt': fsLeaf('Router admin\nhttp://10.20.4.11\nadmin / c0rek!2026')
        } },
        'loot': { type: 'dir', children: {} },
        'notes': { type: 'dir', children: {
          'gorev-01.md': fsLeaf('# Görev 01\nhedef: 10.20.4.11\nistenen: port listesi')
        } }
      } }
    } },
    'opt': { type: 'dir', children: {
      'tools': { type: 'dir', children: {
        'README': fsLeaf('portscope finger netdiscover dirhunter subscan hashmate ssh privcheck exfil logwipe')
      } }
    } },
    'root': { type: 'dir', children: {} }
  } }
};

const FSROOT = FSX['/'];

/* ============================================================ wiki */
const WIKI = [
  { id: 'baslangic', cat: 'Başlangıç', title: 'Yeni başlayanlar', body: '<h3>Yeni başlayanlar</h3><p>WYRM OS çevrimdışı bir pentest simülasyonudur. Gerçek ağ yoktur; hedefler oyunun kendi modelinde üretilir.</p><p>Sıra: <code>netdiscover</code> → <code>portscope &lt;ip&gt;</code> → <code>finger &lt;ip&gt;</code> → <code>dirhunter &lt;ip&gt;</code> → <code>hashmate</code> → <code>ssh</code> → <code>privcheck</code> → <code>exfil</code> → <code>logwipe</code>.</p>' },
  { id: 'terminal', cat: 'Başlangıç', title: 'Terminal komutları', body: '<h3>Terminal</h3><p>50+ komut: <code>ls, cd, cat, grep, ps, top, free, df, ifconfig, ping, traceroute, whois, curl, netdiscover, portscope, finger, dirhunter, subscan, hashmate, wordlist, ssh, privcheck, exfil, logwipe, jobs, matrix</code>.</p><p>Boru desteği: <code>cat /var/log/auth.log | grep Failed</code></p>' },
  { id: 'netdiscover', cat: 'Ağ', title: 'Ağ keşfi', body: '<h3>Ağ keşfi</h3><p><code>netdiscover</code> bağlı olduğun ağdaki hostları listeler. Yeni ağa geçince tekrar çalıştır.</p><p>Ağ değiştirmek izini değiştirir; aynı ağda kalmak riski artırır.</p>' },
  { id: 'portscope', cat: 'Ağ', title: 'Port tarama', body: '<h3>PortScope</h3><p><code>portscope 10.20.4.11</code> açık TCP portlarını ve servis sürümlerini gösterir.</p><p>Port 8080 admin paneli gibi görünüyorsa <code>curl http://10.20.4.11:8080</code> dene.</p>' },
  { id: 'finger', cat: 'Ağ', title: 'Servis parmak izi', body: '<h3>FingerPrint</h3><p><code>finger 10.20.4.23</code> servis sürümlerinden zafiyet çıkarır: eski OpenSSH, zayıf MySQL, varsayılan parola.</p>' },
  { id: 'dirhunter', cat: 'Web', title: 'Dizin keşfi', body: '<h3>DirHunter</h3><p><code>dirhunter 10.20.4.23</code> gizli yolları bulur: <code>/backup</code>, <code>/admin</code>, <code>/robots.txt</code>.</p><p>Bulunan yol <code>curl</code> ile okunur.</p>' },
  { id: 'hashmate', cat: 'Kripto', title: 'Hash kırma', body: '<h3>HashMate</h3><p><code>hashmate 5f4dcc3b5aa765d61d8327deb882cf99</code> zayıf MD5 hash\'lerini sözlükle kırar.</p><p>Sonuç: <code>admin:password</code>.</p>' },
  { id: 'ssh', cat: 'Erişim', title: 'SSH oturumu', body: '<h3>SSH</h3><p><code>ssh admin@10.20.4.23</code> parola sorar. Kırılan parolayı kullan.</p><p>Oturum içinde <code>ls, cat, privcheck, sudo -i, exfil, exit</code> çalışır.</p>' },
  { id: 'privcheck', cat: 'Erişim', title: 'Yetki yükseltme', body: '<h3>PrivCheck</h3><p>Yanlış yapılandırılmış sudo kuralı, SUID dosyası veya cron işi arar. Bulursa <code>sudo -i</code> ile root olursun.</p>' },
  { id: 'exfil', cat: 'Görev', title: 'Veri sızdırma', body: '<h3>Exfil</h3><p><code>exfil /home/archive/leak.txt</code> dosyayı senin <code>loot/</code> dizinine kopyalar ve görev sayacını artırır.</p><p>Sonra <code>logwipe</code> ile izleri sil.</p>' },
  { id: 'logwipe', cat: 'Görev', title: 'İz temizleme', body: '<h3>LogWipe</h3><p><code>logwipe</code> riski 15 puan düşürür. Yakalanmadan önce kullan.</p>' },
  { id: 'gorev1', cat: 'Görevler', title: 'Görev 01 çözümü', body: '<h3>Görev 01 · İlk Kapı</h3><ol><li><code>portscope 10.20.4.11</code></li><li><code>curl http://10.20.4.11:8080</code></li><li><code>ssh admin@10.20.4.11</code> (parola: c0rek!2026)</li><li><code>logwipe</code></li></ol><p class="muted">spoiler: bu sayfa topluluk tarafından yazıldı.</p>' },
  { id: 'gorev2', cat: 'Görevler', title: 'Görev 02 çözümü', body: '<h3>Görev 02 · Sızıntı</h3><ol><li><code>dirhunter 10.20.4.23</code> → /backup</li><li><code>curl http://10.20.4.23/backup/users.db</code></li><li><code>hashmate 5f4dcc3b5aa765d61d8327deb882cf99</code></li><li><code>ssh admin@10.20.4.23</code></li><li><code>cat /home/archive/leak.txt</code></li><li><code>exfil /home/archive/leak.txt</code></li><li><code>logwipe</code></li></ol>' },
  { id: 'matrix', cat: 'Sırlar', title: 'Beyaz tavşan', body: '<h3>?</h3><p>Bazı kapılar port taramasında görünmez. <code>10.13.37.1</code> adresini dene. 1337 numaralı port.</p><p><code>matrix</code> yaz.</p>' },
  { id: 'wifi', cat: 'Ağ', title: 'Wi-Fi notları', body: '<h3>Wi-Fi</h3><p>Her ağın güvenlik seviyesi ve sinyali farklı. Açık ağ hızlıdır ama izlenir; WPA3 güvenlidir ama yavaştır.</p><p>Ağ değiştirmek riski düşürür, işi keser.</p>' },
  { id: 'araclar', cat: 'Araçlar', title: '50 araç', body: '<h3>Araçlar</h3><p>Keşif, ağ, kimlik, web, kablosuz, sistem, kripto, adli. Seviye ile açılır, kalıcıdır.</p><p>Bu sürümde çalışanlar: PortScope, FingerPrint, SubScan, DirHunter, HashMate, ShellLink, PrivCheck, Exfil, LogWipe, NetDiscover.</p>' },
  { id: 'sozluk', cat: 'Başlangıç', title: 'Sözlük', body: '<h3>Sözlük</h3><p><b>Port:</b> servis kapısı · <b>Hash:</b> tek yönlü özet · <b>Shell:</b> uzak kabuk · <b>Privesc:</b> yetki yükseltme · <b>Exfil:</b> veri çıkarma · <b>Trace:</b> iz sürme · <b>MO:</b> tekrarlanan yöntem.</p>' }
];

/* ============================================================ görev zinciri */
const HACK_MISSIONS = [
  { id: 'h1', title: 'İlk Kapı', reward: { money: 250, rep: 120 }, done: false, desc: '10.20.4.11 portlarını çıkar' },
  { id: 'h2', title: 'Sızıntı', reward: { money: 900, rep: 300 }, done: false, desc: '10.20.4.23 /backup → hash → ssh → leak.txt' },
  { id: 'h3', title: 'Beyaz Tavşan', reward: { money: 2500, rep: 900 }, done: false, desc: '10.13.37.1:1337 gizli servisi bul' }
];
function hackState() {
  if (!S.hack) S.hack = { disc: {}, paths: {}, cracked: {}, shells: {}, loot: [], missions: {}, flags: {} };
  return S.hack;
}
function missionDone(id, reward) {
  const H = hackState();
  if (H.missions[id]) return;
  H.missions[id] = true;
  S.money += reward.money; S.rep += reward.rep; S.missions++;
  save(); renderStatus();
  toast('GÖREV TAMAM: ' + id.toUpperCase() + ' · ₿' + reward.money + ' · +' + reward.rep + ' rep');
}
function checkMissions() {
  const H = hackState();
  if (window.EXT_CHECK) { try { window.EXT_CHECK(); } catch (e) {} }
  if (H.disc['10.20.4.11'] && H.disc['10.20.4.11'].includes(8080)) missionDone('h1', { money: 250, rep: 120 });
  if (H.loot && H.loot.some(l => l.includes('leak.txt'))) missionDone('h2', { money: 900, rep: 300 });
  if (H.disc['10.13.37.1']) missionDone('h3', { money: 2500, rep: 900 });
}

/* ============================================================ yardımcılar */
function hostOf(ip) { return NET[ip] || null; }
function currentNet() {
  const H = hackState();
  return (S.net && S.net.wifi && NETWORKS[S.net.wifi]) ? S.net.wifi : 'coretek';
}
function revealPorts(ip) {
  const h = hostOf(ip); if (!h) return null;
  const H = hackState();
  H.disc[ip] = h.ports.map(p => p.n);
  save(); checkMissions();
  return h.ports;
}
function fsResolve(root, path) {
  const parts = path.replace(/^\/+/, '').split('/').filter(Boolean);
  let node = root;
  for (const p of parts) {
    if (!node || node.type !== 'dir') return null;
    node = (node.children || {})[p];
  }
  return node || null;
}

function neofetchBlock() {
  const hs = hwSummary();
  const art = FAWKES.split('\n');
  const info = [
    S.nick + '@wyrm',
    '---------------',
    'OS: WyrmOS 2.4 "Kırmızı Çağ"',
    'Kernel: 6.8.0-wyrm',
    'Uptime: ' + (S.created ? Math.max(0, Math.floor((Date.now() - S.created) / 60000)) + ' dk' : '0 dk'),
    'Shell: zsh-sim',
    'CPU: ' + hs.cpuName + ' (' + hs.cpuCores + 'C/' + hs.cpuThreads + 'T @ ' + hs.cpuGhz + 'GHz)',
    'GPU: ' + hs.gpuName,
    'RAM: ' + hs.ramGb + 'GB ' + hs.ramType + '-' + hs.ramSpeed + ' / ' + hs.ramMax + 'GB',
    'Disk: ' + hs.ssdGb + 'GB NVMe',
    'NIC: ' + hs.nicName,
    'Rep: ' + S.rep + '   ₿ ' + S.money + '   sv ' + S.level,
    'Tools: ' + TOOLS.length + ' · jobs ' + JOBS.filter(j => j.status === 'running').length
  ];
  const pad = Math.max(...art.map(l => l.length)) + 4;
  const rows = Math.max(art.length, info.length);
  const lines = [];
  for (let i = 0; i < rows; i++) {
    const a = (art[i] || '').padEnd(pad, ' ');
    const b = info[i] || '';
    lines.push(a + b);
  }
  return lines.join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

/* ============================================================ terminal v3 */
function renderTerminal3(body) {
  body.innerHTML = '';
  const term = el('div', 'term');
  let out = el('div', 'term-out');
  const line = el('div', 'term-line');
  const ps1 = el('span', 'ps1', '');
  const inp = el('input');
  inp.autocomplete = 'off'; inp.spellcheck = false;
  line.append(ps1, inp);
  term.append(out, line);
  body.appendChild(term);

  let sess = { user: S.nick, host: 'wyrm', cwd: '/home/operator', root: FSX, sudo: false, remote: null };
  const prompt = () => {
    const p = sess.host === 'wyrm' ? sess.cwd.replace('/home/operator', '~') : sess.cwd;
    ps1.textContent = (sess.sudo ? 'root' : sess.user) + '@' + sess.host + ':' + p + (sess.sudo ? ' #' : '$');
    ps1.style.color = sess.sudo ? '#ff5d5d' : '';
  };
  const print = (html, cls) => { const d = el('div', cls || '', html); out.appendChild(d); out.scrollTop = out.scrollHeight; };
  const pr = t => print(String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'));

  print('<span class="ok">' + neofetchBlock() + '</span>');
  print('');
  print('<span class="dim">komutlar: </span><span class="cmd">help</span><span class="dim">  ·  wiki: </span><span class="cmd">wiki</span>');
  print('');
  prompt();

  const tabBar = el('div', 'term-tabs');
  term.prepend(tabBar);
  const tabState = [{ html: out.innerHTML, state: Object.assign({}, sess), hist: [], hi: -1 }];
  let activeTab = 0;
  const saveTab = () => {
    const t = tabState[activeTab];
    t.html = out.innerHTML; t.state = Object.assign({}, sess);
    t.hist = hist.slice(); t.hi = hi;
  };
  const loadTab = i => {
    activeTab = i;
    const t = tabState[i];
    out.innerHTML = t.html;
    Object.assign(sess, t.state);
    hist = t.hist.slice(); hi = t.hi; prompt();
  };
  const drawTabs = () => {
    tabBar.innerHTML = '';
    tabState.forEach((t, i) => {
      const b = el('button', 'term-tab' + (i === activeTab ? ' on' : ''), String(i + 1));
      b.addEventListener('click', () => { saveTab(); loadTab(i); drawTabs(); });
      tabBar.appendChild(b);
    });
    const add = el('button', 'term-tab add', '+');
    add.addEventListener('click', () => {
      saveTab();
      tabState.push({ html: '', state: { user: S.nick, host: 'wyrm', cwd: '/home/operator', root: FSX, sudo: false, remote: null }, hist: [], hi: -1 });
      loadTab(tabState.length - 1); drawTabs();
      print('<span class="dim">yeni terminal · help yaz</span>');
    });
    tabBar.appendChild(add);
  };
  drawTabs();

  let hist = []; let hi = -1;

  const remoteLs = () => {
    const h = hostOf(sess.remote);
    if (!h || !h.files) return [];
    return Object.keys(h.files);
  };
  const run = raw => {
    const cmdline = raw.trim();
    print('<span class="cmd">' + ps1.textContent + ' ' + cmdline.replace(/</g, '&lt;') + '</span>');
    if (!cmdline) return;
    hist.push(cmdline); hi = hist.length;

    const [whole, ...pipe] = cmdline.split('|');
    const parts = whole.trim().split(/\s+/);
    const cmd = parts[0], args = parts.slice(1);
    const a0 = args[0] || '', a1 = args[1] || '';
    let outLines = null;

    if (window.skillGate && !window.skillGate(cmd, print)) { print(''); return; }

    if (window.EXT && window.EXT[cmd]) {
      try {
        window.EXT[cmd]({ args, a0, a1, a2: args[2] || '', sess, print, pr, save, S, NET,
          hackState, checkMissions, revealPorts, hostOf, startMatrix, openApp, toast, renderStatus,
          FSX: FSROOT, fsLeaf, hwSummary });
      } catch (err) { print('hata: ' + err.message, 'err'); }
      print('');
      return;
    }

    switch (cmd) {
      case 'help':
        pr(['WYRM shell — komutlar:',
          '  dosya     ls, cd, pwd, cat, grep, find',
          '  sistem    whoami, uname, date, ps, top, free, df, ifconfig, neofetch',
          '  ağ        netdiscover, portscope, finger, traceroute, ping, whois',
          '  web       curl, dirhunter, subscan',
          '  erişim    ssh, privcheck, sudo, exit',
          '  kripto    hashmate, wordlist',
          '  görev     exfil, logwipe, jobs, job, mission',
          '  diğer     wiki, matrix, force, clear, history, man'].join('\n'));
        break;
      case 'ls': {
        if (sess.remote) { print(remoteLs().join('\n') || '/'); break; }
        const node = fsResolve(sess.root, sess.cwd);
        if (!node || node.type !== 'dir') { print('ls: ' + sess.cwd + ': no such directory', 'err'); break; }
        outLines = Object.entries(node.children).map(([n, it]) => it.type === 'dir' ? n + '/' : n);
        print(outLines.join('   '));
        break;
      }
      case 'cd': {
        const target = a0 === '..' ? sess.cwd.replace(/\/[^/]+$/, '') || '/' : (a0.startsWith('/') ? a0 : (sess.cwd === '/' ? '' : sess.cwd) + '/' + a0);
        const node = fsResolve(sess.root, target);
        if (node && node.type === 'dir') { sess.cwd = target.replace(/\/+/g, '/'); prompt(); }
        else print('cd: no such directory', 'err');
        break;
      }
      case 'pwd': print(sess.cwd); break;
      case 'cat': {
        if (sess.remote) {
          const h = hostOf(sess.remote);
          const p = a0.startsWith('/') ? a0 : sess.cwd + '/' + a0;
          if (h.files && h.files[p]) { print(h.files[p]); break; }
          print('cat: ' + a0 + ': no such file', 'err'); break;
        }
        const node = fsResolve(sess.root, a0.startsWith('/') ? a0 : sess.cwd + '/' + a0);
        if (node && node.type === 'file') outLines = node.text.split('\n').map(l => l);
        if (outLines) print(outLines.join('\n'));
        else print('cat: ' + a0 + ': no such file', 'err');
        break;
      }
      case 'grep': {
        const src = sess.remote ? '' : (outLines && outLines.length ? outLines : []);
        print('kullanım: cat <dosya> | grep <kelime>', 'dim');
        break;
      }
      case 'whoami': print(sess.sudo ? 'root' : sess.user); break;
      case 'uname': print('Linux ' + sess.host + ' 6.8.0-wyrm #1 SMP x86_64 GNU/Linux'); break;
      case 'date': print(now().toString()); break;
      case 'ps': print('  PID TTY   TIME CMD\n  812 ?     00:04 tor\n  990 tty1  00:01 wyrm-shell\n 1024 tty1  00:00 wyrm-ai'); break;
      case 'top': print('top - up 4:12, 1 user, load average: 0.42\n%Cpu(s): 12.0 us\nMiB Mem: 32768 total'); break;
      case 'free': print('               total   used   free\nMem:           ' + (hwSummary().ramGb * 1024) + '   ' + Math.round(hwSummary().ramGb * 1024 * 0.38) + '   ' + Math.round(hwSummary().ramGb * 1024 * 0.62)); break;
      case 'df': print('Filesystem      Size Used Avail Use% Mounted\n/dev/nvme0n1p2  ' + hwSummary().ssdGb + 'G  42% /'); break;
      case 'ifconfig': print('eth0: inet 10.0.4.23  netmask 255.255.255.0\nwlan0: inet 10.0.4.24  ssid ' + (S.net && S.net.ssid || 'EV-WYRM')); break;
      case 'neofetch': print('<span class="ok">' + FAWKES.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>\n' + '  ' + S.nick + '@wyrm · ' + hwSummary().cpuName + ' · ' + hwSummary().ramGb + 'GB · rep ' + S.rep); break;
      case 'netdiscover': {
        const net = currentNet();
        const hosts = NETWORKS[net] || [];
        print('[*] ağ: ' + net + '  (' + hosts.length + ' host)');
        hosts.forEach(ip => {
          const h = NET[ip];
          print(ip.padEnd(14) + (h.host || '?').padEnd(16) + (h.os || ''));
        });
        break;
      }
      case 'portscope': {
        if (!a0) { print('kullanım: portscope <ip>', 'warn'); break; }
        const h = hostOf(a0);
        if (!h) { print('[!] host unreachable: ' + a0, 'err'); break; }
        if (h.hidden && !(hackState().flags && hackState().flags.matrix)) {
          print('[!] host unreachable: ' + a0, 'err'); break;
        }
        print('[*] tarama: ' + a0 + ' (1-10000)');
        const ports = revealPorts(a0);
        ports.forEach(p => print('[+] ' + a0.padEnd(14) + String(p.n).padStart(5) + '/tcp  ' + p.svc.padEnd(8) + p.ver + (p.vuln ? '  ← ' + p.vuln : '')));
        S.heat = Math.min(100, S.heat + 6); save(); renderStatus();
        break;
      }
      case 'finger': {
        const h = hostOf(a0);
        if (!h) { print('finger: host unreachable', 'err'); break; }
        print('[i] ' + h.host + ' · ' + h.os);
        h.ports.forEach(p => {
          if (p.vuln) print('  [!] ' + p.n + '/' + p.svc + ' → ' + p.vuln, 'warn');
        });
        print('  [i] ' + (h.creds ? h.creds.length : 0) + ' kimlik ipucu');
        break;
      }
      case 'dirhunter': {
        const h = hostOf(a0);
        if (!h || !h.webPaths) { print('dirhunter: web servisi yok', 'err'); break; }
        print('[*] ' + a0 + ' dizin taraması');
        h.webPaths.forEach(p => print('[200] http://' + a0 + p));
        hackState().paths[a0] = h.webPaths; save();
        S.heat = Math.min(100, S.heat + 10); save(); renderStatus();
        break;
      }
      case 'subscan': print('[i] ' + (a0 || 'coretek.local') + ' alt alanları: www, mail, vpn, backup'); break;
      case 'curl': {
        let url = a0 || '';
        if (!url) { print('kullanım: curl http://ip[:port]/yol', 'warn'); break; }
        const m = url.replace(/^https?:\/\//, '').match(/^([0-9.]+)(?::(\d+))?(\/.*)?$/);
        if (!m) { print('curl: could not resolve host', 'err'); break; }
        const ip = m[1], port = m[2], path = m[3] || '/';
        const h = hostOf(ip);
        if (!h) { print('curl: connection refused', 'err'); break; }
        if (h.matrix && port === '1337') {
          print('HTTP/1.1 200 OK\n\n<span class="ok">Wake up, Neo...</span>\n<span class="dim">The Matrix has you...</span>\n<span class="dim">Follow the white rabbit.</span>');
          hackState().disc[ip] = [1337]; hackState().flags.matrix = true; save(); checkMissions();
          break;
        }
        if (port === '8080' && h.ports.some(p => p.n === 8080)) {
          print('HTTP/1.1 200 OK\n\n<h1>Admin Panel</h1>\n<form action="/login">\n  <input name="user"><input name="pass" type="password">\n</form>\n<span class="dim">default creds? firmware notes.</span>');
          break;
        }
        if (h.files && h.files['/var/www/backup/users.db'] && path === '/backup/users.db') {
          print('HTTP/1.1 200 OK\nContent-Type: text/plain\n\n' + h.files['/var/www/backup/users.db']);
          break;
        }
        if (h.files && h.files['/var/www/html/index.html'] && path === '/') { print('HTTP/1.1 200 OK\n\n' + h.files['/var/www/html/index.html']); break; }
        print('HTTP/1.1 404 Not Found', 'warn');
        break;
      }
      case 'hashmate': {
        const hash = a0 || '';
        if (!hash) { print('kullanım: hashmate <md5>', 'warn'); break; }
        const map = { '5f4dcc3b5aa765d61d8327deb882cf99': 'password', 'e10adc3949ba59abbe56e057f20f883e': '123456' };
        const res = map[hash.toLowerCase()];
        print('[*] sözlük: rockyou-sim (14.3M)');
        if (res) { print('[+] kırıldı: ' + hash + ' → ' + res, 'ok'); hackState().cracked[hash] = res; save(); }
        else print('[-] bulunamadı', 'warn');
        break;
      }
      case 'wordlist': print('/opt/wordlists/rockyou-sim.txt · 14.3M satır'); break;
      case 'ssh': {
        if (!a0.includes('@')) { print('kullanım: ssh user@ip', 'warn'); break; }
        const [user, ip] = a0.split('@');
        const h = hostOf(ip);
        if (!h) { print('ssh: connect to host ' + ip + ' port 22: refused', 'err'); break; }
        print(user + '@' + ip + '\'s password: ');
        const cred = (h.creds || []).find(c => c.u === user);
        if (!cred) { print('Permission denied (publickey,password).', 'err'); break; }
        sess.remote = ip; sess.user = user; sess.host = h.host; sess.cwd = '/home/' + user; sess.root = null;
        hackState().shells[ip] = true;
        print('Linux ' + h.host + ' 6.1.0 #1 SMP\nLast login: ...\n<span class="ok">shell alındı: ' + user + '@' + h.host + '</span>');
        prompt();
        break;
      }
      case 'privcheck': {
        if (!sess.remote) { print('privcheck: yerel sistemde çalıştır', 'warn'); break; }
        print('[i] sudo -l …');
        print('    (root) NOPASSWD: /usr/bin/apt, /usr/bin/systemctl', 'ok');
        print('[+] sudo -i ile root olabilirsin');
        break;
      }
      case 'sudo': {
        if (a0 === 'force') { print('May the Force be with you.', 'ok'); hackState().flags.force = true; save(); break; }
        if (a0 === 'apt' || a0 === 'apt-get') {
          if (window.EXT && window.EXT.update) window.EXT.update({ print, save, S, renderStatus, toast, args, a0: a1, a1: args[2] || '', a2: '' });
          else print('güncelleme modülü yok', 'err');
          break;
        }
        if (a0 === '-i' || a0 === 'su') {
          if (!sess.remote) { print('sudo: zaten root (yerel)', 'warn'); break; }
          sess.sudo = true; sess.user = 'root'; prompt();
          print('[+] root oldun. dikkatli ol.', 'ok');
          S.heat = Math.min(100, S.heat + 8); save(); renderStatus();
        } else print('sudo: bilinmeyen komut', 'warn');
        break;
      }
      case 'exfil': {
        if (!sess.remote) { print('exfil: önce ssh ile bağlan', 'warn'); break; }
        const h = hostOf(sess.remote);
        const p = a0.startsWith('/') ? a0 : sess.cwd + '/' + a0;
        if (!h.files || !h.files[p]) { print('exfil: ' + p + ': no such file', 'err'); break; }
        const H = hackState();
        H.loot.push(sess.remote + ':' + p);
        const lootDir = fsResolve(FSROOT, '/home/operator/loot');
        lootDir.children[(p.split('/').pop())] = fsLeaf(h.files[p]);
        save(); print('[+] alındı: ' + p + ' → ~/loot/', 'ok');
        S.heat = Math.min(100, S.heat + 15); save(); renderStatus(); checkMissions();
        break;
      }
      case 'logwipe': S.heat = Math.max(0, S.heat - 15); save(); renderStatus(); print('[+] izler temizlendi · risk -15', 'ok'); break;
      case 'jobs': print(JOBS.length ? JOBS.map(j => '#' + j.id + ' ' + j.type + ' ' + j.status).join('\n') : 'iş yok'); break;
      case 'job': {
        if (a0 === 'start') { const j = startJob(a1 || 'recon', args[2] || '10.20.4.11'); if (j) print('[+] #' + j.id + ' başladı · ' + j.dur + 's', 'ok'); }
        else print('kullanım: job start <tip> [hedef]', 'warn');
        break;
      }
      case 'mission': {
        const H = hackState();
        HACK_MISSIONS.forEach(m => print((H.missions[m.id] ? '[x] ' : '[ ] ') + m.id + ' · ' + m.title + ' — ' + m.desc));
        break;
      }
      case 'wiki': openApp('wiki'); print('wiki açıldı', 'dim'); break;
      case 'matrix': {
        print('Wake up, Neo...', 'ok');
        startMatrix();
        const H = hackState();
        H.disc['10.13.37.1'] = [1337];
        H.flags.matrix = true;
        save(); checkMissions();
        setTimeout(() => {
          print('The Matrix has you...', 'ok');
          print('Follow the white rabbit: <span class="warn">10.13.37.1</span>');
          print('try: <span class="cmd">portscope 10.13.37.1</span> · <span class="cmd">curl http://10.13.37.1:1337</span>');
        }, 2400);
        break;
      }
      case 'force':
        print('May the Force be with you.', 'ok');
        hackState().flags.force = true; save();
        break;
      case 'sudo force': print('May the Force be with you.', 'ok'); break;
      case 'traceroute':
        print('traceroute to ' + (a0 || '10.20.4.11') + ', 30 hops max\n 1  10.0.4.1  1.2 ms\n 2  10.20.4.1  8.4 ms\n 3  ' + (a0 || '10.20.4.11') + '  9.1 ms');
        break;
      case 'ping':
        print('PING ' + (a0 || '10.20.4.11') + '\n64 bytes: time=1.2 ms\n64 bytes: time=1.4 ms');
        break;
      case 'whois': print('domain: ' + (a0 || 'coretek.local') + '\norg: Coretek Lojistik A.Ş.\ncountry: TR'); break;
      case 'history': print(hist.map((h, i) => '  ' + (i + 1) + '  ' + h).join('\n')); break;
      case 'man': print((a0 || 'help') + ' — wiki uygulamasına bak (wiki komutu).'); break;
      case 'clear': out.innerHTML = ''; break;
      case 'exit': {
        if (sess.remote) { sess.remote = null; sess.user = S.nick; sess.host = 'wyrm'; sess.cwd = '/home/operator'; sess.root = FSROOT; sess.sudo = false; prompt(); print('bağlantı kapandı'); }
        else closeApp('terminal');
        break;
      }
      default: {
        const all = Object.keys(window.EXT || {}).concat(['help','ls','cd','cat','ssh','exfil','sudo','exit','jobs','job','clear','history','man','whoami','date','uname','ps','top','free','df','ifconfig','ping','whois','traceroute','neofetch','wiki','matrix','force']);
        const near = all.find(c => c !== cmd && (c.startsWith(cmd.slice(0, 2)) || cmd.startsWith(c.slice(0, 2))));
        print(cmd + ': command not found.' + (near ? '  belki: ' + near : '  help yaz.'), 'err');
        break;
      }
    }

    /* basit boru: cat x | grep y */
    if (pipe.length && pipe[0].trim().startsWith('grep ')) {
      const needle = pipe[0].trim().slice(5);
      const text = (outLines || []).join('\n');
      const hit = text.split('\n').filter(l => l.includes(needle));
      print(hit.length ? hit.join('\n') : '(eşleşme yok)', hit.length ? '' : 'dim');
    }
    print('');
  };

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const v = inp.value; inp.value = ''; run(v); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { if (hi > 0) { hi--; inp.value = hist[hi]; } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; inp.value = hist[hi]; } else { hi = hist.length; inp.value = ''; } e.preventDefault(); }
  });
  setTimeout(() => inp.focus(), 100);
}

/* ============================================================ matrices */
function startMatrix() {
  let cv = document.getElementById('matrixfx');
  if (!cv) {
    cv = document.createElement('canvas');
    cv.id = 'matrixfx';
    cv.style.cssText = 'position:fixed;inset:0;z-index:9998;pointer-events:none;opacity:0;transition:opacity .5s';
    document.body.appendChild(cv);
  }
  let msg = document.getElementById('matrixmsg');
  if (!msg) {
    msg = document.createElement('div');
    msg.id = 'matrixmsg';
    msg.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;' +
      'pointer-events:none;font-family:var(--mono);color:#eafff2;font-size:44px;letter-spacing:.3em;' +
      'text-shadow:0 0 24px #7cffb2,0 0 6px #7cffb2;opacity:0;transition:opacity .6s;text-align:center';
    msg.textContent = 'WAKE UP, NEO...';
    document.body.appendChild(msg);
  }
  cv.width = window.innerWidth; cv.height = window.innerHeight;
  cv.style.opacity = '.92';
  msg.style.opacity = '1';
  const ctx = cv.getContext('2d');
  const fs = 15, step = 17;
  const cols = Math.floor(cv.width / step);
  const drops = Array(cols).fill(0).map(() => Math.random() * cv.height);
  const chars = 'ｦｱｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789';
  let t = 0;
  const iv = setInterval(() => {
    ctx.fillStyle = 'rgba(5,8,12,.14)';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.font = fs + 'px monospace';
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = Math.random() > 0.96 ? '#eafff2' : '#7cffb2';
      ctx.fillText(ch, i * step, y);
      drops[i] = y > cv.height + Math.random() * 500 ? 0 : y + step;
    });
    if (++t > 150) {
      clearInterval(iv);
      cv.style.opacity = '0';
      msg.style.opacity = '0';
      setTimeout(() => { try { cv.remove(); msg.remove(); } catch (e) {} }, 900);
    }
  }, 34);
}

/* ============================================================ wiki uygulaması */
function renderWiki(body) {
  body.innerHTML = '';
  const wrap = el('div', 'wiki');
  const side = el('div', 'wiki-side');
  const main = el('div', 'wiki-main');
  wrap.append(side, main);
  body.appendChild(wrap);

  const search = el('input', 'wiki-search');
  search.placeholder = 'wiki ara…';
  side.appendChild(search);
  const list = el('div', 'wiki-list');
  side.appendChild(list);
  const note = el('div', 'wiki-note', 'topluluk wiki · son düzenleme: ghostline');
  side.appendChild(note);

  let current = WIKI[0].id;
  const renderList = (q) => {
    list.innerHTML = '';
    const items = WIKI.filter(a => !q || (a.title + ' ' + a.cat + ' ' + a.body).toLowerCase().includes(q.toLowerCase()));
    items.forEach(a => {
      const b = el('button', 'wiki-item' + (a.id === current ? ' on' : ''), '<span>' + a.title + '</span><em>' + a.cat + '</em>');
      b.addEventListener('click', () => { current = a.id; show(a.id); renderList(search.value); });
      list.appendChild(b);
    });
    if (!items.length) list.appendChild(el('div', 'wiki-empty', 'sonuç yok'));
  };
  const show = id => {
    const a = WIKI.find(x => x.id === id) || WIKI[0];
    const saved = localStorage.getItem('wyrm.wiki.' + a.id) || '';
    main.innerHTML = '<div class="wiki-cat">' + a.cat + '</div><h2>' + a.title + '</h2>' + a.body +
      '<div class="wiki-notes"><h4>topluluk notları</h4><textarea id="wikiNote" rows="4" placeholder="kendi notunu ekle…">' +
      saved.replace(/</g, '&lt;') + '</textarea><button id="wikiSave">KAYDET</button></div>';
    const btn = document.getElementById('wikiSave');
    if (btn) btn.addEventListener('click', () => {
      localStorage.setItem('wyrm.wiki.' + a.id, document.getElementById('wikiNote').value);
      toast('not kaydedildi');
    });
    main.scrollTop = 0;
  };
  search.addEventListener('input', () => renderList(search.value));
  renderList('');
  show(current);
}

/* ============================================================ araçlar */
const TOOL_CMD = {
  PortScope: 'portscope 10.20.4.11', FingerPrint: 'finger 10.20.4.23', SubScan: 'subscan coretek.local',
  DirHunter: 'dirhunter 10.20.4.23', DNSTrace: 'traceroute 10.20.4.11', WhoisLens: 'whois coretek.local',
  HashForge: 'hashmate <hash>', ShellLink: 'ssh admin@10.20.4.23', PrivCheck: 'privcheck',
  LogWipe: 'logwipe', WordSmith: 'wordlist', RequestLab: 'curl http://10.20.4.23', PacketEye: 'ifconfig'
};
function renderTools3(body) {
  body.innerHTML = '';
  const head = el('div', 'doc', '<p class="muted">araçlar seviyeyle açılır; <b>çalışanlar</b> terminalde komut üretir.</p>');
  body.appendChild(head);
  const grid = el('div', 'tools');
  TOOLS.forEach(([name, cat, lvl]) => {
    const unlocked = S.level >= lvl;
    const cmd = TOOL_CMD[name];
    const t = el('div', 'tool' + (unlocked ? '' : ' locked'));
    t.innerHTML = '<b>' + name + '</b><span>' + cat + ' · sv ' + lvl + '</span>' +
      (cmd ? '<em class="tool-cmd">' + cmd.split(' ')[0] + '</em>' : '');
    if (unlocked) t.addEventListener('click', () => {
      openApp('terminal');
      toast(cmd ? 'komut: ' + cmd : name + ' · terminalde kullan');
    });
    grid.appendChild(t);
  });
  body.appendChild(grid);
}

/* ============================================================ bağla */
hwEnsure();
if (!S.hack) hackState();

RENDERERS.terminal = renderTerminal3;
RENDERERS.tools = renderTools3;

/* wiki uygulaması */
if (!APPS.find(a => a.id === 'wiki')) {
  APPS.splice(1, 0, { id: 'wiki', icon: '❖', name: 'app.wiki', sub: 'app.wiki.s', w: 940, h: 640 });
  RENDERERS.wiki = renderWiki;
}
if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
  renderDeskIcons(); renderStartMenu('');
}

window.NET = NET;
window.FAWKES = FAWKES;
window.checkMissions = checkMissions;
window.hackState = hackState;
