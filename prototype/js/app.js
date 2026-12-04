/* WYRM OS — çekirdek uygulama (masaüstü, pencereler, işler, playbook) */
'use strict';

/* ------------------------------------------------------------------ temel */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const pad2 = n => String(n).padStart(2, '0');
const now = () => new Date();

window.LANG = localStorage.getItem('wyrm.lang') || 'tr';

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function hash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('on'), 2300);
}
function applyI18n(root = document) {
  $$('[data-i18n]', root).forEach(n => { n.textContent = tr(n.dataset.i18n); });
  $$('[data-i18n-ph]', root).forEach(n => { n.placeholder = tr(n.dataset.i18nPh); });
}

/* ------------------------------------------------------------------ kayıt */
const SAVE_KEY = 'wyrm.save.v5';
const LEGACY_KEYS = ['wyrm.save.v4', 'wyrm.save.v3', 'wyrm.save.v2', 'wyrm.save.v1'];
const SAVE_VERSION = 5;
const DEFAULT_SAVE = {
  schema: SAVE_VERSION, nick: '', pass: '', created: 0,
  level: 1, rep: 0, money: 0, heat: 0, missions: 0,
  mission: null, missionAccepted: false, onFbiList: false,
  tools: [], settings: { crt: true, sound: true, vibe: true, ambient: true }
};
function migrateSave(s) {
  if (!s || typeof s !== 'object') return null;
  const out = Object.assign({}, DEFAULT_SAVE, s, { settings: Object.assign({}, DEFAULT_SAVE.settings, s.settings) });
  if (!out.schema || out.schema < SAVE_VERSION) {
    /* v2 -> v3: alanlar korunur; eksik sistemler kendi modüllerinde kurulur */
    out.schema = SAVE_VERSION;
  }
  return out;
}
let S = (function () {
  try {
    const raw = localStorage.getItem(SAVE_KEY) || LEGACY_KEYS.map(k => localStorage.getItem(k)).find(Boolean);
    if (!raw) return null;
    return migrateSave(JSON.parse(raw));
  } catch (e) { return null; }
})();
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
let __saveT = 0;
function saveSoon() {
  const now = Date.now();
  if (now - __saveT < 800) return;
  __saveT = now;
  save();
}
window.addEventListener('pagehide', () => { try { if (S && S.nick) save(); } catch (e) {} });

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');
if (SHOT && (!S || !S.nick)) {
  S = Object.assign({}, DEFAULT_SAVE, {
    nick: 'operator', pass: hash('wyrm'), created: Date.now(),
    level: 12, rep: 4820, money: 6250, heat: 18, missions: 6,
    mission: 'm1', missionAccepted: true,
    settings: Object.assign({}, DEFAULT_SAVE.settings)
  });
}
/* ilk açılış: boş profil (scriptler null S ile çökmesin) */
if (!S) {
  S = Object.assign({}, DEFAULT_SAVE, { settings: Object.assign({}, DEFAULT_SAVE.settings) });
}

/* ------------------------------------------------------------------ wallpaper */
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function dragonArt(cols, rows, tier) {
  const g = Array.from({ length: rows }, () => new Array(cols).fill(' '));
  const eyes = new Set();
  const rnd = mulberry32(90210 + tier);
  const put = (x, y, ch) => {
    x = Math.round(x); y = Math.round(y);
    if (x >= 0 && x < cols && y >= 0 && y < rows) g[y][x] = ch;
  };
  const amp = cols * 0.235;
  const drawDragon = (phase, dir, y0f, y1f, detail) => {
    const N = 300, y0 = rows * y0f, y1 = rows * y1f;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const taper = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.75);
      const x = cols * 0.5 + Math.sin(t * 5.2 + phase) * amp * taper * dir;
      const y = y0 + t * (y1 - y0);
      const w = 1.4 + 5.2 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.62);
      for (let k = -w; k <= w; k += 1) {
        const d = 1 - Math.abs(k) / (w + 0.001);
        const ch = d > 0.86 ? '@' : d > 0.58 ? '#' : d > 0.26 ? '+' : '~';
        put(x + k * 1.45 + Math.cos(t * 13 + phase) * 0.5, y + Math.sin(k * 0.8) * 0.3, ch);
      }
      if (detail && i % 4 === 0) { put(x - w * 0.55, y + 0.6, '+'); put(x + w * 0.55, y + 0.6, '+'); }
      if (t > 0.14 && t < 0.32 && i % 2 === 0) {
        const wl = 12 * Math.sin((t - 0.14) / 0.18 * Math.PI);
        for (let q = 1; q <= wl; q++) {
          put(x - dir * q * 1.15, y - q * 0.62, q > wl * 0.72 ? '~' : '-');
          put(x + dir * q * 0.75, y - q * 0.30, q > wl * 0.72 ? '~' : '=');
        }
      }
      if (t > 0.94) {
        for (let dy = -3; dy <= 3; dy++) for (let dx = -5; dx <= 5; dx++) {
          if ((dx * dx) / 22 + (dy * dy) / 10 <= 1) put(x + dx, y + dy, '@');
        }
      }
    }
    const hx = Math.round(cols * 0.5 + Math.sin(5.2 + phase) * amp * 0.12 * dir);
    const hy = Math.round(y1 - 2);
    eyes.add(hy + ',' + (hx - 2)); eyes.add(hy + ',' + (hx + 2));
    put(hx - 4, hy - 5, '/'); put(hx + 4, hy - 5, '\\');
    put(hx - 1, hy + 4, 'v'); put(hx, hy + 4, 'v'); put(hx + 1, hy + 4, 'v');
  };
  const cfg = tier >= 4 ? 3 : tier >= 3 ? 2 : tier >= 2 ? 1 : 0;
  if (cfg === 0) drawDragon(1.1, 1, 0.05, 0.94, false);
  else {
    drawDragon(0.2, 1, 0.02, 0.52, cfg >= 2);
    drawDragon(2.0, -1, 0.10, 0.62, cfg >= 2);
  }
  for (let i = 0; i < cols * rows * 0.012; i++) {
    const x = Math.floor(rnd() * cols), y = Math.floor(rnd() * rows);
    if (g[y][x] === ' ') g[y][x] = rnd() > 0.72 ? '·' : '.';
  }
  const esc = s2 => s2.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return g.map((row, y) => row.map((ch, x) =>
    eyes.has(y + ',' + x) ? '<span style="color:#ff6b5d">◉</span>' : esc(ch)).join('')).join('\n');
}
function wallpaperTier() {
  return S.rep >= 100000 ? 5 : S.rep >= 40000 ? 4 : S.rep >= 15000 ? 3 : S.rep >= 1000 ? 2 : 1;
}
function renderWall() {
  const art = $('#wallart');
  if (!art) return;
  const w = window.innerWidth, h = window.innerHeight;
  const cols = Math.max(70, Math.floor(w / 9.2));
  const rows = Math.max(40, Math.floor(h / 10.8));
  art.innerHTML = dragonArt(cols, rows, wallpaperTier());
}

