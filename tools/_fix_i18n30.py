import io
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\i18n.js"
s = io.open(p, encoding="utf-8").read()

tr_add = """'srv.nothing': 'talep edilecek coin yok',
    'app.wyrms': "WYRM'ler", 'app.wyrms.s': 'rakip düğümler',
    'app.notes': 'Notlar', 'app.notes.s': 'elle not al',
    'wyrm.note': 'bağlan, hackle, çal, arka kapı bırak',
    'wyrm.unknown': 'bilinmiyor', 'wyrm.scanned': 'tarandı',
    'wyrm.hackedState': 'HACKLENDİ', 'wyrm.backdoored': 'BACKDOOR',
    'wyrm.already': 'zaten hacklendi', 'wyrm.scanFirst': 'önce tara',
    'wyrm.hacked': 'erişim sağlandı', 'wyrm.failed': 'başarısız · risk +12',
    'wyrm.needAccess': 'önce hackle', 'wyrm.stolen': 'zaten çalındı',
    'wyrm.backdoor': 'arka kapı bırakıldı',
    'manual.head': 'MANUEL MOD', 'manual.toggle': 'elle yazma',
    'manual.commands': 'komut ustalığı', 'manual.paste': 'yapıştırma',
    'manual.blocked': 'ENGELLİ', 'manual.allowed': 'serbest',
    'manual.on': 'manuel mod açık', 'manual.off': 'manuel mod kapalı',
    'manual.noPaste': 'manuel mod: yapıştırma kapalı',
    'notes.title': 'NOT DEFTERİ', 'notes.hint': 'ipuçlarını elle yaz',
    'notes.ph': 'IP, parola, fikir…',"""
en_add = """'srv.nothing': 'nothing to claim',
    'app.wyrms': 'WYRMs', 'app.wyrms.s': 'rival nodes',
    'app.notes': 'Notes', 'app.notes.s': 'write by hand',
    'wyrm.note': 'connect, hack, steal, plant a backdoor',
    'wyrm.unknown': 'unknown', 'wyrm.scanned': 'scanned',
    'wyrm.hackedState': 'HACKED', 'wyrm.backdoored': 'BACKDOOR',
    'wyrm.already': 'already hacked', 'wyrm.scanFirst': 'scan first',
    'wyrm.hacked': 'access granted', 'wyrm.failed': 'failed · risk +12',
    'wyrm.needAccess': 'hack it first', 'wyrm.stolen': 'already stolen',
    'wyrm.backdoor': 'backdoor planted',
    'manual.head': 'MANUAL MODE', 'manual.toggle': 'manual typing',
    'manual.commands': 'command mastery', 'manual.paste': 'paste',
    'manual.blocked': 'BLOCKED', 'manual.allowed': 'allowed',
    'manual.on': 'manual mode on', 'manual.off': 'manual mode off',
    'manual.noPaste': 'manual mode: paste disabled',
    'notes.title': 'NOTEBOOK', 'notes.hint': 'write hints by hand',
    'notes.ph': 'IPs, passwords, ideas…',"""

old_tr = "'srv.nothing': 'talep edilecek coin yok',"
old_en = "'srv.nothing': 'nothing to claim',"
if "'app.wyrms'" not in s:
    s = s.replace(old_tr, tr_add, 1)
    s = s.replace(old_en, en_add, 1)
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
