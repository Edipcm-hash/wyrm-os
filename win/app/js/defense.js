/* WYRM OS — savunma modu: kendi PC'ne saldırı */
'use strict';

(function () {
  const SECONDS = 45;

  function ds() {
    if (!S.defense) S.defense = { active: false, until: 0, scanned: false, log: [], wins: 0, losses: 0 };
    return S.defense;
  }
  function sec() { return (S.sys && S.sys.security) || 60; }

  function banner() {
    let b = document.getElementById('defbanner');
    if (b) return b;
    b = document.createElement('div');
    b.id = 'defbanner';
    b.className = 'defbanner hidden';
    b.innerHTML = '<span>◈</span><b>SALDIRI ALTINDASIN</b><span id="defTime">45</span>' +
      '<span class="df-s">defense scan → defense patch</span>';
    const d = document.getElementById('desktop');
    if (d) d.appendChild(b);
    return b;
  }

  function start(secs, auto) {
    const s = ds();
    if (s.active) return;
    s.active = true;
    s.until = Date.now() + (secs || SECONDS) * 1000;
    s.scanned = false;
    s.log = ['saldırı tespit edildi' + (auto ? ' (otomatik)' : ' (tatbikat)')];
    const b = banner();
    b.classList.remove('hidden');
    toast('◈ SALDIRI ALTINDASIN — defense scan → defense patch');
    if (window.Sfx) { Sfx.alarm(); }
  }

  function stop() {
    const s = ds();
    s.active = false; s.until = 0;
    const b = document.getElementById('defbanner');
    if (b) b.classList.add('hidden');
  }

  function fail() {
    const s = ds();
    S.money = Math.max(0, Math.round(S.money * 0.9));
    S.rep = Math.max(0, S.rep - 150);
    if (S.sys) S.sys.security = Math.max(0, (S.sys.security || 60) - 10);
    if (S.hideout && S.hideout.security > 0) S.hideout.security--;
    s.losses++;
    s.log.push('müdahale edilemedi · veri kaybı');
    stop(); save(); renderStatus();
    toast('◈ SALDIRI BAŞARILI — para −%10, saygınlık −150, güvenlik −10');
    if (window.Sfx) Sfx.err();
  }

  function success() {
    const s = ds();
    S.money += 250; S.rep += 200;
    if (S.sys) S.sys.security = Math.min(100, (S.sys.security || 60) + 8);
    s.wins++;
    s.log.push('saldırgan engellendi');
    stop(); save(); renderStatus();
    toast('◈ SALDIRI ENGELLENDİ · ₿250 · +200 rep · güvenlik +8');
    if (window.Sfx) Sfx.ok();
  }

  setInterval(() => {
    const s = ds();
    const el = document.getElementById('defTime');
    if (s.active) {
      const left = Math.max(0, (s.until - Date.now()) / 1000);
      if (el) el.textContent = Math.ceil(left);
      if (left <= 0) fail();
      return;
    }
    /* otomatik saldırı: düşük güvenlikte, güncelleme sonrası (test/demo modunda kapalı) */
    if (typeof SHOT !== 'undefined' && SHOT) return;
    const desk = document.getElementById('desktop');
    if (!desk || desk.classList.contains('hidden')) return;
    if (S.sys && S.sys.updated && sec() < 85 && Math.random() < 0.0008) start(40, true);
  }, 400);

  const EXT = window.EXT || (window.EXT = {});
  EXT.defense = ctx => {
    const s = ds();
    const sub = ctx.a0 || 'status';
    if (sub === 'start') {
      if (s.active) { ctx.print('[!] saldırı zaten sürüyor', 'warn'); return; }
      start(SECONDS, false);
      ctx.print('[!] tatbikat başladı · ' + SECONDS + ' sn', 'warn');
      ctx.print('    sıra: defense scan → defense patch', 'dim');
      return;
    }
    if (sub === 'scan') {
      if (!s.active) { ctx.print('aktif saldırı yok', 'warn'); return; }
      s.scanned = true;
      s.log.push('saldırgan: 203.0.113.66 (brute-force, SSH)');
      ctx.print('[*] bağlantılar inceleniyor…');
      ctx.print('[+] saldırgan: 203.0.113.66 · SSH brute-force', 'ok');
      ctx.print('    şimdi: defense patch', 'dim');
      return;
    }
    if (sub === 'patch') {
      if (!s.active) { ctx.print('aktif saldırı yok', 'warn'); return; }
      if (!s.scanned) { ctx.print('[!] önce defense scan ile saldırganı bul', 'err'); return; }
      ctx.print('[*] güvenlik duvarı kuralı yazılıyor…');
      ctx.print('[+] kural aktif · oturumlar kapatıldı', 'ok');
      success();
      return;
    }
    if (sub === 'log') {
      if (!s.log.length) { ctx.print('olay kaydı boş'); return; }
      s.log.slice(-12).forEach(l => ctx.print('  ' + l));
      return;
    }
    ctx.print('SAVUNMA · güvenlik %' + sec() + ' · ' + (s.active ? 'SALDIRI AKTİF (' + Math.ceil((s.until - Date.now()) / 1000) + ' sn)' : 'sakin'));
    ctx.print('  defense start · scan · patch · log');
    ctx.print('  istatistik: ' + s.wins + ' savundu / ' + s.losses + ' kaybetti', 'dim');
  };

  window.WYRM_DEFENSE = { start, stop, state: ds };
})();
