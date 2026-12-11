/* WYRM OS 6.0 — bölge kontrolü, ekip atama, mahkeme, antagonist profili */
'use strict';

(function () {
  const EXT = window.EXT || (window.EXT = {});
  const DIDS = ['merkez', 'liman', 'sanayi', 'kampus', 'banliyo', 'eskisehir'];
  const CREW = ['ece', 'baran', 'naz'];
  const ROLE = ['idle', 'ops', 'base', 'intel'];

  function v6() {
    if (!S.v6) S.v6 = { districts: {}, crew: {}, court: { open: false, strikes: 0, reason: '' }, memory: { koro: [] }, season: { week: 1, score: 0 } };
    DIDS.forEach(d => { if (S.v6.districts[d] == null) S.v6.districts[d] = 0; });
    CREW.forEach(c => { if (!S.v6.crew[c]) S.v6.crew[c] = 'idle'; });
    return S.v6;
  }
  function dname(id) {
    try { const d = WYRM_V4DATA.DISTRICTS.find(x => x.id === id); return d ? d.name : id; } catch (e) { return id; }
  }
  function onOp(op, approach, pay) {
    const s = v6();
    const d = pickDistrict(op.target);
    s.districts[d] = Math.min(100, (s.districts[d] || 0) + 12);
    s.season.score += Math.round(pay / 100);
    s.memory.koro.unshift('g' + (S.city ? S.city.day : 0) + ' · ' + op.name + ' (' + approach + ')');
    s.memory.koro = s.memory.koro.slice(0, 12);
    save();
    return { district: d, control: s.districts[d] };
  }
  function pickDistrict(target) {
    const t = String(target || '').toLowerCase();
    if (t.includes('bank')) return 'merkez';
    if (t.includes('harbor') || t.includes('liman')) return 'liman';
    if (t.includes('kule')) return 'merkez';
    return DIDS[Math.floor(Math.random() * DIDS.length)];
  }
  function districtOp(id) {
    const s = v6();
    if (!DIDS.includes(id)) return { err: 'bölge: ' + DIDS.join(', ') };
    const cur = s.districts[id] || 0;
    if ((S.money || 0) < 900) return { err: 'yetersiz bakiye (₿900)' };
    S.money -= 900;
    S.heat = Math.min(100, (S.heat || 0) + 6);
    const chance = 0.45 + opBonus() * 0.15 + (S.level || 1) * 0.01;
    if (Math.random() < chance) {
      s.districts[id] = Math.min(100, cur + 18);
      S.rep += 60;
      save(); renderStatus();
      return { ok: true, control: s.districts[id] };
    }
    save(); renderStatus();
    return { ok: false, err: 'operasyon düştü · ısı +6' };
  }
  function crewAssign(id, role) {
    const s = v6();
    if (!CREW.includes(id)) return { err: 'ekip: ' + CREW.join(', ') };
    if (!ROLE.includes(role)) return { err: 'rol: ' + ROLE.join(', ') };
    s.crew[id] = role;
    save();
    return { ok: true };
  }
  function opBonus() {
    const s = v6();
    let b = 0;
    CREW.forEach(c => { if (s.crew[c] === 'ops') b += 0.06; });
    return b;
  }
  function baseBonus() {
    const s = v6();
    let b = 0;
    CREW.forEach(c => { if (s.crew[c] === 'base') b += 4; });
    return b;
  }
  function openCourt(reason) {
    const s = v6();
    s.court = { open: true, strikes: (S.police && S.police.strikes) || 0, reason: reason || 'yakalanma' };
    save();
    setTimeout(() => toast('◈ MAHKEME: avukat tut ya da kanıt sun'), 1200);
  }
  function court(action) {
    const s = v6();
    if (!s.court.open) return { err: 'açık dava yok' };
    if (action === 'lawyer') {
      if ((S.money || 0) < 2500) return { err: 'yetersiz bakiye (₿2500)' };
      S.money -= 2500; s.court.open = false; S.rep = Math.max(0, (S.rep || 0) - 100);
      save(); renderStatus();
      return { ok: 'avukat davayı düşürdü · rep −100' };
    }
    if (action === 'evidence') {
      s.court.open = false; S.heat = Math.max(0, (S.heat || 0) - 25); S.rep += 40;
      save(); renderStatus();
      return { ok: 'kanıt sunuldu · ısı −25' };
    }
    if (action === 'accept') {
      s.court.open = false; S.rep = Math.max(0, (S.rep || 0) - 250);
      s.court.strikes++;
      save(); renderStatus();
      return { ok: 'ceza kabul edildi · rep −250' };
    }
    return { err: 'lawyer | evidence | accept' };
  }
  function profile() {
    const s = v6();
    const approaches = (s.memory.koro || []).map(x => (x.match(/\((.*?)\)/) || [])[1]).filter(Boolean);
    const seen = {};
    approaches.forEach(a => { seen[a] = (seen[a] || 0) + 1; });
    let known = 'low';
    const max = Math.max(0, ...Object.values(seen));
    if (max >= 3) known = 'high';
    else if (max >= 2) known = 'medium';
    return { known, seen, heat: S.heat || 0, court: s.court, districts: s.districts, crew: s.crew, season: s.season };
  }
  function seasonNext() {
    const s = v6();
    s.season.week++;
    s.season.score = 0;
    DIDS.forEach(d => { s.districts[d] = Math.max(0, (s.districts[d] || 0) - 20); });
    save();
    return s.season;
  }

  EXT.district = ctx => {
    const s = v6();
    if (ctx.a0 === 'op') { const r = districtOp(ctx.a1); ctx.print(r.err ? '[!] ' + r.err : '[+] kontrol: ' + r.control, r.err ? 'err' : 'ok'); return; }
    DIDS.forEach(d => ctx.print('  ' + d.padEnd(10) + dname(d).padEnd(12) + '%' + (s.districts[d] || 0)));
    ctx.print('  district op <id>', 'dim');
  };
  EXT.crew = ctx => {
    const s = v6();
    if (ctx.a0 === 'assign') { const r = crewAssign(ctx.a1, ctx.a2); ctx.print(r.err ? '[!] ' + r.err : '[+] atandı: ' + ctx.a1 + ' → ' + ctx.a2, r.err ? 'err' : 'ok'); return; }
    CREW.forEach(c => ctx.print('  ' + c.padEnd(6) + (s.crew[c] || 'idle')));
  };
  EXT.court = ctx => {
    const r = court(ctx.a0);
    ctx.print(r.err ? '[!] ' + r.err : '[+] ' + r.ok, r.err ? 'err' : 'ok');
  };
  EXT.profile = ctx => {
    const p = profile();
    ctx.print('PROFIL · tanınma: ' + p.known + ' · ısı: ' + p.heat);
    Object.keys(p.seen).forEach(k => ctx.print('  ' + k + ': ' + p.seen[k]));
    ctx.print('  mahkeme: ' + (p.court.open ? 'açık' : 'yok') + ' · sezon skoru: ' + p.season.score);
  };
  EXT.season6 = ctx => {
    if (ctx.a0 === 'next') { const s = seasonNext(); ctx.print('[+] sezon ' + s.week, 'ok'); return; }
    const s = v6();
    ctx.print('SEZON ' + s.season.week + ' · skor ' + s.season.score);
  };

  window.WYRM_V6 = { v6, onOp, opBonus, baseBonus, openCourt, court, profile, seasonNext, districtOp, crewAssign, DIDS, CREW };
})();
