import io, re

# endings komutu + ikon kaydırma
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\v4.js"
s = io.open(p, encoding="utf-8").read()
if "EXT.endings" not in s:
    s = s.replace("""  EXT.ui = ctx => {""",
"""  EXT.endings = ctx => {
    const list = [['publish', 'Yayınla'], ['deal', 'Sat'], ['clean', 'Temiz çıkış'], ['faction', 'Fraksiyon'], ['savior', 'Şehri kurtar']];
    ctx.print('FİNALLER · mevcut: ' + (S.ending || 'yok'));
    list.forEach(([k, n]) => ctx.print('  ' + (S.ending === k ? '▶' : '·') + ' ' + k.padEnd(9) + n));
  };

  EXT.ui = ctx => {""")
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".desk-icons" not in s:
    s += "\n\n.desk-icons{overflow-y:auto;overflow-x:hidden}\n"
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
