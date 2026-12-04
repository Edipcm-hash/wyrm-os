/* WYRM OS - ekonomi: gunluk gider + donanim dayanikliligi */
'use strict';

(function () {
  const RENT = 120, ISP = 60, POWER = 40;
  function total() {
    const h = S.hideout || {};
    const upg = (h.rack || 0) + (h.cooling || 0) + (h.security || 0) + (h.desk || 0);
    const crew = (S.crew || []).length;
    return RENT + ISP + POWER + upg * 40 + crew * 60;
  }

  function eco() {
    if (!S.economy) S.economy = { day: 0, durability: 100, paidDays: 0, missed: 0 };
    return S.economy;
  }
  function today() { return Math.floor(Date.now() / 86400000); }

  function charge(silent, force) {
    const e = eco();
    const t = today();
    if (e.day === t) return 0;
    e.day = t;
    if (!S.sys || !S.sys.updated) return 0;
    if (!force && typeof SHOT !== 'undefined' && SHOT) return 0;
    if ((S.money || 0) >= total()) {
      S.money -= total(); e.paidDays++;
      if (!silent) { toast('günlük gider: ₿' + total() + ' (kira+ISP+elektrik+bakım)'); }
    } else {
      S.money = 0;
      S.rep = Math.max(0, (S.rep || 0) - 100);
      e.missed++; e.durability = Math.max(0, e.durability - 10);
      if (!silent) { toast('kira ödenemedi · saygınlık -100 · donanım yıprandı'); }
    }
    save(); renderStatus();
    return total();
  }

  function wear(n) {
    const e = eco();
    e.durability = Math.max(0, e.durability - n);
    if (e.durability < 30) toast('donanım yıprandı: %' + Math.round(e.durability) + ' · tamir et');
    save();
  }

  /* görev tamamlanınca aşınma (mevcut zincire ekle) */
  const prev = window.onMissionComplete;
  window.onMissionComplete = function (m) {
    if (prev) prev(m);
    wear(2);
  };

  /* gün değişimini periyodik kontrol et */
  setInterval(() => charge(false), 60000);

  const EXT = window.EXT || (window.EXT = {});
  EXT.economy = ctx => {
    const e = eco();
    const sub = ctx.a0 || 'status';
    if (sub === 'charge') { charge(false, true); ctx.print('[+] günlük gider işlendi: ₿' + total(), 'ok'); return; }
    if (sub === 'pay') {
      if ((S.money || 0) < total()) { ctx.print('[!] yetersiz bakiye', 'err'); return; }
      S.money -= total(); e.paidDays++; save(); renderStatus();
      ctx.print('[+] günlük gider ödendi: ₿' + total(), 'ok');
      return;
    }
    ctx.print('EKONOMİ');
    ctx.print('  kira      : ₿' + RENT);
    ctx.print('  ISP       : ₿' + ISP);
    ctx.print('  elektrik  : ₿' + POWER);
    ctx.print('  günlük    : ₿' + total() + ' · ödenen gün: ' + e.paidDays);
    ctx.print('  donanım   : %' + Math.round(e.durability));
    ctx.print('  kaçırılan : ' + e.missed);
    ctx.print('  tamir: repair · elle öde: economy pay', 'dim');
  };

  EXT.repair = ctx => {
    const e = eco();
    if (e.durability >= 100) { ctx.print('donanım zaten sağlam', 'warn'); return; }
    const cost = 300;
    if ((S.money || 0) < cost) { ctx.print('[!] tamir için ₿' + cost + ' gerekli', 'err'); return; }
    S.money -= cost; e.durability = 100; save(); renderStatus();
    ctx.print('[+] donanım tamir edildi · -₿' + cost, 'ok');
    toast('donanım tamir edildi');
  };

  window.WYRM_ECONOMY = { eco, charge, wear };
})();
