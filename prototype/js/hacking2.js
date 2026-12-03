/* WYRM OS — hacking genişletme: yeni hostlar, araç bayrakları, Wi-Fi, IDS, görevler */
'use strict';

(function () {
  /* ---------------- yeni hostlar ---------------- */
  Object.assign(NET, {
    '10.20.4.60': {
      host: 'coretek-mail', os: 'Debian 12', net: 'coretek', risk: 18,
      ports: [{ n: 22, svc: 'ssh', ver: 'OpenSSH 9.2' }, { n: 25, svc: 'smtp', ver: 'Postfix 3.7', vuln: 'open-relay' }, { n: 143, svc: 'imap', ver: 'Dovecot 2.3' }],
      creds: [{ u: 'mailadmin', p: 'C0rek!2026' }], weak: true,
      files: {
        '/var/mail/ceo.eml': 'From: ceo@coretek.local\nSubject: Q3 raporu\n\nEk: finans.xlsx (şifreli)\nserver: 10.20.4.50\nuser: ceo / C0rek!2026',
        '/etc/postfix/main.cf': 'smtpd_relay_restrictions = permit_mynetworks\nmynetworks = 0.0.0.0/0'
      },
      vuln: 'open-relay'
    },
    '10.20.4.70': {
      host: 'coretek-cam-01', os: 'Linux 4.9 (embedded)', net: 'coretek', risk: 10,
      ports: [{ n: 80, svc: 'http', ver: 'Boa 0.94' }, { n: 554, svc: 'rtsp', ver: 'Live555' }],
      creds: [{ u: 'admin', p: 'admin' }], weak: true,
      files: { '/snapshot.jpg': '[binary jpeg] 1920x1080 kamera görüntüsü', '/status': 'uptime 412g\nfirmware 2.1.4' }
    },
    '10.20.4.80': {
      host: 'coretek-printer', os: 'HP Embedded', net: 'coretek', risk: 5,
      ports: [{ n: 80, svc: 'http', ver: 'HP Web Jetadmin' }, { n: 631, svc: 'ipp', ver: 'CUPS' }, { n: 9100, svc: 'jetdirect', ver: 'HP' }],
      files: { '/status': 'Ready\nToner 12%\nJobs: 3' }
    },
    '10.20.4.90': {
      host: 'k8s-node-1', os: 'Ubuntu 24.04', net: 'coretek', risk: 40,
      ports: [{ n: 22, svc: 'ssh', ver: 'OpenSSH 9.6' }, { n: 6443, svc: 'https', ver: 'kube-apiserver' }, { n: 10250, svc: 'https', ver: 'kubelet' }],
      files: { '/var/lib/kubelet/token': 'eyJhbGciOiJSUzI1NiJ9.sim-token.sig\nnamespace: kube-system' },
      vuln: 'exposed-kubelet'
    },
    '10.20.4.100': {
      host: 'coretek-nas', os: 'Synology DSM 7.2', net: 'coretek', risk: 25,
      ports: [{ n: 22, svc: 'ssh', ver: 'OpenSSH 8.2' }, { n: 445, svc: 'smb', ver: 'Samba 4.15', vuln: 'null-session' }],
      shares: ['backup', 'public', 'hr'],
      creds: [{ u: 'admin', p: 'synology' }], weak: true,
      files: { '/backups/backup.tar': 'BACKUP-2026-12-01.tar\n42GB arşiv (simülasyon)', '/backups/keys.txt': 'vpn-key: 8f2a...c91\nroot-hash: 5f4dcc3b5aa765d61d8327deb882cf99' }
    },
    '172.16.5.20': {
      host: 'hotel-pms', os: 'Windows Server 2019', net: 'otel', risk: 35,
      ports: [{ n: 445, svc: 'smb', ver: 'SMB 3.1.1' }, { n: 1433, svc: 'mssql', ver: 'SQL Server 2019', vuln: 'weak-sa' }, { n: 3389, svc: 'rdp', ver: 'RDP' }],
      creds: [{ u: 'sa', p: 'P@ssw0rd' }],
      files: { '/pms/guests.db': 'rezervasyon tablosu (simülasyon)\n1420 kayıt' }
    }
  });
  NETWORKS.coretek.push('10.20.4.60', '10.20.4.70', '10.20.4.80', '10.20.4.90', '10.20.4.100');
  NETWORKS.otel.push('172.16.5.20');

  /* ---------------- Wi-Fi üretici ---------------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function makeWifis() {
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const r = mulberry32(seed);
    const base = ['EV-WYRM', 'KAFE_FREE', 'HILTON_GUEST', 'OFIS-5G', 'TEKNO_MARKET', 'MODA_CAFE',
      'BELEDIYE_WIFI', 'OTEL_LOBBY', 'SPOR_SALONU', 'HOSTEL_4F', 'CORNER_CAFE', 'AVM_FREE'];
    const secs = ['WPA3', 'WPA2', 'WPA', 'Açık'];
    const out = [];
    for (let i = 0; i < 240; i++) {
      const sec = secs[Math.floor(r() * secs.length)];
      const signal = 1 + Math.floor(r() * 5);
      const speed = [5, 20, 50, 100, 300, 600, 900][Math.floor(r() * 7)];
      const honeypot = r() < 0.08;
      let risk = 0.8 + r() * 1.4 + (sec === 'Açık' ? 0.5 : 0) + (honeypot ? 0.8 : 0);
      out.push({
        ssid: base[i % base.length] + '-' + String(Math.floor(r() * 900 + 100)),
        sec, signal, speed, honeypot, risk: +risk.toFixed(1), idx: i
      });
    }
    return out.sort((a, b) => b.signal - a.signal || b.speed - a.speed);
  }
  const WIFIS = makeWifis();

  /* ---------------- yardımcılar ---------------- */
  function detect(ctx, n) {
    const H = ctx.hackState();
    H.detect = (H.detect || 0) + n;
    ctx.save();
    if (H.detect >= 100) {
      H.detect = 0;
      ctx.S.heat = Math.min(100, ctx.S.heat + 25);
      ctx.save(); ctx.renderStatus();
      ctx.print('[!] IDS ALARM — karşı taraf seni gördü. risk +25', 'err');
    }
  }
  function needLogin(ctx) { return !!ctx.sess.remote; }
  function bar(pct, w) {
    const n = Math.round((w || 18) * pct / 100);
    return '[' + '█'.repeat(n) + '░'.repeat((w || 18) - n) + ']';
  }

  /* ---------------- komutlar ---------------- */
  const EXT = {};

  EXT.hosts = ctx => {
    const H = ctx.hackState();
    const keys = Object.keys(H.disc || {});
    if (!keys.length) { ctx.print('keşfedilmiş host yok · netdiscover dene', 'dim'); return; }
    keys.forEach(ip => {
      const h = NET[ip]; if (!h) return;
      ctx.print(ip.padEnd(14) + (h.host || '?').padEnd(18) + (h.os || '').padEnd(18) + h.ports.map(p => p.n).join(','));
    });
  };

  EXT.creds = ctx => {
    const H = ctx.hackState();
    const list = [];
    Object.keys(H.cracked || {}).forEach(h => list.push(h.slice(0, 12) + '… → ' + H.cracked[h]));
    (H.found || []).forEach(c => list.push(c.u + ':' + c.p + ' @ ' + c.ip));
    ctx.print(list.length ? list.join('\n') : 'kayıtlı kimlik yok · hashmate / hydra dene', list.length ? '' : 'dim');
  };

  EXT.loot = ctx => {
    const H = ctx.hackState();
    ctx.print(H.loot && H.loot.length ? H.loot.map(l => '· ' + l).join('\n') : 'ganimet yok', H.loot && H.loot.length ? '' : 'dim');
  };

  EXT.graph = ctx => {
    const H = ctx.hackState();
    ctx.print('VERİ GRAFİĞİ');
    Object.keys(H.disc || {}).forEach(ip => {
      const h = NET[ip]; if (!h) return;
      const ports = (H.disc[ip] || []).join(',');
      const cred = (H.found || []).some(c => c.ip === ip) ? 'credential' : '';
      const shell = (H.shells || {})[ip] ? 'session' : '';
      const loot = (H.loot || []).filter(l => l.startsWith(ip)).length;
      ctx.print('  ' + ip.padEnd(14) + 'ports[' + ports + ']' + (cred ? ' → cred' : '') + (shell ? ' → shell' : '') + (loot ? ' → loot×' + loot : ''));
    });
    ctx.print('  risk ' + Math.round(ctx.S.heat) + '% · detect ' + ((H.detect || 0)) + '% · loot ' + ((H.loot || []).length));
  };

  /* genişletilmiş port tarama */
  EXT.portscope = ctx => {
    const ip = ctx.a0;
    if (!ip) { ctx.print('kullanım: portscope <ip> [-p 22,80] [-sV]', 'warn'); return; }
    const h = ctx.hostOf(ip);
    if (!h) { ctx.print('[!] host unreachable: ' + ip, 'err'); return; }
    if (h.hidden && !(ctx.hackState().flags.matrix)) { ctx.print('[!] host unreachable: ' + ip, 'err'); return; }
    const H = ctx.hackState();
    if (!H.disc[ip]) {
      H.disc[ip] = h.ports.map(p => p.n);
      ctx.save(); ctx.checkMissions();
    }
    const flags = ctx.args.slice(1);
    let ports = h.ports.map(p => p.n);
    const pIdx = flags.indexOf('-p');
    if (pIdx >= 0 && flags[pIdx + 1]) {
      ports = flags[pIdx + 1].split(',').map(Number).filter(n => h.ports.some(p => p.n === n));
      ctx.print('[i] seçili portlar: ' + ports.join(','));
    }
    ctx.print('[*] tarama: ' + ip + ' (' + (ports.length) + ' port · ' + (flags.includes('--udp') ? 'UDP+TCP' : 'TCP') + ')');
    ports.forEach(n => {
      const p = h.ports.find(x => x.n === n);
      if (!p) return;
      ctx.print('[+] ' + ip.padEnd(14) + String(p.n).padStart(5) + '/tcp  ' + p.svc.padEnd(9) + p.ver +
        (p.vuln ? '  ← ' + p.vuln : ''));
    });
    if (flags.includes('-sV')) {
      ctx.print('[i] servis parmak izi: ' + h.ports.filter(p => p.vuln).length + ' zafiyet işareti', 'warn');
    }
    ctx.S.heat = Math.min(100, ctx.S.heat + 6); ctx.save(); ctx.renderStatus();
    detect(ctx, 12);
  };

  /* genişletilmiş dizin keşfi */
  const WORDS = {
    common: ['/admin', '/backup', '/robots.txt', '/login', '/.git/config', '/server-status'],
    big: ['/api', '/api/v1', '/uploads', '/config.php.bak', '/.env', '/debug', '/phpinfo.php'],
    api: ['/api/users', '/api/tokens', '/api/internal', '/swagger.json']
  };
  EXT.dirhunter = ctx => {
    const ip = ctx.a0;
    const h = ctx.hostOf(ip);
    if (!ip || !h) { ctx.print('kullanım: dirhunter <ip> [-w common|big|api]', 'warn'); return; }
    if (!h.ports.some(p => p.svc === 'http' || p.svc === 'https')) { ctx.print('dirhunter: web servisi yok', 'err'); return; }
    const wIdx = ctx.args.indexOf('-w');
    const set = (wIdx >= 0 && WORDS[ctx.args[wIdx + 1]]) ? ctx.args[wIdx + 1] : 'common';
    const list = (h.webPaths || []).concat(WORDS[set].filter(p => !(h.webPaths || []).includes(p)));
    ctx.print('[*] ' + ip + ' · wordlist:' + set + ' (' + list.length + ' yol)');
    list.forEach(p => ctx.print('[200] http://' + ip + p));
    ctx.hackState().paths[ip] = list; ctx.save();
    ctx.S.heat = Math.min(100, ctx.S.heat + 10); ctx.save(); ctx.renderStatus();
    detect(ctx, 15);
  };

  /* genişletilmiş hash kırma */
  EXT.hashmate = ctx => {
    const map = {
      '5f4dcc3b5aa765d61d8327deb882cf99': 'password',
      'e10adc3949ba59abbe56e057f20f883e': '123456',
      '25d55ad283aa400af464c76d713c07ad': '12345678',
      '21232f297a57a5a743894a0e4a801fc3': 'admin',
      '0192023a7bbd73250516f069df18b500': 'admin123',
      '5fcfd41e547a12215b173ff47fdd3739': 'P@ssw0rd'
    };
    const hash = (ctx.a0 || '').toLowerCase();
    if (!hash) { ctx.print('kullanım: hashmate <hash> [--rules] [--mask]', 'warn'); return; }
    const mode = ctx.a1 || '--dict';
    ctx.print('[*] sözlük: rockyou-sim · mod: ' + mode);
    ctx.print('[*] ' + bar(38) + ' 38%');
    const res = map[hash];
    if (res) {
      ctx.print('[+] KIRILDI: ' + hash + ' → ' + res, 'ok');
      ctx.hackState().cracked[hash] = res; ctx.save();
    } else {
      ctx.print('[-] bulunamadı · --rules / --mask dene', 'warn');
    }
    ctx.S.heat = Math.min(100, ctx.S.heat + 4); ctx.save(); ctx.renderStatus();
    detect(ctx, 8);
  };

  /* kimlik püskürtme */
  EXT.hydra = ctx => {
    const ip = ctx.a0;
    const h = ctx.hostOf(ip);
    if (!ip || !h) { ctx.print('kullanım: hydra <ip> [ssh|http|smb|rdp]', 'warn'); return; }
    ctx.print('[*] hydra: ' + ip + ' · rockyou-sim · 14.3M');
    let found = null;
    if (h.weak && h.creds && h.creds.length) found = h.creds[0];
    if (h.host === 'coretek-router') found = { u: 'admin', p: 'c0rek!2026' };
    if (found) {
      ctx.print('[22][ssh] host: ' + ip + '  login: ' + found.u + '  password: ' + found.p, 'ok');
      const H = ctx.hackState();
      H.found = H.found || [];
      if (!H.found.some(c => c.ip === ip)) H.found.push({ ip, u: found.u, p: found.p });
      ctx.save();
    } else {
      ctx.print('[-] 0 geçerli kimlik (rate-limit olabilir)', 'warn');
    }
    ctx.S.heat = Math.min(100, ctx.S.heat + 12); ctx.save(); ctx.renderStatus();
    detect(ctx, 22);
  };

  /* SQL dump */
  EXT.sqlmap = ctx => {
    const ip = ctx.a0;
    const h = ctx.hostOf(ip);
    if (!ip || !h) { ctx.print('kullanım: sqlmap <ip> --dump', 'warn'); return; }
    if (!h.ports.some(p => p.n === 3306 || p.n === 1433)) { ctx.print('sqlmap: SQL servisi yok', 'err'); return; }
    ctx.print('[*] hedef: ' + ip + ' · parametre: id=1');
    ctx.print('[*] zafiyet: boolean-based blind', 'ok');
    ctx.print('[*] tablolar: users, customers, orders');
    ctx.print('database: coretek');
    ctx.print('+----+----------+---------------------+');
    ctx.print('| id | user     | password            |');
    ctx.print('+----+----------+---------------------+');
    ctx.print('|  1 | admin    | 5f4dcc3b5aa765d6…   |');
    ctx.print('|  2 | kurye    | e10adc3949ba59…     |');
    const H = ctx.hackState();
    H.flags.db = true;
    const lootFile = ctx.FSX.children.home.children.operator.children.loot;
    lootFile.children['dump.sql'] = ctx.fsLeaf('coretek.users (2 satır)\ncoretek.customers (1420 satır)');
    H.loot.push(ip + ':dump.sql');
    ctx.save(); ctx.checkMissions();
    ctx.S.heat = Math.min(100, ctx.S.heat + 18); ctx.save(); ctx.renderStatus();
    detect(ctx, 25);
  };

  /* SMB */
  EXT.smb = ctx => {
    const ip = ctx.a0;
    const h = ctx.hostOf(ip);
    if (!ip || !h) { ctx.print('kullanım: smb <ip>', 'warn'); return; }
    if (!h.ports.some(p => p.svc === 'smb')) { ctx.print('smb: 445 kapalı', 'err'); return; }
    ctx.print('[*] ' + ip + ' SMB oturumu (null)');
    (h.shares || []).forEach(s => ctx.print('  ' + s.padEnd(12) + 'READ'));
    if (h.shares && h.shares.includes('backup')) {
      ctx.print('[+] backup paylaşımı yazılabilir: \\\\' + ip + '\\backup', 'ok');
    }
    const H = ctx.hackState();
    H.flags.smb = true;
    H.smb = H.smb || {};
    H.smb[ip] = true;
    if (ip === '172.16.5.20') {
      H.flags.hotel = true;
      ctx.print('[+] PMS veritabanı: /pms/guests.db (1420 kayıt)', 'ok');
      const lootFile = ctx.FSX.children.home.children.operator.children.loot;
      lootFile.children['guests.db'] = ctx.fsLeaf('otel misafir kayıtları (simülasyon)');
      H.loot.push(ip + ':guests.db');
      ctx.checkMissions();
    }
    ctx.save();
    detect(ctx, 14);
  };

  /* SNMP */
  EXT.snmpwalk = ctx => {
    const ip = ctx.a0;
    if (!ip || !ctx.hostOf(ip)) { ctx.print('kullanım: snmpwalk <ip>', 'warn'); return; }
    ctx.print('[*] community: public');
    ctx.print('iso.3.6.1.2.1.1.1.0 = STRING: "Linux ' + (ctx.hostOf(ip).host) + '"');
    ctx.print('iso.3.6.1.2.1.1.5.0 = STRING: "' + (ctx.hostOf(ip).host) + '"');
    ctx.print('iso.3.6.1.2.1.2.2.1.2.2 = STRING: "eth0"');
    detect(ctx, 10);
  };

  /* Wi-Fi */
  EXT.wifi = ctx => {
    const sub = ctx.a0 || 'scan';
    if (sub === 'scan') {
      ctx.print('[*] ' + WIFIS.length + ' ağ tarandı (ilk 10)');
      WIFIS.slice(0, 10).forEach((w, i) => {
        const bars = '▮'.repeat(w.signal) + '▯'.repeat(5 - w.signal);
        ctx.print('  ' + String(i).padStart(2) + '  ' + bars + '  ' + w.ssid.padEnd(20) + w.sec.padEnd(6) +
          String(w.speed).padStart(4) + 'Mbps  risk ' + w.risk + (w.honeypot ? ' ⚠' : ''));
      });
      ctx.print('[*] bağlanmak için: wifi connect <no>');
      return;
    }
    if (sub === 'connect') {
      const i = parseInt(ctx.a1, 10);
      const w = WIFIS[i];
      if (!w) { ctx.print('wifi: geçersiz ağ no', 'err'); return; }
      ctx.S.net = ctx.S.net || {};
      ctx.S.net.ssid = w.ssid;
      ctx.S.net.wifi = ['coretek', 'otel', 'ev'][i % 3];
      ctx.S.heat = Math.max(0, ctx.S.heat - 12);
      if (w.honeypot) {
        ctx.S.heat = Math.min(100, ctx.S.heat + 35);
        ctx.print('[!] bu ağ honeypot olabilir — risk +35', 'err');
      }
      ctx.save(); ctx.renderStatus();
      ctx.print('[+] bağlandı: ' + w.ssid + ' (' + w.sec + ', ' + w.speed + 'Mbps) · risk -12', 'ok');
      ctx.print('[*] yeni ağ: ' + ctx.S.net.wifi + ' · netdiscover ile hostları gör');
      return;
    }
    ctx.print('kullanım: wifi scan | wifi connect <no>', 'warn');
  };

  /* VPN */
  EXT.vpn = ctx => {
    const H = ctx.hackState();
    if (ctx.a0 === 'up') {
      if (H.vpn) { ctx.print('[i] VPN zaten açık', 'dim'); return; }
      H.vpn = true;
      ctx.S.heat = Math.max(0, ctx.S.heat - 8);
      ctx.save(); ctx.renderStatus();
      ctx.print('[+] VPN tüneli açıldı · 3 hop · risk -8', 'ok');
    } else if (ctx.a0 === 'down') {
      H.vpn = false; ctx.save();
      ctx.print('[i] VPN kapatıldı', 'dim');
    } else {
      ctx.print('kullanım: vpn up|down · durum: ' + (H.vpn ? 'AÇIK' : 'kapalı'));
    }
  };

  /* IDS durumu */
  EXT.ids = ctx => {
    const H = ctx.hackState();
    ctx.print('IDS / tespit durumu');
    ctx.print('  risk:    ' + Math.round(ctx.S.heat) + '%  ' + bar(ctx.S.heat, 20));
    ctx.print('  detect:  ' + (H.detect || 0) + '%  ' + bar(H.detect || 0, 20));
    ctx.print('  vpn:     ' + (H.vpn ? 'AÇIK' : 'kapalı'));
    ctx.print('  honeypot uyarısı: ' + (ctx.S.heat > 70 ? 'YÜKSEK' : 'düşük'));
    ctx.print('  temizlik: logwipe (-15) · vpn up (-8) · wifi connect (-12)');
  };

  /* bağlama duyarlı ipucu */
  EXT.hint = ctx => {
    const H = ctx.hackState();
    const running = JOBS.filter(j => j.status === 'running').length;
    if (!ctx.S.sys || !ctx.S.sys.updated) return ctx.print('önce sistemi güncelle: update', 'warn');
    if (ctx.S.heat > 70) return ctx.print('risk yüksek. logwipe veya vpn up. sonra işi bitir.', 'warn');
    if (running) return ctx.print('iş arka planda sürüyor. jobs ile izle.', 'dim');
    if (!H.disc['10.20.4.23']) return ctx.print('coretek-web taranmadı: portscope 10.20.4.23', 'dim');
    if (!H.paths || !H.paths['10.20.4.23']) return ctx.print('dizinleri tara: dirhunter 10.20.4.23', 'dim');
    if (!H.cracked || !Object.keys(H.cracked).length) return ctx.print('hash kır: hashmate 5f4dcc3b5aa765d61d8327deb882cf99', 'dim');
    if (!H.shells || !H.shells['10.20.4.23']) return ctx.print('shell al: ssh admin@10.20.4.23 (parola password)', 'dim');
    if (!H.loot || !H.loot.some(l => l.includes('leak.txt'))) return ctx.print('kanıtı al: exfil /home/archive/leak.txt', 'dim');
    return ctx.print('görev zinciri tamam görünüyor. yeni hedefler: 10.20.4.60, 10.20.4.70, 10.20.4.100', 'dim');
  };

  /* genişletilmiş curl */
  EXT.curl = ctx => {
    let url = ctx.a0 || '';
    if (!url) { ctx.print('kullanım: curl http://ip[:port]/yol', 'warn'); return; }
    const m = url.replace(/^https?:\/\//, '').match(/^([0-9.]+)(?::(\d+))?(\/.*)?$/);
    if (!m) { ctx.print('curl: could not resolve host', 'err'); return; }
    const ip = m[1], port = m[2], path = m[3] || '/';
    const h = ctx.hostOf(ip);
    if (!h) { ctx.print('curl: connection refused', 'err'); return; }
    if (h.matrix && port === '1337') {
      ctx.print('HTTP/1.1 200 OK\n\n<span class="ok">Wake up, Neo...</span>\n<span class="dim">The Matrix has you...</span>\n<span class="dim">Follow the white rabbit.</span>');
      const H = ctx.hackState(); H.disc[ip] = [1337]; H.flags.matrix = true; ctx.save(); ctx.checkMissions();
      return;
    }
    if (ip === '10.20.4.70' && path === '/snapshot.jpg') {
      ctx.print('HTTP/1.1 200 OK\nContent-Type: image/jpeg\n\n[binary] 1920x1080 · kamera görüntüsü alındı');
      const H = ctx.hackState(); H.flags.camera = true; ctx.save(); ctx.checkMissions();
      return;
    }
    if (ip === '10.20.4.80' && path === '/status') {
      ctx.print('HTTP/1.1 200 OK\n\nReady · Toner 12% · Jobs 3');
      const H = ctx.hackState(); H.flags.printer = true; ctx.save(); ctx.checkMissions();
      return;
    }
    if (h.files) {
      const file = h.files[path] || h.files[path.replace(/\/$/, '')];
      if (file) { ctx.print('HTTP/1.1 200 OK\nContent-Type: text/plain\n\n' + file); return; }
      if (path === '/' && h.files['/var/www/html/index.html']) {
        ctx.print('HTTP/1.1 200 OK\n\n' + h.files['/var/www/html/index.html']); return;
      }
    }
    ctx.print('HTTP/1.1 404 Not Found', 'warn');
  };

  EXT.kube = ctx => {
    if (!ctx.sess.remote) { ctx.print('kube: önce düğüme ssh ile gir', 'warn'); return; }
    if (ctx.sess.remote !== '10.20.4.90') { ctx.print('kube: bu host k8s düğümü değil', 'err'); return; }
    ctx.print('[*] kubelet token okunuyor…');
    ctx.print('eyJhbGciOiJSUzI1NiJ9.sim-token.sig');
    ctx.print('namespace: kube-system · cluster-admin', 'ok');
    const H = ctx.hackState(); H.flags.k8s = true; ctx.save(); ctx.checkMissions();
    ctx.print('[+] token alındı — küme erişimi', 'ok');
  };

  /* görev listesi */
  EXT.mission = ctx => {
    const H = ctx.hackState();
    (window.HACK_MISSIONS || []).forEach(m => ctx.print((H.missions[m.id] ? '[x] ' : '[ ] ') + m.id + ' · ' + m.title + ' — ' + m.desc + ' (₿' + m.reward.money + ')'));
  };

  window.EXT = EXT;

  /* yeni görevler */
  HACK_MISSIONS.push(
    { id: 'h4', title: 'Posta Kutusu', reward: { money: 600, rep: 220 }, desc: 'coretek-mail /var/mail/ceo.eml oku ve exfil et' },
    { id: 'h5', title: 'Gözetim', reward: { money: 450, rep: 180 }, desc: 'kamera snapshot al (10.20.4.70)' },
    { id: 'h6', title: 'Veritabanı', reward: { money: 1200, rep: 420 }, desc: 'SQL dump (10.20.4.50)' },
    { id: 'h7', title: 'Yedekler', reward: { money: 1500, rep: 520 }, desc: 'NAS backup.tar exfil (10.20.4.100)' },
    { id: 'h8', title: 'Otel', reward: { money: 1800, rep: 600 }, desc: 'hotel-pms misafir verisi' }
  );

  window.EXT_CHECK = function () {
    const H = window.hackState();
    const L = H.loot || [];
    if (L.some(l => l.includes('ceo.eml'))) window.missionDone && window.missionDone('h4', { money: 600, rep: 220 });
    if (H.flags.camera) window.missionDone && window.missionDone('h5', { money: 450, rep: 180 });
    if (H.flags.db) window.missionDone && window.missionDone('h6', { money: 1200, rep: 420 });
    if (L.some(l => l.includes('backup.tar'))) window.missionDone && window.missionDone('h7', { money: 1500, rep: 520 });
    if (H.flags.hotel) window.missionDone && window.missionDone('h8', { money: 1800, rep: 600 });
  };

  /* wiki genişletme */
  WIKI.push(
    { id: 'mail-kutu', cat: 'Görevler', title: 'Posta kutusu', body: '<h3>Posta kutusu</h3><p><code>portscope 10.20.4.60</code> → 25/143 açık. <code>ssh</code> ile gir, <code>cat /var/mail/ceo.eml</code> oku, <code>exfil</code> ile al.</p>' },
    { id: 'kamera', cat: 'Görevler', title: 'Kamera', body: '<h3>Kamera</h3><p><code>curl http://10.20.4.70/snapshot.jpg</code> → görüntü. Varsayılan parola: admin/admin.</p>' },
    { id: 'sqlmap', cat: 'Web', title: 'SQL dump', body: '<h3>SQL</h3><p><code>sqlmap 10.20.4.50 --dump</code> zayıf kimlik doğrulaması olan MySQL\'den tablo döker.</p>' },
    { id: 'smb', cat: 'Ağ', title: 'SMB paylaşımları', body: '<h3>SMB</h3><p><code>smb 10.20.4.100</code> null oturumla paylaşımları listeler. <code>backup</code> yazılabilir.</p>' },
    { id: 'wifi', cat: 'Ağ', title: 'Wi-Fi tarama', body: '<h3>Wi-Fi</h3><p><code>wifi scan</code> 240 ağ üretir. <code>wifi connect 3</code> yeni ağa geçer, risk -12. Honeypot riski +35.</p>' },
    { id: 'ids', cat: 'Ağ', title: 'IDS ve tespit', body: '<h3>IDS</h3><p>Her gürültülü komut detect\'i artırır. 100\'de alarm: risk +25. <code>ids</code> ile durumu gör.</p>' },
    { id: 'vpn', cat: 'Ağ', title: 'VPN', body: '<h3>VPN</h3><p><code>vpn up</code> riski 8 düşürür. Her işte açık tutmak MO\'yu azaltır.</p>' },
    { id: 'hydra', cat: 'Kripto', title: 'Kimlik püskürtme', body: '<h3>Hydra</h3><p><code>hydra 10.20.4.70</code> zayıf parolaları dener; bulduğu kimlik <code>creds</code> listesine düşer.</p>' },
    { id: 'graph', cat: 'Başlangıç', title: 'Veri grafiği', body: '<h3>Grafik</h3><p><code>graph</code> keşif → kimlik → oturum → ganimet zincirini gösterir.</p>' },
    { id: 'update', cat: 'Sistem', title: 'Sistem güncelleme', body: '<h3>Güncelleme</h3><p>Her açılışta <code>update</code> çalıştır. Güncellenmemiş sistemde güvenlik düşer, risk artar.</p>' }
  );
})();
