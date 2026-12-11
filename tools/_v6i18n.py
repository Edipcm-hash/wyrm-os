import io, json

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# EN override'ları
p = root + r"\js\i18n.trmap7.js"
s = io.open(p, encoding="utf-8").read()
ov = {
  "OPERASYONLAR": "OPERATIONS", "OLAYLAR": "EVENTS", "tamamlanan": "completed",
  "SONRAKİ OLAY": "NEXT EVENT", "Yeni olay tetiklemek için aşağıdaki düğme.": "Use the button below to trigger a new event.",
  "Ayna Bank": "Mirror Bank", "Harbor Defteri": "Harbor Ledger", "Kule Sızıntısı": "Tower Leak",
  "Kule Leaksı": "Tower Leak", "donelanan": "completed", "BAŞLAT": "START"
}
s += "\nObject.assign(window.TR_EN_MAP, " + json.dumps(ov, ensure_ascii=False, indent=0) + ");\n"
io.open(p, "w", encoding="utf-8").write(s)

# v6ops: tr() ile tam metin
p = root + r"\js\v6ops.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("'<div class=\"v6-head\"><b>OPERASYONLAR</b><span class=\"muted\">tamamlanan ' + Object.keys(s.done).length + '/3</span></div>' +",
              "'<div class=\"v6-head\"><b>' + tr('ops.title') + '</b><span class=\"muted\">' + tr('ops.done') + ' ' + Object.keys(s.done).length + '/9</span></div>' +")
s = s.replace("'<b>' + o.name + '</b> · ' + o.target + '<br><small>' + o.brief + '</small>'",
              "'<b>' + tr(o.name) + '</b> · ' + tr(o.target) + '<br><small>' + tr(o.brief) + '</small>'")
s = s.replace("'<div class=\"v6-head\"><b>' + op.name + '</b><span class=\"muted\">' + op.target + ' · ' + s.phase + '</span></div>' +",
              "'<div class=\"v6-head\"><b>' + tr(op.name) + '</b><span class=\"muted\">' + tr(op.target) + ' · ' + s.phase + '</span></div>' +")
s = s.replace("'<p class=\"v6-brief\">' + op.brief + '</p>'", "'<p class=\"v6-brief\">' + tr(op.brief) + '</p>'")
s = s.replace("(s.intel ? op.intel :", "(s.intel ? tr(op.intel) :")
s = s.replace("'<div class=\"v6-q\"><b>' + op.q + '</b>", "'<div class=\"v6-q\"><b>' + tr(op.q) + '</b>")
io.open(p, "w", encoding="utf-8").write(s)

# v6storylets: başlık/metin tr()
p = root + r"\js\v6storylets.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("'<div class=\"v6-head\"><b>OLAYLAR</b><span class=\"muted\">' + Object.keys(sl().done).length + '/60</span></div>' +",
              "'<div class=\"v6-head\"><b>' + tr('events.title') + '</b><span class=\"muted\">' + Object.keys(sl().done).length + '/60</span></div>' +")
s = s.replace("'<div class=\"v6-note\">Yeni olay tetiklemek için aşağıdaki düğme.</div><button class=\"mini\" id=\"evNext\">SONRAKİ OLAY</button>'",
              "'<div class=\"v6-note\">' + tr('events.hint') + '</div><button class=\"mini\" id=\"evNext\">' + tr('events.next') + '</button>'")
s = s.replace("'<div class=\"v6-head\"><b>' + a.title + '</b><span class=\"muted\">olay</span></div>' +", "'<div class=\"v6-head\"><b>' + tr(a.title) + '</b><span class=\"muted\">' + tr('events.one') + '</span></div>' +")
s = s.replace("'<p class=\"v6-brief\">' + a.text + '</p>'", "'<p class=\"v6-brief\">' + tr(a.text) + '</p>'")
s = s.replace("'<button class=\"mini\" data-ch=\"' + (i + 1) + '\">' + (i + 1) + ') ' + c[0] + '</button>'", "'<button class=\"mini\" data-ch=\"' + (i + 1) + '\">' + (i + 1) + ') ' + tr(c[0]) + '</button>'")
io.open(p, "w", encoding="utf-8").write(s)

# i18n anahtarları
p = root + r"\js\i18n.js"
s = io.open(p, encoding="utf-8").read()
if "'ops.title'" not in s:
    s = s.replace("    'app.ops': 'Operasyonlar', 'app.ops.s': 'istihbarat · plan · kaçış',",
                  "    'app.ops': 'Operasyonlar', 'app.ops.s': 'istihbarat · plan · kaçış',\n    'ops.title': 'OPERASYONLAR', 'ops.done': 'tamamlanan',\n    'events.title': 'OLAYLAR', 'events.hint': 'Yeni olay tetiklemek için aşağıdaki düğme.', 'events.next': 'SONRAKİ OLAY', 'events.one': 'olay',")
    s = s.replace("    'app.ops': 'Operations', 'app.ops.s': 'intel · plan · escape',",
                  "    'app.ops': 'Operations', 'app.ops.s': 'intel · plan · escape',\n    'ops.title': 'OPERATIONS', 'ops.done': 'completed',\n    'events.title': 'EVENTS', 'events.hint': 'Use the button below to trigger a new event.', 'events.next': 'NEXT EVENT', 'events.one': 'event',")
io.open(p, "w", encoding="utf-8").write(s)
print("i18n v6 patched")
