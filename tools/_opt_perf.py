import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# --- saveSoon ---
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
if "function saveSoon" not in s:
    s = s.replace("function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }",
"""function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
let __saveT = 0;
function saveSoon() {
  const now = Date.now();
  if (now - __saveT < 800) return;
  __saveT = now;
  save();
}
window.addEventListener('pagehide', () => { try { save(); } catch (e) {} });""")
io.open(p, "w", encoding="utf-8").write(s)

# --- yüksek frekanslı tick'lerde saveSoon ---
p = root + r"\js\server.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("""    S.heat = Math.min(100, (S.heat || 0) + 0.15);
    save();""", """    S.heat = Math.min(100, (S.heat || 0) + 0.15);
    if (typeof saveSoon === 'function') saveSoon(); else save();""")
io.open(p, "w", encoding="utf-8").write(s)

p = root + r"\js\expansion.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("""      toast('Wi-Fi maruz kaldı: risk +15 · ağ değiştir');
      save(); renderStatus();""",
"""      toast('Wi-Fi maruz kaldı: risk +15 · ağ değiştir');
      if (typeof saveSoon === 'function') saveSoon(); else save();
      renderStatus();""")
s = s.replace("""      if (passive) { S.money += passive; save(); renderStatus(); }""",
"""      if (passive) { S.money += passive; if (typeof saveSoon === 'function') saveSoon(); else save(); renderStatus(); }""")
io.open(p, "w", encoding="utf-8").write(s)

# --- guide: imza kontrolü + 1500ms ---
p = root + r"\js\guide.js"
s = io.open(p, encoding="utf-8").read()
if "lastSig" not in s:
    s = s.replace("""  function render() {
    if (!document.getElementById('desktop') || document.getElementById('desktop').classList.contains('hidden')) return;
    const p = panel();
    const a = nextAction();""",
"""  let lastSig = '';
  function render() {
    if (!document.getElementById('desktop') || document.getElementById('desktop').classList.contains('hidden')) return;
    const p = panel();
    const a = nextAction();
    const sig = a.text + '|' + a.cmd + '|' + (a.prog ? a.prog.filter(x => x.done).length : 0) + '|' + !!a.mission + '|' + (S.settings && S.settings.manual);
    if (sig === lastSig && p.dataset.ready === '1') return;
    lastSig = sig;
    p.dataset.ready = '1';""")
    s = s.replace("setInterval(render, 800);", "setInterval(render, 1500);")
io.open(p, "w", encoding="utf-8").write(s)

# --- JOBS budama ---
p = root + r"\js\app.js"
s = io.open(p, encoding="utf-8").read()
if "JOBS.splice" not in s:
    s = s.replace("""function tickJobs() {
  let changed = false;""",
"""function tickJobs() {
  let changed = false;
  if (JOBS.length > 80) {
    const done = JOBS.filter(j => j.status !== 'running');
    if (done.length > 40) {
      const drop = done.slice(0, done.length - 40);
      drop.forEach(d => { const i = JOBS.indexOf(d); if (i >= 0) JOBS.splice(i, 1); });
    }
  }""")
io.open(p, "w", encoding="utf-8").write(s)

# --- perf komutu ---
p = root + r"\js\expansion.js"
s = io.open(p, encoding="utf-8").read()
if "EXT.perf" not in s:
    s = s.replace("""  EXT.police = ctx => {""",
"""  EXT.perf = ctx => {
    const nodes = document.querySelectorAll('*').length;
    const heap = performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576 * 10) / 10 : -1;
    ctx.print('PERF · düğüm: ' + nodes + ' · heap: ' + heap + ' MB · iş: ' + JOBS.length + ' · dil: ' + window.LANG);
    let f = 0; const t0 = performance.now();
    const loop = () => { f++; if (performance.now() - t0 < 500) requestAnimationFrame(loop); else ctx.print('  fps ≈ ' + Math.round(f / ((performance.now() - t0) / 1000))); };
    requestAnimationFrame(loop);
  };

  EXT.police = ctx => {""")
io.open(p, "w", encoding="utf-8").write(s)

print("ok")
