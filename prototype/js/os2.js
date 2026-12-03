/* WYRM OS — IDE, zorunlu güncelleme, güvenlik/IDS, klavye terminali */
'use strict';

(function () {
  /* ---------------- kalıcı sistem durumu ---------------- */
  function sysState() {
    if (!S.sys) {
      S.sys = { updated: false, lastUpdate: 0, security: 55, hacked: false, hackedAt: 0, intrusions: 0, log: [] };
      save();
    }
    return S.sys;
  }
  sysState();
  const Q = new URLSearchParams(location.search);
  if (Q.get('shot') && !Q.get('fresh')) {
    S.sys.updated = true;
    if (S.sys.security < 65) S.sys.security = 65;
    save();
  }

  /* ---------------- proje dosyaları ---------------- */
  function ensureProjects() {
    const op = FSROOT.children.home.children.operator;
    if (!op.children.projects) {
      op.children.projects = { type: 'dir', children: {} };
      op.children.projects.children['hello.py'] = fsLeaf('# WYRM OS — ilk script\n# terminalde: python hello.py (simülasyon)\n\nfor i in range(3):\n    print("merhaba wyrm", i)\n');
      op.children.projects.children['notlar.md'] = fsLeaf('# Notlar\n\n- hedef: 10.20.4.23\n- hash: 5f4dcc3b5aa765d61d8327deb882cf99\n- parola: password\n');
    }
    return op.children.projects;
  }
  ensureProjects();

  /* ---------------- güncelleme bandı ---------------- */
  function bannerEl() {
    let b = document.getElementById('updbanner');
    if (b) return b;
    b = document.createElement('div');
    b.id = 'updbanner';
    b.className = 'updbanner';
    b.innerHTML = '<span class="ub-ic">⚠</span><b>SİSTEM GÜNCELLEMESİ GEREKLİ</b>' +
      '<span class="ub-sub">terminalde <code>update</code> yaz · pazar/tarayıcı/postadan önce zorunlu</span>' +
      '<button id="ubGo">Terminali aç</button>';
    const desk = document.getElementById('desktop');
    if (desk) desk.appendChild(b);
    const go = b.querySelector('#ubGo');
    if (go) go.addEventListener('click', () => openApp('terminal'));
    return b;
  }
  function syncBanner() {
    const b = bannerEl();
    if (!b) return;
    b.classList.toggle('hidden', !!sysState().updated);
  }
  setInterval(syncBanner, 1500);

  /* ---------------- uygulama kilidi ---------------- */
  const BLOCKED = ['shop', 'browser', 'mail', 'wiki'];
  const _openApp = openApp;
  openApp = function (id) {
    if (!sysState().updated && BLOCKED.includes(id)) {
      toast('önce sistemi güncelle: terminalde `update`');
      const t = openWins.get('terminal');
      if (t) t.element.style.zIndex = ++zTop;
      else _openApp('terminal');
      return;
    }
    return _openApp(id);
  };

  /* ---------------- güvenlik ---------------- */
  function secBar(v) {
    const n = Math.round(20 * v / 100);
    return '[' + '█'.repeat(n) + '░'.repeat(20 - n) + '] ' + Math.round(v) + '%';
  }
  function intrusionTick() {
    const sy = sysState();
    if (!S || !document.getElementById('desktop') || document.getElementById('desktop').classList.contains('hidden')) return;
    if (sy.hacked) {
      if (Date.now() - sy.hackedAt > 120000) {
        S.money = Math.max(0, Math.round(S.money * 0.95));
        S.rep = Math.max(0, S.rep - 50);
        sy.hackedAt = Date.now();
        sy.log.unshift('sızıntı devam ediyor: para -5%, itibar -50');
        save(); renderStatus();
        toast('sistem hâlâ ele geçirilmiş · para/itibar kaybediyorsun');
      }
      return;
    }
    const chance = (100 - sy.security) / 100 * 0.35;
    if (Math.random() < chance) {
      sy.hacked = true; sy.hackedAt = Date.now(); sy.intrusions++;
      S.money = Math.round(S.money * 0.93);
      S.rep = Math.max(0, S.rep - 120);
      sy.log.unshift('SALDIRI: bilinmeyen IP 45.13.' + (10 + Math.floor(Math.random() * 200)) + '.' + (2 + Math.floor(Math.random() * 250)));
      save(); renderStatus();
      toast('⚠ SİSTEMİNE SIZILDI · para -7%, itibar -120');
    }
  }
  setInterval(intrusionTick, 60000);

  /* ---------------- terminal komutları ---------------- */
  const EXT = window.EXT || (window.EXT = {});

  EXT.update = ctx => {
    const sy = sysState();
    if (sy.updated) {
      ctx.print('[i] sistem güncel · son güncelleme: ' + new Date(sy.lastUpdate).toLocaleString(), 'dim');
      return;
    }
    ctx.print('[*] apt update');
    const lines = [
      'Hit:1 http://wyrm.local stable InRelease',
      'Get:2 http://wyrm.local stable/main amd64 Packages [1.284 kB]',
      'Fetched 1.284 kB in 0s (4.120 kB/s)',
      'Reading package lists... Done',
      '[*] apt upgrade -y',
      'The following packages will be upgraded:',
      '  wyrm-shell wyrm-ai tor openssh-client libc6',
      '5 upgraded, 0 newly installed, 0 to remove.',
      'Setting up libc6:amd64 ...',
      'Setting up wyrm-shell ...',
      'Setting up wyrm-ai ...',
      '[+] sistem güncellendi · güvenlik +10 · risk -5'
    ];
    lines.forEach((l, i) => setTimeout(() => ctx.print(l, i === lines.length - 1 ? 'ok' : 'dim'), 220 * (i + 1)));
    setTimeout(() => {
      sy.updated = true; sy.lastUpdate = Date.now();
      sy.security = Math.min(100, sy.security + 10);
      S.heat = Math.max(0, S.heat - 5);
      save(); renderStatus(); syncBanner();
      toast('sistem güncellendi');
    }, 220 * lines.length + 200);
  };

  EXT.security = ctx => {
    const sy = sysState();
    if (ctx.a0 === '--clean') {
      if (!sy.hacked) { ctx.print('[i] temizlenecek sızıntı yok', 'dim'); return; }
      if (S.money < 500) { ctx.print('[!] temizlik için ₿500 gerekli', 'err'); return; }
      S.money -= 500; sy.hacked = false; sy.hackedAt = 0; sy.security = Math.min(100, sy.security + 5);
      sy.log.unshift('temizlik yapıldı');
      save(); renderStatus(); ctx.print('[+] sistem temizlendi · ₿500 harcandı', 'ok');
      return;
    }
    ctx.print('GÜVENLİK TARAMASI');
    ctx.print('  güncelleme: ' + (sy.updated ? 'GÜNCEL' : 'ESKİ ⚠'), sy.updated ? 'ok' : 'warn');
    ctx.print('  güvenlik:   ' + secBar(sy.security));
    ctx.print('  yerel portlar: 22/ssh, 8080/http (wyrm-shell)');
    ctx.print('  son girişler:');
    ctx.print('    10.20.4.23  ssh  ' + (sy.hacked ? 'BAŞARISIZ — şüpheli' : 'normal'), sy.hacked ? 'err' : 'dim');
    ctx.print('    10.0.4.1    lan  normal');
    if (sy.hacked) {
      ctx.print('[!] SİSTEME SIZILDI · 2 dakikada bir para/itibar kaybı', 'err');
      ctx.print('    temizle: security --clean (₿500)');
    } else {
      ctx.print('[+] aktif sızıntı yok');
    }
    if (sy.log.length) {
      ctx.print('  olay günlüğü:');
      sy.log.slice(0, 4).forEach(l => ctx.print('    · ' + l, 'dim'));
    }
  };

  EXT.apt = ctx => {
    if ((ctx.a0 === 'update') || (ctx.a0 === 'upgrade')) return EXT.update(ctx);
    ctx.print('kullanım: apt update | apt upgrade', 'warn');
  };
  /* ---------------- IDE ---------------- */
  const LANGS = { py: 'python', js: 'javascript', ts: 'typescript', md: 'markdown', txt: 'plain', json: 'json', sh: 'shell' };

  function renderIDE(body) {
    body.innerHTML = '';
    const proj = ensureProjects();
    const wrap = el('div', 'ide');
    const side = el('div', 'ide-side');
    const main = el('div', 'ide-main');
    const bar = el('div', 'ide-bar');
    const title = el('span', 'ide-title', 'untitled.txt');
    const newBtn = el('button', 'ide-btn', '+ yeni');
    const saveBtn = el('button', 'ide-btn', 'kaydet');
    const delBtn = el('button', 'ide-btn', 'sil');
    const termBtn = el('button', 'ide-btn', 'terminal');
    bar.append(title, el('span', 'ide-grow'), newBtn, saveBtn, delBtn, termBtn);
    const editorWrap = el('div', 'ide-editor-wrap');
    const gutter = el('pre', 'ide-gutter', '1');
    const ta = el('textarea', 'ide-editor');
    ta.spellcheck = false;
    editorWrap.append(gutter, ta);
    const status = el('div', 'ide-status', '');
    main.append(bar, editorWrap, status);
    wrap.append(side, main);
    body.appendChild(wrap);

    let current = null;

    const listFiles = () => {
      side.innerHTML = '<div class="ide-side-h">PROJELER</div>';
      Object.entries(proj.children).forEach(([name, file]) => {
        if (file.type !== 'file') return;
        const b = el('button', 'ide-file' + (current === name ? ' on' : ''), '<span>◆</span>' + name);
        b.addEventListener('click', () => open(name));
        side.appendChild(b);
      });
    };
    const langOf = n => LANGS[(n.split('.').pop() || 'txt')] || 'plain';
    const updateGutter = () => {
      const n = ta.value.split('\n').length;
      gutter.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
      status.textContent = langOf(current || 'untitled.txt') + '   satır ' + n + '   karakter ' + ta.value.length;
    };
    const open = name => {
      const f = proj.children[name];
      if (!f || f.type !== 'file') return;
      current = name; ta.value = f.text; title.textContent = name;
      ta.dataset.lang = langOf(name);
      listFiles(); updateGutter();
    };
    const saveFile = () => {
      const name = current || 'untitled.txt';
      proj.children[name] = { type: 'file', text: ta.value };
      const key = 'wyrm.ide.' + name;
      try { localStorage.setItem(key, ta.value); } catch (e) {}
      current = name; title.textContent = name;
      listFiles(); toast('kaydedildi: ' + name);
    };
    newBtn.addEventListener('click', () => {
      const name = prompt('dosya adı (ör. script.py)', 'yeni.txt');
      if (!name) return;
      proj.children[name] = { type: 'file', text: '' };
      open(name);
    });
    saveBtn.addEventListener('click', saveFile);
    delBtn.addEventListener('click', () => {
      if (!current) return;
      if (!confirm(current + ' silinsin mi?')) return;
      delete proj.children[current];
      try { localStorage.removeItem('wyrm.ide.' + current); } catch (e) {}
      current = null; ta.value = ''; title.textContent = 'untitled.txt';
      listFiles(); updateGutter();
    });
    termBtn.addEventListener('click', () => openApp('terminal'));
    ta.addEventListener('input', updateGutter);
    ta.addEventListener('keydown', e => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = ta.selectionStart, en = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(en);
        ta.selectionStart = ta.selectionEnd = s + 2;
        updateGutter();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveFile(); }
    });
    listFiles();
    const first = Object.keys(proj.children)[0];
    if (first) open(first); else updateGutter();
  }

  /* ---------------- APPS + i18n ---------------- */
  if (!APPS.find(a => a.id === 'ide')) {
    APPS.splice(2, 0, { id: 'ide', icon: '{ }', name: 'app.ide', sub: 'app.ide.s', w: 1000, h: 620 });
    RENDERERS.ide = renderIDE;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  /* ---------------- terminal: Tab tamamlama ---------------- */
  const CMDS = ('help ls cd pwd cat grep whoami uname date ps top free df ifconfig neofetch ' +
    'netdiscover portscope finger dirhunter subscan curl hashmate wordlist ssh privcheck sudo exfil logwipe ' +
    'jobs job mission wiki matrix force traceroute ping whois history man clear exit ' +
    'hosts creds loot graph wifi vpn ids hint smb snmpwalk hydra sqlmap update security apt').split(' ');
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const active = document.activeElement;
    if (!active || !active.closest || !active.closest('.term-line')) return;
    e.preventDefault();
    const val = active.value || '';
    const parts = val.split(/\s+/);
    const last = parts[parts.length - 1];
    const hits = CMDS.filter(c => c.startsWith(last));
    if (hits.length === 1) {
      parts[parts.length - 1] = hits[0];
      active.value = parts.join(' ') + ' ';
    } else if (hits.length > 1) {
      const out = document.querySelector('.term-out');
      if (out) {
        const d = document.createElement('div');
        d.className = 'dim';
        d.textContent = hits.join('   ');
        out.appendChild(d);
        out.scrollTop = out.scrollHeight;
      }
    }
  });

  /* ---------------- banner açılışta ---------------- */
  const tick = setInterval(() => {
    if (document.getElementById('desktop') && !document.getElementById('desktop').classList.contains('hidden')) {
      bannerEl(); syncBanner(); clearInterval(tick);
    }
  }, 400);

  /* test köprüsü */
  window.WYRM_SYS = sysState;
})();
