/* WYRM OS — trace / yakalanma sistemi */
'use strict';

(function () {
  const TRACE_SECONDS = 30;

  function risk() { return S.heat || 0; }
  function traceState() {
    if (!S.trace) S.trace = { active: false, until: 0, left: 0, caught: 0 };
    return S.trace;
  }

  function banner() {
    let b = document.getElementById('tracebar');
    if (b) return b;
    b = document.createElement('div');
    b.id = 'tracebar';
    b.className = 'tracebar hidden';
    b.innerHTML = '<span class="tr-ic">◉</span><b>İZ SÜRME</b><span class="tr-time" id="trTime">30</span>' +
      '<span class="tr-s">logwipe · vpn up · wifi connect ile düşür</span>';
    const desk = document.getElementById('desktop');
    if (desk) desk.appendChild(b);
    return b;
  }

  function start() {
    const t = traceState();
    if (t.active) return;
    t.active = true;
    t.left = (window.traceSeconds ? window.traceSeconds() : TRACE_SECONDS);
    t.until = Date.now() + t.left * 1000;
    const b = banner();
    b.classList.remove('hidden');
    const d = document.querySelector('.wall');
    if (d) d.classList.add('shaking');
    toast('◉ İZ SÜRME BAŞLADI — risk %100');
    try { if (window.Sfx) Sfx.alarm(); } catch (e) {}
  }

  function stop(msg) {
    const t = traceState();
    if (!t.active) return;
    t.active = false; t.until = 0; t.left = 0;
    const b = banner();
    if (b) b.classList.add('hidden');
    const d = document.querySelector('.wall');
    if (d) d.classList.remove('shaking');
    if (msg) toast(msg);
  }

  function caught() {
    try { if (window.WYRM_V6) WYRM_V6.openCourt('trace'); } catch (e) {}
    const t = traceState();
    const repPenalty = window.repPenalty ? window.repPenalty() : 300;
    S.money = Math.max(0, Math.round(S.money * 0.7));
    S.rep = Math.max(0, S.rep - repPenalty);
    S.level = Math.max(1, S.level - 1);
    S.heat = 0;
    t.caught++;
    if (!S.police) S.police = { strikes: 0, raids: 0 };
    S.police.strikes++;
    if (S.police.strikes >= 3) {
      S.police.strikes = 0; S.police.raids++;
      S.money = Math.round((S.money || 0) * 0.85);
      if (S.economy) S.economy.durability = Math.max(0, (S.economy.durability || 100) - 25);
      S.rep = Math.max(0, (S.rep || 0) - 200);
      if (S.player && S.player.deadman) {
        S.rep = Math.max(0, (S.rep || 0) - 300);
        S.heat = Math.min(100, (S.heat || 0) + 30);
        setTimeout(() => toast('◈ ÖLÜ ADAM ANAHTARI: kanıtlar yayınlandı · rep −300'), 1800);
      }
      setTimeout(() => toast('◈ POLİS BASKINI · para −%15 · donanım −25 · rep −200'), 1400);
    }
    t.active = false; t.until = 0; t.left = 0;
    if (S.ms && S.ms.active) { S.ms.active = null; }
    if (S.hack) S.hack.detect = 0;
    save(); renderStatus();
    const b = document.getElementById('tracebar');
    if (b) b.classList.add('hidden');
    const dk = document.querySelector('.wall');
    if (dk) dk.classList.remove('shaking');
    toast('☠ YAKALANDIN — para −%30, saygınlık −' + repPenalty + ', seviye −1');
    setTimeout(() => toast('ipucu: bir dahaki sefere riski 50\'nin altında tut'), 1800);
    if (S.hack) { S.hack.log = S.hack.log || []; S.hack.log.unshift('YAKALANDIN'); }
  }

  setInterval(() => {
    const t = traceState();
    if (!t.active) {
      if (risk() >= 100) start();
      return;
    }
    if (risk() < 50) { stop('iz sürme atlatıldı · risk düştü'); return; }
    const left = Math.max(0, (t.until - Date.now()) / 1000);
    t.left = left;
    const el = document.getElementById('trTime');
    if (el) el.textContent = Math.ceil(left);
    if (left <= 0) caught();
  }, 400);

  /* test köprüsü */
  window.WYRM_TRACE = { state: traceState, start, stop, caught };
})();
