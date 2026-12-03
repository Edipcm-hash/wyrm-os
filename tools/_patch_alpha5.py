import io

# ---------- A: WYRM dosya gezme ----------
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wyrms.js"
s = io.open(p, encoding="utf-8").read()

s = s.replace("""      files: [{ id: 'scanner', name: 'hex-scanner.tool', desc: 'tarama aracı', effect: 'skill' }],""",
"""      files: [{ id: 'scanner', name: 'hex-scanner.tool', desc: 'tarama aracı', effect: 'skill', content: 'module: scan\\nthreads: 64\\nnot: hedefe 3 kez dokunma' }],""")
s = s.replace("""      files: [{ id: 'proxy', name: 'nyx-proxy.bin', desc: 'proxy zinciri', effect: 'heat' }],""",
"""      files: [{ id: 'proxy', name: 'nyx-proxy.bin', desc: 'proxy zinciri', effect: 'heat', content: 'chain: 4 hop\\nexit: NL\\nlog: off' }],""")
s = s.replace("""      files: [{ id: 'miner', name: 'core-miner.py', desc: 'verimli madenci', effect: 'miner' }],""",
"""      files: [{ id: 'miner', name: 'core-miner.py', desc: 'verimli madenci', effect: 'miner', content: '#!/py\\n# wrc miner v3\\npool: 10.66.0.1\\n' }],""")

if "function listFiles" not in s:
    s = s.replace("""  function ally(r) {""",
"""  function listFiles(r) {
    const st = state(r.id);
    if (!st.hacked && !st.backdoor) return null;
    return r.files.map(f => ({ ...f, taken: st.stolen.includes(f.id) }));
  }

  function catFile(r, fname) {
    const st = state(r.id);
    if (!st.hacked && !st.backdoor) return null;
    const f = r.files.find(x => x.name === fname) || r.files.find(x => x.id === fname);
    if (!f) return null;
    return f.content || '(ikili dosya)';
  }

  function ally(r) {""")

# uygulama: dosya listesi
s = s.replace("""      wrap.appendChild(card);
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {""",
"""      if (s.hacked || s.backdoor) {
        const fl = el('div', 'wy-files');
        r.files.forEach(f => {
          const row = el('div', 'wy-file',
            '<span>' + f.name + (s.stolen.includes(f.id) ? ' ✔' : '') + '</span>');
          const catB = el('button', 'mini', 'CAT');
          catB.addEventListener('click', () => toast((catFile(r, f.name) || '').slice(0, 80)));
          const getB = el('button', 'mini', 'ÇEK');
          getB.addEventListener('click', () => { toast(steal(r, f.id)); renderWyrms(body); });
          row.append(catB, getB);
          fl.appendChild(row);
        });
        card.appendChild(fl);
      }
      wrap.appendChild(card);
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {""")

# komutlar
s = s.replace("""    if (sub === 'ally') {""",
"""    if (sub === 'ls') {
      const list = listFiles(r);
      if (!list) { ctx.print('[!] ' + tr('wyrm.needAccess'), 'err'); return; }
      ctx.print('WYRM@' + r.ip + ' ~/files');
      list.forEach(f => ctx.print('  ' + (f.taken ? '✔' : '·') + ' ' + f.name.padEnd(22) + f.desc));
      return;
    }
    if (sub === 'cat') {
      const txt = catFile(r, ctx.a2 || '');
      if (txt == null) { ctx.print('[!] dosya yok veya erişim yok', 'err'); return; }
      ctx.print(txt);
      return;
    }
    if (sub === 'ally') {""")
s = s.replace("""    ctx.print('wyrm scan|hack|steal|backdoor|connect|ally <ip>', 'dim');""",
"""    ctx.print('wyrm scan|hack|steal|backdoor|connect|ally|ls|cat <ip> [dosya]', 'dim');""")
io.open(p, "w", encoding="utf-8").write(s)

