import io

root = r"C:\Users\Administrator\Desktop\WYRM-OS"

# auth düzeltmeleri
p = root + r"\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
s = s.replace(".auth{position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;",
              ".auth{position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;height:100%;padding:14px;box-sizing:border-box;")
add = """.field{display:block;margin-bottom:16px}
.field span{display:block;margin-bottom:5px}
.field input{width:100%;outline:none;font-family:var(--mono)}
"""
s = s.replace(".auth-msg{min-height:16px", add + ".auth-msg{min-height:16px")
io.open(p, "w", encoding="utf-8").write(s)

# duvar: kanat uçlarını koru, daha yüksek çözünürlük
p = root + r"\tools\make_wall_logo.py"
s = io.open(p, encoding="utf-8").read()
s = s.replace("math.hypot(x - cx, y - cy) < 238", "math.hypot(x - cx, y - cy) < 243")
s = s.replace("cols = 120", "cols = 160")
s = s.replace("pad = 4", "pad = 6")
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
