/* WYRM OS — görev günlüğü */
'use strict';

(function () {
  function api() { return window.MS_API || null; }

  function renderLog(body) {
    body.innerHTML = '';
    const wrap = el('div', 'mlog');
    const a = api();
    if (!a) { wrap.textContent = 'görev verisi yok'; body.appendChild(wrap); return; }
    const st = a.state();
    const list = a.list;

    const active = list.find(m => m.id === st.active);
    const head = el('div', 'mlog-head');
    head.innerHTML = '<b>GÖREV GÜNLÜĞÜ</b><span class="muted">' + Object.keys(st.done).length + '/' + list.length + ' tamam</span>';
    wrap.appendChild(head);

    if (active) {
      const prog = a.progress(active);
      const card = el('div', 'mlog-card active');
      card.innerHTML = '<div class="mlog-t">▶ ' + active.id + ' · ' + active.title + '</div>' +
        '<div class="mlog-m">' + active.client + ' · tier ' + active.tier + ' · ₿' + active.reward.money + '</div>' +
        '<div class="mlog-s">' + prog.map(p => '<div class="' + (p.done ? 'on' : '') + '">' + (p.done ? '✔ ' : '○ ') + p.label + '</div>').join('') + '</div>' +
        '<div class="mlog-hint">rapor için: report</div>';
      wrap.appendChild(card);
    } else {
      const avail = list.filter(m => !st.done[m.id] && (st.unlocked || []).includes(m.id));
      const card = el('div', 'mlog-card');
      if (avail.length) {
        card.innerHTML = '<div class="mlog-t">Sıradaki görev</div>' +
          '<div class="mlog-s"><div>' + avail[0].id + ' · ' + avail[0].title + '</div></div>' +
          '<div class="mlog-hint">kabul: accept ' + avail[0].id + '</div>';
      } else {
        card.innerHTML = '<div class="mlog-t">Açık görev yok</div><div class="mlog-hint">günlük sözleşmeler: contracts</div>';
      }
      wrap.appendChild(card);
    }

    const avail = list.filter(m => !st.done[m.id] && (st.unlocked || []).includes(m.id) && m.id !== st.active);
    if (avail.length) {
      const sec = el('div', 'mlog-sec');
      sec.innerHTML = '<div class="mlog-h">AÇIK GÖREVLER</div>' +
        avail.map(m => '<div class="mlog-row"><span>' + m.id + ' · ' + m.title + '</span><em>₿' + m.reward.money + '</em></div>').join('');
      wrap.appendChild(sec);
    }

    const done = list.filter(m => st.done[m.id]);
    if (done.length) {
      const sec = el('div', 'mlog-sec');
      sec.innerHTML = '<div class="mlog-h">TAMAMLANAN</div>' +
        done.map(m => '<div class="mlog-row done"><span>✔ ' + m.title + '</span><em>' + m.id + '</em></div>').join('');
      wrap.appendChild(sec);
    }
    body.appendChild(wrap);
  }

  if (!APPS.find(x => x.id === 'missionlog')) {
    APPS.splice(6, 0, { id: 'missionlog', icon: '▤', name: 'app.mlog', sub: 'app.mlog.s', w: 820, h: 600 });
    RENDERERS.missionlog = renderLog;
    try {
      I18N.tr['app.mlog'] = 'Görev Günlüğü'; I18N.tr['app.mlog.s'] = 'aktif görev ve katmanlar';
      I18N.en['app.mlog'] = 'Mission Log'; I18N.en['app.mlog.s'] = 'active mission and layers';
    } catch (e) {}
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  const EXT = window.EXT || (window.EXT = {});
  EXT.logbook = ctx => {
    const a = api();
    if (!a) return;
    const st = a.state();
    ctx.print('GÖREV GÜNLÜĞÜ · ' + Object.keys(st.done).length + '/' + a.list.length);
    if (st.active) {
      const m = a.list.find(x => x.id === st.active);
      ctx.print('  aktif: ' + m.title);
      a.progress(m).forEach(p => ctx.print('   ' + (p.done ? '[x] ' : '[ ] ') + p.label));
    } else {
      ctx.print('  aktif görev yok · accept <id>', 'dim');
    }
  };
})();
