import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\v4.js"
s = io.open(p, encoding="utf-8").read()
if "EXT.mod" not in s:
    s = s.replace("""  EXT.endings = ctx => {""",
"""  EXT.deadman = ctx => {
    S.player.deadman = ctx.a0 !== 'off';
    save();
    ctx.print('[+] ölü adam anahtarı: ' + (S.player.deadman ? 'AÇIK (yakalanırsan kanıt yayınlanır)' : 'kapalı'), 'ok');
  };

  EXT.mod = ctx => {
    if (ctx.a0 === 'import') {
      const raw = ctx.args.slice(1).join(' ');
      let pack;
      try { pack = JSON.parse(raw); } catch (e) { ctx.print('[!] geçersiz JSON', 'err'); return; }
      if (!pack || !pack.name) { ctx.print('[!] pack.name gerekli', 'err'); return; }
      S.mods = S.mods || [];
      S.mods.push({ name: pack.name, sites: (pack.sites || []).length });
      (pack.sites || []).forEach(sc => {
        if (!sc.key || !sc.title || !sc.html) return;
        if (typeof SITES !== 'undefined') SITES[sc.key] = { title: sc.title, html: sc.html };
      });
      save();
      ctx.print('[+] mod yüklendi: ' + pack.name + ' · ' + (pack.sites || []).length + ' site', 'ok');
      return;
    }
    ctx.print('MODLAR: ' + ((S.mods || []).map(m => m.name + '(' + m.sites + ')').join(', ') || 'yok'));
    ctx.print('  mod import {"name":"x","sites":[{"key":"mod.local","title":"X","html":"<h1>X</h1>"}]}', 'dim');
  };

  EXT.endings = ctx => {""")
io.open(p, "w", encoding="utf-8").write(s)

# risk: deadman
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\risk.js"
s = io.open(p, encoding="utf-8").read()
if "deadman" not in s:
    s = s.replace("""      setTimeout(() => toast('◈ POLİS BASKINI""",
"""      if (S.player && S.player.deadman) {
        S.rep = Math.max(0, (S.rep || 0) - 300);
        S.heat = Math.min(100, (S.heat || 0) + 30);
        setTimeout(() => toast('◈ ÖLÜ ADAM ANAHTARI: kanıtlar yayınlandı · rep −300'), 1800);
      }
      setTimeout(() => toast('◈ POLİS BASKINI""")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
