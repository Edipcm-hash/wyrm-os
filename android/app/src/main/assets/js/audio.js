/* WYRM OS — ses (WebAudio synth) ve titreşim */
'use strict';

(function () {
  let ctx = null;
  let lastKey = 0;

  function ac() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { ctx = null; }
    return ctx;
  }
  function soundOn() { return !S.settings || S.settings.sound !== false; }
  function vibeOn() { return !S.settings || S.settings.vibe !== false; }
  function vibe(p) { try { if (vibeOn() && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  function tone(freq, dur, type, vol, slideTo) {
    const a = ac();
    if (!a || !soundOn()) return;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, a.currentTime);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), a.currentTime + dur);
    g.gain.setValueAtTime(0.0001, a.currentTime);
    g.gain.exponentialRampToValueAtTime(vol || 0.03, a.currentTime + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
    o.connect(g).connect(a.destination);
    o.start(); o.stop(a.currentTime + dur + 0.02);
  }

  const Sfx = {
    key() {
      const t = Date.now();
      if (t - lastKey < 45) return;
      lastKey = t;
      tone(1200 + Math.random() * 300, 0.025, 'square', 0.012);
    },
    click() { tone(600, 0.04, 'triangle', 0.02); },
    ok() { tone(660, 0.09, 'sine', 0.035); setTimeout(() => tone(990, 0.12, 'sine', 0.03), 80); vibe(25); },
    coin() { tone(880, 0.07, 'square', 0.03); setTimeout(() => tone(1320, 0.12, 'square', 0.025), 60); vibe(20); },
    err() { tone(180, 0.18, 'sawtooth', 0.035); vibe([40, 60, 40]); },
    alarm() { tone(440, 0.25, 'sawtooth', 0.05, 220); setTimeout(() => tone(440, 0.25, 'sawtooth', 0.05, 220), 300); vibe([300, 120, 300]); },
    boot() { tone(120, 0.6, 'sine', 0.03, 60); }
  };

  /* ilk kullanıcı hareketinde ses bağlamını aç */
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
    document.addEventListener(ev, () => ac(), { once: true, capture: true }));

  document.addEventListener('keydown', e => {
    if (e.key && e.key.length === 1) Sfx.key();
  }, true);

  /* ayarlar ekranına ses/titreşim satırı ekle */
  const base = RENDERERS.settings;
  RENDERERS.settings = function (body) {
    base(body);
    const wrap = el('div', 'set-extra');
    wrap.innerHTML = '<div class="set-h">SES & TİTREŞİM</div>';
    const mk = (label, key) => {
      const row = el('div', 'set-row');
      const b = el('button', 'set-toggle' + ((S.settings && S.settings[key] !== false) ? ' on' : ''),
        (S.settings && S.settings[key] !== false) ? 'AÇIK' : 'KAPALI');
      row.append(el('span', '', label), b);
      b.addEventListener('click', () => {
        S.settings[key] = !(S.settings[key] !== false);
        save();
        b.textContent = S.settings[key] ? 'AÇIK' : 'KAPALI';
        b.classList.toggle('on', S.settings[key]);
        if (key === 'sound' && S.settings.sound) Sfx.ok();
        if (key === 'vibe') vibe(30);
      });
      wrap.appendChild(row);
    };
    mk('ses efektleri', 'sound');
    mk('titreşim', 'vibe');
    mk('ortam sesi', 'ambient');
    body.appendChild(wrap);
  };

  /* terminal komutları */
  const EXT = window.EXT || (window.EXT = {});
  EXT.sound = ctx => {
    S.settings.sound = ctx.a0 !== 'off';
    save();
    ctx.print('[+] ses ' + (S.settings.sound ? 'açık' : 'kapalı'), 'ok');
    if (S.settings.sound) Sfx.ok();
  };
  EXT.vibe = ctx => {
    S.settings.vibe = ctx.a0 !== 'off';
    save();
    ctx.print('[+] titreşim ' + (S.settings.vibe ? 'açık' : 'kapalı'), 'ok');
    vibe(40);
  };

  /* ortam uğultusu */
  let amb = null;
  function startAmbient() {
    if (amb) return;
    const a = ac();
    if (!a) return;
    try {
      const o = a.createOscillator();
      const g = a.createGain();
      o.type = 'sine'; o.frequency.value = 55;
      g.gain.value = 0.006;
      o.connect(g).connect(a.destination);
      o.start();
      amb = { o, g };
    } catch (e) {}
  }
  function stopAmbient() {
    if (!amb) return;
    try { amb.o.stop(); } catch (e) {}
    amb = null;
  }
  setInterval(() => {
    const on = soundOn() && (!S.settings || S.settings.ambient !== false);
    const visible = document.getElementById('desktop') && !document.getElementById('desktop').classList.contains('hidden');
    if (on && visible) startAmbient(); else stopAmbient();
  }, 1500);

  Sfx.siren = function () {
    if (!soundOn()) return;
    const a = ac(); if (!a) return;
    try {
      const o = a.createOscillator(); const g = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(300, a.currentTime);
      o.frequency.linearRampToValueAtTime(520, a.currentTime + 1.2);
      o.frequency.linearRampToValueAtTime(300, a.currentTime + 2.4);
      g.gain.value = 0.015;
      o.connect(g).connect(a.destination);
      o.start(); o.stop(a.currentTime + 2.5);
    } catch (e) {}
  };
  setInterval(() => {
    if (!soundOn()) return;
    if ((S.heat || 0) > 60 && document.getElementById('desktop') && !document.getElementById('desktop').classList.contains('hidden')) Sfx.siren();
  }, 52000);

  window.Sfx = Sfx;
  window.SfxAmbient = { start: startAmbient, stop: stopAmbient };
  window.vibe = vibe;
})();
