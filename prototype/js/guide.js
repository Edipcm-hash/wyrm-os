/* WYRM OS — oyuncu rehberi: sıradaki adım, ilk tur, başarımlar, dürtme */
'use strict';

(function () {
  const api = () => window.MS_API || null;

  function H() { return hackState(); }
  function missionList() { return api() ? api().list : []; }
  function msState() { return api() ? api().state() : { active: null, done: {} }; }

  const LOOT_PATH = {
    'leak.txt': '/home/archive/leak.txt',
    'ceo.eml': '/var/mail/ceo.eml',
    'backup.tar': '/backups/backup.tar'
  };
  const FLAG_CMD = {
    camera: 'curl http://10.20.4.70/snapshot.jpg',
    db: 'sqlmap 10.20.4.50',
    k8s: 'kube',
    printer: 'curl http://10.20.4.80/status',
    matrix: 'matrix'
  };

  function sshFor(ip) {
    const h = NET[ip];
    if (!h) return 'ssh admin@' + ip;
    if (h.creds && h.creds.length) return 'ssh ' + h.creds[0].u + '@' + ip;
    const found = (H().found || []).find(c => c.ip === ip);
    if (found) return 'ssh ' + found.u + '@' + ip;
    return 'ssh admin@' + ip;
  }

  function stepCommand(s) {
    switch (s.t) {
      case 'scan': return 'portscope ' + s.ip;
      case 'path': return 'dirhunter ' + s.ip;
      case 'hash': return 'hashmate 5f4dcc3b5aa765d61d8327deb882cf99';
      case 'cred': return 'hydra ' + s.ip;
      case 'shell': return sshFor(s.ip);
      case 'smb': return 'smb ' + s.ip;
      case 'loot': return 'exfil ' + (LOOT_PATH[s.name] || ('/home/' + (s.name || 'dosya')));
      case 'flag': return FLAG_CMD[s.key] || 'curl http://10.20.4.23';
      case 'riskBelow': return 'logwipe';
      case 'doneCount': return 'mission';
      case 'report': return 'report';
      default: return 'help';
    }
  }

  function nextAction() {
    if (!S.sys || !S.sys.updated) return { text: 'Sistemi güncelle', cmd: 'update', app: 'terminal', why: 'pazar/tarayıcı/postadan önce zorunlu' };
    const st = msState();
    if (!st.active) {
      const avail = missionList().find(m => !st.done[m.id] && (st.unlocked || []).includes(m.id));
      if (avail) return { text: 'Görev al: ' + avail.title, cmd: 'accept ' + avail.id, app: 'mail', why: 'görev panosu açık' };
      return { text: 'Günlük sözleşmelere bak', cmd: 'contracts', app: 'terminal', why: 'hikâye bitti, sonsuz işler' };
    }
    const m = missionList().find(x => x.id === st.active);
    if (!m) return { text: 'Görev panosunu aç', cmd: 'mission', app: 'mail' };
    const prog = api().progress(m);
    const incomplete = m.steps.find((s, i) => !prog[i].done);
    if (!incomplete) return { text: 'Raporu gönder', cmd: 'report', app: 'terminal', why: 'tüm katmanlar tamam' };
    return { text: incomplete.label, cmd: stepCommand(incomplete), app: 'terminal', why: m.title, mission: m, prog };
  }

  /* ---------------- widget ---------------- */
  function panel() {
    let p = document.getElementById('guide');
    if (p) return p;
    p = document.createElement('div');
    p.id = 'guide';
    p.className = 'guide';
    p.innerHTML = '<div class="gd-head"><span class="gd-ic">➤</span><b>SIRADAKİ ADIM</b><em id="gdAch">0/8</em>' +
      '<button id="gdMin" title="küçült">–</button></div>' +
      '<div class="gd-body"><div class="gd-task" id="gdTask">…</div>' +
      '<div class="gd-why" id="gdWhy"></div>' +
      '<button class="gd-cmd" id="gdCmd">komutu çalıştır</button>' +
      '<div class="gd-steps" id="gdSteps"></div></div>';
    const desk = document.getElementById('desktop');
    if (desk) desk.appendChild(p);
    p.querySelector('#gdMin').addEventListener('click', e => {
      e.stopPropagation();
      p.classList.toggle('min');
    });
    p.querySelector('#gdCmd').addEventListener('click', () => {
      const cmd = p.dataset.cmd;
      if (cmd) { prefill(cmd); setTimeout(render, 900); }
    });
    return p;
  }

  function prefill(cmd) {
    if (!openWins.has('terminal')) openApp('terminal');
    setTimeout(() => {
      const inp = document.querySelector('.term-line input');
      if (inp) { inp.focus(); inp.value = cmd; }
    }, 180);
  }

  function achievements() {
    const st = msState();
    const A = [
      ['update', 'Sistemi güncelle', !!(S.sys && S.sys.updated)],
      ['m1', 'İlk görev', Object.keys(st.done).length >= 1],
      ['loot', 'İlk ganimet', (H().loot || []).length >= 1],
      ['skills', '10 beceri aç', Object.keys((S.skills && S.skills.unlocked) || {}).length >= 10],
      ['quiz', 'İlk sınav', Object.keys((S.skills && S.skills.quiz) || {}).length >= 1],
      ['ally', 'İlk ittifak', Object.keys((S.irc && S.irc.allies) || {}).length >= 1],
      ['matrix', 'Beyaz tavşan', !!(H().flags && H().flags.matrix)],
      ['fbi', 'FBI listesi', !!S.onFbiList]
    ];
    return A;
  }

  let lastSig = '';
  function render() {
    if (!document.getElementById('desktop') || document.getElementById('desktop').classList.contains('hidden')) return;
    const p = panel();
    const a = nextAction();
    const sig = a.text + '|' + a.cmd + '|' + (a.prog ? a.prog.filter(x => x.done).length : 0) + '|' + !!a.mission + '|' + (S.settings && S.settings.manual);
    if (sig === lastSig && p.dataset.ready === '1') return;
    lastSig = sig;
    p.dataset.ready = '1';
    p.dataset.cmd = a.cmd;
    const man = !!(S.settings && S.settings.manual);
    const cmdBtn = p.querySelector('#gdCmd');
    if (cmdBtn) cmdBtn.style.display = man ? 'none' : 'block';
    p.querySelector('#gdTask').textContent = a.text;
    p.querySelector('#gdWhy').textContent = a.why || '';
    p.querySelector('#gdCmd').textContent = '$ ' + a.cmd;
    const steps = p.querySelector('#gdSteps');
    if (a.mission) {
      steps.innerHTML = '';
      a.prog.forEach(s => {
        const d = document.createElement('div');
        d.className = 'gd-step' + (s.done ? ' on' : '');
        d.textContent = (s.done ? '✔ ' : '○ ') + s.label;
        steps.appendChild(d);
      });
    } else {
      steps.innerHTML = '';
    }
    const A = achievements();
    p.querySelector('#gdAch').textContent = A.filter(x => x[2]).length + '/' + A.length;
    if (p.classList.contains('min')) p.classList.add('min');
  }

  setInterval(render, 1500);

  /* ---------------- ilk tur ---------------- */
  function tourState() {
    if (!S.tour) S.tour = { step: 0, done: false };
    return S.tour;
  }
  function tourCheck() {
    if (S.tour && S.tour.done) return;
    const t = tourState();
    const st = msState();
    let step = 0;
    if (S.sys && S.sys.updated) step = 1;
    if (step === 1 && (st.active === 'm01' || st.done.m01)) step = 2;
    if (step === 2 && H().disc && H().disc['10.20.4.11']) step = 3;
    if (step === 3 && st.done.m01) { step = 4; t.done = true; }
    if (step > t.step) {
      S.rep += 40 * (step - t.step);
      toast('+40 saygınlık · rehber adımı ' + step + '/4');
      t.step = step;
      save(); renderStatus();
    }
  }
  setInterval(tourCheck, 1500);

  /* ---------------- dürtme ---------------- */
  let lastAct = Date.now();
  ['keydown', 'pointerdown'].forEach(ev => document.addEventListener(ev, () => { lastAct = Date.now(); }, true));
  setInterval(() => {
    if (!document.getElementById('desktop') || document.getElementById('desktop').classList.contains('hidden')) return;
    if (Date.now() - lastAct < 90000) return;
    const a = nextAction();
    toast('takıldın mı? ' + a.text + ' → ' + a.cmd);
    lastAct = Date.now();
  }, 30000);

  /* ---------------- terminal komutları ---------------- */
  const EXT = window.EXT || (window.EXT = {});
  EXT.next = ctx => {
    const a = nextAction();
    ctx.print('SIRADAKİ ADIM: ' + a.text, 'ok');
    ctx.print('  komut: ' + a.cmd, '');
    if (a.why) ctx.print('  neden: ' + a.why, 'dim');
    const A = achievements();
    ctx.print('  başarım: ' + A.filter(x => x[2]).length + '/' + A.length, 'dim');
  };
  EXT.guide = ctx => {
    const a = nextAction();
    ctx.print('REHBER');
    ctx.print('  şu an: ' + a.text);
    ctx.print('  komut: ' + a.cmd);
    ctx.print('  adımlar:');
    ctx.print('   1) update');
    ctx.print('   2) mail → m01 kabul');
    ctx.print('   3) portscope 10.20.4.11');
    ctx.print('   4) report');
    ctx.print('  takılırsan: next · hints için IRC / playbook', 'dim');
  };

  window.WYRM_GUIDE = { nextAction, achievements, prefill };
})();
