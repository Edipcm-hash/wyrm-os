/* WYRM OS 3.0 — manuel mod: yapıştırma yok, ipucu var, not defteri */
'use strict';

(function () {
  if (!S.mastery) S.mastery = {};
  if (S.notes == null) S.notes = '';
  if (!S.settings) S.settings = {};
  if (S.settings.manual == null) S.settings.manual = false;

  function manual() { return !!S.settings.manual; }

  /* terminal: yapıştırma engeli */
  document.addEventListener('paste', e => {
    const t = e.target;
    if (!manual()) return;
    if (t && t.closest && t.closest('.term-line')) {
      e.preventDefault();
      toast(tr('manual.noPaste'));
    }
  }, true);

  /* komut ustalığı sayacı */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const t = e.target;
    if (!t || !t.closest || !t.closest('.term-line')) return;
    const v = (t.value || '').trim().split(/\s+/)[0];
    if (!v) return;
    S.mastery[v] = (S.mastery[v] || 0) + 1;
    save();
  }, true);

  function renderNotes(body) {
    body.innerHTML = '';
    const w = el('div', 'notes');
    w.innerHTML = '<div class="nt-h"><b>' + tr('notes.title') + '</b><span class="muted">' + tr('notes.hint') + '</span></div>' +
      '<textarea id="ntArea" placeholder="' + tr('notes.ph') + '"></textarea>' +
      '<div class="nt-foot">' + Object.keys(S.mastery).length + ' ' + tr('manual.commands') + '</div>';
    body.appendChild(w);
    const ta = w.querySelector('#ntArea');
    ta.value = S.notes || '';
    ta.addEventListener('input', () => { S.notes = ta.value; save(); });
  }

  if (!APPS.find(a => a.id === 'notes')) {
    APPS.splice(11, 0, { id: 'notes', icon: '✎', name: 'app.notes', sub: 'app.notes.s', w: 760, h: 560 });
    RENDERERS.notes = renderNotes;
  }
  if (!APPS.find(a => a.id === 'wyrms')) {
    /* wyrms.js yüklendiyse zaten eklenmiş olur */
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  /* ayarlar: manuel mod + ustalık */
  const base = RENDERERS.settings;
  RENDERERS.settings = function (body) {
    base(body);
    const wrap = el('div', 'set-extra');
    const on = manual();
    wrap.innerHTML = '<div class="set-h">' + tr('manual.head') + '</div>' +
      '<div class="set-row"><span>' + tr('manual.toggle') + '</span>' +
      '<button class="set-toggle' + (on ? ' on' : '') + '" id="manBtn">' + (on ? 'AÇIK' : 'KAPALI') + '</button></div>' +
      '<div class="set-row"><span>' + tr('manual.commands') + '</span><b>' + Object.keys(S.mastery).length + '</b></div>' +
      '<div class="set-row"><span>' + tr('manual.paste') + '</span><b>' + (on ? tr('manual.blocked') : tr('manual.allowed')) + '</b></div>';
    body.appendChild(wrap);
    wrap.querySelector('#manBtn').addEventListener('click', () => {
      S.settings.manual = !manual(); save();
      toast(manual() ? tr('manual.on') : tr('manual.off'));
      renderSettings(body);
    });
  };

  window.WYRM_MANUAL = { manual };
})();
