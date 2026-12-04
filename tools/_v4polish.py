import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\v4.js"
s = io.open(p, encoding="utf-8").read()

# ayarlar + wiki + mutator + memory + faction etkileri
s = s.replace("""    if (!S.arcs) S.arcs = {};
    ready = true;""",
"""    if (!S.arcs) S.arcs = {};
    if (!S.settings) S.settings = {};
    if (S.settings.fontScale == null) S.settings.fontScale = 1;
    if (S.settings.contrast == null) S.settings.contrast = false;
    S.season.mutator = S.season.mutator || ['normal', 'hype', 'cold', 'police'][S.meta.seed % 4];
    if (!S.npc2) S.npc2 = { memory: {}, relations: {} };
    applyUI();
    try {
      WIKI.push({ id: 'city4', cat: 'Şehir', title: 'Kırmızı Şehir', body: '<h3>Kırmızı Şehir</h3><p>6 bölge, 40 şirket, 120 NPC. <code>city scan &lt;id&gt;</code> → <code>city hack &lt;id&gt;</code>. Her ihlal hisseyi düşürür, haberi çıkar.</p>' });
      WIKI.push({ id: 'dark4', cat: 'Şehir', title: 'Karanlık Ağ', body: '<h3>Karanlık Ağ</h3><p><code>vpn on</code> → <code>onion pazar.onion</code>. Forum, pazar, escrow. VPN kapalıyken onion açılmaz.</p>' });
      WIKI.push({ id: 'base4', cat: 'Şehir', title: 'Üs 2.0', body: '<h3>Üs 2.0</h3><p>6×4 ızgara. <code>base build power 0</code> güç verir; sunucu tüketir. Enerji aşılırsa madencilik durur. <code>base raid</code> savunmayı test eder.</p>' });
      WIKI.push({ id: 'script4', cat: 'Şehir', title: 'WYRM Script', body: '<h3>WYRM Script</h3><p><code>let ip = "10.20.4.11"</code>, <code>scan(ip)</code>, <code>ssh(ip)</code>, <code>exfil("dosya")</code>, <code>log("x")</code>. Script uygulamasından kaydet ve çalıştır.</p>' });
      WIKI.push({ id: 'season4', cat: 'Sezon', title: 'Sezon ve Final', body: '<h3>Sezon</h3><p>8 haftalık döngü, dünya tohumu, mutator. 5 final: publish, deal, clean, faction, savior.</p>' });
    } catch (e) {}
    ready = true;""")

# memory + applyUI + faction helpers
s = s.replace("""  function money(n) { S.money = Math.max(0, (S.money || 0) + n); }""",
"""  function memory(id, text) {
    if (!S.npc2) S.npc2 = { memory: {}, relations: {} };
    S.npc2.memory[id] = S.npc2.memory[id] || [];
    S.npc2.memory[id].unshift('g' + (S.city ? S.city.day : 0) + ' · ' + text);
    S.npc2.memory[id] = S.npc2.memory[id].slice(0, 10);
    S.npc2.relations[id] = (S.npc2.relations[id] || 0) + (text === 'ally' ? 20 : text === 'retaliate' ? -15 : -5);
    save();
  }
  function applyUI() {
    try {
      document.body.style.zoom = String(S.settings.fontScale || 1);
      document.body.classList.toggle('contrast', !!S.settings.contrast);
    } catch (e) {}
  }
  function fac() { return (S.player && S.player.faction) || ''; }
  function money(n) { S.money = Math.max(0, (S.money || 0) + n); }""")

# faction etkileri: hack heat, sell, market
s = s.replace("""    S.heat = Math.min(100, (S.heat || 0) + 8);
    news(c.name + ' ihlal edildi""",
"""    S.heat = Math.min(100, (S.heat || 0) + Math.round(8 * (fac() === 'devlet' ? 0.85 : 1)));
    news(c.name + ' ihlal edildi""")
s = s.replace("""    const gain = c.stock * qty;""",
"""    const gain = Math.round(c.stock * qty * (fac() === 'sirket' ? 1.1 : 1));""")
s = s.replace("""    if ((S.money || 0) < it.price) return { err: 'yetersiz bakiye' };
    money(-it.price);""",
"""    const price = Math.round(it.price * (fac() === 'suç' ? 0.9 : 1));
    if ((S.money || 0) < price) return { err: 'yetersiz bakiye' };
    money(-price);""")

