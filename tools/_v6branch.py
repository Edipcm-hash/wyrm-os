import io
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\v5story.js"
s = io.open(p, encoding="utf-8").read()

branches = """
  const BRANCHES = {
    e05: { q: 'KAIROS’un teklifi: kabul mü, ret mi?', opts: [
      { label: 'Kabul et', flag: 'kairos_deal', money: 2000, rep: -50 },
      { label: 'Reddet', flag: 'kairos_refuse', rep: 80, heat: 5 }
    ] },
    e07: { q: 'RIVET ihanet etti. Affet mi, sürgün mü?', opts: [
      { label: 'Affet', flag: 'forgive', rep: 30 },
      { label: 'Sürgün et', flag: 'exile', rep: 60, heat: 5 }
    ] },
    e10: { q: 'KORO karşında. Ne yapacaksın?', opts: [
      { label: 'Yok et', flag: 'kill', rep: 40, heat: 20 },
      { label: 'Teslim et', flag: 'handover', rep: 100, heat: -10 }
    ] }
  };
"""
if "const BRANCHES" not in s:
    s = s.replace("  const APPROACH = {", branches + "\n  const APPROACH = {")

if "function finish" not in s:
    finish = """
  function finish(e) {
    const s = st();
    addClue(e.clue);
    s.log.unshift(e.title + ' tamamlandı.');
    s.ep = Math.min(EPS.length - 1, s.ep + 1);
    s.intel = false; s.approach = null;
    if (s.ep >= EPS.length) s.phase = 'done';
    save(); renderStatus();
    return { ok: true, next: cur() };
  }

  function doBranch(idx) {
    const s = st(); const e = cur();
    if (!s.pendingBranch || !e || s.pendingBranch !== e.id) return { err: 'bekleyen seçim yok' };
    const br = BRANCHES[e.id];
    const opt = br.opts[parseInt(idx, 10) - 1];
    if (!opt) return { err: '1-' + br.opts.length };
    if (opt.money) money(opt.money);
    if (opt.rep) S.rep = Math.max(0, (S.rep || 0) + opt.rep);
    if (opt.heat) S.heat = Math.max(0, Math.min(100, (S.heat || 0) + opt.heat));
    s.branches = s.branches || {};
    s.branches[e.id] = opt.flag;
    s.pendingBranch = null;
    save();
    return finish(e);
  }
"""
    s = s.replace("  function doAnswer(idx) {", finish + "\n  function doAnswer(idx) {")

# doAnswer sonundaki ilerlemeyi finish'e devret
old = """    if (e.id === 'e10') koro('Bu gece biter.');
    addClue(e.clue);
    s.log.unshift(e.title + ' tamamlandı.');
    s.ep = Math.min(EPS.length - 1, s.ep + 1);
    s.intel = false; s.approach = null;
    if (s.ep >= EPS.length) s.phase = 'done';
    save(); renderStatus();
    return { ok: true, next: cur() };"""
new = """    if (e.id === 'e10') koro('Bu gece biter.');
    const br = BRANCHES[e.id];
    if (br && !(s.branches && s.branches[e.id])) {
      s.pendingBranch = e.id; s.intel = false; s.approach = null;
      save();
      return { ok: true, branch: true, item: e, opts: br.opts };
    }
    return finish(e);"""
if old not in s:
    raise SystemExit("doAnswer tail bulunamadi")
s = s.replace(old, new)

# UI: bekleyen seçim
if "v5-branch" not in s:
    s = s.replace("      '<div class=\"v5-intel\">'", """      (s.pendingBranch ? '<div class="v5-q v5-branch"><b>' + BRANCHES[e.id].q + '</b><div class="v5-opts">' +
        BRANCHES[e.id].opts.map((o, i) => '<button data-br="' + (i + 1) + '">' + (i + 1) + ') ' + o.label + '</button>').join('') + '</div></div>' : '') +
      '<div class="v5-intel">'""")
    s = s.replace("    wrap.querySelectorAll('[data-q]').forEach", """    wrap.querySelectorAll('[data-br]').forEach(b => b.addEventListener('click', () => {
      const r = doBranch(b.dataset.br);
      toast(r.err || ('seçim: ' + r.ok ? 'kaydedildi' : 'kaydedildi'));
      renderStory(body);
    }));
    wrap.querySelectorAll('[data-q]').forEach""")

# komut
s = s.replace("    if (sub === 'answer') {", """    if (sub === 'branch') {
      const r = doBranch(ctx.a1);
      ctx.print(r.err ? '[!] ' + r.err : '[+] seçim kaydedildi', r.err ? 'err' : 'ok');
      return;
    }
    if (sub === 'answer') {""")

# dışa aktar
s = s.replace("window.WYRM_V5 = { EPS, CREW, APPROACH, st, doIntel, doApproach, doAnswer, showOpening, renderStory };",
              "window.WYRM_V5 = { EPS, CREW, APPROACH, BRANCHES, st, doIntel, doApproach, doAnswer, doBranch, showOpening, renderStory };")
io.open(p, "w", encoding="utf-8").write(s)
print("branch ok")
