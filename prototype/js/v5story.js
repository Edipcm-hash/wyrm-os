/* WYRM OS 5.0 — Sıfırıncı Gece: hikâye motoru, soğuk açılış, seçim ve sonuç */
'use strict';

(function () {
  const EXT = window.EXT || (window.EXT = {});

  const EPS = [
    {
      id: 'e01', act: 1, title: 'Fotoğraf',
      brief: 'Kendi masanın fotoğrafı. Kamera nerede? Kim çekti?',
      intel: 'EXIF: "EV-KAM-2" · 2. kat koridor kamerası · varsayılan parola. Cevap: 2. kat.',
      q: 'Kamera hangi katta?', opts: ['1. kat', '2. kat', 'Çatı'], c: 1,
      heat: 6, news: 'Merkez’de bir ev ağı ihlal edildi.', clue: 'clue1', crew: null
    },
    {
      id: 'e02', act: 1, title: 'Eski Ekip',
      brief: 'LYRA’yı bul. Son üç günü hatırlamıyorsun; o hatırlıyor.',
      intel: 'LYRA, Liman’daki kafede. Ona "33" kodunu söyle.',
      q: 'LYRA’ya hangi kodu söyleyeceksin?', opts: ['33', '72', '0'], c: 0,
      heat: 4, news: 'Liman’da eski bir yüz görüldü.', clue: 'clue2', crew: 'ece'
    },
    {
      id: 'e03', act: 1, title: 'Koro',
      brief: 'Koro seni izliyor. Liman’daki sunucusu açık.',
      intel: 'Koro’nun sunucusu 10.66.0.44 · zafiyet SMB.',
      q: 'Koro’nun açığı hangi serviste?', opts: ['SSH', 'SMB', 'HTTP'], c: 1,
      heat: 10, news: 'Liman’da bir düğüm çöktü.', clue: 'clue3', crew: 'baran'
    },
    {
      id: 'e04', act: 1, title: 'Kule',
      brief: 'KULE’ye sız. Şehrin gözü orada.',
      intel: 'KULE girişi 10.20.9.1 · sahte sertifika · kat 7.',
      q: 'KULE’nin sahte sertifikası hangi katmanda?', opts: ['Ağ', 'Kimlik', 'Fiziksel'], c: 1,
      heat: 14, news: 'KULE’de kısa bir kesinti.', clue: 'clue4', crew: null
    },
    {
      id: 'e05', act: 2, title: 'Kairos',
      brief: 'Kairos seni bekliyor. Bir teklifi var; bedeli var.',
      intel: 'Kairos, Eski Şehir’de bir antikacı. Parola: "Ayna".',
      q: 'Kairos’nın parolası?', opts: ['Ayna', 'Kule', 'Sıfır'], c: 0,
      heat: 6, news: 'Eski Şehir’de bir buluşma.', clue: 'clue5', crew: 'naz'
    },
    {
      id: 'e06', act: 2, title: 'Bellek',
      brief: 'Belleğinin bir parçası KULE’de. Onu geri al.',
      intel: 'Yedek 03:33’te alınmış · şifre "nightzero".',
      q: 'Yedeğin saati?', opts: ['03:33', '00:00', '23:59'], c: 0,
      heat: 12, news: 'KULE arşivinde hareket.', clue: 'clue6', crew: null
    },
    {
      id: 'e07', act: 2, title: 'İhanet',
      brief: 'Ekibinden biri seni sattı. Loglar konuşuyor.',
      intel: 'Loglar: RIVET’ın imzası Koro’nun sunucusunda.',
      q: 'İhanet eden kim?', opts: ['LYRA', 'RIVET', 'VERA'], c: 1,
      heat: 8, news: 'Ekipte çatlak.', clue: 'clue7', crew: null, lose: 'baran'
    },
    {
      id: 'e08', act: 2, title: 'Karartma',
      brief: 'Şehir kararıyor. KULE kapanacak; fırsat mı, tuzak mı?',
      intel: 'Karartma 21:00 · jeneratör Sanayi’de.',
      q: 'Karartma saati?', opts: ['21:00', '03:33', '18:00'], c: 0,
      heat: 10, news: 'Şehirde planlı karartma.', clue: 'clue8', crew: null
    },
    {
      id: 'e09', act: 3, title: 'ORACLE',
      brief: 'KULE’nin arkasında ORACLE-9 var. O bir düşman mı?',
      intel: 'ORACLE-9 bir savunma AI’sı; amacı şehri korumak.',
      q: 'ORACLE-9’un amacı?', opts: ['Kaos', 'Şehri korumak', 'Para'], c: 1,
      heat: 8, news: 'KULE’nin çekirdeği açıldı.', clue: 'clue9', crew: null
    },
    {
      id: 'e10', act: 3, title: 'Hesaplaşma',
      brief: 'Koro ile yüzleş. Kaçacak yer yok.',
      intel: 'Koro, Liman’da 10.66.0.44’te; kaçış yolu yok.',
      q: 'Koro nerede?', opts: ['Liman', 'Merkez', 'Sanayi'], c: 0,
      heat: 16, news: 'Liman’da büyük bir çatışma.', clue: 'clue10', crew: null
    },
    {
      id: 'e11', act: 3, title: 'Son Gece',
      brief: '72 saat doluyor. Her şeyi hazırla.',
      intel: 'Üç yol var: hatırla, sil, devral.',
      q: 'Kaç yol var?', opts: ['1', '2', '3'], c: 2,
      heat: 6, news: 'Şehirde sessizlik.', clue: 'clue11', crew: null
    },
    {
      id: 'e12', act: 3, title: 'Sıfırıncı Gece',
      brief: 'Son karar. Şehir, bellek ve sen.',
      intel: 'Hatırla → ifşa · Sil → özgürlük · Devral → KULE.',
      q: 'Hangi yolu seçeceksin?', opts: ['Hatırla', 'Sil', 'Devral'], c: null,
      heat: 0, news: '', clue: 'clue12', crew: null, endings: ['remember', 'erase', 'takeover']
    }
  ];

  const CREW = {
    ece: { name: 'LYRA', role: 'sosyal mühendis', loyalty: 60 },
    baran: { name: 'RIVET', role: 'donanım', loyalty: 55 },
    naz: { name: 'VERA', role: 'gazeteci', loyalty: 50 }
  };


  const BRANCHES = {
    e05: { q: 'KAIROS’un teklifi: kabul mü, ret mi?', opts: [
      { label: 'Kabul et', flag: 'kairos_deal', money: 2000, rep: -50 },
      { label: 'Reddet', flag: 'kairos_refuse', rep: 80, heat: 5 }
    ] },
    e07: { q: 'RIVET ihanet etti. Affet mi, sürgün mü?', opts: [
      { label: 'Affet', flag: 'forgive', rep: 30 },
      { label: 'Sürgün et', flag: 'exile', rep: 60, heat: 5 }
    ] },
    e10: { q: 'KORO karşında. Ne yapacaksın?', opts: [
      { label: 'Yok et', flag: 'kill', rep: 40, heat: 20 },
      { label: 'Teslim et', flag: 'handover', rep: 100, heat: -10 }
    ] }
  };

  const APPROACH = {
    teknik: { label: 'Ağdan gir', desc: 'sessiz ama teknik; VERA’yı memnun eder', crew: 'naz' },
    sosyal: { label: 'İnsanı kullan', desc: 'iz bırakmaz; LYRA’yı memnun eder', crew: 'ece' },
    fiziksel: { label: 'Yaklaş', desc: 'hızlı ama gürültülü; RIVET’ı memnun eder', crew: 'baran' }
  };

  function st() {
    if (!S.story) {
      S.story = {
        phase: 'open', ep: 0, intel: false, approach: null, clues: [],
        flags: {}, crew: {}, log: [], ending: null, koro: 0
      };
    }
    if (Array.isArray(S.story.log)) S.story.log = S.story.log.map(x => String(x).replace(/SIRÇA|Sırça/g, 'KAIROS'));
    return S.story;
  }
  function cur() { const s = st(); return EPS[s.ep] || null; }
  function joinCrew(id) {
    const s = st();
    if (!id || s.crew[id]) return;
    s.crew[id] = CREW[id] ? CREW[id].loyalty : 50;
    s.log.unshift('Ekip katıldı: ' + (CREW[id] ? CREW[id].name : id));
  }
  function leaveCrew(id) {
    const s = st();
    if (s.crew[id]) { delete s.crew[id]; s.log.unshift('Ekip ayrıldı: ' + id); }
  }
  function addClue(c) {
    const s = st();
    if (c && !s.clues.includes(c)) s.clues.push(c);
  }
  function news(text) {
    if (!text) return;
    try { if (S.city && S.city.news) { S.city.news.unshift('G' + S.city.day + ' · ' + text); S.city.news = S.city.news.slice(0, 15); } } catch (e) {}
  }
  function koro(text) {
    const s = st();
    s.koro++;
    s.log.unshift('KORO: ' + text);
    setTimeout(() => toast('◈ KORO: ' + text), 900);
  }

  /* ---------------- açılış ---------------- */
  let opened = false;
  function showOpening() {
    if (opened) return;
    const s = st();
    if (s.phase !== 'open' || document.getElementById('v5open')) return;
    opened = true;
    const wrap = document.createElement('div');
    wrap.id = 'v5open';
    wrap.className = 'v5open';
    wrap.innerHTML = '<div class="v5open-box"><div class="v5open-ts">03:33</div>' +
      '<div class="v5photo"><span>IMG_0333.JPG</span><small>' + tr('v5.photo') + '</small></div>' +
      '<div class="v5open-text"></div>' +
      '<div class="v5open-btns"><button id="v5a">FOTOĞRAFI İNCELE</button><button id="v5b">MESAJI SİL</button></div></div>';
    document.body.appendChild(wrap);
    const txt = wrap.querySelector('.v5open-text');
    const lines = [
      'Monitör kendi kendine açıldı.',
      'Ekranda bir fotoğraf: senin masan. Senin ellerin.',
      'Ama sen çekmedin.',
      'Altında tek satır:',
      '“72 saatin var. Kim olduğunu unuttuysan, ben hatırlatırım. — KAIROS”'
    ];
    let i = 0;
    const timer = setInterval(() => {
      if (i >= lines.length) { clearInterval(timer); return; }
      const p = document.createElement('p');
      p.textContent = lines[i++];
      txt.appendChild(p);
    }, 560);
    const choose = choice => {
      clearInterval(timer);
      const ss = st();
      ss.phase = 'play';
      ss.flags[choice] = true;
      ss.log.unshift(choice === 'inspect' ? 'Fotoğraf incelendi.' : 'Mesaj silindi. Ama silinmedi.');
      wrap.remove();
      save();
      toast('SİNYAL: ilk iş açıldı');
      try { if (typeof renderDeskIcons === 'function') renderDeskIcons(); } catch (e) {}
    };
    wrap.querySelector('#v5a').addEventListener('click', () => choose('inspect'));
    wrap.querySelector('#v5b').addEventListener('click', () => choose('delete'));
  }

  const params = new URLSearchParams(location.search);
  const allowStory = params.get('story') === '1' || (typeof SHOT === 'undefined' || !SHOT);
  setInterval(() => {
    if (!S || !S.nick) return;
    const s = st();
    if (s.phase === 'open' && allowStory) {
      const d = document.getElementById('desktop');
      if (d && !d.classList.contains('hidden')) showOpening();
    }
  }, 700);

  /* ---------------- işlemler ---------------- */
  function doIntel() {
    const s = st(); const e = cur();
    if (!e) return null;
    s.intel = true;
    addClue(e.clue);
    save();
    return e;
  }
  function doApproach(id) {
    const s = st(); const e = cur();
    if (!e) return { err: 'bölüm yok' };
    if (!s.intel) return { err: 'önce istihbarat: story intel' };
    if (!APPROACH[id]) return { err: 'yaklaşım: teknik | sosyal | fiziksel' };
    s.approach = id;
    const c = APPROACH[id].crew;
    if (s.crew[c]) s.crew[c] = Math.min(100, s.crew[c] + 6);
    save();
    return { ok: APPROACH[id] };
  }

  function finish(e) {
    const s = st();
    addClue(e.clue);
    s.log.unshift(e.title + ' tamamlandı.');
    s.ep = Math.min(EPS.length - 1, s.ep + 1);
    s.intel = false; s.approach = null;
    if (s.ep >= EPS.length) s.phase = 'done';
    save(); renderStatus();
    return { ok: true, next: cur() };
  }

  function doBranch(idx) {
    const s = st(); const e = cur();
    if (!s.pendingBranch || !e || s.pendingBranch !== e.id) return { err: 'bekleyen seçim yok' };
    const br = BRANCHES[e.id];
    const opt = br.opts[parseInt(idx, 10) - 1];
    if (!opt) return { err: '1-' + br.opts.length };
    if (opt.money) S.money = Math.max(0, (S.money || 0) + opt.money);
    if (opt.rep) S.rep = Math.max(0, (S.rep || 0) + opt.rep);
    if (opt.heat) S.heat = Math.max(0, Math.min(100, (S.heat || 0) + opt.heat));
    s.branches = s.branches || {};
    s.branches[e.id] = opt.flag;
    s.pendingBranch = null;
    save();
    return finish(e);
  }

  function doAnswer(idx) {
    const s = st(); const e = cur();
    if (!e) return { err: 'bölüm yok' };
    if (!s.intel) return { err: 'önce istihbarat' };
    if (!s.approach) return { err: 'önce yaklaşım seç' };
    idx = parseInt(idx, 10) - 1;
    if (idx < 0 || idx >= e.opts.length) return { err: '1-' + e.opts.length };
    if (e.endings) {
      const ending = e.endings[idx];
      s.ending = ending; s.phase = 'done';
      s.log.unshift('FİNAL: ' + ending);
      S.ending = ending;
      save(); renderStatus();
      return { ok: true, ending: ending };
    }
    if (idx !== e.c) {
      S.heat = Math.min(100, (S.heat || 0) + 8);
      s.log.unshift('Yanlış cevap · ısı +8');
      save(); renderStatus();
      return { err: 'yanlış · ısı +8', hint: e.intel };
    }
    s.heat = 0;
    S.heat = Math.min(100, (S.heat || 0) + (e.heat || 0));
    news(e.news);
    joinCrew(e.crew);
    if (e.lose) leaveCrew(e.lose);
    if (e.id === 'e03') koro('Liman’daki düğümüme dokundun. Karşılığını göreceksin.');
    if (e.id === 'e07') koro('RIVET benim. Sen yalnızsın.');
    if (e.id === 'e10') koro('Bu gece biter.');
    const br = BRANCHES[e.id];
    if (br && !(s.branches && s.branches[e.id])) {
      s.pendingBranch = e.id; s.intel = false; s.approach = null;
      save();
      return { ok: true, branch: true, item: e, opts: br.opts };
    }
    return finish(e);
  }

  /* ---------------- UI ---------------- */
  function renderStory(body) {
    body.innerHTML = '';
    const s = st(); const e = cur();
    const wrap = el('div', 'v5');
    const actNames = ['', tr('v5.act1'), tr('v5.act2'), tr('v5.act3')];
    if (!e || s.phase === 'done') {
      wrap.innerHTML = '<div class="v5-head"><b>' + tr('app.story') + '</b><span class="muted">final: ' + (s.ending || '—') + '</span></div>' +
        '<div class="v5-body">' + (s.ending ? '<p class="v5-end">Seçtiğin yol: <b>' + s.ending + '</b></p>' : '<p>Hikâye tamamlandı.</p>') +
        cluesHtml(s) + '</div>';
      body.appendChild(wrap);
      return;
    }
    wrap.innerHTML = '<div class="v5-head"><b>' + tr('app.story') + '</b><span class="muted">' + actNames[e.act] + ' · ' + (s.ep + 1) + '/12 · ' + tr('v5.clues') + ' ' + s.clues.length + '</span></div>' +
      '<div class="v5-body"><h3>' + e.title + '</h3><p>' + e.brief + '</p>' +
      (s.pendingBranch ? '<div class="v5-q v5-branch"><b>' + BRANCHES[e.id].q + '</b><div class="v5-opts">' +
        BRANCHES[e.id].opts.map((o, i) => '<button data-br="' + (i + 1) + '">' + (i + 1) + ') ' + o.label + '</button>').join('') + '</div></div>' : '') +
      '<div class="v5-intel">' + (s.intel ? e.intel : '<button id="v5intel">İSTİHBARAT TOPLA</button>') + '</div>' +
      '<div class="v5-appr">' + Object.keys(APPROACH).map(k =>
        '<button class="v5-approach' + (s.approach === k ? ' on' : '') + '" data-a="' + k + '">' + APPROACH[k].label + '<small>' + APPROACH[k].desc + '</small></button>').join('') + '</div>' +
      (s.intel && s.approach ? '<div class="v5-q"><b>' + e.q + '</b><div class="v5-opts">' +
        e.opts.map((o, i) => '<button data-q="' + (i + 1) + '">' + (i + 1) + ') ' + o + '</button>').join('') + '</div></div>' : '<div class="v5-note">önce istihbarat, sonra yaklaşım.</div>') +
      cluesHtml(s) + '<div class="v5-log">' + s.log.slice(0, 5).map(l => '<div>· ' + l + '</div>').join('') + '</div></div>';
    body.appendChild(wrap);
    const intelB = wrap.querySelector('#v5intel');
    if (intelB) intelB.addEventListener('click', () => { doIntel(); renderStory(body); });
    wrap.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
      const r = doApproach(b.dataset.a);
      toast(r.err || ('yaklaşım: ' + r.ok.label));
      renderStory(body);
    }));
    wrap.querySelectorAll('[data-br]').forEach(b => b.addEventListener('click', () => {
      const r = doBranch(b.dataset.br);
      toast(r.err || ('seçim: ' + r.ok ? 'kaydedildi' : 'kaydedildi'));
      renderStory(body);
    }));
    wrap.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      const r = doAnswer(b.dataset.q);
      if (r.err) toast(r.err); else if (r.ending) toast('FİNAL: ' + r.ending); else toast('bölüm tamam');
      renderStory(body);
    }));
  }
  function cluesHtml(s) {
    if (!s.clues.length) return '';
    return '<div class="v5-clues">' + tr('v5.clues') + ': ' + s.clues.join(' · ') + '</div>';
  }

  /* ---------------- komutlar ---------------- */
  EXT.story = ctx => {
    const s = st(); const e = cur();
    const sub = ctx.a0 || 'info';
    if (sub === 'intel') {
      const r = doIntel();
      ctx.print(r ? '[+] istihbarat: ' + r.intel : '[!] bölüm yok', r ? 'ok' : 'err');
      return;
    }
    if (sub === 'approach') {
      const r = doApproach(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] yaklaşım: ' + r.ok.label, r.err ? 'err' : 'ok');
      return;
    }
    if (sub === 'branch') {
      const r = doBranch(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] seçim kaydedildi', r.err ? 'err' : 'ok');
      return;
    }
    if (sub === 'answer') {
      const r = doAnswer(ctx.a1);
      if (r.err) ctx.print('[!] ' + r.err, 'err');
      else if (r.ending) ctx.print('[+] FİNAL: ' + r.ending, 'ok');
      else ctx.print('[+] bölüm tamam' + (r.next ? ' · sıradaki: ' + r.next.title : ''), 'ok');
      return;
    }
    if (sub === 'crew') {
      ctx.print('EKİP');
      Object.keys(s.crew).forEach(k => ctx.print('  ' + k.padEnd(6) + ' sadakat ' + s.crew[k]));
      if (!Object.keys(s.crew).length) ctx.print('  (henüz kimse yok)', 'dim');
      return;
    }
    if (!e || s.phase === 'done') { ctx.print('SIFIRINCI GECE tamam · final: ' + (s.ending || '—'), 'ok'); return; }
    ctx.print('SIFIRINCI GECE · perde ' + e.act + ' · ' + (s.ep + 1) + '/12 · ' + e.title);
    ctx.print('  ' + e.brief);
    ctx.print('  istihbarat: story intel · yaklaşım: story approach <teknik|sosyal|fiziksel>', 'dim');
    ctx.print('  cevap: story answer <1-3> · ipucu: ' + s.clues.length, 'dim');
  };

  /* ---------------- uygulama ---------------- */
  if (!APPS.find(a => a.id === 'story')) {
    APPS.push({ id: 'story', icon: '✶', name: 'app.story', sub: 'app.story.s', w: 860, h: 620 });
    RENDERERS.story = renderStory;
    try { if (typeof renderDeskIcons === 'function') renderDeskIcons(); } catch (e) {}
  }

  window.WYRM_V5 = { EPS, CREW, APPROACH, BRANCHES, st, doIntel, doApproach, doAnswer, doBranch, showOpening, renderStory };
})();
