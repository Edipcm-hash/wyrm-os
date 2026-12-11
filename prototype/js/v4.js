/* WYRM OS 4.0 — Kırmızı Şehir: canlı şehir, NPC, üs, ekonomi, karanlık ağ, script, sezon */
'use strict';

(function () {
  const D = window.WYRM_V4DATA;
  const EXT = window.EXT || (window.EXT = {});
  let ready = false;

  function asciiName(str) {
    const m = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'İ': 'I', 'ö': 'o', 'ş': 's', 'ü': 'u', 'Ç': 'C', 'Ğ': 'G', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U' };
    return String(str || '').replace(/[çğıİöşüÇĞÖŞÜ]/g, x => m[x] || x);
  }
  function H() { return typeof hackState === 'function' ? hackState() : (window.hackState ? hackState() : {}); }

  function init() {
    if (!S || ready) return false;
    const seed = (S.meta && S.meta.seed) || (S.created ? (S.created % 100000) : 1337);
    if (!S.meta) S.meta = { seed: seed, season: 1 };
    if (!S.city) S.city = D.buildCity(S.meta.seed);
    if (!S.rivals2) {
      S.rivals2 = { memory: {}, relations: {} };
      const extra = D.buildRivals(S.meta.seed);
      try {
        const list = window.WYRM_RIVALS && WYRM_RIVALS.RIVALS;
        if (list) extra.forEach(r => { if (!list.find(x => x.id === r.id)) list.push(r); });
      } catch (e) {}
    }
    if (!S.econ) S.econ = { holdings: {}, trades: 0, heist: { stage: 0, done: false, fails: 0 }, auction: null };
    if (!S.dark) S.dark = { vpn: false, visited: [], threads: D.FORUM_SEED.map(t => ({ ...t, replies: t.replies.slice() })), buys: 0, posts: 0, rep: 0 };
    if (!S.script) S.script = { files: [], runs: 0 };
    if (!S.zero) S.zero = { current: null, done: 0 };
    if (!S.hide2) S.hide2 = { grid: new Array(24).fill(null), raidWins: 0, raidLoss: 0 };
    if (!S.player) S.player = { faction: null };
    if (!S.season) S.season = { week: 1, seed: S.meta.seed, score: 0, board: [], ghost: null };
    if (!S.arcs) S.arcs = {};
    if (!S.settings) S.settings = {};
    if (S.settings.fontScale == null) S.settings.fontScale = 1;
    if (S.settings.contrast == null) S.settings.contrast = false;
    S.season.mutator = S.season.mutator || ['normal', 'hype', 'cold', 'police'][S.meta.seed % 4];
    if (!S.npc2) S.npc2 = { memory: {}, relations: {} };
    applyUI();
    try {
      WIKI.push({ id: 'city4', cat: 'Şehir', title: 'Kırmızı Şehir', body: '<h3>Kırmızı Şehir</h3><p>6 bölge, 40 şirket, 120 NPC. <code>city scan &lt;id&gt;</code> → <code>city hack &lt;id&gt;</code>. Her ihlal hisseyi düşürür, haberi çıkar.</p>' });
      WIKI.push({ id: 'dark4', cat: 'Şehir', title: 'Karanlık Ağ', body: '<h3>Karanlık Ağ</h3><p><code>vpn on</code> → <code>onion pazar.onion</code>. Forum, pazar, escrow. VPN kapalıyken onion açılmaz.</p>' });
      WIKI.push({ id: 'base4', cat: 'Şehir', title: 'Üs 2.0', body: '<h3>Üs 2.0</h3><p>6×4 ızgara. <code>base build power 0</code> güç verir; sunucu tüketir. Enerji aşılırsa madencilik durur. <code>base raid</code> savunmayı test eder.</p>' });
      WIKI.push({ id: 'script4', cat: 'Şehir', title: 'WYRM Script', body: '<h3>WYRM Script</h3><p><code>let ip = "10.20.4.11"</code>, <code>scan(ip)</code>, <code>ssh(ip)</code>, <code>exfil("dosya")</code>, <code>log("x")</code>. Script uygulamasından kaydet ve çalıştır.</p>' });
      WIKI.push({ id: 'season4', cat: 'Sezon', title: 'Sezon ve Final', body: '<h3>Sezon</h3><p>8 haftalık döngü, dünya tohumu, mutator. 5 final: publish, deal, clean, faction, savior.</p>' });
    } catch (e) {}
    try {
      if (S.city) {
        S.city.companies.forEach(c => { c.name = asciiName(c.name); });
        S.city.npcs.forEach(n => { n.name = asciiName(n.name); });
        const dmap = {};
        (D.DISTRICTS || []).forEach(d => { dmap[d.id] = d.name; });
        S.city.districts.forEach(d => { if (dmap[d.id]) d.name = dmap[d.id]; });
      }
      if (S.player && S.player.faction === 'suç') S.player.faction = 'crime';
    } catch (e) {}
    ready = true;
    save();
    try {
      if (typeof renderDeskIcons === 'function') {
        const d = document.getElementById('desktop');
        if (d && !d.classList.contains('hidden')) { renderDeskIcons(); if (typeof renderStartMenu === 'function') renderStartMenu(''); }
      }
    } catch (e) {}
    return true;
  }

  /* profil açılınca / shot modunda başlat */
  const boot = setInterval(() => {
    if (S && S.nick) { if (init()) clearInterval(boot); }
  }, 400);
  if (typeof SHOT !== 'undefined' && SHOT && S && S.nick) init();

  function memory(id, text) {
    if (!S.npc2) S.npc2 = { memory: {}, relations: {} };
    S.npc2.memory[id] = S.npc2.memory[id] || [];
    S.npc2.memory[id].unshift('g' + (S.city ? S.city.day : 0) + ' · ' + text);
    S.npc2.memory[id] = S.npc2.memory[id].slice(0, 10);
    S.npc2.relations[id] = (S.npc2.relations[id] || 0) + (text === 'ally' ? 20 : text === 'retaliate' ? -15 : -5);
    save();
  }
  function applyUI() {
    try {
      document.body.style.zoom = String(S.settings.fontScale || 1);
      document.body.classList.toggle('contrast', !!S.settings.contrast);
    } catch (e) {}
  }
  function fac() { return (S.player && S.player.faction) || ''; }
  function money(n) { S.money = Math.max(0, (S.money || 0) + n); }
  function news(text) {
    S.city.news.unshift('G' + S.city.day + ' · ' + text);
    S.city.news = S.city.news.slice(0, 15);
  }
  function event(text, type) {
    S.city.events.unshift({ at: Date.now(), type: type || 'info', text: text });
    S.city.events = S.city.events.slice(0, 20);
  }

  function company(id) { return S.city.companies.find(c => c.id === id || c.name.toLowerCase() === String(id).toLowerCase()); }

  /* ---------------- şehir tick ---------------- */
  function tick() {
    if (!ready) return;
    S.city.day++;
    const c = S.city.companies[Math.floor(Math.random() * S.city.companies.length)];
    const roll = Math.random();
    if (roll < 0.22) {
      c.patch++;
      if (c.vulns > 0) c.vulns--;
      event(c.name + ' yama yayınladı', 'patch');
      news(c.name + ' güvenlik yaması yayınladı');
    } else if (roll < 0.4) {
      c.stock = Math.max(20, Math.round(c.stock * 0.94));
      event(c.name + ' hissesi düştü', 'market');
      news(c.name + ' hissesi %6 düştü');
    } else if (roll < 0.55) {
      const n = S.city.npcs[Math.floor(Math.random() * S.city.npcs.length)];
      n.memory.push('işten çıkarıldı (gün ' + S.city.day + ')');
      event(n.name + ' işten çıkarıldı', 'npc');
    } else if (roll < 0.68) {
      event('elektrik kesintisi: ' + c.name, 'outage');
    }
    const mut = S.season.mutator;
    S.city.companies.forEach(x => {
      if (x.hacked) x.stock = Math.max(20, Math.round(x.stock * 0.995));
      if (mut === 'hype') x.stock = Math.round(x.stock * 1.01);
    });
    if (Math.random() < 0.35 && S.dark.threads.length) {
      const t = S.dark.threads[Math.floor(Math.random() * S.dark.threads.length)];
      if (t.replies.length < 6) t.replies.push({ who: D.RIVAL_NAMES[Math.floor(Math.random() * 10)], text: 'not aldım, takip ediyorum.' });
    }
    if (S.econ.auction && Date.now() > S.econ.auction.ends) {
      const a = S.econ.auction;
      if (a.bid >= a.price && a.bidder === 'player') { money(-a.bid); S.dark.buys++; toast('müzayede kazanıldı: ' + a.name); }
      else event('müzayede kaybedildi: ' + a.name, 'market');
      S.econ.auction = null;
    }
    S.season.score = seasonScore();
    if (typeof saveSoon === 'function') saveSoon(); else save();
  }
  setInterval(() => { try { tick(); } catch (e) {} }, 60000);

  function seasonScore() {
    const hacked = S.city.companies.filter(c => c.hacked).length;
    return Math.round((S.money || 0) / 100 + (S.rep || 0) / 10 + hacked * 50 + (S.zero.done || 0) * 40);
  }

  /* ---------------- şehir ---------------- */
  function scanCity(id) {
    const c = company(id);
    if (!c) return null;
    S.city.hacked[c.id] = S.city.hacked[c.id] || {};
    c.scanned = true;
    S.heat = Math.min(100, (S.heat || 0) + 2);
    save(); renderStatus();
    return c;
  }
  function hackCity(id) {
    const c = company(id);
    if (!c || !c.scanned) return { err: 'önce city scan ' + (id || '<id>') };
    const chance = 0.85 - c.security * 0.08 + (S.level || 1) * 0.01;
    if (Math.random() > chance) {
      S.heat = Math.min(100, (S.heat || 0) + 12);
      save(); renderStatus();
      return { err: 'saldırı düştü: alarm +12 ısı' };
    }
    const pay = 300 + c.security * 140 + (S.level || 1) * 20;
    money(pay);
    S.rep = (S.rep || 0) + 40 + c.security * 10;
    c.hacked = true;
    c.breachLog.push('gün ' + S.city.day + ' · oyuncu');
    c.stock = Math.max(20, Math.round(c.stock * 0.88));
    S.city.hacked[c.id] = { at: Date.now(), pay: pay };
    S.heat = Math.min(100, (S.heat || 0) + Math.round(8 * (fac() === 'devlet' ? 0.85 : 1)));
    news(c.name + ' ihlal edildi · hisse %12 düştü');
    event(c.name + ' hacklendi', 'breach');
    save(); renderStatus();
    return { ok: c, pay: pay };
  }

  /* ---------------- borsa ---------------- */
  function buyStock(id, qty) {
    const c = company(id); qty = Math.max(1, parseInt(qty, 10) || 1);
    if (!c) return { err: 'şirket yok' };
    const cost = c.stock * qty;
    if ((S.money || 0) < cost) return { err: 'yetersiz bakiye' };
    money(-cost);
    S.econ.holdings[c.id] = (S.econ.holdings[c.id] || 0) + qty;
    S.econ.trades++;
    save(); renderStatus();
    return { ok: c, cost: cost };
  }
  function sellStock(id, qty) {
    const c = company(id);
    if (!c) return { err: 'şirket yok' };
    const have = S.econ.holdings[c.id] || 0;
    qty = Math.min(have, Math.max(1, parseInt(qty, 10) || 1));
    if (!have) return { err: 'elinde yok' };
    const gain = Math.round(c.stock * qty * (fac() === 'sirket' ? 1.1 : 1));
    money(gain);
    S.econ.holdings[c.id] = have - qty;
    S.econ.trades++;
    save(); renderStatus();
    return { ok: c, gain: gain };
  }

  /* ---------------- müzayede ---------------- */
  function openAuction() {
    if (S.econ.auction) return S.econ.auction;
    const item = D.MARKET[Math.floor(Math.random() * D.MARKET.length)];
    S.econ.auction = { name: item.name, price: item.price, bid: 0, bidder: null, ends: Date.now() + 120000 };
    return S.econ.auction;
  }
  function bidAuction(amount) {
    const a = S.econ.auction || openAuction();
    amount = parseInt(amount, 10) || 0;
    if (amount < a.price) return { err: 'teklif çok düşük (min ₿' + a.price + ')' };
    if ((S.money || 0) < amount) return { err: 'yetersiz bakiye' };
    a.bid = amount; a.bidder = 'player';
    if (Math.random() < 0.45) { a.bid = Math.round(amount * 1.1); a.bidder = 'npc'; }
    save();
    return { ok: a };
  }

  /* ---------------- soygun ---------------- */
  const HEIST = ['keşif', 'kimlik', 'içeride ajan', 'kasa', 'kaçış'];
  function heistNext() {
    const h = S.econ.heist;
    if (h.done) return { err: 'soygun tamamlandı' };
    if (h.stage >= HEIST.length) { h.done = true; money(18000); S.rep += 900; save(); renderStatus(); return { ok: 'tamam', pay: 18000 }; }
    const ok = Math.random() < 0.72 + (S.level || 1) * 0.01;
    if (!ok) {
      h.fails++;
      S.heat = Math.min(100, (S.heat || 0) + 20);
      save(); renderStatus();
      return { err: 'aşama düştü: alarm +20 ısı' };
    }
    h.stage++;
    S.heat = Math.min(100, (S.heat || 0) + 6);
    if (h.stage >= HEIST.length) { h.done = true; money(18000); S.rep += 900; news('Merkez Bankası soygunu: failler kayıp'); }
    save(); renderStatus();
    return { ok: h.stage, pay: h.stage >= HEIST.length ? 18000 : 0 };
  }

  /* ---------------- karanlık ağ ---------------- */
  function onion(addr) {
    if (!S.dark.vpn) return { err: 'VPN kapalı · önce vpn on' };
    const site = D.DARK_SITES.find(s => s.addr === addr || s.addr.startsWith(addr));
    if (!site) return { err: 'onion adres bulunamadı' };
    if (!S.dark.visited.includes(site.addr)) S.dark.visited.push(site.addr);
    save();
    return { ok: site };
  }
  function forumPost(title, body) {
    if (!S.dark.vpn) return { err: 'VPN kapalı' };
    const t = { id: 'p' + Date.now(), title: title || 'yeni konu', author: S.nick, body: body || '', replies: [] };
    S.dark.threads.unshift(t);
    S.dark.posts++;
    S.dark.rep += 5;
    save();
    return t;
  }
  function marketBuy(itemId) {
    if (!S.dark.vpn) return { err: 'VPN kapalı' };
    const it = D.MARKET.find(x => x.id === itemId);
    if (!it) return { err: 'ürün yok' };
    const price = Math.round(it.price * (fac() === 'crime' ? 0.9 : 1));
    if ((S.money || 0) < price) return { err: 'yetersiz bakiye' };
    money(-price);
    S.dark.buys++;
    S.dark.rep += 3;
    if (it.id === 'exp1') S.rep += 30;
    if (it.id === 'exp2') S.heat = Math.max(0, (S.heat || 0) - 8);
    if (it.id === 'id1') S.heat = Math.max(0, (S.heat || 0) - 20);
    save(); renderStatus();
    return { ok: it };
  }

  /* ---------------- script ---------------- */
  function runScript(code) {
    const out = [];
    let steps = 0;
    const vars = {};
    const api = {
      scan(ip) { H().disc = H().disc || {}; H().disc[ip] = 1; out.push('scan ' + ip); },
      ssh(ip) { H().shells = H().shells || {}; H().shells[ip] = 1; out.push('ssh ' + ip); },
      exfil(file) { H().loot = H().loot || []; H().loot.push(String(file)); out.push('exfil ' + file); },
      log(x) { out.push(String(x)); },
      sleep(ms) { steps += Math.min(20, Math.floor((parseInt(ms, 10) || 0) / 500)); }
    };
    const lines = String(code || '').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    for (const line of lines) {
      if (++steps > 300) { out.push('! adım sınırı'); break; }
      const letM = line.match(/^let\s+([A-Za-z_]\w*)\s*=\s*(.+)$/);
      if (letM) {
        let v = letM[2].trim();
        if (/^".*"$/.test(v)) v = v.slice(1, -1);
        else if (/^\d+$/.test(v)) v = +v;
        else v = vars[v] !== undefined ? vars[v] : v;
        vars[letM[1]] = v;
        continue;
      }
      const callM = line.match(/^([A-Za-z_]\w*)\s*\((.*)\)\s*;?$/);
      if (callM) {
        const fn = callM[1];
        const args = callM[2].split(',').map(a => a.trim()).filter(Boolean).map(a => {
          if (/^".*"$/.test(a)) return a.slice(1, -1);
          if (/^\d+$/.test(a)) return +a;
          return vars[a] !== undefined ? vars[a] : a;
        });
        if (api[fn]) { try { api[fn].apply(null, args); } catch (e) { out.push('! ' + fn + ': ' + e.message); } }
        else out.push('! bilinmeyen: ' + fn);
        continue;
      }
      out.push('! sözdizimi: ' + line);
    }
    S.script.runs++;
    save();
    return out;
  }
  function saveScript(name, code) {
    const f = S.script.files.find(x => x.name === name);
    if (f) f.code = code; else S.script.files.push({ name: name || 'script-' + (S.script.files.length + 1), code: code });
    save();
    return true;
  }

  /* ---------------- 0-day ---------------- */
  const ZSTAGES = ['hedef seç', 'fuzz', 'crash', 'analiz', 'exploit', 'silahlandır'];
  function zeroStart(target) {
    S.zero.current = { target: target || '10.20.4.23', stage: 1 };
    save();
    return S.zero.current;
  }
  function zeroNext() {
    const z = S.zero.current;
    if (!z) return { err: 'önce 0day start <hedef>' };
    if (Math.random() > 0.7) { S.heat = Math.min(100, (S.heat || 0) + 8); save(); renderStatus(); return { err: 'aşama düştü: gürültü +8' }; }
    z.stage++;
    if (z.stage >= ZSTAGES.length) {
      S.zero.done++;
      S.zero.current = null;
      S.rep += 500;
      money(2500);
      save(); renderStatus();
      return { ok: '0day-' + S.zero.done, done: true };
    }
    save();
    return { ok: ZSTAGES[z.stage - 1] };
  }

  /* ---------------- üs 2.0 ---------------- */
  const ROOM = {
    power: { name: 'güç', cost: 900, cap: 10 },
    server: { name: 'sunucu', cost: 1200, use: 6 },
    cooling: { name: 'soğutma', cost: 800, use: 2 },
    security: { name: 'güvenlik', cost: 1100, def: 8 },
    workshop: { name: 'atölye', cost: 1000, use: 2 }
  };
  function baseStats() {
    let cap = 20, use = 0, def = 10;
    S.hide2.grid.forEach(r => {
      if (!r) return;
      const spec = ROOM[r.type]; if (!spec) return;
      cap += (spec.cap || 0) * (r.lvl || 1);
      use += (spec.use || 0) * (r.lvl || 1);
      def += (spec.def || 0) * (r.lvl || 1);
    });
    return { cap, use, def, over: use > cap };
  }
  function baseBuild(type, slot) {
    if (!ROOM[type]) return { err: 'oda tipi: ' + Object.keys(ROOM).join(', ') };
    slot = parseInt(slot, 10);
    if (isNaN(slot) || slot < 0 || slot > 23) return { err: 'slot 0-23' };
    const cur = S.hide2.grid[slot];
    const cost = cur ? ROOM[type].cost * ((cur.lvl || 1) + 1) : ROOM[type].cost;
    if ((S.money || 0) < cost) return { err: 'yetersiz bakiye (₿' + cost + ')' };
    money(-cost);
    if (cur && cur.type === type) cur.lvl = (cur.lvl || 1) + 1;
    else S.hide2.grid[slot] = { type: type, lvl: 1 };
    const st = baseStats();
    if (st.over && S.srv && S.srv.mining) {
      S.srv.mining = false;
      toast('ENERJİ AŞIMI · madencilik durdu');
    }
    save(); renderStatus();
    return { ok: ROOM[type].name, cost: cost, stats: st };
  }
  function baseRaid() {
    const st = baseStats();
    const atk = 15 + Math.floor(Math.random() * 30);
    const crewDef = (window.WYRM_V6 && WYRM_V6.baseBonus) ? WYRM_V6.baseBonus() : 0;
    if (st.def + crewDef + Math.floor(Math.random() * 10) >= atk) {
      S.hide2.raidWins++;
      money(400);
      save(); renderStatus();
      return { ok: true, atk: atk, def: st.def };
    }
    const loss = Math.round((S.money || 0) * 0.08);
    money(-loss);
    S.hide2.raidLoss++;
    S.heat = Math.min(100, (S.heat || 0) + 10);
    save(); renderStatus();
    return { ok: false, atk: atk, def: st.def, loss: loss };
  }

  /* ---------------- fraksiyon / sezon ---------------- */
  function joinFaction(id) {
    const f = D.FACTIONS.find(x => x.id === id || x.name.toLowerCase() === String(id).toLowerCase());
    if (!f) return { err: 'fraksiyon: ' + D.FACTIONS.map(x => x.id).join(', ') };
    S.player.faction = f.id;
    S.rep += 100;
    save(); renderStatus();
    return { ok: f };
  }
  function seasonInfo() {
    return { week: S.season.week, seed: S.season.seed, score: seasonScore(), faction: S.player.faction, ghost: S.season.ghost };
  }
  function seasonNew() {
    S.season.board.unshift({ week: S.season.week, score: seasonScore(), nick: S.nick });
    S.season.board = S.season.board.slice(0, 5);
    S.season.ghost = { nick: S.nick, score: seasonScore(), week: S.season.week };
    S.season.week++;
    S.season.seed = (S.season.seed * 7 + 13) % 99991;
    S.meta.seed = S.season.seed;
    S.city = D.buildCity(S.season.seed);
    S.season.mutator = ['normal', 'hype', 'cold', 'police'][S.season.seed % 4];
    S.season.score = 0;
    const g = S.season.ghost;
    try {
      const list = window.WYRM_RIVALS && WYRM_RIVALS.RIVALS;
      if (list && g) {
        const old = list.find(r => r.id === 'ghost');
        if (old) list.splice(list.indexOf(old), 1);
        list.push({ id: 'ghost', name: 'ghost-' + g.nick, ip: '10.66.0.99', host: 'ghost-node', sec: 4,
          wallet: Math.max(1500, g.score * 5), faction: 'crime', aggression: 0.6, caution: 0.5,
          files: [{ id: 'ghost-1', name: 'ghost.log', desc: 'eski sen', content: 'nick: ' + g.nick + '\nskor: ' + g.score }] });
      }
    } catch (e) {}
    save(); renderStatus();
    return seasonInfo();
  }

  /* ---------------- NPC yayları ---------------- */
  function arcList() {
    return D.RIVAL_NAMES.slice(0, 6).map((n, i) => ({
      id: 'arc' + i, npc: n, stage: S.arcs['arc' + i] || 0,
      titles: ['tanışma', 'ortaklık', 'veda']
    }));
  }
  function arcNext(id) {
    const a = arcList().find(x => x.id === id);
    if (!a) return { err: 'yay yok' };
    if (a.stage >= 3) return { err: 'yay tamamlandı' };
    S.arcs[id] = a.stage + 1;
    S.rep += 80;
    save(); renderStatus();
    return { ok: a.npc, stage: a.stage + 1 };
  }

  /* ---------------- uygulamalar ---------------- */
  function cityApp(body) {
    body.innerHTML = '';
    const wrap = el('div', 'v4');
    let tab = 'map';
    const head = el('div', 'v4-head', '<b>KIRMIZI ŞEHİR</b><span class="muted">gün ' + S.city.day + ' · sezon ' + S.season.week + ' · skor ' + seasonScore() + '</span>');
    const tabs = el('div', 'v4-tabs');
    const view = el('div', 'v4-view');
    wrap.append(head, tabs, view);
    body.appendChild(wrap);
    const names = [['map', 'HARİTA'], ['co', 'ŞİRKETLER'], ['news', 'HABER'], ['borsa', 'BORSA'], ['soygun', 'SOYGUN']];
    function drawTabs() {
      tabs.innerHTML = '';
      names.forEach(([k, l]) => {
        const b = el('button', 'v4-tab' + (tab === k ? ' on' : ''), l);
        b.addEventListener('click', () => { tab = k; drawTabs(); render(); });
        tabs.appendChild(b);
      });
    }
    function render() {
      if (tab === 'map') {
        const sorted = S.city.districts.slice().sort((a, b) => (a.y - b.y) || (a.x - b.x));
        view.innerHTML = '<div class="v4-map">' + sorted.map(d => {
          const cos = S.city.companies.filter(c => c.district === d.id);
          const hacked = cos.filter(c => c.hacked).length;
          return '<div class="v4-dist"><b>' + d.name + '</b><span>' + cos.length + ' şirket · ' + hacked + ' ihlal</span>' +
            '<div class="bar"><i style="width:' + Math.round(hacked / Math.max(1, cos.length) * 100) + '%"></i></div></div>';
        }).join('') + '</div><div class="v4-note">city scan &lt;id&gt; → city hack &lt;id&gt;</div>';
      } else if (tab === 'co') {
        view.innerHTML = S.city.companies.slice(0, 20).map(c =>
          '<div class="v4-row"><span>' + c.name + ' · ' + c.sector + ' · sv' + c.security + '</span>' +
          '<span>₿' + c.stock + ' ' +
          (c.hacked ? '<b class="ok">✔</b>' : '<button class="mini" data-scan="' + c.id + '">SCAN</button><button class="mini" data-hack="' + c.id + '">HACK</button>') +
          '</span></div>').join('');
        view.querySelectorAll('[data-scan]').forEach(b => b.addEventListener('click', () => { scanCity(b.dataset.scan); render(); }));
        view.querySelectorAll('[data-hack]').forEach(b => b.addEventListener('click', () => {
          const r = hackCity(b.dataset.hack); toast(r.err || 'ihlal: ₿' + r.pay); render();
        }));
      } else if (tab === 'news') {
        view.innerHTML = (S.city.news.length ? S.city.news : ['henüz haber yok']).map(n => '<div class="v4-row"><span>' + n + '</span></div>').join('');
      } else if (tab === 'borsa') {
        view.innerHTML = S.city.companies.slice(0, 12).map(c =>
          '<div class="v4-row"><span>' + c.name + '</span><span>₿' + c.stock + ' · elinde ' + (S.econ.holdings[c.id] || 0) +
          ' <button class="mini" data-buy="' + c.id + '">AL</button><button class="mini" data-sell="' + c.id + '">SAT</button></span></div>').join('') +
          '<div class="v4-note">işlem: ' + S.econ.trades + ' · borsa al/sat &lt;id&gt; &lt;adet&gt;</div>';
        view.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => { const r = buyStock(b.dataset.buy, 1); toast(r.err || 'alındı'); render(); }));
        view.querySelectorAll('[data-sell]').forEach(b => b.addEventListener('click', () => { const r = sellStock(b.dataset.sell, 1); toast(r.err || 'satıldı'); render(); }));
      } else {
        view.innerHTML = '<div class="v4-note">5 aşamalı kurgusal soygun · aşama ' + S.econ.heist.stage + '/5</div>' +
          HEIST.map((h, i) => '<div class="v4-row"><span>' + (i + 1) + '. ' + h + '</span><b>' + (i < S.econ.heist.stage ? '✔' : i === S.econ.heist.stage ? '▶' : '·') + '</b></div>').join('') +
          '<button class="emp-btn" id="heistNext">' + (S.econ.heist.done ? 'TAMAMLANDI' : 'AŞAMAYI GEÇ') + '</button>';
        const b = view.querySelector('#heistNext');
        if (b) b.addEventListener('click', () => { const r = heistNext(); toast(r.err || (r.pay ? 'soygun tamam: ₿' + r.pay : 'aşama geçildi')); render(); });
      }
    }
    drawTabs(); render();
  }

  function darkApp(body) {
    body.innerHTML = '';
    const wrap = el('div', 'v4');
    let tab = 'onion';
    const head = el('div', 'v4-head', '<b>KARANLIK AĞ</b><span class="muted">VPN ' + (S.dark.vpn ? 'AÇIK' : 'KAPALI') + ' · rep ' + S.dark.rep + '</span>');
    const tabs = el('div', 'v4-tabs');
    const view = el('div', 'v4-view');
    wrap.append(head, tabs, view);
    body.appendChild(wrap);
    function drawTabs() {
      tabs.innerHTML = '';
      [['onion', 'ONION'], ['forum', 'FORUM'], ['market', 'PAZAR']].forEach(([k, l]) => {
        const b = el('button', 'v4-tab' + (tab === k ? ' on' : ''), l);
        b.addEventListener('click', () => { tab = k; drawTabs(); render(); });
        tabs.appendChild(b);
      });
      const v = el('button', 'v4-tab' + (S.dark.vpn ? ' on' : ''), S.dark.vpn ? 'VPN KAPAT' : 'VPN AÇ');
      v.addEventListener('click', () => { S.dark.vpn = !S.dark.vpn; save(); drawTabs(); render(); });
      tabs.appendChild(v);
    }
    function render() {
      if (tab === 'onion') {
        view.innerHTML = D.DARK_SITES.map(s => '<div class="v4-row"><span>' + s.addr + ' · ' + s.title + '</span><button class="mini" data-o="' + s.addr + '">AÇ</button></div>').join('') +
          '<div class="v4-note">' + (S.dark.vpn ? 'onion adresleri erişilebilir' : 'VPN kapalı: onion bağlantısı yok') + '</div>';
        view.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
          const r = onion(b.dataset.o); toast(r.err || (r.ok.title + ' açıldı')); render();
        }));
      } else if (tab === 'forum') {
        view.innerHTML = S.dark.threads.slice(0, 5).map(t =>
          '<div class="v4-row"><span><b>' + t.title + '</b> · ' + t.author + '<br><span class="muted">' + (t.replies[0] ? t.replies[0].who + ': ' + t.replies[0].text : 'yanıt yok') + '</span></span></div>').join('') +
          '<div class="v4-note">forum post "başlık" ile konu aç</div>';
      } else {
        view.innerHTML = D.MARKET.map(m => '<div class="v4-row"><span>' + m.name + ' · ' + m.desc + '</span><span>₿' + m.price + ' <button class="mini" data-m="' + m.id + '">AL</button></span></div>').join('') +
          '<div class="v4-note">alım: ' + S.dark.buys + '</div>';
        view.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => {
          const r = marketBuy(b.dataset.m); toast(r.err || (r.ok.name + ' alındı')); render();
        }));
      }
    }
    drawTabs(); render();
  }

  function scriptApp(body) {
    body.innerHTML = '';
    const wrap = el('div', 'v4');
    const head = el('div', 'v4-head', '<b>WYRM SCRIPT</b><span class="muted">çalıştırma: ' + S.script.runs + ' · 0day: ' + S.zero.done + '</span>');
    const ta = el('textarea', 'v4-code');
    ta.value = (S.script.files[0] && S.script.files[0].code) || 'let ip = "10.20.4.11"\nscan(ip)\nlog("tarama bitti")';
    const out = el('pre', 'v4-out', '> hazır');
    const btns = el('div', 'v4-btns');
    btns.innerHTML = '<button id="sRun">ÇALIŞTIR</button><button id="sSave">KAYDET</button><button id="zStart">0DAY BAŞLAT</button><button id="zNext">0DAY AŞAMA</button>';
    wrap.append(head, ta, btns, out);
    body.appendChild(wrap);
    btns.querySelector('#sRun').addEventListener('click', () => {
      const lines = runScript(ta.value);
      out.textContent = lines.join('\n');
    });
    btns.querySelector('#sSave').addEventListener('click', () => {
      saveScript('script-' + (S.script.files.length + 1), ta.value);
      toast('script kaydedildi');
    });
    btns.querySelector('#zStart').addEventListener('click', () => {
      const z = zeroStart('10.20.4.23'); toast('0day: ' + z.target);
    });
    btns.querySelector('#zNext').addEventListener('click', () => {
      const r = zeroNext(); toast(r.err || ('0day: ' + (r.done ? r.ok : r.ok)));
    });
  }

  function baseApp(body) {
    body.innerHTML = '';
    const st = baseStats();
    const wrap = el('div', 'v4');
    wrap.innerHTML = '<div class="v4-head"><b>ÜS 2.0</b><span class="muted">güç ' + st.use + '/' + st.cap + ' · savunma ' + st.def + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.min(100, Math.round(st.use / Math.max(1, st.cap) * 100)) + '%"></i></div>' +
      '<div class="v4-grid">' + S.hide2.grid.map((r, i) =>
        '<button class="v4-slot" data-slot="' + i + '">' + (r ? r.type.slice(0, 3) + ' s' + (r.lvl || 1) : '·') + '</button>').join('') + '</div>' +
      '<div class="v4-note">slot seç → oda kur · enerji aşılırsa madencilik durur</div>' +
      '<div class="v4-btns">' + Object.keys(ROOM).map(k => '<button class="mini" data-room="' + k + '">' + ROOM[k].name + '</button>').join('') + '<button id="raidTest">BASKIN TESTİ</button></div>' +
      '<div class="v4-out" id="baseOut">baskın: ' + S.hide2.raidWins + ' kazanma / ' + S.hide2.raidLoss + ' kayıp</div>';
    body.appendChild(wrap);
    let sel = 0;
    let room = 'power';
    const redraw = () => baseApp(body);
    wrap.querySelectorAll('[data-slot]').forEach(b => b.addEventListener('click', () => {
      sel = +b.dataset.slot;
      toast('slot ' + sel + ' · oda: ' + ROOM[room].name);
    }));
    wrap.querySelectorAll('[data-room]').forEach(b => b.addEventListener('click', () => {
      room = b.dataset.room;
      const r = baseBuild(room, sel);
      toast(r.err || 'kuruldu: ' + r.ok);
      if (!r.err) redraw();
    }));
    wrap.querySelector('#raidTest').addEventListener('click', () => {
      const r = baseRaid();
      wrap.querySelector('#baseOut').textContent = r.ok ? 'baskın savuşturuldu (atk ' + r.atk + ' / def ' + r.def + ')' : 'baskın başarılı: ₿' + r.loss + ' kayıp';
      toast(r.ok ? 'savunma başarılı' : 'üs düştü');
    });
  }

  /* ---------------- uygulama kaydı ---------------- */
  if (!APPS.find(a => a.id === 'city')) {
    APPS.push({ id: 'city', icon: '▩', name: 'app.city', sub: 'app.city.s', w: 900, h: 620 });
    APPS.push({ id: 'dark', icon: '◈', name: 'app.dark', sub: 'app.dark.s', w: 880, h: 600 });
    APPS.push({ id: 'script', icon: '⌨', name: 'app.script', sub: 'app.script.s', w: 820, h: 620 });
    APPS.push({ id: 'base', icon: '▣', name: 'app.base', sub: 'app.base.s', w: 760, h: 580 });
    RENDERERS.city = cityApp;
    RENDERERS.dark = darkApp;
    RENDERERS.script = scriptApp;
    RENDERERS.base = baseApp;
    try { if (typeof renderDeskIcons === 'function') renderDeskIcons(); } catch (e) {}
  }

  /* ---------------- komutlar ---------------- */
  EXT.city = ctx => {
    const sub = ctx.a0 || 'info';
    if (sub === 'scan') {
      const c = scanCity(ctx.a1);
      ctx.print(c ? '[+] taranıyor: ' + c.name + ' · zafiyet ' + c.vulns : '[!] şirket yok: ' + ctx.a1, c ? 'ok' : 'err');
      return;
    }
    if (sub === 'hack') {
      const r = hackCity(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] ihlal: ' + r.ok.name + ' · ₿' + r.pay, r.err ? 'err' : 'ok');
      return;
    }
    if (sub === 'news') {
      S.city.news.forEach(n => ctx.print('  · ' + n));
      return;
    }
    const hacked = S.city.companies.filter(c => c.hacked).length;
    ctx.print('KIRMIZI ŞEHİR · gün ' + S.city.day + ' · sezon ' + S.season.week);
    ctx.print('  şirket: ' + S.city.companies.length + ' · ihlal: ' + hacked + ' · skor: ' + seasonScore());
    S.city.districts.forEach(d => {
      const cos = S.city.companies.filter(c => c.district === d.id);
      ctx.print('  ' + d.name.padEnd(12) + ' ' + cos.length + ' şirket · ' + cos.filter(c => c.hacked).length + ' ihlal');
    });
  };

  EXT.borsa = ctx => {
    if (ctx.a0 === 'al') {
      const r = buyStock(ctx.a1, ctx.a2); ctx.print(r.err ? '[!] ' + r.err : '[+] alındı: ' + r.ok.name + ' · ₿' + r.cost, r.err ? 'err' : 'ok'); return;
    }
    if (ctx.a0 === 'sat') {
      const r = sellStock(ctx.a1, ctx.a2); ctx.print(r.err ? '[!] ' + r.err : '[+] satıldı: ' + r.ok.name + ' · ₿' + r.gain, r.err ? 'err' : 'ok'); return;
    }
    S.city.companies.slice(0, 8).forEach(c => ctx.print('  ' + c.id + ' ' + c.name.padEnd(16) + ' ₿' + c.stock + ' · elinde ' + (S.econ.holdings[c.id] || 0)));
  };

  EXT.mezat = ctx => {
    const a = S.econ.auction || openAuction();
    if (ctx.a0 === 'bid') {
      const r = bidAuction(ctx.a1); ctx.print(r.err ? '[!] ' + r.err : '[+] teklif: ₿' + r.ok.bid + ' · ' + (r.ok.bidder === 'player' ? 'öndesin' : 'NPC önde'), r.err ? 'err' : 'ok'); return;
    }
    ctx.print('MÜZAYEDE · ' + a.name + ' · min ₿' + a.price + ' · teklif ₿' + a.bid);
    ctx.print('  mezat bid <tutar>', 'dim');
  };

  EXT.soygun = ctx => {
    if (ctx.a0 === 'next' || ctx.a0 === 'ilerle') {
      const r = heistNext();
      ctx.print(r.err ? '[!] ' + r.err : '[+] aşama: ' + r.ok + (r.pay ? ' · ₿' + r.pay : ''), r.err ? 'err' : 'ok'); return;
    }
    ctx.print('SOYGUN · aşama ' + S.econ.heist.stage + '/5' + (S.econ.heist.done ? ' (tamam)' : ''));
    HEIST.forEach((h, i) => ctx.print('  ' + (i < S.econ.heist.stage ? '[x]' : '[ ]') + ' ' + h));
  };

  EXT.vpn = ctx => { S.dark.vpn = ctx.a0 !== 'off'; save(); ctx.print('VPN ' + (S.dark.vpn ? 'AÇIK' : 'KAPALI'), 'ok'); };
  EXT.onion = ctx => {
    const r = onion(ctx.a0);
    if (r.err) { ctx.print('[!] ' + r.err, 'err'); return; }
    ctx.print('[+] ' + r.ok.title + ' · ' + r.ok.addr, 'ok');
    ctx.print('  ' + r.ok.desc);
  };
  EXT.forum = ctx => {
    if (ctx.a0 === 'post') {
      const r = forumPost(ctx.a1, ctx.args.slice(2).join(' '));
      ctx.print(r.err ? '[!] ' + r.err : '[+] konu açıldı: ' + r.title, r.err ? 'err' : 'ok'); return;
    }
    S.dark.threads.slice(0, 6).forEach(t => ctx.print('  · ' + t.title + ' — ' + t.author));
  };
  EXT.market = ctx => {
    if (ctx.a0 === 'buy') {
      const r = marketBuy(ctx.a1); ctx.print(r.err ? '[!] ' + r.err : '[+] alındı: ' + r.ok.name, r.err ? 'err' : 'ok'); return;
    }
    D.MARKET.forEach(m => ctx.print('  ' + m.id + ' ' + m.name.padEnd(16) + ' ₿' + m.price));
  };

  EXT.script = ctx => {
    if (ctx.a0 === 'run' && ctx.a1) {
      const f = S.script.files.find(x => x.name === ctx.a1);
      if (!f) { ctx.print('[!] script yok', 'err'); return; }
      runScript(f.code).forEach(l => ctx.print(l));
      return;
    }
    S.script.files.forEach(f => ctx.print('  · ' + f.name + ' · ' + f.code.split('\n').length + ' satır'));
    if (!S.script.files.length) ctx.print('  (script yok · Script uygulamasından kaydet)', 'dim');
  };

  EXT['0day'] = ctx => {
    if (ctx.a0 === 'start') {
      const z = zeroStart(ctx.a1); ctx.print('[+] 0day hedefi: ' + z.target, 'ok'); return;
    }
    if (ctx.a0 === 'next') {
      const r = zeroNext();
      ctx.print(r.err ? '[!] ' + r.err : '[+] 0day: ' + r.ok, r.err ? 'err' : 'ok'); return;
    }
    ctx.print('0day · tamamlanan: ' + S.zero.done + ' · aktif: ' + (S.zero.current ? S.zero.current.target + ' aşama ' + S.zero.current.stage : 'yok'));
  };

  EXT.base = ctx => {
    if (ctx.a0 === 'build') {
      const r = baseBuild(ctx.a1, ctx.a2);
      ctx.print(r.err ? '[!] ' + r.err : '[+] kuruldu: ' + r.ok + ' · ₿' + r.cost, r.err ? 'err' : 'ok'); return;
    }
    if (ctx.a0 === 'raid') {
      const r = baseRaid();
      ctx.print(r.ok ? '[+] baskın savuşturuldu (def ' + r.def + ')' : '[!] üs düştü: ₿' + r.loss + ' kayıp', r.ok ? 'ok' : 'err'); return;
    }
    const st = baseStats();
    ctx.print('ÜS 2.0 · güç ' + st.use + '/' + st.cap + ' · savunma ' + st.def + (st.over ? ' · ENERJİ AŞIMI' : ''));
    ctx.print('  base build <oda> <slot 0-23> · base raid', 'dim');
  };

  EXT.faction = ctx => {
    if (ctx.a0 === 'join') {
      const r = joinFaction(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] fraksiyon: ' + r.ok.name + ' · ' + r.ok.bonus, r.err ? 'err' : 'ok'); return;
    }
    ctx.print('FRAKSİYONLAR: ' + (S.player.faction || 'yok'));
    D.FACTIONS.forEach(f => ctx.print('  ' + f.id.padEnd(9) + f.name + ' · ' + f.bonus));
  };

  EXT.season = ctx => {
    if (ctx.a0 === 'new') {
      const s = seasonNew();
      ctx.print('[+] yeni sezon: ' + s.week + ' · tohum ' + s.seed, 'ok'); return;
    }
    const s = seasonInfo();
    ctx.print('SEZON ' + s.week + ' · tohum ' + s.seed + ' · skor ' + s.score + ' · fraksiyon ' + (s.faction || 'yok'));
    (S.season.board || []).forEach(b => ctx.print('  #' + b.week + ' ' + b.nick + ' · ' + b.score));
    if (s.ghost) ctx.print('  hayalet: ' + s.ghost.nick + ' (' + s.ghost.score + ')', 'dim');
  };

  EXT.deadman = ctx => {
    S.player.deadman = ctx.a0 !== 'off';
    save();
    ctx.print('[+] ölü adam anahtarı: ' + (S.player.deadman ? 'AÇIK (yakalanırsan kanıt yayınlanır)' : 'kapalı'), 'ok');
  };

  EXT.mod = ctx => {
    if (ctx.a0 === 'import') {
      const raw = ctx.args.slice(1).join(' ');
      let pack;
      try { pack = JSON.parse(raw); } catch (e) { ctx.print('[!] geçersiz JSON', 'err'); return; }
      if (!pack || !pack.name) { ctx.print('[!] pack.name gerekli', 'err'); return; }
      S.mods = S.mods || [];
      S.mods.push({ name: pack.name, sites: (pack.sites || []).length });
      (pack.sites || []).forEach(sc => {
        if (!sc.key || !sc.title || !sc.html) return;
        if (typeof SITES !== 'undefined') SITES[sc.key] = { title: sc.title, html: sc.html };
      });
      save();
      ctx.print('[+] mod yüklendi: ' + pack.name + ' · ' + (pack.sites || []).length + ' site', 'ok');
      return;
    }
    ctx.print('MODLAR: ' + ((S.mods || []).map(m => m.name + '(' + m.sites + ')').join(', ') || 'yok'));
    ctx.print('  mod import {"name":"x","sites":[{"key":"mod.local","title":"X","html":"<h1>X</h1>"}]}', 'dim');
  };

  EXT.endings = ctx => {
    const list = [['publish', 'Yayınla'], ['deal', 'Sat'], ['clean', 'Temiz çıkış'], ['faction', 'Fraksiyon'], ['savior', 'Şehri kurtar']];
    ctx.print('FİNALLER · mevcut: ' + (S.ending || 'yok'));
    list.forEach(([k, n]) => ctx.print('  ' + (S.ending === k ? '▶' : '·') + ' ' + k.padEnd(9) + n));
  };

  EXT.ui = ctx => {
    if (ctx.a0 === 'scale') {
      const v = Math.max(0.8, Math.min(1.4, parseFloat(ctx.a1) || 1));
      S.settings.fontScale = v; applyUI(); save();
      ctx.print('[+] yazı ölçeği: ' + v, 'ok'); return;
    }
    if (ctx.a0 === 'contrast') {
      S.settings.contrast = ctx.a1 !== 'off'; applyUI(); save();
      ctx.print('[+] kontrast: ' + (S.settings.contrast ? 'açık' : 'kapalı'), 'ok'); return;
    }
    ctx.print('ui scale <0.8-1.4> · ui contrast on|off', 'dim');
  };

  EXT.arc = ctx => {
    const list = arcList();
    if (ctx.a0 === 'next') {
      const r = arcNext(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] yay: ' + r.ok + ' · sahne ' + r.stage, r.err ? 'err' : 'ok'); return;
    }
    list.forEach(a => ctx.print('  ' + a.id + ' ' + a.npc.padEnd(8) + ' sahne ' + a.stage + '/3'));
  };

  window.WYRM_V4 = {
    init, tick, scanCity, hackCity, buyStock, sellStock, heistNext, baseStats, baseBuild, baseRaid,
    onion, forumPost, marketBuy, runScript, saveScript, zeroStart, zeroNext, joinFaction, seasonNew, seasonInfo, arcNext,
    HEIST, ROOM, ZSTAGES, memory, applyUI
  };
})();