/* ------------------------------------------------------------------ boot */
function startBoot() {
  applyI18n();
  Boot.run({
    log: $('#bootlog'), bar: $('#bootbar'), pct: $('#bootpct'), state: $('#bootstate'),
    skip: $('#bootSkip'),
    onDone: () => {
      $('#boot').classList.add('hidden');
      showAuth();
    }
  });
}

/* ------------------------------------------------------------------ auth */
let authMode = 'create';
function showAuth() {
  $('#auth').classList.remove('hidden');
  authMode = (S && S.nick) ? 'login' : 'create';
  const isLogin = authMode === 'login';
  $('#authSub').textContent = isLogin ? (tr('auth.ret') + ' · ' + S.nick) : tr('auth.new');
  $('#authBtn').textContent = isLogin ? tr('auth.login') : tr('auth.create');
  $('#pass2wrap').classList.toggle('hidden', isLogin);
  $('#nick').value = isLogin ? S.nick : '';
  $('#nick').disabled = isLogin;
  // auth dragon: marka sigili brand.js tarafindan yerlestirilir
  setTimeout(() => (isLogin ? $('#pass') : $('#nick')).focus(), 120);
}
function doAuth() {
  const nick = ($('#nick').value || '').trim().toLowerCase();
  const pass = $('#pass').value || '';
  const msg = $('#authMsg');
  msg.textContent = '';
  if (!/^[a-z0-9_.-]{3,16}$/.test(nick)) { msg.textContent = tr('auth.errUser'); return; }
  if (authMode === 'create') {
    if (pass.length < 4) { msg.textContent = tr('auth.errPass'); return; }
    if (pass !== $('#pass2').value) { msg.textContent = tr('auth.errMatch'); return; }
    S = Object.assign({}, DEFAULT_SAVE, { nick, pass: hash(pass), created: Date.now() });
    save();
    enterDesktop();
    toast(tr('toast.welcome', { n: nick }));
  } else {
    if (hash(pass) !== S.pass) {
      msg.textContent = tr('auth.errWrong');
      $('.auth-wrap').classList.add('shake');
      setTimeout(() => $('.auth-wrap').classList.remove('shake'), 340);
      return;
    }
    enterDesktop();
  }
}

/* ------------------------------------------------------------------ masaüstü */
const APPS = [
  { id: 'playbook', icon: '▤', name: 'app.playbook', sub: 'app.playbook.s', folder: true, w: 900, h: 640 },
  { id: 'terminal', icon: '>_', name: 'app.terminal', sub: 'app.terminal.s' },
  { id: 'mail', icon: '✉', name: 'app.mail', sub: 'app.mail.s' },
  { id: 'tools', icon: '⌘', name: 'app.tools', sub: 'app.tools.s' },
  { id: 'jobs', icon: '▦', name: 'app.jobs', sub: 'app.jobs.s' },
  { id: 'rank', icon: '≡', name: 'app.rank', sub: 'app.rank.s' },
  { id: 'browser', icon: '◎', name: 'app.browser', sub: 'app.browser.s' },
  { id: 'files', icon: '▢', name: 'app.files', sub: 'app.files.s' },
  { id: 'net', icon: '⌁', name: 'app.net', sub: 'app.net.s' },
  { id: 'shop', icon: '₿', name: 'app.shop', sub: 'app.shop.s' },
  { id: 'settings', icon: '⚙', name: 'app.settings', sub: 'app.settings.s' }
];

function enterDesktop() {
  $('#auth').classList.add('hidden');
  $('#desktop').classList.remove('hidden');
  document.body.classList.toggle('no-crt', !(S.settings && S.settings.crt));
  applyI18n();
  renderWall();
  renderDeskIcons();
  renderStartMenu('');
  renderStatus();
  tickClock(); setInterval(tickClock, 15000);
  startConky();
  if (SHOT === 'desktop' && params.get('app')) setTimeout(() => openApp(params.get('app')), 120);
}

function renderDeskIcons() {
  const box = $('#deskIcons');
  box.innerHTML = '';
  APPS.forEach(a => {
    const b = el('button', 'dicon' + (a.folder ? ' folder' : ''),
      '<span class="g">' + a.icon + '</span><span class="l">' + tr(a.name) + '</span>');
    b.addEventListener('click', () => openApp(a.id));
    box.appendChild(b);
  });
}

function renderStatus() {
  $('#smName').textContent = S.nick + '@wyrm';
  $('#smLvl').textContent = 'sv ' + S.level;
  $('#ckHeat').style.width = Math.min(100, S.heat) + '%';
  $('#ckHeatV').textContent = Math.round(S.heat) + '%';
  $('#ckJobs').textContent = JOBS.filter(j => j.status === 'running').length;
  const badge = $('#jobsBadge');
  const n = JOBS.filter(j => j.status === 'running').length;
  badge.textContent = n;
  badge.classList.toggle('hidden', n === 0);
}
function tickClock() {
  const d = now();
  $('#clock').textContent = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}
let conkyTimer = null;
function startConky() {
  if (conkyTimer) return;
  let cpu = 12, ram = 38;
  conkyTimer = setInterval(() => {
    cpu = Math.max(4, Math.min(92, cpu + (Math.random() - 0.5) * 12));
    ram = Math.max(22, Math.min(88, ram + (Math.random() - 0.5) * 5));
    $('#ckCpu').style.width = cpu + '%'; $('#ckCpuV').textContent = Math.round(cpu) + '%';
    $('#ckRam').style.width = ram + '%'; $('#ckRamV').textContent = Math.round(ram) + '%';
    $('#trayNet').textContent = '⌁';
    renderStatus();
  }, 1400);
}

