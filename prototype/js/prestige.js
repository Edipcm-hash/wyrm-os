/* WYRM OS — prestij: ORACLE sonrası yeni kimlik */
'use strict';

(function () {
  const EXT = window.EXT || (window.EXT = {});

  function ready() {
    return !!(S.ms && S.ms.done && S.ms.done.m11);
  }

  EXT.prestige = ctx => {
    if (!ready()) {
      ctx.print('[!] yeni kimlik için ORACLE görevini bitir', 'err');
      return;
    }
    if (ctx.a0 !== 'confirm') {
      const lvl = (S.prestige || 0) + 1;
      ctx.print('YENİ KİMLİK #' + lvl, 'warn');
      ctx.print('  • görevler sıfırlanır (m01’den tekrar)');
      ctx.print('  • para 1.500 ₿, saygınlık 500, seviye 1');
      ctx.print('  • beceriler, ittifaklar ve başarımlar korunur');
      ctx.print('  • görev ödemesi +%' + (lvl * 10) + ', saygınlık +%' + (lvl * 5));
      ctx.print('  onay: prestige confirm', 'dim');
      return;
    }
    const lvl = (S.prestige || 0) + 1;
    S.prestigeLog = S.prestigeLog || [];
    S.prestigeLog.push({ lvl: lvl, at: Date.now(), missions: S.missions || 0, money: S.money || 0 });
    S.prestige = lvl;
    S.ms = { active: null, done: {}, unlocked: ['m01'] };
    S.money = 1500; S.rep = 500; S.level = 1; S.heat = 0; S.missions = 0; S.onFbiList = false;
    const H = hackState();
    H.disc = {}; H.paths = {}; H.shells = {}; H.loot = []; H.flags = {}; H.found = [];
    H.cracked = {}; H.detect = 0; H.log = [];
    if (S.trace) { S.trace.active = false; S.trace.until = 0; }
    save(); renderStatus();
    ctx.print('[+] yeni kimlik #' + lvl + ' aktif', 'ok');
    ctx.print('    ödüller +%' + (lvl * 10) + ' · beceriler korundu', 'dim');
    toast('YENİ KİMLİK #' + lvl + ' · ödüller +%' + (lvl * 10));
    if (window.Sfx) Sfx.ok();
  };

  /* ayarlara kariyer bloğu */
  const baseSettings = RENDERERS.settings;
  RENDERERS.settings = function (body) {
    baseSettings(body);
    const wrap = el('div', 'set-extra');
    const ach = window.WYRM_GUIDE ? window.WYRM_GUIDE.achievements() : [];
    wrap.innerHTML = '<div class="set-h">KARİYER</div>' +
      '<div class="set-row"><span>prestij</span><b>#' + (S.prestige || 0) + '</b></div>' +
      '<div class="set-row"><span>tamamlanan görev</span><b>' + (S.missions || 0) + '</b></div>' +
      '<div class="set-row"><span>başarım</span><b>' + ach.filter(a => a[2]).length + '/' + ach.length + '</b></div>' +
      '<div class="set-row"><span>ödül bonusu</span><b>+' + ((S.prestige || 0) * 10) + '%</b></div>' +
      ((S.prestigeLog && S.prestigeLog.length) ? '<div class="set-row"><span>son kimlik</span><b>#' + S.prestigeLog[S.prestigeLog.length - 1].lvl + '</b></div>' : '') +
      (() => {
        const log = (S.prestigeLog || []).slice(-5);
        if (!log.length) return '';
        const mx = Math.max.apply(null, log.map(e => e.money).concat([1]));
        return '<div class="p-bars">' + log.map(e =>
          '<div class="p-bar" title="' + new Date(e.at).toLocaleDateString() + '"><span>#' + e.lvl + '</span><i style="width:' + Math.max(6, Math.round(e.money / mx * 100)) + '%"></i><em>₿' + e.money + '</em></div>'
        ).join('') + '</div>';
      })();
    body.appendChild(wrap);
  };

  EXT.career = ctx => {
    const ach = window.WYRM_GUIDE ? window.WYRM_GUIDE.achievements() : [];
    ctx.print('KARİYER');
    ctx.print('  prestij       : #' + (S.prestige || 0));
    ctx.print('  görev         : ' + (S.missions || 0));
    ctx.print('  para          : ₿' + S.money);
    ctx.print('  saygınlık     : ' + S.rep);
    ctx.print('  seviye        : ' + S.level);
    ctx.print('  beceri        : ' + Object.keys((S.skills && S.skills.unlocked) || {}).length + '/33');
    ctx.print('  ittifak       : ' + Object.keys((S.irc && S.irc.allies) || {}).length + '/5');
    ctx.print('  başarım       : ' + ach.filter(a => a[2]).length + '/' + ach.length);
    ctx.print('  ödül bonusu   : +%' + ((S.prestige || 0) * 10));
    const log = S.prestigeLog || [];
    if (log.length) {
      ctx.print('  geçmiş:');
      log.slice(-3).forEach(e => ctx.print('    #' + e.lvl + ' · görev ' + e.missions + ' · ₿' + e.money));
      const last = log.slice(-5);
      const mx = Math.max.apply(null, last.map(e => e.money).concat([1]));
      ctx.print('  grafik:');
      last.forEach(e => {
        const n = Math.max(1, Math.round((e.money / mx) * 12));
        ctx.print('    #' + e.lvl + ' ' + '█'.repeat(n) + ' ₿' + e.money);
      });
    }
    if (S.prestige) ctx.print('  sonraki kimlik: prestige', 'dim');
  };

  window.WYRM_PRESTIGE = { ready, level: () => S.prestige || 0 };
})();
