/* WYRM OS 3.0 — rakip WYRM'ler: bağlan, hackle, çal, backdoor bırak */
'use strict';

(function () {
  const RIVALS = [
    {
      id: 'hex', name: 'hex', ip: '10.66.0.11', host: 'hex-node', sec: 1, wallet: 900,
      files: [{ id: 'scanner', name: 'hex-scanner.tool', desc: 'tarama aracı', effect: 'skill', content: 'module: scan\nthreads: 64\nnot: hedefe 3 kez dokunma' }],
      lines: ['buraya nasıl geldin?', 'iyi iş, ama bedeli var.']
    },
    {
      id: 'nyx', name: 'nyx', ip: '10.66.0.12', host: 'nyx-relay', sec: 2, wallet: 1600,
      files: [{ id: 'proxy', name: 'nyx-proxy.bin', desc: 'proxy zinciri', effect: 'heat', content: 'chain: 4 hop\nexit: NL\nlog: off' }],
      lines: ['kapıyı açık bıraktım, aptal.', 'bir daha denersen görürsün.']
    },
    {
      id: 'c0re', name: 'c0re', ip: '10.66.0.13', host: 'core-dump', sec: 3, wallet: 3200,
      files: [{ id: 'miner', name: 'core-miner.py', desc: 'verimli madenci', effect: 'miner', content: '#!/py\n# wrc miner v3\npool: 10.66.0.1\n' }],
      lines: ['beni hacklemek mi? cesur.', 'seni izliyorum.']
    }
  ];

  function ws() {
    if (!S.wyrms) S.wyrms = {};
    RIVALS.forEach(r => {
      if (!S.wyrms[r.id]) S.wyrms[r.id] = { scanned: false, hacked: false, backdoor: false, stolen: [], relation: 0, hits: 0, ally: false };
    });
    return S.wyrms;
  }
  function byIp(ip) { return RIVALS.find(r => r.ip === ip); }
  function state(id) { return ws()[id]; }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function hack(r) {
    const st = state(r.id);
    if (st.hacked) return { ok: true, msg: tr('wyrm.already') };
    if (!st.scanned) return { ok: false, msg: tr('wyrm.scanFirst') };
    const skill = (S.skills && S.skills.unlocked && S.skills.unlocked['web.injection']) ? 0.15 : 0;
    const chance = 0.55 + skill - r.sec * 0.08;
    if (Math.random() < chance) {
      st.hacked = true; st.hits++;
      try { if (window.WYRM_V4 && WYRM_V4.memory) WYRM_V4.memory(r.id, 'hack'); } catch (e) {}
      S.rep += 80;
      save(); renderStatus();
      if (window.Sfx) Sfx.ok();
      return { ok: true, msg: tr('wyrm.hacked') };
    }
    S.heat = Math.min(100, (S.heat || 0) + 12);
    st.relation -= 1;
    save(); renderStatus();
    if (window.Sfx) Sfx.err();
    return { ok: false, msg: tr('wyrm.failed') };
  }

  function steal(r, fileId) {
    const st = state(r.id);
    if (!st.hacked && !st.backdoor) return tr('wyrm.needAccess');
    const f = r.files.find(x => x.id === fileId) || r.files[0];
    if (st.stolen.includes(f.id)) return tr('wyrm.stolen');
    st.stolen.push(f.id);
    try { if (window.WYRM_V4 && WYRM_V4.memory) WYRM_V4.memory(r.id, 'steal ' + f.name); } catch (e) {}
    const home = FSROOT.children.home.children.operator;
    if (!home.children.tools) home.children.tools = { type: 'dir', children: {} };
    home.children.tools.children[f.name] = fsLeaf('stolen from ' + r.name + ' · ' + f.desc);
    if (f.effect === 'heat') S.heat = Math.max(0, (S.heat || 0) - 12);
    if (f.effect === 'miner' && window.WYRM_SRV) { const s = WYRM_SRV.sv(); s.boost = (s.boost || 0) + 1; save(); }
    if (f.effect === 'skill' && S.skills) S.skills.points += 1;
    const cash = Math.floor(r.wallet * 0.3);
    r.wallet -= cash; S.money += cash;
    save(); renderStatus();
    if (window.Sfx) Sfx.coin();
    return f.name + ' + ₿' + cash;
  }

  function listFiles(r) {
    const st = state(r.id);
    if (!st.hacked && !st.backdoor) return null;
    return r.files.map(f => ({ ...f, taken: st.stolen.includes(f.id) }));
  }

  function catFile(r, fname) {
    const st = state(r.id);
    if (!st.hacked && !st.backdoor) return null;
    const f = r.files.find(x => x.name === fname) || r.files.find(x => x.id === fname);
    if (!f) return null;
    return f.content || '(ikili dosya)';
  }

  function ally(r) {
    const st = state(r.id);
    if (!st.hacked) return tr('wyrm.needAccess');
    if (st.ally) return tr('wyrm.already');
    st.ally = true; st.relation = 1;
    try { if (window.WYRM_V4 && WYRM_V4.memory) WYRM_V4.memory(r.id, 'ally'); } catch (e) {}
    S.rep += 60; save(); renderStatus();
    return tr('wyrm.allyOk');
  }

  function backdoor(r) {
    const st = state(r.id);
    if (!st.hacked) return tr('wyrm.needAccess');
    if (st.backdoor) return tr('wyrm.already');
    st.backdoor = true; save();
    return tr('wyrm.backdoor');
  }

  /* rakip WYRM'ler birbirine saldırır */
  function rivalFight() {
    const a = RIVALS[Math.floor(Math.random() * RIVALS.length)];
    let b = a;
    while (b === a) b = RIVALS[Math.floor(Math.random() * RIVALS.length)];
    const loser = Math.random() < 0.5 ? a : b;
    const winner = loser === a ? b : a;
    loser.wallet = Math.max(0, Math.floor(loser.wallet * 0.7));
    const st = state(loser.id);
    st.hacked = false; st.backdoor = false; st.scanned = false;
    st.relation -= 1;
    S.rivalNews = S.rivalNews || [];
    S.rivalNews.unshift(winner.name + ' → ' + loser.name + ' düğümünü düşürdü');
    S.rivalNews = S.rivalNews.slice(0, 8);
    save();
    toast('◈ ' + winner.name + ', ' + loser.name + ' düğümünü düşürdü (fırsat)');
    return winner.name + '>' + loser.name;
  }
  setInterval(() => { if (typeof SHOT !== 'undefined' && SHOT) return; rivalFight(); }, 240000);

  /* karşı saldırı */
  function retaliate() {
    const st = ws();
    RIVALS.forEach(r => {
      const s = st[r.id];
      if (s.hacked && !s.backdoor && !s.ally && s.relation < 0 && Math.random() < 0.25) {
        const loss = Math.max(1, Math.floor((S.money || 0) * 0.05));
        S.money -= loss;
        S.heat = Math.min(100, (S.heat || 0) + 10);
        toast(r.name + ' karşı saldırdı: -₿' + loss);
        if (window.Sfx) Sfx.alarm();
        save(); renderStatus();
      }
    });
  }
  setInterval(retaliate, 90000);

  /* ---------------- uygulama ---------------- */
  let viewId = null;

  function renderWyrms(body) {
    body.innerHTML = '';
    const wrap = el('div', 'wyrm-app');
    const rv = viewId ? RIVALS.find(x => x.id === viewId) : null;
    if (rv) {
      const s = state(rv.id);
      const head = el('div', 'wy-head');
      head.innerHTML = '<b>WYRM@' + rv.ip + '</b><span class="muted">' + rv.host + ' · sec ' + rv.sec + ' · ₿' + rv.wallet + '</span>';
      wrap.appendChild(head);
      const back = el('button', 'mini', '← geri');
      back.addEventListener('click', () => { viewId = null; renderWyrms(body); });
      wrap.appendChild(back);
      const desk = el('div', 'wy-desk');
      desk.innerHTML = '<div class="wy-deskbar">' + (s.ally ? 'ITTIFAK' : 'HEDEF') + ' · ' + (s.backdoor ? 'BACKDOOR' : 'OTURUM') + '</div>';
      rv.files.forEach(f => {
        const row = el('div', 'wy-file', '<span>' + f.name + (s.stolen.includes(f.id) ? ' ✔' : '') + '</span>');
        const catB = el('button', 'mini', 'CAT');
        catB.addEventListener('click', () => toast((catFile(rv, f.name) || '').slice(0, 100)));
        const getB = el('button', 'mini', 'ÇEK');
        getB.addEventListener('click', () => { toast(steal(rv, f.id)); renderWyrms(body); });
        row.append(catB, getB);
        desk.appendChild(row);
      });
      wrap.appendChild(desk);
      const acts = el('div', 'wy-btns');
      acts.innerHTML = '<button id="wvAlly">ALLY</button><button id="wvBd">BACKDOOR</button><button id="wvCmd">TERMİNAL</button>';
      wrap.appendChild(acts);
      acts.querySelector('#wvAlly').addEventListener('click', () => { toast(ally(rv)); renderWyrms(body); });
      acts.querySelector('#wvBd').addEventListener('click', () => { toast(backdoor(rv)); renderWyrms(body); });
      acts.querySelector('#wvCmd').addEventListener('click', () => { closeApp('wyrms'); openApp('terminal'); if (window.WYRM_GUIDE) WYRM_GUIDE.prefill('wyrm cat ' + rv.ip + ' '); });
      body.appendChild(wrap);
      return;
    }
    wrap.innerHTML = '<div class="wy-head"><b>RAKİP WYRM\'LER</b><span class="muted">' + tr('wyrm.note') + '</span></div>' +
      ((S.rivalNews && S.rivalNews.length) ? '<div class="wy-news">' + S.rivalNews[0] + '</div>' : '');
    RIVALS.forEach(r => {
      const s = state(r.id);
      const card = el('div', 'wy-card' + (s.hacked ? ' own' : ''));
      card.innerHTML =
        '<div class="wy-top"><b>' + r.name + '</b><span>' + r.ip + ' · ' + r.host + ' · sec ' + r.sec + '</span></div>' +
        '<div class="wy-status">' + (s.hacked ? (s.backdoor ? tr('wyrm.backdoored') : tr('wyrm.hackedState')) : (s.scanned ? tr('wyrm.scanned') : tr('wyrm.unknown'))) + '</div>' +
        '<div class="wy-wallet">₿' + r.wallet + '</div>' +
        '<div class="wy-btns">' +
        '<button data-a="scan">SCAN</button>' +
        '<button data-a="hack"' + (s.hacked ? ' disabled' : '') + '>HACK</button>' +
        '<button data-a="steal"' + ((s.hacked || s.backdoor) ? '' : ' disabled') + '>STEAL</button>' +
        '<button data-a="backdoor"' + (s.hacked && !s.backdoor ? '' : ' disabled') + '>BACKDOOR</button>' +
        '<button data-a="ally"' + (s.hacked && !s.ally ? '' : ' disabled') + '>ALLY</button>' +
        '</div>';
      if (s.hacked || s.backdoor) {
        const fl = el('div', 'wy-files');
        r.files.forEach(f => {
          const row = el('div', 'wy-file',
            '<span>' + f.name + (s.stolen.includes(f.id) ? ' ✔' : '') + '</span>');
          const catB = el('button', 'mini', 'CAT');
          catB.addEventListener('click', () => toast((catFile(r, f.name) || '').slice(0, 80)));
          const getB = el('button', 'mini', 'ÇEK');
          getB.addEventListener('click', () => { toast(steal(r, f.id)); renderWyrms(body); });
          row.append(catB, getB);
          fl.appendChild(row);
        });
        card.appendChild(fl);
      }
      const top = card.querySelector('.wy-top');
      if (top) top.addEventListener('click', () => { viewId = r.id; renderWyrms(body); });
      wrap.appendChild(card);
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (a === 'scan') { s.scanned = true; save(); toast(r.ip + ' tarandı'); renderWyrms(body); }
        if (a === 'hack') { const res = hack(r); toast(res.msg); renderWyrms(body); }
        if (a === 'steal') { const res = steal(r); toast(res); renderWyrms(body); }
        if (a === 'backdoor') { toast(backdoor(r)); renderWyrms(body); }
        if (a === 'ally') { toast(ally(r)); renderWyrms(body); }
      }));
    });
    body.appendChild(wrap);
  }

  if (!APPS.find(a => a.id === 'wyrms')) {
    APPS.splice(10, 0, { id: 'wyrms', icon: '◈', name: 'app.wyrms', sub: 'app.wyrms.s', w: 860, h: 600 });
    RENDERERS.wyrms = renderWyrms;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  const EXT = window.EXT || (window.EXT = {});
  EXT.wyrm = ctx => {
    const sub = ctx.a0 || 'list';
    const ip = ctx.a1 || '';
    const r = byIp(ip) || RIVALS.find(x => x.id === ip);
    if (sub === 'list' || sub === 'status') {
      ctx.print('RAKİP WYRM\'LER');
      RIVALS.forEach(x => {
        const s = state(x.id);
        ctx.print('  ' + x.name.padEnd(5) + x.ip.padEnd(13) + (s.hacked ? (s.backdoor ? 'BACKDOOR' : 'HACKLENDİ') : s.scanned ? 'tarandı' : 'bilinmiyor'));
      });
      ctx.print('  wyrm scan <ip> · wyrm hack <ip> · wyrm steal <ip> · wyrm backdoor <ip>', 'dim');
      return;
    }
    if (sub === 'desktop') {
      viewId = r.id; save(); openApp('wyrms');
      if (ctx && ctx.print) ctx.print('[+] masaüstü açıldı: ' + r.host, 'ok');
      return;
    }
    if (sub === 'memory') {
      const mem = (S.npc2 && S.npc2.memory && S.npc2.memory[r.id]) || [];
      ctx.print('HAFIZA · ' + r.name + ' · ilişki ' + ((S.npc2 && S.npc2.relations && S.npc2.relations[r.id]) || 0));
      mem.forEach(m => ctx.print('  · ' + m));
      return;
    }
    if (sub === 'news') {
      ctx.print('WYRM HABERLERİ');
      (S.rivalNews || []).forEach(n => ctx.print('  · ' + n));
      return;
    }
    if (!r) { ctx.print('[!] bilinmeyen WYRM: ' + ip, 'err'); return; }
    const s = state(r.id);
    if (sub === 'scan') {
      s.scanned = true; save();
      ctx.print('[+] ' + r.host + ' · ' + r.ip + ' · sec ' + r.sec + ' · cüzdan ₿' + r.wallet, 'ok');
      ctx.print('    hack için: wyrm hack ' + r.ip, 'dim');
      return;
    }
    if (sub === 'hack') {
      if (!s.scanned) { ctx.print('[!] ' + tr('wyrm.scanFirst'), 'err'); return; }
      const res = hack(r);
      ctx.print((res.ok ? '[+] ' : '[!] ') + res.msg, res.ok ? 'ok' : 'err');
      if (res.ok) ctx.print('    dosyalar: wyrm steal ' + r.ip + ' · arka kapı: wyrm backdoor ' + r.ip, 'dim');
      return;
    }
    if (sub === 'steal') {
      const out = steal(r, ctx.a2 || '');
      ctx.print('[+] ' + out, 'ok');
      return;
    }
    if (sub === 'connect') {
      if (!s.hacked && !s.backdoor) { ctx.print('[!] ' + tr('wyrm.needAccess'), 'err'); return; }
      ctx.print('WYRM@' + r.ip + ' · ' + r.host);
      ctx.print('  cüzdan: ₿' + r.wallet + ' · savunma: ' + r.sec + ' · ittifak: ' + (s.ally ? 'var' : 'yok'));
      ctx.print('  dosyalar: ' + r.files.map(f => f.name + (s.stolen.includes(f.id) ? ' (alındı)' : '')).join(', '));
      return;
    }
    if (sub === 'desktop') {
      viewId = r.id; save(); openApp('wyrms');
      if (ctx && ctx.print) ctx.print('[+] masaüstü açıldı: ' + r.host, 'ok');
      return;
    }
    if (sub === 'memory') {
      const mem = (S.npc2 && S.npc2.memory && S.npc2.memory[r.id]) || [];
      ctx.print('HAFIZA · ' + r.name + ' · ilişki ' + ((S.npc2 && S.npc2.relations && S.npc2.relations[r.id]) || 0));
      mem.forEach(m => ctx.print('  · ' + m));
      return;
    }
    if (sub === 'news') {
      ctx.print('WYRM HABERLERİ');
      (S.rivalNews || []).forEach(n => ctx.print('  · ' + n));
      return;
    }
    if (sub === 'ls') {
      const list = listFiles(r);
      if (!list) { ctx.print('[!] ' + tr('wyrm.needAccess'), 'err'); return; }
      ctx.print('WYRM@' + r.ip + ' ~/files');
      list.forEach(f => ctx.print('  ' + (f.taken ? '✔' : '·') + ' ' + f.name.padEnd(22) + f.desc));
      return;
    }
    if (sub === 'cat') {
      const txt = catFile(r, ctx.a2 || '');
      if (txt == null) { ctx.print('[!] dosya yok veya erişim yok', 'err'); return; }
      ctx.print(txt);
      return;
    }
    if (sub === 'ally') {
      ctx.print('[+] ' + ally(r), 'ok');
      return;
    }
    if (sub === 'backdoor') {
      const out = backdoor(r);
      ctx.print('[+] ' + out, 'ok');
      return;
    }
    ctx.print('wyrm scan|hack|steal|backdoor|connect|ally|ls|cat|desktop <ip> [dosya]', 'dim');
  };

  window.WYRM_RIVALS = { RIVALS, state, hack, steal, backdoor, escapeHtml, rivalFight };
})();
