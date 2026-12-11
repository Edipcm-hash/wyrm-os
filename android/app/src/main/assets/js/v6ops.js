/* WYRM OS 6.0 — Operasyon 2.0: istihbarat → plan → uygulama → kaçış */
'use strict';

(function () {
  const EXT = window.EXT || (window.EXT = {});
  const OPS = [
    {
      id: 'op1', name: 'Ayna Bank', target: 'Meridyen Bank',
      brief: 'Kasa transferlerini kanıtla; ama önce kamerayı gör.',
      intel: 'Kamera 2. katta. Açık servis SMB. Gece 02:00 vardiyası.',
      q: 'Açık servis hangisi?', opts: ['SMB', 'SSH', 'HTTP'], c: 0,
      reward: 4200, heat: 8, news: 'Meridyen Bank gece yarısı ihlal edildi.'
    },
    {
      id: 'op2', name: 'Liman Defteri', target: 'Harbor Logistics',
      brief: 'Konşimento defterini al; hangi konteyner olduğunu bil.',
      intel: 'Defter konteyner 44’te. Parola liman2026. Kamera yok.',
      q: 'Hangi konteyner?', opts: ['44', '12', '7'], c: 0,
      reward: 3600, heat: 6, news: 'Liman’da bir konteyner kayıp.'
    },
    {
      id: 'op3', name: 'Kule Sızıntısı', target: 'KULE',
      brief: 'KULE’nin 7. katındaki yedeği al; sahte sertifikayı kullan.',
      intel: 'Yedek 7. katta. Sahte sertifika kimlik katmanında. Saat 03:33.',
      q: 'Yedek hangi katta?', opts: ['3', '7', '9'], c: 1,
      reward: 6400, heat: 14, news: 'KULE arşivinde yetkisiz erişim.'
    },
    {
      id: 'op4', name: 'Nova Health', target: 'Nova Health',
      brief: 'Hasta kayıtlarını al; katı ve VPN açığını doğru bil.',
      intel: 'Kayıtlar 3. katta. VPN zafiyeti var. Gece vardiyası.',
      q: 'Kayıtlar hangi katta?', opts: ['2', '3', '5'], c: 1,
      reward: 5200, heat: 10, news: 'Nova Health kayıtları sızdı.'
    },
    {
      id: 'op5', name: 'City Hall', target: 'City Hall',
      brief: 'İhale dosyasını al; doğru odayı bul.',
      intel: 'Dosya oda 12’de. Memur parolası 2026. Kamera yok.',
      q: 'Dosya hangi odada?', opts: ['12', '4', '9'], c: 0,
      reward: 4800, heat: 8, news: 'Belediye ihale dosyası kayıp.'
    },
    {
      id: 'op6', name: 'Port Authority', target: 'Port Authority',
      brief: 'Rıhtım kayıtlarını al; konteyneri doğrula.',
      intel: 'Konteyner 44, rıhtım 2. Kameralar kapalı.',
      q: 'Hangi rıhtım?', opts: ['1', '2', '4'], c: 1,
      reward: 5600, heat: 11, news: 'Liman kayıtlarında oynama.'
    },
    {
      id: 'op7', name: 'Campus Leak', target: 'University',
      brief: 'Öğrenci veritabanını al; .git açığını kullan.',
      intel: 'Veritabanı B binasında. .git açığı var.',
      q: 'Hangi bina?', opts: ['A', 'B', 'C'], c: 1,
      reward: 4400, heat: 7, news: 'Kampüs veritabanı ihlali.'
    },
    {
      id: 'op8', name: 'Grid Blackout', target: 'Energy Grid',
      brief: 'SCADA erişimini kanıtla; karartma saatini bil.',
      intel: 'Karartma 21:00. Alt istasyon 3. Jeneratör açık.',
      q: 'Karartma saati?', opts: ['18:00', '21:00', '03:00'], c: 1,
      reward: 6200, heat: 15, news: 'Enerji şebekesinde yetkisiz erişim.'
    },
    {
      id: 'op9', name: 'Media Hub', target: 'Media Hub',
      brief: 'Yayın sunucusuna gir; kanalı doğru seç.',
      intel: 'Canlı yayın 20:00. Kanal 7. Sunucu zayıf.',
      q: 'Hangi kanal?', opts: ['7', '2', '9'], c: 0,
      reward: 6800, heat: 16, news: 'Medya sunucusunda kesinti.'
    }
  ];
  const APPROACH = {
    teknik: { label: 'Teknik', desc: 'Ağdan gir · ısı +8 · RIVET +', heat: 8, crew: 'baran' },
    sosyal: { label: 'Sosyal', desc: 'İnsanı kullan · ısı +2 · LYRA +', heat: 2, crew: 'ece' },
    fiziksel: { label: 'Fiziksel', desc: 'Yaklaş · ısı +12 · VERA +', heat: 12, crew: 'naz' }
  };

  function st() {
    if (!S.ops) S.ops = { current: null, phase: 'idle', intel: false, approach: null, done: {}, rep: 0 };
    return S.ops;
  }
  function byId(id) { return OPS.find(o => o.id === id); }
  function news(t) {
    try { if (S.city) { S.city.news.unshift('G' + S.city.day + ' · ' + t); S.city.news = S.city.news.slice(0, 15); } } catch (e) {}
  }
  function start(id) {
    const s = st();
    if (s.done[id]) return { err: 'operasyon tamamlandı' };
    const op = byId(id);
    if (!op) return { err: 'operasyon yok' };
    try { if (window.WYRM_V4 && WYRM_V4.baseStats().over) return { err: 'üs enerji aşımı · önce güç/soğutma' }; } catch (e) {}
    s.current = id; s.phase = 'intel'; s.intel = false; s.approach = null;
    save(); return { ok: op };
  }
  function intel() {
    const s = st(); const op = byId(s.current);
    if (!op) return { err: 'önce op start <id>' };
    s.intel = true; s.phase = 'plan';
    save(); return { ok: op };
  }
  function plan(a) {
    const s = st(); const op = byId(s.current);
    if (!op) return { err: 'operasyon yok' };
    if (!s.intel) return { err: 'önce op intel' };
    if (!APPROACH[a]) return { err: 'plan: teknik|sosyal|fiziksel' };
    s.approach = a; s.phase = 'run';
    save(); return { ok: APPROACH[a] };
  }
  function answer(n) {
    const s = st(); const op = byId(s.current);
    if (!op) return { err: 'operasyon yok' };
    if (s.phase !== 'run') return { err: 'önce op plan <yaklaşım>' };
    n = parseInt(n, 10) - 1;
    if (n < 0 || n >= op.opts.length) return { err: '1-' + op.opts.length };
    if (n !== op.c) {
      S.heat = Math.min(100, (S.heat || 0) + 15);
      s.phase = 'plan';
      save(); renderStatus();
      return { err: 'yanlış · ısı +15' };
    }
    const a = APPROACH[s.approach];
    const bonus = window.WYRM_V6 ? WYRM_V6.opBonus() : 0;
    const pay = Math.round(op.reward * (s.approach === 'sosyal' ? 1.15 : s.approach === 'fiziksel' ? 1.25 : 1) * (1 + bonus));
    S.money += pay;
    S.rep += Math.round(pay / 6);
    S.heat = Math.min(100, (S.heat || 0) + a.heat);
    s.done[op.id] = Date.now();
    s.current = null; s.phase = 'idle'; s.intel = false; s.approach = null; s.rep++;
    try { if (window.WYRM_V6) WYRM_V6.onOp(op, s.approach, pay); } catch (e) {}
    try { if (window.WYRM_STORYLET) WYRM_STORYLET.trigger(); } catch (e) {}
    news(op.news);
    if (S.city) {
      const c = S.city.companies.find(x => x.name.toLowerCase().includes(op.target.split(' ')[0].toLowerCase()));
      if (c) c.stock = Math.max(20, Math.round(c.stock * 0.94));
    }
    save(); renderStatus();
    return { ok: true, pay, op };
  }
  function abort() { const s = st(); s.current = null; s.phase = 'idle'; save(); return { ok: true }; }

  /* ---------------- UI ---------------- */
  function renderOps(body) {
    body.innerHTML = '';
    const s = st();
    const op = byId(s.current);
    const wrap = el('div', 'v6');
    if (!op) {
      wrap.innerHTML = '<div class="v6-head"><b>' + tr('ops.title') + '</b><span class="muted">' + tr('ops.done') + ' ' + Object.keys(s.done).length + '/9</span></div>' +
        OPS.map(o => '<div class="v6-row"><span><b>' + o.name + '</b> · ' + o.target + '<br><small>' + o.brief + '</small></span>' +
          (s.done[o.id] ? '<b class="ok">✔</b>' : '<button class="mini" data-op="' + o.id + '">BAŞLAT</button>') + '</div>').join('');
      body.appendChild(wrap);
      wrap.querySelectorAll('[data-op]').forEach(b => b.addEventListener('click', () => { start(b.dataset.op); renderOps(body); }));
      return;
    }
    wrap.innerHTML = '<div class="v6-head"><b>' + tr(op.name) + '</b><span class="muted">' + tr(op.target) + ' · ' + s.phase + '</span></div>' +
      '<p class="v6-brief">' + tr(op.brief) + '</p>' +
      '<div class="v6-intel">' + (s.intel ? tr(op.intel) : '<button id="v6i">İSTİHBARAT TOPLA</button>') + '</div>' +
      '<div class="v6-approaches">' + Object.keys(APPROACH).map(k =>
        '<button class="v6-a' + (s.approach === k ? ' on' : '') + '" data-plan="' + k + '">' + APPROACH[k].label + '<small>' + APPROACH[k].desc + '</small></button>').join('') + '</div>' +
      (s.phase === 'run' ? '<div class="v6-q"><b>' + tr(op.q) + '</b><div class="v6-opts">' +
        op.opts.map((o, i) => '<button data-ans="' + (i + 1) + '">' + o + '</button>').join('') + '</div></div>' :
        '<div class="v6-note">istihbarat → plan → uygulama</div>') +
      '<button class="mini" id="v6abort">VAZGEÇ</button>';
    body.appendChild(wrap);
    if (wrap.querySelector('#v6i')) wrap.querySelector('#v6i').addEventListener('click', () => { intel(); renderOps(body); });
    wrap.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => { const r = plan(b.dataset.plan); if (r.err) toast(r.err); renderOps(body); }));
    wrap.querySelectorAll('[data-ans]').forEach(b => b.addEventListener('click', () => {
      const r = answer(b.dataset.ans);
      toast(r.err || ('operasyon tamam: ₿' + r.pay));
      renderOps(body);
    }));
    wrap.querySelector('#v6abort').addEventListener('click', () => { abort(); renderOps(body); });
  }

  EXT.op = ctx => {
    const s = st(); const sub = ctx.a0 || 'list';
    if (sub === 'start') { const r = start(ctx.a1); ctx.print(r.err ? '[!] ' + r.err : '[+] başladı: ' + r.ok.name, r.err ? 'err' : 'ok'); return; }
    if (sub === 'intel') { const r = intel(); ctx.print(r.err ? '[!] ' + r.err : '[+] istihbarat: ' + r.ok.intel, r.err ? 'err' : 'ok'); return; }
    if (sub === 'plan') { const r = plan(ctx.a1); ctx.print(r.err ? '[!] ' + r.err : '[+] plan: ' + r.ok.label, r.err ? 'err' : 'ok'); return; }
    if (sub === 'answer') { const r = answer(ctx.a1); ctx.print(r.err ? '[!] ' + r.err : '[+] tamam: ₿' + r.pay, r.err ? 'err' : 'ok'); return; }
    if (sub === 'abort') { abort(); ctx.print('[+] vazgeçildi', 'warn'); return; }
    ctx.print('OPERASYONLAR · tamam ' + Object.keys(s.done).length + '/3');
    OPS.forEach(o => ctx.print('  ' + (s.done[o.id] ? '✔' : '·') + ' ' + o.id + ' ' + o.name.padEnd(16) + o.target));
    ctx.print('  op start <id> · op intel · op plan <teknik|sosyal|fiziksel> · op answer <1-3>', 'dim');
  };

  if (!APPS.find(a => a.id === 'ops')) {
    APPS.push({ id: 'ops', icon: '⌖', name: 'app.ops', sub: 'app.ops.s', w: 820, h: 600 });
    RENDERERS.ops = renderOps;
    try { if (typeof renderDeskIcons === 'function') renderDeskIcons(); } catch (e) {}
  }
  window.WYRM_OPS = { OPS, APPROACH, st, start, intel, plan, answer, abort };
})();
