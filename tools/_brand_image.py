import io, os, shutil

root = r"C:\Users\Administrator\Desktop\WYRM-OS"
proto = root + r"\prototype"
brand = root + r"\brand\logo2-round-512.png"
os.makedirs(proto + r"\img", exist_ok=True)
shutil.copyfile(root + r"\brand\logo2-round-256.png", proto + r"\img\logo.png")
shutil.copyfile(brand, proto + r"\img\logo-512.png")

# brand.js: start/auth/watermark -> yeni logo görseli
p = proto + r"\js\brand.js"
s = io.open(p, encoding="utf-8").read()
s = s.replace("""      start.innerHTML = '<span class="brand-mark">' + SIG + '</span>';""",
"""      start.innerHTML = '<span class="brand-mark"><img class="brand-img" src="img/logo.png" alt=""></span>';""")
s = s.replace("""      logo.innerHTML = '<span class="brand-mark big">' + SIG + '</span><span class="brand-word">WYRM</span>';""",
"""      logo.innerHTML = '<span class="brand-mark big"><img class="brand-img" src="img/logo.png" alt=""></span><span class="brand-word">WYRM</span>';""")
s = s.replace("""      dragon.innerHTML = '<span class="brand-mark watermark">' + SIG + '</span>';""",
"""      dragon.innerHTML = '<span class="brand-mark watermark"><img class="brand-img" src="img/logo.png" alt=""></span>';""")
io.open(p, "w", encoding="utf-8").write(s)

# CSS: görsel marka
p = proto + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".brand-img" not in s:
    s += """

.brand-img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 0 7px rgba(200,40,40,.45));border-radius:50%}
.brand-mark.watermark .brand-img{opacity:.55;filter:none}
.auth-logo .brand-mark.big{width:52px;height:52px}
"""
io.open(p, "w", encoding="utf-8").write(s)

# Android asset kopyası
assets = root + r"\android\app\src\main\assets"
os.makedirs(assets + r"\img", exist_ok=True)
shutil.copyfile(proto + r"\img\logo.png", assets + r"\img\logo.png")
shutil.copyfile(proto + r"\img\logo-512.png", assets + r"\img\logo-512.png")

# Windows app kopyası
winapp = root + r"\win\app"
os.makedirs(winapp + r"\img", exist_ok=True)
shutil.copyfile(proto + r"\img\logo.png", winapp + r"\img\logo.png")
shutil.copyfile(proto + r"\img\logo-512.png", winapp + r"\img\logo-512.png")
print("assets ok")