# ---------- B: sözleşme modifier ----------
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\missions.js"
s = io.open(p, encoding="utf-8").read()
if "MOD" not in s:
    s = s.replace("""  function contracts() {""",
"""  const CONTRACT_MODS = {
    silent: { mul: 0.8, heat: 0, label: 'sessiz' },
    fast: { mul: 1.2, heat: 8, label: 'hızlı' },
    loud: { mul: 1.5, heat: 20, label: 'yıkıcı' }
  };

  function contracts() {""")
    s = s.replace("""  EXT.contract = ctx => {
    if (ctx.a0 !== 'accept') { ctx.print('kullanım: contract accept <no>', 'warn'); return; }
    const c = contracts()[parseInt(ctx.a1, 10)];
    if (!c) { ctx.print('geçersiz sözleşme', 'err'); return; }""",
"""  EXT.contract = ctx => {
    if (ctx.a0 !== 'accept') { ctx.print('kullanım: contract accept <no> [sessiz|hizli|yikici]', 'warn'); return; }
    const c = contracts()[parseInt(ctx.a1, 10)];
    if (!c) { ctx.print('geçersiz sözleşme', 'err'); return; }
    const modKey = { sessiz: 'silent', hizli: 'fast', hızlı: 'fast', yikici: 'loud', yıkıcı: 'loud' }[ctx.a2] || 'fast';
    const mod = CONTRACT_MODS[modKey];""")
    s = s.replace("""    if (c.kind === 0 && H.disc[c.ip]) {
      S.money += c.reward; S.rep += Math.round(c.reward / 4); save(); renderStatus();
      ctx.print('[+] sözleşme tamam: ₿' + c.reward, 'ok');
    } else if (c.kind === 1 && H.paths && H.paths[c.ip]) {
      S.money += c.reward; S.rep += Math.round(c.reward / 4); save(); renderStatus();
      ctx.print('[+] sözleşme tamam: ₿' + c.reward, 'ok');
    } else if (c.kind === 2 && H.shells && H.shells[c.ip]) {
      S.money += c.reward; S.rep += Math.round(c.reward / 4); save(); renderStatus();
      ctx.print('[+] sözleşme tamam: ₿' + c.reward, 'ok');
    } else {""",
"""    const pay = Math.round(c.reward * mod.mul);
    if (c.kind === 0 && H.disc[c.ip]) {
      S.money += pay; S.rep += Math.round(pay / 4); S.heat = Math.min(100, (S.heat || 0) + mod.heat); save(); renderStatus();
      ctx.print('[+] sözleşme tamam (' + mod.label + '): ₿' + pay, 'ok');
    } else if (c.kind === 1 && H.paths && H.paths[c.ip]) {
      S.money += pay; S.rep += Math.round(pay / 4); S.heat = Math.min(100, (S.heat || 0) + mod.heat); save(); renderStatus();
      ctx.print('[+] sözleşme tamam (' + mod.label + '): ₿' + pay, 'ok');
    } else if (c.kind === 2 && H.shells && H.shells[c.ip]) {
      S.money += pay; S.rep += Math.round(pay / 4); S.heat = Math.min(100, (S.heat || 0) + mod.heat); save(); renderStatus();
      ctx.print('[+] sözleşme tamam (' + mod.label + '): ₿' + pay, 'ok');
    } else {""")
    s = s.replace("""    ctx.print('  kabul: contract accept <no>', 'dim');""",
"""    ctx.print('  kabul: contract accept <no> [sessiz|hizli|yikici]', 'dim');""")
io.open(p, "w", encoding="utf-8").write(s)

# ---------- C: captcha ----------
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\sites.js"
s = io.open(p, encoding="utf-8").read()
if "data-captcha" not in s:
    # seçili formlara işaret
    s = s.replace('<form class="bw-form" data-login="gov">', '<form class="bw-form" data-login="gov" data-captcha="1">')
    s = s.replace('<form class="bw-form" data-login="bank">', '<form class="bw-form" data-login="bank" data-captcha="1">')
    s = s.replace('<form class="bw-form" data-login="coretek">', '<form class="bw-form" data-login="coretek" data-captcha="1">')
    # wire içinde captcha üret
    s = s.replace("""      const form = view.querySelector('form[data-login]');
      if (form) form.addEventListener('submit', e => {""",
"""      const form = view.querySelector('form[data-login]');
      if (form && form.hasAttribute('data-captcha')) {
        const code = Math.random().toString(36).slice(2, 6).toUpperCase();
        form.dataset.code = code;
        const box = el('div', 'cap');
        box.innerHTML = 'doğrulama: <b>' + code + '</b>';
        const ci = el('input');
        ci.name = 'c'; ci.placeholder = 'kodu yaz';
        box.appendChild(ci);
        form.insertBefore(box, form.querySelector('button'));
      }
      if (form) form.addEventListener('submit', e => {""")
    s = s.replace("""        const key = form.dataset.login;
        const u = form.querySelector('[name=u]').value.trim();
        const p = form.querySelector('[name=p]').value;""",
"""        const key = form.dataset.login;
        const ci = form.querySelector('[name=c]');
        if (ci && ci.value.trim().toUpperCase() !== form.dataset.code) {
          const err0 = form.querySelector('[data-err]');
          if (err0) err0.textContent = 'doğrulama kodu yanlış';
          const nc = Math.random().toString(36).slice(2, 6).toUpperCase();
          form.dataset.code = nc;
          form.querySelector('.cap b').textContent = nc;
          return;
        }
        const u = form.querySelector('[name=u]').value.trim();
        const p = form.querySelector('[name=p]').value;""")
    io.open(p, "w", encoding="utf-8").write(s)

# CSS
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".wy-file" not in s:
    s += """

/* captcha + wyrm dosya */
.cap{margin-top:6px;font-size:10px;color:var(--txt-dim);display:flex;align-items:center;gap:6px}
.cap b{color:var(--amber);letter-spacing:.2em;font-size:12px}
.cap input{width:90px;background:#040806;border:1px solid #14231b;color:var(--txt);padding:4px;font-size:11px}
.wy-files{margin-top:6px;border-top:1px solid #12201a;padding-top:5px}
.wy-file{display:flex;align-items:center;gap:6px;font-size:9.5px;color:var(--txt-dim);padding:2px 0}
.wy-file span{flex:1;color:var(--txt-soft)}
.wy-file .mini{margin-left:2px}
"""
io.open(p, "w", encoding="utf-8").write(s)

# sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 203", "versionCode 204").replace("versionName '3.0.0-alpha4'", "versionName '3.0.0-alpha5'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