/* ------------------------------------------------------------------ pencereler */
const MAX_WINDOWS = 4;
let zTop = 100, winSeq = 0;
const openWins = new Map();

function makeWindow(app) {
  const tpl = $('#tpl-window').content.cloneNode(true);
  const win = tpl.querySelector('.win');
  win.dataset.app = app.id;
  win.querySelector('.win-title').textContent = tr(app.name);
  const W = window.innerWidth, H = window.innerHeight - 46;
  const width = Math.min(app.w || 760, W - 40);
  const height = Math.min(app.h || Math.round(H * 0.72), H - 30);
  win.style.width = width + 'px';
  win.style.height = height + 'px';
  win.style.left = Math.max(20, Math.round((W - width) / 2) + (winSeq % 4) * 26 - 40) + 'px';
  win.style.top = Math.max(14, Math.round((H - height) / 2) + (winSeq % 4) * 18) + 'px';
  win.style.zIndex = ++zTop;
  winSeq++;
  $('#windows').appendChild(win);
  win.addEventListener('pointerdown', () => { win.style.zIndex = ++zTop; markActive(app.id); }, true);
  win.querySelector('.close').addEventListener('click', () => closeApp(app.id));
  win.querySelector('.min').addEventListener('click', () => minimizeApp(app.id));
  win.querySelector('.max').addEventListener('click', () => {
    win.classList.toggle('max');
    win.style.left = ''; win.style.top = '';
  });
  makeDraggable(win, win.querySelector('.win-bar'));
  return win;
}
function makeDraggable(win, handle) {
  let sx = 0, sy = 0, ox = 0, oy = 0, active = false, pid = null;
  const clampX = (v, w) => Math.min(window.innerWidth - 80, Math.max(-(w - 80), v));
  const clampY = (v) => Math.min(window.innerHeight - 46 - 40, Math.max(0, v));

  handle.addEventListener('pointerdown', e => {
    if (e.target.closest('.wb')) return;
    if (win.classList.contains('max')) return;
    active = true; pid = e.pointerId;
    sx = e.clientX; sy = e.clientY;
    ox = parseFloat(win.style.left) || 0;
    oy = parseFloat(win.style.top) || 0;
    win.classList.add('dragging');
    try { handle.setPointerCapture(pid); } catch (err) {}
    e.preventDefault();
  });

  handle.addEventListener('pointermove', e => {
    if (!active || e.pointerId !== pid) return;
    const nx = clampX(ox + e.clientX - sx, win.offsetWidth);
    const ny = clampY(oy + e.clientY - sy);
    win.style.left = nx + 'px';
    win.style.top = ny + 'px';
  });

  const end = e => {
    if (!active) return;
    if (e && e.pointerId != null && e.pointerId !== pid) return;
    active = false;
    win.classList.remove('dragging');
    try { handle.releasePointerCapture(pid); } catch (err) {}
  };
  handle.addEventListener('pointerup', end);
  handle.addEventListener('pointercancel', end);
  handle.addEventListener('lostpointercapture', end);
  handle.addEventListener('dblclick', () => {
    win.classList.toggle('max');
    if (!win.classList.contains('max')) { win.style.left = ''; win.style.top = ''; }
  });
}

function openApp(id) {
  const app = APPS.find(a => a.id === id);
  if (!app) return;
  if (openWins.has(id)) {
    const w = openWins.get(id);
    w.element.style.display = 'flex';
    w.element.style.zIndex = ++zTop;
    markActive(id);
    return;
  }
  if (openWins.size >= MAX_WINDOWS) {
    toast('en fazla ' + MAX_WINDOWS + ' pencere · birini kapat veya ⧉ ile düzenle');
    const first = openWins.values().next().value;
    if (first) first.element.style.zIndex = ++zTop;
    return;
  }
  const win = makeWindow(app);
  const body = win.querySelector('.win-body');
  const render = RENDERERS[id];
  if (render) render(body, win);
  openWins.set(id, { element: win, app });
  addTaskItem(app);
  markActive(id);
  renderStatus();
}
function closeApp(id) {
  const w = openWins.get(id);
  if (!w) return;
  w.element.remove();
  openWins.delete(id);
  removeTaskItem(id);
  renderStatus();
}
function minimizeApp(id) {
  const w = openWins.get(id);
  if (!w) return;
  w.element.style.display = 'none';
  removeTaskItem(id, true);
}
function addTaskItem(app) {
  const bar = $('#taskItems');
  const b = el('button', 'titem', tr(app.name));
  b.dataset.app = app.id;
  b.addEventListener('click', () => {
    const w = openWins.get(app.id);
    if (!w) return;
    const hidden = w.element.style.display === 'none';
    if (hidden) { w.element.style.display = 'flex'; w.element.style.zIndex = ++zTop; markActive(app.id); }
    else if (w.element.style.zIndex === zTop) minimizeApp(app.id);
    else { w.element.style.zIndex = ++zTop; markActive(app.id); }
  });
  bar.appendChild(b);
}
function removeTaskItem(id, keep) {
  const b = $('#taskItems').querySelector('[data-app="' + id + '"]');
  if (b && !keep) b.remove();
}
function tileWindows() {
  const wins = Array.from(openWins.values()).map(w => w.element);
  const n = wins.length;
  if (!n) { toast('açık pencere yok'); return; }
  const W = window.innerWidth, H = window.innerHeight - 46, pad = 6;
  let spots;
  if (n === 1) spots = [[0, 0, W, H]];
  else if (n === 2) spots = [[0, 0, W / 2, H], [W / 2, 0, W / 2, H]];
  else if (n === 3) spots = [[0, 0, W / 2, H], [W / 2, 0, W / 2, H / 2], [W / 2, H / 2, W / 2, H / 2]];
  else spots = [[0, 0, W / 2, H / 2], [W / 2, 0, W / 2, H / 2], [0, H / 2, W / 2, H / 2], [W / 2, H / 2, W / 2, H / 2]];
  wins.forEach((w, i) => {
    const [x, y, ww, hh] = spots[Math.min(i, spots.length - 1)];
    w.classList.add('tiled');
    w.classList.remove('max');
    w.style.left = (x + pad) + 'px';
    w.style.top = (y + pad) + 'px';
    w.style.width = Math.max(120, ww - pad * 2) + 'px';
    w.style.height = Math.max(90, hh - pad * 2) + 'px';
  });
  toast(n + ' pencere düzenlendi');
}

