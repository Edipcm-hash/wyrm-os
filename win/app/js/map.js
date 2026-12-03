/* WYRM OS - ağ haritası */
'use strict';

(function () {
  function renderMap(body) {
    body.innerHTML = '';
    const wrap = el('div', 'map');
    const H = hackState();
    const hosts = Object.keys(NET).filter(ip => !NET[ip].self);
    const head = el('div', 'map-h');
    head.innerHTML = '<b>AĞ HARİTASI</b><span class="muted">' + hosts.length + ' hedef · tıkla → tara</span>';
    wrap.appendChild(head);
    const grid = el('div', 'map-grid');
    hosts.forEach(ip => {
      const h = NET[ip];
      const disc = !!(H.disc && H.disc[ip]);
      const shell = !!(H.shells && H.shells[ip]);
      const cls = shell ? 'owned' : disc ? 'seen' : 'unknown';
      const b = el('button', 'map-card ' + cls);
      b.innerHTML = '<div class="mi">' + (shell ? '◉' : disc ? '◎' : '○') + '</div>' +
        '<div class="mip">' + ip + '</div>' +
        '<div class="mh">' + (h.host || '?') + '</div>' +
        '<div class="ms">' + (shell ? 'shell' : disc ? (h.ports ? h.ports.length + ' port' : 'tarandı') : 'bilinmiyor') + '</div>';
      b.addEventListener('click', () => {
        if (window.WYRM_GUIDE) window.WYRM_GUIDE.prefill('portscope ' + ip);
      });
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    wrap.appendChild(el('div', 'map-legend', '○ bilinmiyor · ◎ tarandı · ◉ shell'));
    body.appendChild(wrap);
  }

  if (!APPS.find(a => a.id === 'map')) {
    APPS.splice(7, 0, { id: 'map', icon: '▦', name: 'app.map', sub: 'app.map.s', w: 900, h: 600 });
    RENDERERS.map = renderMap;
    try {
      I18N.tr['app.map'] = 'Harita'; I18N.tr['app.map.s'] = 'hedef ağı';
      I18N.en['app.map'] = 'Map'; I18N.en['app.map.s'] = 'target network';
    } catch (e) {}
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }
})();
