import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\economy.js"
s = io.open(p, encoding="utf-8").read()

s = s.replace("""  const RENT = 120, ISP = 60, POWER = 40;
  const TOTAL = RENT + ISP + POWER;""",
"""  const RENT = 120, ISP = 60, POWER = 40;
  function total() {
    const h = S.hideout || {};
    const upg = (h.rack || 0) + (h.cooling || 0) + (h.security || 0) + (h.desk || 0);
    const crew = (S.crew || []).length;
    return RENT + ISP + POWER + upg * 40 + crew * 60;
  }""")

s = s.replace("""    if ((S.money || 0) >= TOTAL) {""", """    if ((S.money || 0) >= total()) {""")
s = s.replace("""      S.money -= TOTAL; e.paidDays++;
      if (!silent) { toast('günlük gider: ₿' + TOTAL + ' (kira+ISP+elektrik)'); }""",
"""      S.money -= total(); e.paidDays++;
      if (!silent) { toast('günlük gider: ₿' + total() + ' (kira+ISP+elektrik+bakım)'); }""")
s = s.replace("""    return TOTAL;""", """    return total();""")

s = s.replace("""    if (sub === 'charge') { charge(false, true); ctx.print('[+] günlük gider işlendi: ₿' + TOTAL, 'ok'); return; }""",
"""    if (sub === 'charge') { charge(false, true); ctx.print('[+] günlük gider işlendi: ₿' + total(), 'ok'); return; }""")
s = s.replace("""      if ((S.money || 0) < TOTAL) { ctx.print('[!] yetersiz bakiye', 'err'); return; }
      S.money -= TOTAL; e.paidDays++; save(); renderStatus();
      ctx.print('[+] günlük gider ödendi: ₿' + TOTAL, 'ok');""",
"""      if ((S.money || 0) < total()) { ctx.print('[!] yetersiz bakiye', 'err'); return; }
      S.money -= total(); e.paidDays++; save(); renderStatus();
      ctx.print('[+] günlük gider ödendi: ₿' + total(), 'ok');""")
s = s.replace("""    ctx.print('  günlük    : ₿' + TOTAL + ' · ödenen gün: ' + e.paidDays);""",
"""    ctx.print('  günlük    : ₿' + total() + ' · ödenen gün: ' + e.paidDays);""")
io.open(p, "w", encoding="utf-8").write(s)

# sürüm
p = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\build.gradle"
s = io.open(p, encoding="utf-8").read()
s = s.replace("versionCode 310", "versionCode 320").replace("versionName '3.0.0-rc1'", "versionName '3.0.0'")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