function markActive(id) {
  $$('#taskItems .titem').forEach(b => b.classList.toggle('active', b.dataset.app === id));
}

/* ------------------------------------------------------------------ işler */
const JOB_TYPES = {
  recon: { dur: 12, diff: 1, money: 250, rep: 120, heat: 8, phases: [['keşif', 1]], label: 'Port keşfi' },
  dirb: { dur: 20, diff: 2, money: 400, rep: 180, heat: 12, phases: [['keşif', 0.6], ['erişim', 0.4]], label: 'Dizin keşfi' },
  handshake: { dur: 24, diff: 2, money: 700, rep: 260, heat: 16, phases: [['keşif', 0.5], ['kırma', 0.5]], label: 'Wi-Fi handshake' },
  auth: { dur: 40, diff: 3, money: 1200, rep: 420, heat: 22, phases: [['keşif', 0.3], ['erişim', 0.5], ['sızdırma', 0.2]], label: 'Kimlik doğrulama' },
  server: { dur: 75, diff: 4, money: 2500, rep: 800, heat: 30, phases: [['keşif', 0.25], ['erişim', 0.45], ['sızdırma', 0.3]], label: 'Sunucu sızma' },
  corp: { dur: 120, diff: 5, money: 5000, rep: 1500, heat: 45, phases: [['keşif', 0.25], ['erişim', 0.4], ['sızdırma', 0.25], ['iz', 0.1]], label: 'Kurumsal ağ' }
};
const JOBS = [];
let jobSeq = 0;

function startJob(type, target) {
  const spec = JOB_TYPES[type];
  if (!spec) return null;
  const running = JOBS.filter(j => j.status === 'running').length;
  const slots = 1 + ((S.upg && S.upg.slots) || 0);
  if (running >= slots) { window.__jobFull = true; return null; }
  window.__jobFull = false;
  const id = ++jobSeq;
  const toolMap = { recon: 'portscope', dirb: 'portscope', handshake: 'hydra', auth: 'hydra', server: 'sqlmap', corp: 'sqlmap' };
  const tlvl = (S.toolLvl && S.toolLvl[toolMap[type]]) || 1;
  const speed = Math.max(0.35, (1 - (S.level - 1) * 0.02) * (window.hwSpeed ? hwSpeed() : 1) * (1 - 0.05 * (tlvl - 1)));
  const dur = Math.round(spec.dur * speed * 10) / 10;
  const job = {
    id, type, target: target || '10.20.4.11', label: spec.label, spec,
    dur, elapsed: 0, status: 'running',
    started: Date.now()
  };
  JOBS.push(job);
  S.heat = Math.min(100, S.heat + 2);
  save(); renderStatus();
  toast(tr('toast.jobStarted', { j: '#' + id + ' ' + spec.label }));
  if (openWins.has('jobs')) refreshJobs();
  if (openWins.has('terminal')) termPrint('[<span class="warn">*</span>] job #' + id + ' başladı: ' + spec.label + ' → ' + job.target + '  (ETA ' + dur + 's)', 'dim');
  return job;
}
function tickJobs() {
  let changed = false;
  if (JOBS.length > 80) {
    const done = JOBS.filter(j => j.status !== 'running');
    if (done.length > 40) {
      const drop = done.slice(0, done.length - 40);
      drop.forEach(d => { const i = JOBS.indexOf(d); if (i >= 0) JOBS.splice(i, 1); });
    }
  }
  JOBS.forEach(j => {
    if (j.status !== 'running') return;
    j.elapsed += 0.25;
    if (j.elapsed >= j.dur) {
      j.status = 'done';
      j.elapsed = j.dur;
      S.money += j.spec.money;
      S.rep += j.spec.rep;
      S.heat = Math.min(100, S.heat + j.spec.heat);
      S.missions++;
      if (j.spec.diff >= 2 && S.mission === 'm1') S.missionAccepted = true;
      save();
      toast(tr('toast.jobDone', { j: '#' + j.id, m: j.spec.money, r: j.spec.rep }));
      if (openWins.has('terminal')) termPrint('[<span class="ok">+</span>] job #' + j.id + ' tamamlandı. ödeme ₿' + j.spec.money + ', saygınlık +' + j.spec.rep, '');
      changed = true;
    }
  });
  if (changed) renderStatus();
  if (openWins.has('jobs')) refreshJobs();
}
setInterval(tickJobs, 250);

/* ------------------------------------------------------------------ terminal */
let termEl = null;
function termPrint(html, cls) {
  if (!termEl) return;
  const out = termEl.querySelector('.term-out');
  const d = el('div', cls || '', html);
  out.appendChild(d);
  out.scrollTop = out.scrollHeight;
}

