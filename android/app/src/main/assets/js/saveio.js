/* WYRM OS — kayıt dışa/içe aktarma (tamamen çevrimdışı) */
'use strict';

(function () {
  function exportText() { return JSON.stringify(S, null, 2); }

  function overlay(mode, text) {
    let o = document.getElementById('saveio');
    if (o) o.remove();
    o = document.createElement('div');
    o.id = 'saveio';
    o.className = 'saveio';
    o.innerHTML = '<div class="sio-box"><div class="sio-h">' + (mode === 'export' ? 'KAYDI DIŞA AKTAR' : 'KAYDI İÇE AKTAR') + '</div>' +
      (mode === 'export'
        ? '<p class="muted">Metni seç ve kopyala. Dosya indirme desteklenmiyorsa bu yöntem her yerde çalışır.</p>' +
          '<textarea id="sioText" readonly></textarea>' +
          '<div class="sio-btns"><button id="sioDl">DOSYA İNDİR</button><button id="sioCopy">KOPYALA</button><button id="sioClose">KAPAT</button></div>'
        : '<p class="muted">Dışa aktardığın JSON metnini buraya yapıştır.</p>' +
          '<textarea id="sioText" placeholder="{ ... }"></textarea>' +
          '<div class="sio-btns"><button id="sioLoad">YÜKLE</button><button id="sioClose">KAPAT</button></div>');
    document.getElementById('desktop').appendChild(o);
    const ta = o.querySelector('#sioText');
    if (mode === 'export') ta.value = text;
    o.querySelector('#sioClose').addEventListener('click', () => o.remove());
    const dl = o.querySelector('#sioDl');
    if (dl) dl.addEventListener('click', () => download());
    const cp = o.querySelector('#sioCopy');
    if (cp) cp.addEventListener('click', () => {
      ta.select();
      try { document.execCommand('copy'); toast('kopyalandı'); } catch (e) { toast('elle kopyala (Ctrl+C)'); }
    });
    const ld = o.querySelector('#sioLoad');
    if (ld) ld.addEventListener('click', () => {
      const err = importText(ta.value);
      if (err) { toast(err); return; }
      o.remove();
      location.reload();
    });
  }

  function download() {
    try {
      const blob = new Blob([exportText()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'wyrm-save-' + ((S.nick || 'operator').replace(/[^\w-]/g, '_')) + '-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('kayıt indirildi');
    } catch (e) { toast('indirme desteklenmiyor — metni kopyala'); }
  }

  function importText(text) {
    let o;
    try { o = JSON.parse(text); } catch (e) { return 'geçersiz JSON'; }
    if (!o || typeof o !== 'object' || !o.nick || !o.pass) return 'bu bir WYRM kaydı değil';
    const migrated = typeof migrateSave === 'function' ? migrateSave(o) : o;
    S = migrated;
    save();
    return null;
  }

  /* ayarlar bölümü */
  const base = RENDERERS.settings;
  RENDERERS.settings = function (body) {
    base(body);
    const wrap = el('div', 'set-extra');
    wrap.innerHTML = '<div class="set-h">KAYIT</div><div class="set-row"><span>dışa / içe aktar</span>' +
      '<span class="sio-mini"><button id="sioExp">DIŞA</button><button id="sioImp">İÇE</button></span></div>';
    body.appendChild(wrap);
    wrap.querySelector('#sioExp').addEventListener('click', () => overlay('export', exportText()));
    wrap.querySelector('#sioImp').addEventListener('click', () => overlay('import'));
  };

  const EXT = window.EXT || (window.EXT = {});
  EXT.export = ctx => {
    ctx.print('kayıt dışa aktarılıyor…', 'ok');
    overlay('export', exportText());
  };
  EXT.import = ctx => {
    ctx.print('içe aktarma: Ayarlar → KAYIT → İÇE, JSON metnini yapıştır', 'warn');
  };

  window.WYRM_SAVEIO = { exportText, importText, download };
})();
