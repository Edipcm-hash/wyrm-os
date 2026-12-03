/* WYRM OS 3.0 — genişleme paketi: Wi-Fi exposure, kargo, phishing, hideout, rütbe */
'use strict';

(function () {
  const WIFI_NAMES = ['EV-WYRM', 'KAFE-5G', 'OTEL-LOBBY', 'OFIS-2.4G', 'KOMSU_TP', 'MEGAFON-FREE'];
  let lastPassive = 0;

  function ex() {
    if (!S.wifi2) S.wifi2 = { ssid: 'EV-WYRM', exposure: 0 };
    if (!S.orders) S.orders = [];
    if (!S.phish) S.phish = [];
    if (!S.hideout) S.hideout = { rack: 0, cooling: 0, security: 0, desk: 0 };
    if (!S.crew) S.crew = [];
    if (!S.licenses) S.licenses = {};
    if (!S.upg) S.upg = { slots: 0 };
    if (!S.toolLvl) S.toolLvl = { portscope: 1, hydra: 1, sqlmap: 1 };
    if (!S.police) S.police = { strikes: 0, raids: 0 };
    return { wifi: S.wifi2, orders: S.orders, phish: S.phish, hide: S.hideout, crew: S.crew };
  }

  const RANKS = [
    [0, 'script kiddie'], [500, 'çaylak'], [1500, 'operatör'], [3000, 'gölge'],
    [6000, 'uzman'], [10000, 'hayalet'], [20000, 'efsane']
  ];
  function rankIdx() {
    let i = 0;
    RANKS.forEach((r, k) => { if ((S.rep || 0) >= r[0]) i = k; });
    return i;
  }

  /* hideout asenkron baskını */
  function hideoutAttack() {
    if (S.defense && S.defense.active) return false;
    toast('◈ HIDEOUT BASKINI — defense scan → patch');
    if (window.WYRM_DEFENSE) WYRM_DEFENSE.start(35, true);
    return true;
  }
  setInterval(() => {
    if (typeof SHOT !== 'undefined' && SHOT) return;
    const d = document.getElementById('desktop');
    if (!d || d.classList.contains('hidden')) return;
    const sec = (S.hideout && S.hideout.security) || 0;
    if (Math.random() < 0.18 - sec * 0.03) hideoutAttack();
  }, 150000);

  /* ---- tikler ---- */
  setInterval(() => {
    const w = ex().wifi;
    w.exposure = Math.min(100, w.exposure + 2);
    if (w.exposure >= 100) {
      w.exposure = 0;
      S.heat = Math.min(100, (S.heat || 0) + 15);
      toast('Wi-Fi maruz kaldı: risk +15 · ağ değiştir');
      if (typeof saveSoon === 'function') saveSoon(); else save();
      renderStatus();
    }
  }, 10000);

  setInterval(() => {
    const now = Date.now();
    ex().orders.forEach(o => { if (!o.ready && now >= o.at + 60000) o.ready = true; });
    ex().phish.forEach(p => {
      if (p.done || now < p.at + 45000) return;
      p.done = true;
      if (p.success) {
        S.money += 900;
        const H = hackState();
        H.found = H.found || [];
        H.found.push({ ip: p.target, u: 'hedef', p: 'yem123' });
        toast('phishing başarılı: +₿900 · kimlik kaydedildi');
      } else {
        S.heat = Math.min(100, (S.heat || 0) + 8);
        toast('phishing yuttu: risk +8');
      }
      save(); renderStatus();
    });
    const h = ex().hide;
    if (Date.now() - lastPassive >= 60000) {
      lastPassive = Date.now();
      const passive = h.desk * 2 + ex().crew.length * 2;
      if (passive) { S.money += passive; if (typeof saveSoon === 'function') saveSoon(); else save(); renderStatus(); }
    }
  }, 5000);

  /* ---- işlemler ---- */
  function hop() {
    const w = ex().wifi;
    const cur = w.ssid;
    let n = cur;
    while (n === cur) n = WIFI_NAMES[Math.floor(Math.random() * WIFI_NAMES.length)];
    w.ssid = n; w.exposure = 0;
    S.heat = Math.max(0, (S.heat || 0) - 6);
    save(); renderStatus();
    return n;
  }

  function order() {
    ex();
    if ((S.money || 0) < 800) return null;
    S.money -= 800;
    const o = { at: Date.now(), ready: false, id: 'K' + (S.orders.length + 1) };
    S.orders.push(o); save(); renderStatus();
    return o.id;
  }

  function pickup() {
    ex();
    const o = S.orders.find(x => x.ready);
    if (!o) return null;
    S.orders = S.orders.filter(x => x !== o);
    const roll = Math.random();
    if (roll < 0.2) { save(); return { kind: 'empty' }; }
    if (roll < 0.85) {
      S.money += 300;
      const home = FSROOT.children.home.children.operator;
      if (!home.children.tools) home.children.tools = { type: 'dir', children: {} };
      home.children.tools.children['kargo-' + o.id + '.tool'] = fsLeaf('kargo paketi · ' + o.id);
      save(); renderStatus();
      return { kind: 'tool', id: o.id };
    }
    S.money += 1200; save(); renderStatus();
    return { kind: 'bonus' };
  }

  const TARGETS = [
    { id: 'ceo', name: 'CEO', interest: 'para' },
    { id: 'memur', name: 'Memur', interest: 'kargo' },
    { id: 'ogrenci', name: 'Öğrenci', interest: 'oyun' }
  ];
  const TEMPLATES = [
    { id: 'banka', name: 'Banka girişi', interest: 'para' },
    { id: 'kargo', name: 'Kargo teslim', interest: 'kargo' },
    { id: 'oyun', name: 'Oyun beta daveti', interest: 'oyun' }
  ];
  function phish(targetId, templateId) {
    ex();
    const t = TARGETS.find(x => x.id === targetId);
    const tp = TEMPLATES.find(x => x.id === templateId);
    if (!t || !tp) return null;
    if ((S.money || 0) < 100) return null;
    S.money -= 100;
    const p = { at: Date.now(), done: false, target: t.id, success: t.interest === tp.interest || Math.random() < 0.3 };
    S.phish.push(p); save(); renderStatus();
    return p;
  }

  function upgradeSlots() {
    if ((S.money || 0) < 2500) return false;
    if (S.upg.slots >= 3) return false;
    S.money -= 2500; S.upg.slots++; save(); renderStatus();
    return true;
  }
  function toolUp(name) {
    const lvl = S.toolLvl[name] || 1;
    if (lvl >= 5) return false;
    const cost = 800 * lvl;
    if ((S.money || 0) < cost) return false;
    S.money -= cost; S.toolLvl[name] = lvl + 1; save(); renderStatus();
    return true;
  }

  function hideoutUp(key, cost) {
    if ((S.money || 0) < cost) return false;
    S.money -= cost; S.hideout[key]++; save(); renderStatus();
    return true;
  }

  /* ---- uygulama ---- */
  function renderEmpire(body) {
    body.innerHTML = '';
    const w = ex();
    const wrap = el('div', 'emp');
    wrap.innerHTML =
      '<div class="emp-head"><b>İMPARATORLUK</b><span class="muted">ritim · depo · sosyal</span></div>' +
      '<div class="emp-tabs">' +
      '<button data-t="wifi" class="on">Wi-Fi</button>' +
      '<button data-t="kargo">Kargo</button>' +
      '<button data-t="phish">Phishing</button>' +
      '<button data-t="hide">Hideout</button>' +
      '<button data-t="rank">Rütbe</button>' +
      '</div><div class="emp-body"></div>';
    body.appendChild(wrap);
    const v = wrap.querySelector('.emp-body');

    function wifiTab() {
      const wir = ex().wifi;
      v.innerHTML = '<div class="emp-row"><span>ağ</span><b>' + wir.ssid + '</b></div>' +
        '<div class="emp-row"><span>maruz kalma</span><b>%' + Math.round(wir.exposure) + '</b></div>' +
        '<div class="bar"><i style="width:' + wir.exposure + '%"></i></div>' +
        '<div class="emp-note">Ağda kaldıkça maruz kalma artar; %100 olunca risk +15. Ağ değiştir.</div>' +
        '<button class="emp-btn" id="hop">AĞ DEĞİŞTİR</button>';
      v.querySelector('#hop').addEventListener('click', () => { toast('yeni ağ: ' + hop()); wifiTab(); });
    }
    function kargoTab() {
      v.innerHTML = '<div class="emp-row"><span>sipariş</span><b>₿800</b></div>' +
        (ex().orders.length ? ex().orders.map(o => '<div class="emp-row"><span>' + o.id + '</span><b>' + (o.ready ? 'HAZIR' : Math.ceil((o.at + 60000 - Date.now()) / 1000) + ' sn') + '</b></div>').join('') : '<div class="emp-note">sipariş yok</div>') +
        '<div class="emp-btns"><button class="emp-btn" id="ord">SİPARİŞ VER</button><button class="emp-btn" id="pick">TESLİM AL</button></div>' +
        '<div class="emp-note">%20 boş kutu · %65 araç · %15 bonus</div>';
      v.querySelector('#ord').addEventListener('click', () => { const id = order(); toast(id ? 'sipariş: ' + id : 'yetersiz bakiye'); kargoTab(); });
      v.querySelector('#pick').addEventListener('click', () => {
        const r = pickup();
        if (!r) toast('hazır paket yok');
        else toast(r.kind === 'tool' ? 'araç geldi: ' + r.id : r.kind === 'bonus' ? 'bonus ₿1200' : 'boş kutu (dolandırıldın)');
        kargoTab();
      });
    }
    function phishTab() {
      v.innerHTML = '<div class="emp-note">Hedefin ilgi alanına uygun şablon seç.</div>' +
        TARGETS.map(t => '<div class="emp-row"><span>' + t.name + ' · ilgi: ' + t.interest + '</span>' +
          '<span>' + TEMPLATES.map(tp => '<button class="mini" data-p="' + t.id + ':' + tp.id + '">' + tp.name + '</button>').join('') + '</span></div>').join('') +
        '<div class="emp-note">gönderim ₿100 · sonuç ~45 sn · başarısız risk +8</div>' +
        (ex().phish.slice(-4).map(p => '<div class="emp-row"><span>' + p.target + '</span><b>' + (p.done ? (p.success ? 'BAŞARILI' : 'YUTTU') : 'bekliyor') + '</b></div>').join(''));
      v.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
        const [t, tp] = b.dataset.p.split(':');
        toast(phish(t, tp) ? 'yem gönderildi' : 'yetersiz bakiye');
        phishTab();
      }));
    }
    function hideTab() {
      const h = ex().hide;
      const rows = [
        ['rack', 'iş slotu +1', 2500], ['cooling', 'madencilik aşınması −', 1800],
        ['security', 'baskın riski −%3', 2000], ['desk', 'pasif gelir +₿2/dk', 1500]
      ];
      v.innerHTML = rows.map(([k, d, c]) =>
        '<div class="emp-row"><span>' + k + ' · ' + d + '</span><b>sv ' + h[k] + ' · ₿' + c + '</b></div>').join('') +
        '<div class="emp-btns">' + rows.map(([k, , c]) => '<button class="mini" data-h="' + k + ':' + c + '">' + k + ' YÜKSELT</button>').join('') + '</div>' +
        '<div class="emp-row"><span>freelancer</span><b>' + ex().crew.length + ' kişi · +₿2/dk</b></div>' +
        '<button class="emp-btn" id="hire">İŞE AL (₿5000)</button>' +
        '<div class="emp-note">pasif gelir: ₿' + (h.desk * 2 + ex().crew.length * 2) + '/dk</div>';
      v.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => {
        const [k, c] = b.dataset.h.split(':');
        toast(hideoutUp(k, parseInt(c, 10)) ? 'yükseltildi' : 'yetersiz bakiye');
        hideTab();
      }));
      v.querySelector('#hire').addEventListener('click', () => {
        if ((S.money || 0) < 5000) { toast('yetersiz bakiye'); return; }
        S.money -= 5000; S.crew.push('freelancer-' + (S.crew.length + 1)); save(); renderStatus();
        toast('freelancer işe alındı'); hideTab();
      });
    }
    function rankTab() {
      const i = rankIdx();
      v.innerHTML = '<div class="emp-row"><span>rütbe</span><b>' + RANKS[i][1] + '</b></div>' +
        '<div class="emp-row"><span>saygınlık</span><b>' + (S.rep || 0) + '</b></div>' +
        '<div class="bar"><i style="width:' + Math.min(100, (S.rep || 0) / 200) + '%"></i></div>' +
        '<div class="emp-note">' + (i < RANKS.length - 1 ? 'sonraki: ' + RANKS[i + 1][1] + ' · ' + RANKS[i + 1][0] + ' rep' : 'en üst rütbe') + '</div>' +
        '<button class="emp-btn" id="lic">LİSANS AL (₿1500)</button>' +
        '<div class="emp-note">lisanslar: ' + (Object.keys(S.licenses).join(', ') || 'yok') + '</div>';
      v.querySelector('#lic').addEventListener('click', () => {
        if ((S.money || 0) < 1500) { toast('yetersiz bakiye'); return; }
        S.money -= 1500; S.licenses['lisans-' + (Object.keys(S.licenses).length + 1)] = true;
        save(); renderStatus(); toast('lisans alındı'); rankTab();
      });
    }

    wrap.querySelectorAll('.emp-tabs button').forEach(b => b.addEventListener('click', () => {
      wrap.querySelectorAll('.emp-tabs button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      ({ wifi: wifiTab, kargo: kargoTab, phish: phishTab, hide: hideTab, rank: rankTab })[b.dataset.t]();
    }));
    wifiTab();
  }

  if (!APPS.find(a => a.id === 'empire')) {
    APPS.splice(12, 0, { id: 'empire', icon: '⌂', name: 'app.empire', sub: 'app.empire.s', w: 880, h: 620 });
    RENDERERS.empire = renderEmpire;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  const EXT = window.EXT || (window.EXT = {});
  EXT.hop = ctx => { ctx.print('[+] yeni ağ: ' + hop(), 'ok'); };
  EXT.exposure = ctx => { ctx.print('Wi-Fi: ' + ex().wifi.ssid + ' · maruz %' + Math.round(ex().wifi.exposure)); };
  EXT.order = ctx => { const id = order(); ctx.print(id ? '[+] sipariş: ' + id : '[!] yetersiz bakiye', id ? 'ok' : 'err'); };
  EXT.pickup = ctx => {
    const r = pickup();
    if (!r) { ctx.print('[!] hazır paket yok', 'warn'); return; }
    ctx.print(r.kind === 'tool' ? '[+] araç geldi: ' + r.id : r.kind === 'bonus' ? '[+] bonus: ₿1200' : '[!] boş kutu', r.kind === 'empty' ? 'err' : 'ok');
  };
  EXT.phish = ctx => {
    const p = phish(ctx.a0, ctx.a1);
    ctx.print(p ? '[+] yem gönderildi: ' + ctx.a0 + ' · ' + ctx.a1 : '[!] hedef/şablon/bakiye', p ? 'ok' : 'err');
  };
  EXT.rank = ctx => {
    const i = rankIdx();
    ctx.print('RÜTBE: ' + RANKS[i][1] + ' · rep ' + (S.rep || 0));
    RANKS.forEach((r, k) => ctx.print('  ' + (k === i ? '▶' : ' ') + ' ' + r[1] + ' · ' + r[0]));
  };
  EXT.upgrade = ctx => {
    if (ctx.a0 === 'slots') ctx.print(upgradeSlots() ? '[+] iş slotu +1' : '[!] yetersiz/yetkisiz', upgradeSlots ? 'ok' : 'err');
    else if (['portscope', 'hydra', 'sqlmap'].includes(ctx.a0)) ctx.print(toolUp(ctx.a0) ? '[+] ' + ctx.a0 + ' seviye ' + S.toolLvl[ctx.a0] : '[!] yetersiz', 'ok');
    else ctx.print('upgrade slots | portscope | hydra | sqlmap', 'dim');
  };
  EXT.perf = ctx => {
    const nodes = document.querySelectorAll('*').length;
    const heap = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576 * 10) / 10 : -1;
    ctx.print('PERF · düğüm: ' + nodes + ' · heap: ' + heap + ' MB · iş: ' + JOBS.length + ' · dil: ' + window.LANG);
    let f = 0; const t0 = performance.now();
    const loop = () => { f++; if (performance.now() - t0 < 500) requestAnimationFrame(loop); else ctx.print('  fps ≈ ' + Math.round(f / ((performance.now() - t0) / 1000))); };
    requestAnimationFrame(loop);
  };

  EXT.police = ctx => {
    const p = S.police;
    ctx.print('POLİS · yakalanma: ' + p.strikes + '/3 · baskın: ' + p.raids);
    ctx.print('  3. yakalanmada baskın: para −%15, donanım −25, rep −200', 'dim');
  };

  window.WYRM_EMP = { ex, hop, order, pickup, phish, rankIdx, upgradeSlots, toolUp, hideoutUp, hideoutAttack, TARGETS, TEMPLATES };
})();