function renderTerminal(body) {
  body.innerHTML = '';
  const term = el('div', 'term');
  const out = el('div', 'term-out');
  const line = el('div', 'term-line');
  const ps1 = el('span', 'ps1', S.nick + '@wyrm:~$');
  const inp = el('input');
  inp.autocomplete = 'off'; inp.spellcheck = false;
  line.append(ps1, inp);
  term.append(out, line);
  body.appendChild(term);
  termEl = term;

  const print = (html, cls) => {
    const d = el('div', cls || '', html);
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  };
  window.termPrint = print;
  print('<span class="ok">WyrmOS 2.4 "Kırmızı Çağ"</span> · <span class="dim">help yaz</span>');
  print('');

  const hist = []; let hi = -1;
  const run = raw => {
    const cmdline = raw.trim();
    print('<span class="cmd">' + S.nick + '@wyrm:~$ ' + cmdline.replace(/</g, '&lt;') + '</span>');
    if (!cmdline) return;
    hist.push(cmdline); hi = hist.length;
    const [cmd, ...args] = cmdline.split(/\s+/);
    const a0 = args[0] || '', a1 = args[1] || '', a2 = args[2] || '';
    switch (cmd) {
      case 'help':
        print(['komutlar:',
          '  help                       bu liste',
          '  ls / cat <dosya>           dosyalar',
          '  job start <tip> <hedef>    iş başlat (recon, dirb, handshake, auth, server, corp)',
          '  jobs                       çalışan işler',
          '  cancel <id>                işi iptal et',
          '  logwipe                    izleri temizle (ısı -15)',
          '  whois <ip>                 hedef bilgisi',
          '  ping <ip>                  bağlantı testi',
          '  playbook [konu]            el kitabı',
          '  whoami / date / neofetch / clear / exit',
          '  sudo                       (denemeyin)'].join('\n'));
        break;
      case 'ls':
        print(Object.keys(FS).join('   '));
        break;
      case 'cat':
        if (FS[a0]) print(FS[a0].replace(/</g, '&lt;'));
        else print('cat: ' + a0 + ': no such file', 'err');
        break;
      case 'job': {
        if (a0 === 'start' || a0 === 'run') {
          const j = startJob(a1 || 'recon', a2 || '10.20.4.11');
          if (j) print('[+] job #' + j.id + ' kuyruğa alındı · ' + j.dur + 's', 'ok');
          else print('bilinmeyen iş tipi: ' + a1 + '  (recon|dirb|handshake|auth|server|corp)', 'err');
        } else if (a0 === 'list' || a0 === 'ls') {
          print(JOBS.length ? JOBS.map(j => '#' + j.id + ' ' + j.type + ' ' + j.target + ' ' + j.status).join('\n') : 'iş yok');
        } else print('kullanım: job start <tip> <hedef>', 'warn');
        break;
      }
      case 'jobs': openApp('jobs'); print('işler penceresi açıldı', 'dim'); break;
      case 'cancel': {
        const j = JOBS.find(x => x.id === parseInt(a0, 10) && x.status === 'running');
        if (j) { j.status = 'cancelled'; S.heat = Math.min(100, S.heat + 4); save(); renderStatus(); print('[!] job #' + j.id + ' iptal edildi', 'warn'); }
        else print('iptal edilecek iş yok', 'warn');
        break;
      }
      case 'logwipe':
        S.heat = Math.max(0, S.heat - 15); save(); renderStatus();
        print('[+] izler temizlendi · ısı −15', 'ok');
        break;
      case 'whois':
        print(['Domain: coretek.local', 'IP: ' + (a0 || '10.20.4.11'), 'Owner: Coretek Lojistik A.Ş.',
          'NetRange: 10.20.0.0/16', 'Country: TR', 'Updated: 2026-09-14'].join('\n'));
        break;
      case 'ping':
        print('PING ' + (a0 || '10.20.4.11') + ' 56(84) bytes of data.');
        for (let i = 0; i < 3; i++) print('64 bytes from ' + (a0 || '10.20.4.11') + ': icmp_seq=' + (i + 1) + ' ttl=63 time=' + (1.2 + Math.random()).toFixed(2) + ' ms', 'dim');
        print('3 packets transmitted, 3 received, 0% packet loss', 'dim');
        break;
      case 'whoami': print(S.nick + ' · operator · sv ' + S.level); break;
      case 'date': print(now().toString()); break;
      case 'neofetch':
        print(['      ◈◈◈        ' + S.nick + '@wyrm',
          '    ◈◈   ◈◈      ---------------',
          '   ◈◈ ◉ ◉ ◈◈     OS: WyrmOS 2.4 Kırmızı Çağ',
          '   ◈◈  ◈  ◈◈     Kernel: 6.8.0-wyrm',
          '    ◈◈◈◈◈◈◈      Shell: zsh-sim',
          '      ◈◈◈        CPU: i7-13700K @ 5.40GHz',
          '                 RAM: 32768MB',
          '                 Rep: ' + S.rep + '   ₿ ' + S.money].join('\n'));
        break;
      case 'playbook': openApp('playbook'); print('playbook açıldı', 'dim'); break;
      case 'sudo': print('zaten root\'sun. burada herkes tanrı, sorun orada.', 'warn'); break;
      case 'clear': out.innerHTML = ''; break;
      case 'exit': closeApp('terminal'); break;
      default: print(cmd + ': komut bulunamadı. help yaz.', 'err');
    }
    print('');
  };

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const v = inp.value; inp.value = ''; run(v); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { if (hi > 0) { hi--; inp.value = hist[hi]; } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; inp.value = hist[hi]; } else { hi = hist.length; inp.value = ''; } e.preventDefault(); }
  });
  setTimeout(() => inp.focus(), 100);
}
const FS = {
  'readme.txt': 'WYRM OS 2.4 — operatör notları\n1) playbook oku\n2) iş al\n3) ısıyı 100 yapma',
  'playbook/': '00-baslangic 01-terminal 02-ag-temelleri 03-araclar 04-gorevler 05-isi-ve-iz 06-guvenlik-ve-etik 99-sozluk',
  'targets/coretek.txt': 'coretek.local\n10.20.4.11\nnot: /backup dizini açık olabilir'
};