# mutator etkisi tick
s = s.replace("""    S.city.companies.forEach(x => {
      if (x.hacked) x.stock = Math.max(20, Math.round(x.stock * 0.995));
    });""",
"""    const mut = S.season.mutator;
    S.city.companies.forEach(x => {
      if (x.hacked) x.stock = Math.max(20, Math.round(x.stock * 0.995));
      if (mut === 'hype') x.stock = Math.round(x.stock * 1.01);
    });""")

# seasonNew: mutator + ghost rival
s = s.replace("""    S.city = D.buildCity(S.season.seed);
    S.season.score = 0;""",
"""    S.city = D.buildCity(S.season.seed);
    S.season.mutator = ['normal', 'hype', 'cold', 'police'][S.season.seed % 4];
    S.season.score = 0;
    const g = S.season.ghost;
    try {
      const list = window.WYRM_RIVALS && WYRM_RIVALS.RIVALS;
      if (list && g) {
        const old = list.find(r => r.id === 'ghost');
        if (old) list.splice(list.indexOf(old), 1);
        list.push({ id: 'ghost', name: 'ghost-' + g.nick, ip: '10.66.0.99', host: 'ghost-node', sec: 4,
          wallet: Math.max(1500, g.score * 5), faction: 'suç', aggression: 0.6, caution: 0.5,
          files: [{ id: 'ghost-1', name: 'ghost.log', desc: 'eski sen', content: 'nick: ' + g.nick + '\\nskor: ' + g.score }] });
      }
    } catch (e) {}""")

# ui komutu + memory komutu
s = s.replace("""  EXT.arc = ctx => {""",
"""  EXT.ui = ctx => {
    if (ctx.a0 === 'scale') {
      const v = Math.max(0.8, Math.min(1.4, parseFloat(ctx.a1) || 1));
      S.settings.fontScale = v; applyUI(); save();
      ctx.print('[+] yazı ölçeği: ' + v, 'ok'); return;
    }
    if (ctx.a0 === 'contrast') {
      S.settings.contrast = ctx.a1 !== 'off'; applyUI(); save();
      ctx.print('[+] kontrast: ' + (S.settings.contrast ? 'açık' : 'kapalı'), 'ok'); return;
    }
    ctx.print('ui scale <0.8-1.4> · ui contrast on|off', 'dim');
  };

  EXT.arc = ctx => {""")

# dışa aktar
s = s.replace("""    HEIST, ROOM, ZSTAGES
  };""",
"""    HEIST, ROOM, ZSTAGES, memory, applyUI
  };""")
io.open(p, "w", encoding="utf-8").write(s)

# wyrms: memory kayıtları
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wyrms.js"
s = io.open(p, encoding="utf-8").read()
if "WYRM_V4.memory" not in s:
    s = s.replace("""    st.hacked = true; st.relation = 0;""",
"""    st.hacked = true; st.relation = 0;
    try { if (window.WYRM_V4 && WYRM_V4.memory) WYRM_V4.memory(r.id, 'hack'); } catch (e) {}""")
    s = s.replace("""    return { ok: f, pay: pay };""",
"""    try { if (window.WYRM_V4 && WYRM_V4.memory) WYRM_V4.memory(r.id, 'steal ' + f.name); } catch (e) {}
    return { ok: f, pay: pay };""")
    s = s.replace("""    st.ally = true; st.relation = 1;""",
"""    st.ally = true; st.relation = 1;
    try { if (window.WYRM_V4 && WYRM_V4.memory) WYRM_V4.memory(r.id, 'ally'); } catch (e) {}""")
    s = s.replace("""    if (sub === 'news') {""",
"""    if (sub === 'memory') {
      const mem = (S.npc2 && S.npc2.memory && S.npc2.memory[r.id]) || [];
      ctx.print('HAFIZA · ' + r.name + ' · ilişki ' + ((S.npc2 && S.npc2.relations && S.npc2.relations[r.id]) || 0));
      mem.forEach(m => ctx.print('  · ' + m));
      return;
    }
    if (sub === 'news') {""")
    s = s.replace("""  window.WYRM_RIVALS = { RIVALS, state, hack, steal, backdoor, escapeHtml, rivalFight };""",
"""  window.WYRM_RIVALS = { RIVALS, state, hack, steal, backdoor, escapeHtml, rivalFight };""")
io.open(p, "w", encoding="utf-8").write(s)

# i18n? wiki cat 'Şehir' EN map later.
print("ok")
