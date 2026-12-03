/* WYRM OS — özel sunucu: gizli depolar + coin madenciliği */
'use strict';

(function () {
  const FILES = [
    { id: 'stealth-kit', name: 'stealth-kit.tar', kind: 'tool', size: '18 MB', desc: 'iz temizleme kiti', effect: 'heat' },
    { id: 'miner-boost', name: 'miner-boost.py', kind: 'script', size: '42 KB', desc: 'madencilik hızlandırıcı', effect: 'miner' },
    { id: 'zero-day', name: 'zero-day-sim.py', kind: 'exploit', size: '9 KB', desc: 'kurgusal 0-day', effect: 'skill' },
    { id: 'wordlist', name: 'wordlist-extra.txt', kind: 'wordlist', size: '220 MB', desc: 'geniş kelime listesi', effect: 'none' },
    { id: 'oracle-key', name: 'oracle-key.dat', kind: 'secret', size: '4 KB', desc: 'ORACLE anahtarı (kurgu)', effect: 'lore' }
  ];

  function sv() {
    if (!S.srv) S.srv = { connected: false, files: FILES.map(f => f.id), mining: false, pending: 0, total: 0, boost: 0, taken: {}, wear: 0, folders: { exploits: [], creds: [], docs: [], backups: [] } };
    if (!S.srv.folders) S.srv.folders = { exploits: [], creds: [], docs: [], backups: [] };
    if (S.srv.wear == null) S.srv.wear = 0;
    if (!S.srv.taken) S.srv.taken = {};
    return S.srv;
  }

  function toolsDir() {
    const home = FSROOT.children.home.children.operator;
    if (!home.children.tools) home.children.tools = { type: 'dir', children: {} };
    return home.children.tools;
  }

  function rate() {
    const hw = (S.hw && S.hw.cpu) ? 1 + (S.hw.gpu ? 0.6 : 0) : 1;
    return (2.5 + hw) * (1 + (sv().boost || 0) * 0.1); // WRC / saat
  }

  function tick() {
    const s = sv();
    if (!s.mining) return;
    const wearRate = 0.05 * (1 - Math.min(0.6, (S.srv.folders ? 0 : 0) + (S.hideout ? S.hideout.cooling * 0.15 : 0)));
    s.wear = Math.min(100, (s.wear || 0) + wearRate);
    const perSec = (rate() * (s.wear > 80 ? 0.5 : 1)) / 3600;
    s.pending += perSec * 5;
    s.total += perSec * 5;
    S.heat = Math.min(100, (S.heat || 0) + 0.15);
    if (typeof saveSoon === 'function') saveSoon(); else save();
  }
  setInterval(tick, 5000);

  function claim() {
    const s = sv();
    const wrc = Math.floor(s.pending);
    if (wrc <= 0) return tr('srv.nothing');
    s.pending -= wrc;
    const money = Math.max(1, Math.floor(wrc * 0.02));
    S.money += money;
    s.totalClaimed = (s.totalClaimed || 0) + money;
    save(); renderStatus();
    if (window.Sfx) Sfx.coin();
    return '₿' + money;
  }

  function take(id) {
    const s = sv();
    const f = FILES.find(x => x.id === id);
    if (!f) return tr('srv.noFile');
    if (s.taken[id]) return tr('srv.taken');
    s.taken[id] = true;
    const folder = f.kind === 'exploit' || f.kind === 'script' ? 'exploits' : f.kind === 'secret' ? 'creds' : f.kind === 'wordlist' ? 'backups' : 'docs';
    if (!s.folders[folder]) s.folders[folder] = [];
    s.folders[folder].push(f.name);
    toolsDir().children[f.name] = fsLeaf('WYRM private server · ' + f.name + '\n' + f.desc);
    if (f.effect === 'heat') S.heat = Math.max(0, (S.heat || 0) - 10);
    if (f.effect === 'miner') s.boost = (s.boost || 0) + 1;
    if (f.effect === 'skill' && S.skills) S.skills.points += 1;
    save(); renderStatus();
    return f.name;
  }

  function renderServer(body) {
    body.innerHTML = '';
    const s = sv();
    const wrap = el('div', 'srv');
    const status = s.connected ? tr('srv.online') : tr('srv.offline');
    wrap.innerHTML =
      '<div class="srv-head"><b>PRIVATE NODE · 10.13.99.7</b><span class="' + (s.connected ? 'ok' : 'dim') + '">' + status + '</span></div>' +
      '<div class="srv-tabs">' +
      '  <button data-t="files" class="on">' + tr('srv.files') + '</button>' +
      '  <button data-t="mine">' + tr('srv.mining') + '</button>' +
      '</div>' +
      '<div class="srv-body"></div>';
    body.appendChild(wrap);
    const view = wrap.querySelector('.srv-body');

    function filesTab() {
      view.innerHTML = '<div class="srv-note">' + tr('srv.note') + '</div>' +
        Object.keys(s.folders || {}).map(k => '<div class="srv-row"><div><b>' + k + '/</b><span>' + ((s.folders[k] || []).join(', ') || 'boş') + '</span></div></div>').join('') +
        FILES.map(f => {
          const taken = s.taken[f.id];
          return '<div class="srv-row' + (taken ? ' done' : '') + '">' +
            '<div><b>' + f.name + '</b><span>' + f.kind + ' · ' + f.size + ' · ' + f.desc + '</span></div>' +
            '<button data-get="' + f.id + '"' + (taken ? ' disabled' : '') + '>' + (taken ? '✔' : tr('srv.get')) + '</button></div>';
        }).join('') +
        '<div class="srv-note">' + tr('srv.effects') + '</div>';
      view.querySelectorAll('[data-get]').forEach(b => b.addEventListener('click', () => {
        const name = take(b.dataset.get);
        if (name === tr('srv.taken') || name === tr('srv.noFile')) toast(name);
        else { toast(tr('srv.got') + ': ' + name); filesTab(); renderStatus(); }
      }));
    }

    function mineTab() {
      view.innerHTML =
        '<div class="srv-mine">' +
        '  <div class="srv-mrow"><span>' + tr('srv.rate') + '</span><b>' + rate().toFixed(2) + ' WRC/h</b></div>' +
        '  <div class="srv-mrow"><span>' + tr('srv.pending') + '</span><b>' + Math.floor(s.pending) + ' WRC</b></div>' +
        '  <div class="srv-mrow"><span>' + tr('srv.total') + '</span><b>' + Math.floor(s.total) + ' WRC</b></div>' +
        '  <div class="srv-mrow"><span>aşınma</span><b>%' + Math.round(s.wear || 0) + '</b></div>' +
        '  <div class="srv-btns"><button id="srvFix">BAKIM (₿200)</button><button id="srvToggle">' + (s.mining ? tr('srv.stop') : tr('srv.start')) + '</button>' +
        '  <button id="srvClaim">' + tr('srv.claim') + '</button></div>' +
        '  <div class="srv-note">' + tr('srv.mineNote') + '</div>' +
        '</div>';
      view.querySelector('#srvToggle').addEventListener('click', () => {
        s.mining = !s.mining; save(); mineTab(); toast(s.mining ? tr('srv.started') : tr('srv.stopped'));
      });
      view.querySelector('#srvFix') && view.querySelector('#srvFix').addEventListener('click', () => {
        if ((S.money || 0) < 200) { toast('yetersiz bakiye'); return; }
        S.money -= 200; s.wear = 0; save(); renderStatus(); toast('rig bakımı yapıldı'); mineTab();
      });
      view.querySelector('#srvClaim').addEventListener('click', () => {
        const r = claim();
        toast(r === tr('srv.nothing') ? r : tr('srv.claimed') + ' ' + r);
        mineTab();
      });
    }

    wrap.querySelectorAll('.srv-tabs button').forEach(b => b.addEventListener('click', () => {
      wrap.querySelectorAll('.srv-tabs button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      if (b.dataset.t === 'files') filesTab(); else mineTab();
    }));
    filesTab();
  }

  if (!APPS.find(a => a.id === 'server')) {
    APPS.splice(9, 0, { id: 'server', icon: '▣', name: 'app.server', sub: 'app.server.s', w: 820, h: 580 });
    RENDERERS.server = renderServer;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  const EXT = window.EXT || (window.EXT = {});
  EXT.server = ctx => {
    if ((ctx.a0 || '') === 'fix') {
      const s = sv();
      if ((S.money || 0) < 200) { ctx.print('[!] yetersiz bakiye', 'err'); return; }
      S.money -= 200; s.wear = 0; save(); renderStatus();
      ctx.print('[+] rig bakımı: aşınma %0', 'ok');
      return;
    }
    const s = sv();
    const sub = ctx.a0 || 'status';
    if (sub === 'connect') { s.connected = true; save(); ctx.print('[+] private node bağlandı: 10.13.99.7', 'ok'); return; }
    if (sub === 'ls') {
      ctx.print('PRIVATE NODE · ' + (s.connected ? 'bağlı' : 'kapalı'));
      FILES.forEach(f => ctx.print('  ' + (s.taken[f.id] ? '✔' : '·') + ' ' + f.name.padEnd(22) + f.size + '  ' + f.desc));
      return;
    }
    if (sub === 'get') {
      const name = take(ctx.a1 || '');
      ctx.print(name === tr('srv.taken') || name === tr('srv.noFile') ? '[!] ' + name : '[+] indirildi: ' + name + ' → ~/tools/', name === tr('srv.taken') || name === tr('srv.noFile') ? 'err' : 'ok');
      return;
    }
    if (sub === 'mine') { s.mining = true; save(); ctx.print('[+] madencilik başladı · ' + rate().toFixed(2) + ' WRC/h', 'ok'); return; }
    if (sub === 'stop') { s.mining = false; save(); ctx.print('[+] madencilik durdu', 'ok'); return; }
    if (sub === 'claim') { const r = claim(); ctx.print(r === tr('srv.nothing') ? '[!] ' + r : '[+] talep: ' + r, r === tr('srv.nothing') ? 'warn' : 'ok'); return; }
    ctx.print('PRIVATE NODE · 10.13.99.7 · ' + (s.connected ? 'bağlı' : 'kapalı'));
    ctx.print('  dosyalar: server ls · server get <ad>');
    ctx.print('  madencilik: server mine | stop | claim · ' + Math.floor(s.pending) + ' WRC bekliyor', 'dim');
  };

  window.WYRM_SRV = { sv, rate, claim, take };
})();