/* ------------------------------------------------------------------ playbook + AI */
function aiAnswer(question) {
  const q = (question || '').toLowerCase();
  const running = JOBS.filter(j => j.status === 'running').length;
  if (q.includes('ısı') || q.includes('heat') || q.includes('iz')) return tr('ai.heat', { h: Math.round(S.heat) });
  if (q.includes('araç') || q.includes('tool') || q.includes('kilit')) return tr('ai.tools');
  if (q.includes('iş') || q.includes('job') || q.includes('süre')) return tr('ai.jobs');
  if (!S.missionAccepted) return tr('ai.noMission');
  if (running > 0) return tr('ai.jobs');
  if (S.missions === 0) return tr('ai.scan');
  return tr('ai.generic');
}
function renderPlaybook(body) {
  body.innerHTML = '';
  const wrap = el('div', 'pb');
  const list = el('div', 'pb-list');
  const right = el('div', 'pb-body');
  const ai = el('div', 'pb-ai');
  wrap.append(list, right);
  right.appendChild(ai);
  body.appendChild(wrap);

  let current = DOCS[0].id;
  const showDoc = id => {
    current = id;
    const d = docById(id);
    const title = right.querySelector('.pb-doc-title');
    const content = right.querySelector('.pb-doc-body');
    if (title) title.textContent = d.title;
    if (content) content.innerHTML = d.body;
    $$('.pb-item', list).forEach(b => b.classList.toggle('on', b.dataset.doc === id));
  };

  DOCS.forEach(d => {
    const b = el('button', 'pb-item', d[LANG] ? d[LANG].title : d.tr.title);
    b.dataset.doc = d.id;
    b.addEventListener('click', () => showDoc(d.id));
    list.appendChild(b);
  });

  const head = el('div', 'doc');
  head.innerHTML = '<h3 class="pb-doc-title"></h3><div class="pb-doc-body"></div>';
  right.insertBefore(head, ai);
  showDoc(current);

  ai.innerHTML = '<div class="ai-log" id="aiLog"></div>' +
    '<div class="ai-in"><input id="aiIn" placeholder="' + tr('pb.placeholder') + '" /><button id="aiSend">' + tr('pb.send') + '</button></div>';
  const log = ai.querySelector('#aiLog');
  const add = (who, text) => {
    const m = el('div', 'ai-msg ' + who, text);
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  };
  add('bot', tr('pb.hello'));
  const send = () => {
    const inp = ai.querySelector('#aiIn');
    const q = inp.value.trim();
    if (!q) return;
    add('user', q.replace(/</g, '&lt;'));
    inp.value = '';
    setTimeout(() => add('bot', aiAnswer(q)), 420);
  };
  ai.querySelector('#aiSend').addEventListener('click', send);
  ai.querySelector('#aiIn').addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
}

/* ------------------------------------------------------------------ diğer uygulamalar */
function renderMail(body) {
  body.innerHTML = '';
  MAIL.forEach(m => {
    const d = m[LANG] || m.tr;
    const card = el('div', 'msg');
    card.innerHTML = '<h4>' + d.subj + '</h4><div class="meta">' + d.meta + '</div>' +
      '<p>' + d.body.replace(/\n/g, '<br>') + '</p><div class="pay">' + d.pay + '</div>';
    if (m.reward) {
      const b = el('button', 'btn', tr('mail.accept'));
      b.style.width = 'auto'; b.style.padding = '9px 16px'; b.style.marginTop = '10px';
      b.addEventListener('click', () => {
        if (S.missionAccepted) { toast(tr('mail.accepted')); return; }
        S.mission = m.id; S.missionAccepted = true; save();
        toast(tr('mail.accepted') + ' · #01');
        b.disabled = true; b.style.opacity = '.5';
      });
      card.appendChild(b);
    }
    body.appendChild(card);
  });
}

function refreshJobs() {
  const w = openWins.get('jobs');
  if (!w) return;
  const body = w.element.querySelector('.win-body');
  if (!body) return;
  renderJobs(body);
}
function renderJobs(body) {
  body.innerHTML = '';
  const running = JOBS.filter(j => j.status === 'running');
  const done = JOBS.filter(j => j.status !== 'running').slice(-5).reverse();
  if (!JOBS.length) { body.appendChild(el('div', 'doc', '<p>' + tr('jobs.empty') + '</p>')); return; }
  const list = el('div');
  [...running, ...done].forEach(j => {
    const pct = Math.min(100, Math.round(j.elapsed / j.dur * 100));
    const left = Math.max(0, Math.ceil(j.dur - j.elapsed));
    const phase = j.spec.phases[Math.min(j.spec.phases.length - 1,
      Math.floor((j.elapsed / j.dur) * j.spec.phases.length))][0];
    const d = el('div', 'job');
    d.innerHTML = '<div class="jh"><span>#' + j.id + ' · ' + j.label + '</span><span>' +
      (j.status === 'running' ? tr('jobs.running') : j.status === 'done' ? tr('jobs.done') : 'iptal') + '</span></div>' +
      '<div class="jm">' + j.target + ' · ' + tr('jobs.phase') + ': ' + phase + ' · zorluk ' + j.spec.diff + '/5</div>' +
      '<div class="jbar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="jf"><span>' + pct + '%</span><span>' + (j.status === 'running' ? tr('jobs.eta') + ' ' + left + 's' : tr('jobs.reward') + ' ₿' + j.spec.money) + '</span></div>';
    if (j.status === 'running') {
      const b = el('button', null, tr('jobs.cancel'));
      b.addEventListener('click', () => {
        j.status = 'cancelled'; S.heat = Math.min(100, S.heat + 4); save(); renderStatus();
        toast(tr('toast.jobCancel')); refreshJobs();
      });
      d.appendChild(b);
    }
    list.appendChild(d);
  });
  body.appendChild(list);
}

function renderTools(body) {
  body.innerHTML = '';
  const grid = el('div', 'tools');
  TOOLS.forEach(([name, cat, lvl]) => {
    const unlocked = S.level >= lvl;
    const t = el('div', 'tool' + (unlocked ? '' : ' locked'));
    t.innerHTML = '<b>' + name + '</b><span>' + cat + ' · sv ' + lvl + (unlocked ? '' : ' · ' + tr('tools.locked')) + '</span>';
    if (unlocked) t.addEventListener('click', () => {
      openApp('terminal');
      toast(name + ' · ' + tr('tools.runmsg'));
    });
    grid.appendChild(t);
  });
  body.appendChild(grid);
}

