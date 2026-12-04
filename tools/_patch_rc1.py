import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wyrms.js"
s = io.open(p, encoding="utf-8").read()

if "viewId" not in s:
    # detay görünümü
    s = s.replace("""  function renderWyrms(body) {
    body.innerHTML = '';
    const wrap = el('div', 'wyrm-app');
    wrap.innerHTML = '<div class="wy-head"><b>RAKİP WYRM\\'LER</b><span class="muted">' + tr('wyrm.note') + '</span></div>' +""",
"""  let viewId = null;

  function renderWyrms(body) {
    body.innerHTML = '';
    const wrap = el('div', 'wyrm-app');
    const rv = viewId ? RIVALS.find(x => x.id === viewId) : null;
    if (rv) {
      const s = state(rv.id);
      const head = el('div', 'wy-head');
      head.innerHTML = '<b>WYRM@' + rv.ip + '</b><span class="muted">' + rv.host + ' · sec ' + rv.sec + ' · ₿' + rv.wallet + '</span>';
      wrap.appendChild(head);
      const back = el('button', 'mini', '← geri');
      back.addEventListener('click', () => { viewId = null; renderWyrms(body); });
      wrap.appendChild(back);
      const desk = el('div', 'wy-desk');
      desk.innerHTML = '<div class="wy-deskbar">' + (s.ally ? 'ITTIFAK' : 'HEDEF') + ' · ' + (s.backdoor ? 'BACKDOOR' : 'OTURUM') + '</div>';
      rv.files.forEach(f => {
        const row = el('div', 'wy-file', '<span>' + f.name + (s.stolen.includes(f.id) ? ' ✔' : '') + '</span>');
        const catB = el('button', 'mini', 'CAT');
        catB.addEventListener('click', () => toast((catFile(rv, f.name) || '').slice(0, 100)));
        const getB = el('button', 'mini', 'ÇEK');
        getB.addEventListener('click', () => { toast(steal(rv, f.id)); renderWyrms(body); });
        row.append(catB, getB);
        desk.appendChild(row);
      });
      wrap.appendChild(desk);
      const acts = el('div', 'wy-btns');
      acts.innerHTML = '<button id="wvAlly">ALLY</button><button id="wvBd">BACKDOOR</button><button id="wvCmd">TERMİNAL</button>';
      wrap.appendChild(acts);
      acts.querySelector('#wvAlly').addEventListener('click', () => { toast(ally(rv)); renderWyrms(body); });
      acts.querySelector('#wvBd').addEventListener('click', () => { toast(backdoor(rv)); renderWyrms(body); });
      acts.querySelector('#wvCmd').addEventListener('click', () => { closeApp('wyrms'); openApp('terminal'); if (window.WYRM_GUIDE) WYRM_GUIDE.prefill('wyrm cat ' + rv.ip + ' '); });
      body.appendChild(wrap);
      return;
    }
    wrap.innerHTML = '<div class="wy-head"><b>RAKİP WYRM\\'LER</b><span class="muted">' + tr('wyrm.note') + '</span></div>' +""")
    # kart başlığına tıklayınca detay
    s = s.replace("""      wrap.appendChild(card);
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {""",
"""      const top = card.querySelector('.wy-top');
      if (top) top.addEventListener('click', () => { viewId = r.id; renderWyrms(body); });
      wrap.appendChild(card);
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {""")
    # komut: desktop
    s = s.replace("""    if (sub === 'news') {""",
"""    if (sub === 'desktop') {
      viewId = r.id; save(); openApp('wyrms');
      if (ctx && ctx.print) ctx.print('[+] masaüstü açıldı: ' + r.host, 'ok');
      return;
    }
    if (sub === 'news') {""")
    s = s.replace("""    ctx.print('wyrm scan|hack|steal|backdoor|connect|ally|ls|cat <ip> [dosya]', 'dim');""",
"""    ctx.print('wyrm scan|hack|steal|backdoor|connect|ally|ls|cat|desktop <ip> [dosya]', 'dim');""")
io.open(p, "w", encoding="utf-8").write(s)

# CSS detail
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".wy-desk" not in s:
    s += """

/* uzak WYRM masaüstü */
.wy-desk{margin-top:6px;border:1px solid #14231b;background:#04080a;padding:8px}
.wy-deskbar{font-size:8.5px;letter-spacing:.14em;color:var(--amber);border-bottom:1px solid #12201a;padding-bottom:4px;margin-bottom:5px}
"""
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
