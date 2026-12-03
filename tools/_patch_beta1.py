import io

# ---------- A: hideout baskını ----------
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\expansion.js"
s = io.open(p, encoding="utf-8").read()

if "hideoutAttack" not in s:
    s = s.replace("""  /* ---- tikler ---- */""",
"""  /* hideout asenkron baskını */
  function hideoutAttack() {
    if (S.defense && S.defense.active) return false;
    toast('◈ HIDEOUT BASKINI — defense scan → patch');
    if (window.WYRM_DEFENSE) WYRM_DEFENSE.start(35, true);
    return true;
  }
  setInterval(() => {
    if (typeof SHOT !== 'undefined' && SHOT) return;
    const d = document.getElementById('desktop');
    if (!d || d.classList.contains('hidden')) return;
    const sec = (S.hideout && S.hideout.security) || 0;
    if (Math.random() < 0.18 - sec * 0.03) hideoutAttack();
  }, 150000);

  /* ---- tikler ---- */""")
    s = s.replace("""        ['security', 'baskın riski −', 2000],""",
"""        ['security', 'baskın riski −%3', 2000],""")
    s = s.replace("""  window.WYRM_EMP = { ex, hop, order, pickup, phish, rankIdx, upgradeSlots, toolUp, hideoutUp, TARGETS, TEMPLATES };""",
"""  window.WYRM_EMP = { ex, hop, order, pickup, phish, rankIdx, upgradeSlots, toolUp, hideoutUp, hideoutAttack, TARGETS, TEMPLATES };""")
io.open(p, "w", encoding="utf-8").write(s)

# defense fail: hideout security düşsün
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\defense.js"
s = io.open(p, encoding="utf-8").read()
if "hideout" not in s:
    s = s.replace("""    if (S.sys) S.sys.security = Math.max(0, (S.sys.security || 60) - 10);""",
"""    if (S.sys) S.sys.security = Math.max(0, (S.sys.security || 60) - 10);
    if (S.hideout && S.hideout.security > 0) S.hideout.security--;""")
io.open(p, "w", encoding="utf-8").write(s)

# ---------- B: rakip vs rakip ----------
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wyrms.js"
s = io.open(p, encoding="utf-8").read()
if "rivalNews" not in s:
    s = s.replace("""  /* karşı saldırı */""",
"""  /* rakip WYRM'ler birbirine saldırır */
  function rivalFight() {
    const a = RIVALS[Math.floor(Math.random() * RIVALS.length)];
    let b = a;
    while (b === a) b = RIVALS[Math.floor(Math.random() * RIVALS.length)];
    const loser = Math.random() < 0.5 ? a : b;
    const winner = loser === a ? b : a;
    loser.wallet = Math.max(0, Math.floor(loser.wallet * 0.7));
    const st = state(loser.id);
    st.hacked = false; st.backdoor = false; st.scanned = false;
    st.relation -= 1;
    S.rivalNews = S.rivalNews || [];
    S.rivalNews.unshift(winner.name + ' → ' + loser.name + ' düğümünü düşürdü');
    S.rivalNews = S.rivalNews.slice(0, 8);
    save();
    toast('◈ ' + winner.name + ', ' + loser.name + ' düğümünü düşürdü (fırsat)');
    return winner.name + '>' + loser.name;
  }
  setInterval(() => { if (typeof SHOT !== 'undefined' && SHOT) return; rivalFight(); }, 240000);

  /* karşı saldırı */""")
    s = s.replace("""    wrap.innerHTML = '<div class="wy-head"><b>RAKİP WYRM\\'LER</b><span class="muted">' + tr('wyrm.note') + '</span></div>';""",
"""    wrap.innerHTML = '<div class="wy-head"><b>RAKİP WYRM\\'LER</b><span class="muted">' + tr('wyrm.note') + '</span></div>' +
      ((S.rivalNews && S.rivalNews.length) ? '<div class="wy-news">' + S.rivalNews[0] + '</div>' : '');""")
    s = s.replace("""    if (sub === 'ls') {""",
"""    if (sub === 'news') {
      ctx.print('WYRM HABERLERİ');
      (S.rivalNews || []).forEach(n => ctx.print('  · ' + n));
      return;
    }
    if (sub === 'ls') {""")
    s = s.replace("""  window.WYRM_RIVALS = { RIVALS, state, hack, steal, backdoor, escapeHtml };""",
"""  window.WYRM_RIVALS = { RIVALS, state, hack, steal, backdoor, escapeHtml, rivalFight };""")
io.open(p, "w", encoding="utf-8").write(s)

# CSS ticker
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".wy-news" not in s:
    s += """

.wy-news{font-size:9px;color:var(--amber);border-left:2px solid #4a3a1d;padding:3px 8px;background:#0c0a06}
"""
io.open(p, "w", encoding="utf-8").write(s)

# i18n? news command Turkish; fine.
# sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 204", "versionCode 300").replace("versionName '3.0.0-alpha5'", "versionName '3.0.0-beta1'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