function renderRank(body) {
  body.innerHTML = '';
  const L = LANG === 'en'
    ? ['Northern Europe', 'Unknown', 'Asia-Pacific', 'South America', 'Eastern Europe', 'Unknown', 'North America', 'Middle East', 'Unknown']
    : ['Kuzey Avrupa', 'Bilinmiyor', 'Asya-Pasifik', 'Güney Amerika', 'Doğu Avrupa', 'Bilinmiyor', 'Kuzey Amerika', 'Orta Doğu', 'Bilinmiyor'];
  const rows = [
    ['ORACLE', '?', '?', '—'],
    ['n0va', L[0], '₿ 4.2M', '1.284.900'],
    ['kestrel', L[1], '₿ 2.8M', '1.102.300'],
    ['v0id', L[2], '₿ 1.9M', '998.100'],
    ['m4rble', L[3], '₿ 1.2M', '871.400'],
    ['hexwolf', L[4], '₿ 940K', '795.200'],
    ['sable', L[5], '₿ 720K', '702.800'],
    ['nullbyte', L[6], '₿ 610K', '655.100'],
    ['cinder', L[7], '₿ 480K', '590.700'],
    ['ghostline', L[8], '₿ 320K', '512.300']
  ];
  rows.forEach(([nm, loc, bounty, rep], i) => {
    const r = el('div', 'rk' + (i === 0 ? ' me' : ''));
    r.innerHTML = '<span class="num">' + (i + 1) + '</span><span class="poster"></span>' +
      '<span class="nm">' + nm + '<small>' + loc + ' · ' + rep + ' rep</small></span><span class="bounty">' + bounty + '</span>';
    body.appendChild(r);
  });
  const me = el('div', 'rk me');
  me.innerHTML = '<span class="num">—</span><span class="poster"></span><span class="nm">' + S.nick +
    ' (' + tr('rank.you') + ')<small>sv ' + S.level + ' · ' + S.rep + ' rep</small></span><span class="bounty">₿ ' + S.money + '</span>';
  body.appendChild(me);
}

function renderBrowser(body) {
  body.innerHTML = '<div class="doc"><div class="chap"><span>http://coretek.local</span><em>simüle intranet</em></div>' +
    '<h3 style="margin-top:10px">Coretek Lojistik A.Ş.</h3>' +
    '<p>Kurumsal müşteri portalı · sürüm 3.2.1<br>Sunucu: nginx 1.18 · Debian 11</p>' +
    '<p style="color:#3f7a5a">Duyuru: Bakım çalışması 12.12.2026 · Kariyer · İletişim · <span style="color:#8ab4f8">Yönetim paneli</span></p>' +
    '<div class="chap" style="margin-top:10px"><span>haberler.wyrm</span><em>iç ağ</em></div>' +
    '<p>"Kimliği belirsiz bir grup, son 48 saatte üç kurumsal ağda iz bıraktı." — yerel haber</p></div>';
}

function renderFiles(body) {
  body.innerHTML = '<div class="doc"><h3>/home/' + S.nick + '</h3><pre style="font-size:12px;color:#a9d7bd;line-height:1.9">' +
    'drwxr-xr-x  playbook/        ← saha el kitabı + AI\n' +
    'drwxr-xr-x  targets/         10.20.4.11\n' +
    'drwxr-xr-x  tools/           50 araç\n' +
    'drwxr-xr-x  .mail/           tor posta\n' +
    '-rw-r--r--  readme.txt\n' +
    '-rw-------  .wyrm_save       (şifreli)\n' +
    '</pre><p>playbook klasörünü açmak için masaüstündeki <b>Playbook</b> simgesine dokun.</p></div>';
}

function renderNet(body) {
  body.innerHTML = '<div class="doc"><h3>kablosuz ağlar</h3>' +
    [['EV-WYRM', 'WPA3', 'güçlü', true], ['KAFE_FREE', 'WPA2', 'orta', false],
      ['ISP-GUEST', 'Açık', 'zayıf', false], ['OFIS-5G', 'WPA2', 'güçlü', false]]
      .map(([ssid, sec, sig, cur]) => '<div class="chap"><span>' + (cur ? '● ' : '○ ') + ssid +
        ' <em>' + sec + ' · ' + sig + '</em></span><em>' + (cur ? 'bağlı' : 'bağlan') + '</em></div>').join('') +
    '<p style="margin-top:12px;color:#3f7a5a">simülasyon · gerçek radyo yok · vpn katmanı: 1</p></div>';
}

function renderShop(body) {
  body.innerHTML = '<div class="doc"><h3>yükseltmeler</h3>' +
    ['CPU kademe 2 · ₿ 1.200', 'RAM kademe 2 · ₿ 900', 'VPN katmanı · ₿ 600',
      'Wordlist paketi · ₿ 450', 'Sunucu kademe 2 · ₿ 3.500']
      .map(x => '<div class="chap"><span>' + x + '</span><em>satın al</em></div>').join('') +
    '<p style="margin-top:12px;color:#3f7a5a">para: ₿ ' + S.money + '</p></div>';
}

function renderSettings(body) {
  body.innerHTML = '';
  const d = el('div', 'doc');
  d.innerHTML = '<h3>' + tr('set.title') + '</h3>';
  const row = (label, value, onClick) => {
    const r = el('div', 'set-row');
    r.innerHTML = '<span>' + label + '</span>';
    const b = el('button', null, value);
    b.addEventListener('click', onClick);
    r.appendChild(b);
    return r;
  };
  d.appendChild(row(tr('set.crt'), S.settings.crt ? 'ON' : 'OFF', e => {
    S.settings.crt = !S.settings.crt; save();
    document.body.classList.toggle('no-crt', !S.settings.crt);
    e.target.textContent = S.settings.crt ? 'ON' : 'OFF';
    toast(tr('set.done'));
  }));
  d.appendChild(row('dil / language', LANG.toUpperCase(), () => {
    localStorage.setItem('wyrm.lang', LANG === 'tr' ? 'en' : 'tr');
    location.reload();
  }));
  const reset = el('button', 'btn', tr('set.reset'));
  reset.style.marginTop = '16px';
  reset.addEventListener('click', () => {
    if (confirm(tr('set.resetq'))) { localStorage.removeItem(SAVE_KEY); location.reload(); }
  });
  d.appendChild(reset);
  body.appendChild(d);
}

/* ------------------------------------------------------------------ başlat menüsü */
function renderStartMenu(filter) {
  const list = $('#smList');
  list.innerHTML = '';
  const f = (filter || '').toLowerCase();
  APPS.filter(a => !f || tr(a.name).toLowerCase().includes(f)).forEach(a => {
    const b = el('button', 'sm-item', '<span class="g">' + a.icon + '</span><span class="n">' + tr(a.name) +
      '<span class="s">' + tr(a.sub) + '</span></span>');
    b.addEventListener('click', () => { openApp(a.id); $('#startMenu').classList.add('hidden'); });
    list.appendChild(b);
  });
  DOCS.filter(d => !f || (d[LANG] || d.tr).title.toLowerCase().includes(f)).slice(0, 4).forEach(d => {
    const b = el('button', 'sm-item', '<span class="g">▤</span><span class="n">' + (d[LANG] || d.tr).title +
      '<span class="s">playbook</span></span>');
    b.addEventListener('click', () => { openApp('playbook'); $('#startMenu').classList.add('hidden'); });
    list.appendChild(b);
  });
}
function toggleStart(force) {
  const m = $('#startMenu');
  const show = force != null ? force : m.classList.contains('hidden');
  m.classList.toggle('hidden', !show);
  if (show) { renderStartMenu(''); $('#smSearch').value = ''; setTimeout(() => $('#smSearch').focus(), 60); }
}

