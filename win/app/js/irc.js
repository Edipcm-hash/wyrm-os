/* WYRM OS — IRC: hacker NPC'ler, güven, ittifak, avantajlar */
'use strict';

(function () {
  const NPCS = {
    kurye: {
      name: 'kurye', role: 'müşteri', color: '#ffd166',
      perk: 'görev ödemesi +%10',
      lines: ['iş var mı?', 'temiz çalış, ödeme emanette.', 'bu iş seni aşar mı?']
    },
    s0bek: {
      name: 's0bek', role: 'kriptocu', color: '#8ab4f8',
      perk: 'görev saygınlığı +%10',
      lines: ['hash mi? rockyou-sim ile başla.', 'tuz yoksa MD5 hızlı düşer.', 'sqlmap çıktısını raporla.']
    },
    ghostline: {
      name: 'ghostline', role: 'ağ hayaleti', color: '#7cffb2',
      perk: 'iz sürme süresi +10 sn',
      lines: ['honeypot kokusu var.', 'wifi değiştir, iz düşer.', 'vpn açık tut.']
    },
    vera: {
      name: 'vera', role: 'gazeteci', color: '#ff8ad1',
      perk: 'yakalanınca saygınlık cezası −%50',
      lines: ['haber çıkacak, hazır ol.', 'itibarını koru.', 'baskın riski var.']
    },
    razor: {
      name: 'razor', role: 'rakip', color: '#ff5d5d',
      perk: 'meydan okuma: +saygınlık',
      lines: ['hâlâ buralarda mısın?', 'ben o işi 10 dakikada bitirdim.', 'listede yerin yok.']
    }
  };

  const JOBS = {
    kurye: {
      title: 'Kurye Paketi', money: 1200, rep: 300,
      desc: 'Coretek web sunucusundan leak.txt dosyasını al.',
      check: () => { const H = hackState(); return !!(H.disc && H.disc['10.20.4.23']) && !!(H.loot || []).some(l => l.includes('leak.txt')); }
    },
    s0bek: {
      title: 'Hash Avı', money: 900, rep: 350,
      desc: "MD5 hash kır ve Coretek DB dump'ını çıkar.",
      check: () => { const H = hackState(); return !!(H.flags && H.flags.db) && !!(H.cracked && Object.keys(H.cracked).length); }
    },
    ghostline: {
      title: 'Hayalet Geçiş', money: 800, rep: 400,
      desc: "Wi-Fi değiştir, VPN aç, router'ı tara — iz bırakma.",
      check: () => { const H = hackState(); return !!(H.disc && H.disc['10.20.4.11']) && (S.heat || 0) < 30; }
    },
    vera: {
      title: 'Manşet', money: 700, rep: 500,
      desc: 'e-Devlet IDOR kanıtını al (gov belge 1042).',
      check: () => { const H = hackState(); return !!(H.flags && (H.flags.gov_login || H.flags.gov_admin)) || !!(H.loot || []).some(l => l.includes('gov-record')); }
    },
    razor: {
      title: 'Rakip', money: 600, rep: 200,
      desc: 'Kamerayı ve yazıcıyı tara — benden hızlı ol.',
      check: () => { const H = hackState(); return !!(H.disc && H.disc['10.20.4.70'] && H.disc['10.20.4.80']); }
    }
  };

  const JOINT = {
    title: 'Ortak İş', money: 2500, rep: 800,
    desc: 'İki ittifakın ortak işi: web sunucusunu tara, DB kanıtını getir, riski 40 altında tut.',
    check: () => {
      const H = hackState();
      return !!(H.disc && H.disc['10.20.4.23']) && !!(H.flags && H.flags.db) && (S.heat || 0) < 40;
    }
  };

  function irc() {
    if (!S.irc) {
      S.irc = { trust: {}, allies: {}, seen: {}, jobs: {} };
      Object.keys(NPCS).forEach(k => { S.irc.trust[k] = 20; });
      save();
    }
    return S.irc;
  }

  function addTrust(id, n) {
    const s = irc();
    s.trust[id] = Math.max(0, Math.min(100, (s.trust[id] || 0) + n));
    save();
  }

  function hintFor(id) {
    const q = ctxHints;
    if (id === 'ghostline') {
      if ((S.heat || 0) > 70) return 'risk yüksek. logwipe + vpn up + wifi connect ile düşür; 100 olursa iz sürme başlar.';
      return 'ağ değiştir, honeypot\'a dikkat. wifi scan ile sinyale bak.';
    }
    if (id === 's0bek') {
      return 'hash için: hashmate 5f4dcc3b5aa765d61d8327deb882cf99. SQL için sqlmap 10.20.4.50 --dump.';
    }
    if (id === 'vera') {
      return 'yüksek riskli işler haber olur: itibar artar ama iz de artar. sessiz iş = düşük risk.';
    }
    if (id === 'kurye') {
      if (S.ms && S.ms.active) return 'aktif görev: ' + S.ms.active + '. katmanları tamamla, sonra report.';
      return 'mail\'den yeni görev al. m01 ile başla.';
    }
    return 'beni geçmek istiyorsan daha hızlı ol. rakip her zaman izler.';
  }

  /* ittifak avantajları */
  window.missionBonus = function () { return irc().allies.kurye ? 0.10 : 0; };
  window.missionRepBonus = function () { return irc().allies.s0bek ? 0.10 : 0; };
  window.traceSeconds = function () { return irc().allies.ghostline ? 40 : 30; };
  window.repPenalty = function () { return irc().allies.vera ? 150 : 300; };

  /* görev tamamlanınca güven artışı */
  const prevHook = window.onMissionComplete;
  window.onMissionComplete = function (m) {
    if (prevHook) prevHook(m);
    addTrust('kurye', 6);
    if (m.tier >= 3) addTrust('s0bek', 4);
    addTrust('vera', 2);
  };

  /* ---------------- arayüz ---------------- */
  let chatter = null;
  function describe(id) {
    const d = {
      kurye: 'iş var mı?', s0bek: 'hash kolay düşer.', ghostline: 'iz bırakma.',
      vera: 'haber olacak.', razor: 'hâlâ burada mısın?'
    };
    return d[id] || '';
  }

  function renderIRC(body) {
    body.innerHTML = '';
    const wrap = el('div', 'irc');
    const side = el('div', 'irc-side');
    const main = el('div', 'irc-main');
    wrap.append(side, main);
    body.appendChild(wrap);

    let current = 'ghostline';
    const s = irc();

    const drawSide = () => {
      side.innerHTML = '<div class="irc-h">#wyrm</div>';
      Object.entries(NPCS).forEach(([id, n]) => {
        const b = el('button', 'irc-user' + (current === id ? ' on' : ''),
          '<span class="dot" style="background:' + n.color + '"></span>' + n.name +
          '<em>' + (s.allies[id] ? 'ittifak' : 'güven ' + (s.trust[id] || 0)) + '</em>');
        b.addEventListener('click', () => { current = id; draw(); });
        side.appendChild(b);
      });
      side.appendChild(el('div', 'irc-note', 'kanal: #wyrm · anonim'));
    };

    const draw = () => {
      const n = NPCS[current];
      drawSide();
      main.innerHTML = '<div class="irc-head"><b>' + n.name + '</b><span>' + n.role + ' · ' + n.perk + '</span></div>' +
        '<div class="irc-log" id="ircLog"></div>' +
        '<div class="irc-actions"><button data-a="hint">İPUCU İSTE</button>' +
        '<button data-a="ally">İTTİFAK KUR</button>' +
        '<button data-a="chat">SOHBET</button></div>' +
        (Object.keys(s.allies || {}).length >= 2 && !(s.jobs && s.jobs.__joint) ? (() => {
          const ready = JOINT.check();
          return '<div class="irc-job joint' + (ready ? ' ready' : '') + '">' +
            '<b>ORTAK GÖREV · ' + JOINT.title + '</b><p>' + JOINT.desc + '</p>' +
            '<div class="jr">₿' + JOINT.money + ' · +' + JOINT.rep + ' rep</div>' +
            '<button data-a="joint" ' + (ready ? '' : 'disabled') + '>' + (ready ? 'TESLİM ET' : 'koşullar bekleniyor') + '</button></div>';
        })() : '') +
        (s.allies[current] ? (() => {
          const job = JOBS[current];
          if (!job) return '';
          const done = s.jobs && s.jobs[current];
          const ready = !done && job.check();
          return '<div class="irc-job' + (done ? ' done' : ready ? ' ready' : '') + '">' +
            '<b>İTTİFAK GÖREVİ · ' + job.title + '</b>' +
            '<p>' + job.desc + '</p>' +
            '<div class="jr">₿' + job.money + ' · +' + job.rep + ' rep</div>' +
            (done ? '<div class="jd">✔ teslim edildi</div>' :
              '<button data-a="job" ' + (ready ? '' : 'disabled') + '>' + (ready ? 'TESLİM ET' : 'koşullar bekleniyor') + '</button>') +
            '</div>';
        })() : '');
      const log = main.querySelector('#ircLog');
      const add = (who, text) => {
        const m = el('div', 'irc-msg ' + (who === n.name ? 'them' : 'me'), '<b>' + who + ':</b> ' + text);
        log.appendChild(m); log.scrollTop = log.scrollHeight;
      };
      add(n.name, n.lines[Math.floor(Math.random() * n.lines.length)]);

      if (chatter) clearInterval(chatter);
      chatter = setInterval(() => {
        if (!document.body.contains(log)) { clearInterval(chatter); chatter = null; return; }
        const ids = Object.keys(NPCS);
        const id = ids[Math.floor(Math.random() * ids.length)];
        const np = NPCS[id];
        const line = np.lines[Math.floor(Math.random() * np.lines.length)];
        const m = el('div', 'irc-msg them', '<b>' + np.name + ':</b> ' + line);
        log.appendChild(m); log.scrollTop = log.scrollHeight;
        if (Math.random() < 0.45) {
          setTimeout(() => {
            if (!document.body.contains(log)) return;
            const other = NPCS[ids[(ids.indexOf(id) + 2) % ids.length]];
            const reply = ['aynen.', 'katılmıyorum.', 'riskli iş.', 'ben de gördüm.', 'sağ ol.'][Math.floor(Math.random() * 5)];
            const m2 = el('div', 'irc-msg them', '<b>' + other.name + ':</b> ' + describe(other.name) + ' ' + reply);
            log.appendChild(m2); log.scrollTop = log.scrollHeight;
          }, 1600);
        }
      }, 18000);
      if (s.allies[current]) add('sistem', 'ittifak aktif: ' + n.perk);
      main.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (a === 'hint') {
          add(S.nick, 'takıldım, ne yapmalıyım?');
          setTimeout(() => add(n.name, hintFor(current)), 320);
          addTrust(current, 2);
          drawSide();
        } else if (a === 'joint') {
          const js = irc();
          if (js.jobs && js.jobs.__joint) return;
          if (!JOINT.check()) { add(n.name, 'ortak iş için koşullar hazır değil.'); return; }
          js.jobs = js.jobs || {}; js.jobs.__joint = Date.now(); save();
          S.money += JOINT.money; S.rep += JOINT.rep; save(); renderStatus();
          add('sistem', 'ORTAK GÖREV TAMAM · ₿' + JOINT.money + ' · +' + JOINT.rep + ' rep');
          toast('ortak görev: ' + JOINT.title + ' · ₿' + JOINT.money);
          if (window.Sfx) Sfx.coin();
          draw();
        } else if (a === 'job') {
          const job = JOBS[current];
          if (!job) return;
          if (s.jobs && s.jobs[current]) { add('sistem', 'bu görev zaten teslim edildi.'); return; }
          if (!job.check()) { add(n.name, 'önce koşulları tamamla: ' + job.desc); return; }
          s.jobs = s.jobs || {}; s.jobs[current] = Date.now(); save();
          S.money += job.money; S.rep += job.rep; save(); renderStatus();
          add('sistem', 'GÖREV TAMAM · ' + job.title + ' · ₿' + job.money + ' · +' + job.rep + ' rep');
          toast('ittifak görevi: ' + job.title + ' · ₿' + job.money);
          const others = Object.keys(NPCS).filter(x => x !== current);
          const nxt = others[Math.floor(Math.random() * others.length)];
          addTrust(nxt, 8);
          add('sistem', n.name + ' işi ' + NPCS[nxt].name + ' adlı hackers\'a pasladı · güven +8');
          if (window.Sfx) Sfx.coin();
          draw();
        } else if (a === 'ally') {
          if (s.allies[current]) { add('sistem', 'zaten ittifaktasınız.'); return; }
          if ((s.trust[current] || 0) < 60) {
            add(n.name, 'önce güven kazan. (güven ' + (s.trust[current] || 0) + '/60)');
            return;
          }
          s.allies[current] = true; save();
          add('sistem', 'İTTİFAK KURULDU — ' + n.perk);
          toast('ittifak: ' + n.name + ' · ' + n.perk);
          draw();
        } else {
          add(S.nick, 'naber?');
          setTimeout(() => add(n.name, n.lines[Math.floor(Math.random() * n.lines.length)]), 260);
        }
      }));
    };

    draw();
  }

  try {
    I18N.tr['app.irc'] = 'IRC'; I18N.tr['app.irc.s'] = 'hacker sohbeti';
    I18N.en['app.irc'] = 'IRC'; I18N.en['app.irc.s'] = 'hacker chat';
  } catch (e) {}

  if (!APPS.find(a => a.id === 'irc')) {
    APPS.splice(5, 0, { id: 'irc', icon: '#', name: 'app.irc', sub: 'app.irc.s', w: 900, h: 560 });
    RENDERERS.irc = renderIRC;
  }
  if (typeof renderDeskIcons === 'function' && $('#desktop') && !$('#desktop').classList.contains('hidden')) {
    renderDeskIcons(); renderStartMenu('');
  }

  irc();
  window.WYRM_IRC = { NPCS, irc, addTrust, hintFor };
})();
