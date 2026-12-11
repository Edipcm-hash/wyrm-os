/* WYRM OS 6.0 — Storylet 2.0: 60 dinamik olay, seçim ve sonuç */
'use strict';

(function () {
  const EXT = window.EXT || (window.EXT = {});
  const THEMES = [
    { key: 'press', title: 'Gazeteci Teklifi', text: '{who} elindeki dosyayı istiyor. Yayınlarsa şehir karışır.', ch: [['Sat', { money: 1800, rep: -40, heat: 4 }], ['Koru', { rep: 90, heat: 8 }]] },
    { key: 'mole', title: 'Muhbir', text: 'Polis muhbiri {co} hakkında bilgi satıyor. Güvenilir mi?', ch: [['Öde', { money: -700, heat: -10, rep: 20 }], ['Reddet', { heat: 8, rep: 5 }]] },
    { key: 'oldcrew', title: 'Eski Ekip', text: '{who} yardım istiyor: kardeşi için bir kayıt.', ch: [['Yardım et', { rep: 60, heat: 6, loyalty: 10 }], ['Yok say', { loyalty: -8 }]] },
    { key: 'coverup', title: 'Örtbas', text: '{co} bir olayı örtmek için para teklif ediyor.', ch: [['Al', { money: 2400, rep: -60 }], ['Ifşa et', { rep: 120, heat: 10 }]] },
    { key: 'faction', title: 'Fraksiyon Daveti', text: 'Bir fraksiyon seni saflarına çağırıyor.', ch: [['Katıl', { faction: true, rep: 80 }], ['Bağımsız kal', { rep: 10 }]] },
    { key: 'double', title: 'Çifte Ajan', text: '{who} senin için çalışmak istiyor; ama geçmişi kirli.', ch: [['Güven', { crew: true, heat: 5 }], ['Test et', { heat: 2, rep: 30 }]] },
    { key: 'ransom', title: 'Fidye', text: 'Bir çalışanın verisi için fidye isteniyor.', ch: [['Öde', { money: -1200, rep: 40 }], ['İz sür', { heat: 10, rep: 20 }]] },
    { key: 'leak', title: 'Sızıntı', text: '{co} sunucusunda yeni bir sızıntı var.', ch: [['Yayınla', { rep: 100, heat: 12 }], ['Sat', { money: 2000, rep: -30 }]] },
    { key: 'civil', title: 'Kapak Hayatı', text: 'Gündüz işin, gece işlerinle çakışıyor.', ch: [['İşi bırak', { money: -500, heat: -8 }], ['Devam et', { heat: 8, money: 400 }]] },
    { key: 'koro', title: 'KORO Tehdidi', text: 'KORO seni izlediğini söylüyor.', ch: [['Meydan oku', { rep: 60, heat: 12 }], ['Pazarlık', { money: -900, heat: -5 }]] },
    { key: 'oracle', title: 'ORACLE Sinyali', text: 'ORACLE-9 sana bir sinyal gönderiyor.', ch: [['Yanıtla', { rep: 50, heat: 5 }], ['Yok say', { heat: -4 }]] },
    { key: 'blackout', title: 'Karartma', text: 'Şehirde planlı karartma var; fırsat mı, tuzak mı?', ch: [['Sömür', { money: 1600, heat: 10 }], ['Halka yardım et', { rep: 110, money: -300 }]] }
  ];
  const DISTRICTS = ['Merkez', 'Liman', 'Sanayi', 'Kampüs', 'Banliyö', 'Eski Şehir'];

  function sl() {
    if (!S.storylets) S.storylets = { idx: 0, done: {}, active: null, log: [] };
    return S.storylets;
  }
  function build() {
    const companies = (S.city && S.city.companies) || [];
    const npcs = (S.city && S.city.npcs) || [];
    const list = [];
    for (let t = 0; t < THEMES.length; t++) {
      for (let v = 0; v < 5; v++) {
        const th = THEMES[t];
        const co = companies[(t * 7 + v * 3) % Math.max(1, companies.length)];
        const who = npcs[(t * 5 + v) % Math.max(1, npcs.length)];
        const district = DISTRICTS[(t + v) % DISTRICTS.length];
        list.push({
          id: 's' + (t * 5 + v + 1), theme: th.key, title: th.title,
          text: th.text.replace('{co}', co ? co.name : 'bir şirket').replace('{who}', who ? who.name : 'bir tanıdık') + ' · ' + district,
          ch: th.ch, done: false
        });
      }
    }
    return list;
  }
  let CACHE = null;
  function all() { if (!CACHE) CACHE = build(); return CACHE; }
  function next() {
    const s = sl();
    const list = all();
    const item = list.find(x => !s.done[x.id]);
    if (!item) return null;
    s.active = item.id;
    save();
    return item;
  }
  function active() {
    const s = sl();
    if (!s.active) return null;
    return all().find(x => x.id === s.active) || null;
  }
  function apply(eff) {
    if (!eff) return;
    if (eff.money) S.money = Math.max(0, (S.money || 0) + eff.money);
    if (eff.heat) S.heat = Math.max(0, Math.min(100, (S.heat || 0) + eff.heat));
    if (eff.rep) S.rep = Math.max(0, (S.rep || 0) + eff.rep);
    if (eff.faction && window.WYRM_V6) {
      const f = ['Corporate Bloc', 'State Bureau', 'Activist Collective', 'Dark Syndicate'][Math.floor(Math.random() * 4)];
      S.player.faction = f.toLowerCase().split(' ')[0];
    }
    if (eff.loyalty && S.story && S.story.crew) {
      Object.keys(S.story.crew).forEach(k => { S.story.crew[k] = Math.max(0, Math.min(100, S.story.crew[k] + eff.loyalty)); });
    }
    if (eff.crew && S.story && S.story.crew && window.WYRM_V5) {
      // mevcut ekip dışında yeni üye yok; sadakat artışı olarak yorumla
      Object.keys(S.story.crew).forEach(k => { S.story.crew[k] = Math.min(100, S.story.crew[k] + 5); });
    }
    if (eff.district && window.WYRM_V6) {
      const d = window.WYRM_V6.DIDS[Math.floor(Math.random() * 6)];
      window.WYRM_V6.v6().districts[d] = Math.min(100, (window.WYRM_V6.v6().districts[d] || 0) + 10);
    }
    save(); renderStatus();
  }
  function choose(n) {
    const s = sl(); const item = active();
    if (!item) return { err: 'aktif olay yok · olay next' };
    n = parseInt(n, 10) - 1;
    if (n < 0 || n >= item.ch.length) return { err: '1-' + item.ch.length };
    const [label, eff] = item.ch[n];
    apply(eff);
    s.done[item.id] = Date.now();
    s.log.unshift(item.title + ' → ' + label);
    s.log = s.log.slice(0, 12);
    s.active = null;
    save();
    return { ok: true, label: label, item: item };
  }
  function trigger() {
    const s = sl();
    if (s.active) return active();
    return next();
  }

  EXT.olay = ctx => {
    const s = sl();
    if (ctx.a0 === 'next') { const it = next(); ctx.print(it ? '[+] olay: ' + it.title : 'yeni olay yok', it ? 'ok' : 'dim'); return; }
    if (ctx.a0 === 'choose') {
      const r = choose(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] ' + r.item.title + ' → ' + r.label, r.err ? 'err' : 'ok');
      return;
    }
    const a = active();
    if (!a) { ctx.print('aktif olay yok · olay next', 'dim'); return; }
    ctx.print('OLAY: ' + a.title);
    ctx.print('  ' + a.text);
    a.ch.forEach((c, i) => ctx.print('  ' + (i + 1) + ') ' + c[0]));
    ctx.print('  olay choose <1-' + a.ch.length + '>', 'dim');
  };

  function renderEvents(body) {
    body.innerHTML = '';
    const a = active();
    const wrap = el('div', 'v6');
    if (!a) {
      wrap.innerHTML = '<div class="v6-head"><b>' + tr('events.title') + '</b><span class="muted">' + Object.keys(sl().done).length + '/60</span></div>' +
        '<div class="v6-note">' + tr('events.hint') + '</div><button class="mini" id="evNext">' + tr('events.next') + '</button>';
      body.appendChild(wrap);
      wrap.querySelector('#evNext').addEventListener('click', () => { trigger(); renderEvents(body); });
      return;
    }
    wrap.innerHTML = '<div class="v6-head"><b>' + tr(a.title) + '</b><span class="muted">' + tr('events.one') + '</span></div>' +
      '<p class="v6-brief">' + tr(a.text) + '</p>' +
      a.ch.map((c, i) => '<button class="mini" data-ch="' + (i + 1) + '">' + (i + 1) + ') ' + tr(c[0]) + '</button>').join(' ');
    body.appendChild(wrap);
    wrap.querySelectorAll('[data-ch]').forEach(b => b.addEventListener('click', () => {
      const r = choose(b.dataset.ch); toast(r.err || ('seçim: ' + r.label)); renderEvents(body);
    }));
  }

  if (!APPS.find(a => a.id === 'events')) {
    APPS.push({ id: 'events', icon: '⚑', name: 'app.events', sub: 'app.events.s', w: 760, h: 520 });
    RENDERERS.events = renderEvents;
    try { if (typeof renderDeskIcons === 'function') renderDeskIcons(); } catch (e) {}
  }
  window.WYRM_STORYLET = { all, next, active, choose, trigger, apply };
})();