/* ------------------------------------------------------------------ renderers */
const RENDERERS = {
  terminal: renderTerminal,
  playbook: renderPlaybook,
  mail: renderMail,
  tools: renderTools,
  jobs: renderJobs,
  rank: renderRank,
  browser: renderBrowser,
  files: renderFiles,
  net: renderNet,
  shop: renderShop,
  settings: renderSettings
};
const TOOLS = [
  ['PortScope', 'keşif', 1], ['FingerPrint', 'keşif', 1], ['DNSTrace', 'keşif', 1],
  ['SubScan', 'keşif', 3], ['DirHunter', 'keşif', 5], ['WhoisLens', 'keşif', 5],
  ['GeoMap', 'keşif', 8], ['TraceRoute', 'keşif', 8], ['PacketEye', 'ağ', 10],
  ['FlowView', 'ağ', 10], ['ArpWatch', 'ağ', 12], ['ProxyChain', 'ağ', 15],
  ['VpnSwitch', 'ağ', 15], ['BandwidthMeter', 'ağ', 18], ['HashForge', 'kimlik', 10],
  ['WordSmith', 'kimlik', 12], ['PassAudit', 'kimlik', 12], ['SessionLab', 'kimlik', 20],
  ['TokenPick', 'kimlik', 22], ['BadgeClone', 'kimlik', 24], ['LoginSpray', 'kimlik', 26],
  ['RequestLab', 'web', 10], ['SQLSandbox', 'web', 14], ['XSSProbe', 'web', 16],
  ['PathFuzz', 'web', 18], ['JWTool', 'web', 20], ['CookieJar', 'web', 22], ['CrawlNet', 'web', 24],
  ['AirSniff', 'kablosuz', 5], ['BeaconMap', 'kablosuz', 6], ['HandshakeGrab', 'kablosuz', 8],
  ['WiFiCrack', 'kablosuz', 12], ['RogueAP', 'kablosuz', 20], ['SignalMap', 'kablosuz', 22],
  ['ShellLink', 'sistem', 18], ['PrivCheck', 'sistem', 20], ['ProcView', 'sistem', 20],
  ['CronEdit', 'sistem', 24], ['ServiceMap', 'sistem', 26], ['LogWipe', 'sistem', 28],
  ['CipherBox', 'kripto', 28], ['VaultKey', 'kripto', 30], ['StegoHide', 'kripto', 32],
  ['CertCheck', 'kripto', 34], ['OnionRoute', 'kripto', 36], ['Timeline', 'adli', 40],
  ['MemDump', 'adli', 42], ['IOCScan', 'adli', 45], ['FirewallLab', 'adli', 48], ['ReportGen', 'adli', 50]
];

/* ------------------------------------------------------------------ olaylar */
function wire() {
  applyI18n();
  $('#authBtn').addEventListener('click', doAuth);
  $('#pass').addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });
  $('#pass2').addEventListener('keydown', e => { if (e.key === 'Enter') doAuth(); });
  $('#langBtnAuth').addEventListener('click', () => {
    localStorage.setItem('wyrm.lang', LANG === 'tr' ? 'en' : 'tr');
    location.reload();
  });
  $('#startBtn').addEventListener('click', () => toggleStart());
  $('#tileBtn').addEventListener('click', tileWindows);
  $('#jobsBtn').addEventListener('click', () => openApp('jobs'));
  $('#langBtn').addEventListener('click', () => {
    localStorage.setItem('wyrm.lang', LANG === 'tr' ? 'en' : 'tr');
    location.reload();
  });
  $('#powerBtn').addEventListener('click', () => { if (confirm(tr('task.logout') + '?')) location.reload(); });
  $('#smSettings').addEventListener('click', () => { openApp('settings'); toggleStart(false); });
  $('#smLogout').addEventListener('click', () => location.reload());
  $('#smRestart').addEventListener('click', () => location.reload());
  $('#smSearch').addEventListener('input', e => renderStartMenu(e.target.value));
  $('#langBtn').textContent = LANG.toUpperCase();
  $('#langBtnAuth').textContent = LANG.toUpperCase();
  document.addEventListener('click', e => {
    if (!e.target.closest('#startMenu') && !e.target.closest('#startBtn')) toggleStart(false);
  });
  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key.toLowerCase() === 'k') { e.preventDefault(); openApp('terminal'); }
    if (e.ctrlKey && e.key.toLowerCase() === 'm') { e.preventDefault(); openApp('mail'); }
    if (e.key === 'Escape') toggleStart(false);
  });
  window.addEventListener('resize', () => {
    if (!$('#desktop').classList.contains('hidden')) renderWall();
  });
}

/* ------------------------------------------------------------------ başlangıç */
(function init() {
  wire();
  if (SHOT === 'desktop') {
    $('#boot').classList.add('hidden');
    enterDesktop();
    return;
  }
  if (SHOT === 'boot') {
    // statik yarı-boot görüntüsü
    const lines = Boot.build().slice(0, 34);
    const logEl = $('#bootlog');
    lines.forEach(l => { const d = document.createElement('div'); if (l.cls) d.className = l.cls; d.innerHTML = l.html; logEl.appendChild(d); });
    $('#bootbar').style.width = '46%'; $('#bootpct').textContent = '46%';
    $('#bootstate').textContent = 'starting services… 34/' + Boot.build().length;
    return;
  }
  if (SHOT === 'login') { $('#boot').classList.add('hidden'); showAuth(); return; }
  startBoot();
})();


/* test/debug köprüsü */
window.WYRM = { get state() { return S; }, startJob, JOBS, openApp };
