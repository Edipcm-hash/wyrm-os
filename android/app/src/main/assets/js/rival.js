/* WYRM OS - rakip hacker razor */
'use strict';

(function () {
  function rv() {
    if (!S.rival) S.rival = { score: 0, wins: 0, losses: 0, msg: '' };
    return S.rival;
  }
  function myPower() { return Math.round((S.rep || 0) / 40) + (S.level || 1); }

  setInterval(() => {
    if (typeof SHOT !== 'undefined' && SHOT) return;
    const d = document.getElementById('desktop');
    if (!d || d.classList.contains('hidden')) return;
    if (Math.random() < 0.35) {
      const r = rv();
      r.score += 6 + Math.floor(Math.random() * 14);
      if (r.score > myPower()) r.msg = 'razor öne geçti';
    }
  }, 180000);

  const EXT = window.EXT || (window.EXT = {});
  EXT.rival = ctx => {
    const r = rv();
    const sub = ctx.a0 || 'status';
    if (sub === 'challenge') {
      if (r.score <= myPower()) {
        r.wins++; S.money += 300; S.rep += 150; r.score = 0;
        save(); renderStatus();
        ctx.print('[+] meydan okuma kazanıldı: ₿300 · +150 rep', 'ok');
        toast('razor geri çekildi · +150 rep');
        if (window.Sfx) Sfx.ok();
      } else {
        r.losses++; S.rep = Math.max(0, S.rep - 100);
        save(); renderStatus();
        ctx.print('[!] razor daha güçlü: saygınlık -100', 'err');
        toast('razor kazandı · -100 rep');
        if (window.Sfx) Sfx.err();
      }
      return;
    }
    ctx.print('RAKİP: razor');
    ctx.print('  gücü  : ' + r.score);
    ctx.print('  senin : ' + myPower());
    ctx.print('  skor  : ' + r.wins + ' galibiyet / ' + r.losses + ' yenilgi');
    ctx.print('  meydan okuma: rival challenge', 'dim');
  };

  window.WYRM_RIVAL = { rv, myPower };
})();
