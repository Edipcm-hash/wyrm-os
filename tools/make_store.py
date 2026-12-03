from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, shutil

ROOT = r"C:\Users\Administrator\Desktop\WYRM-OS"
OUT = os.path.join(ROOT, "dist", "store")
os.makedirs(OUT, exist_ok=True)

W, H = 1024, 500
bg = Image.new("RGB", (W, H), (5, 7, 10))
d = ImageDraw.Draw(bg)
for y in range(H):
    t = y / H
    d.line([(0, y), (W, y)], fill=(int(5 + 4 * t), int(7 + 12 * t), int(10 + 8 * t)))

glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([W * 0.55, -H * 0.6, W * 1.25, H * 0.9], fill=(20, 120, 80, 110))
gd.ellipse([-W * 0.2, H * 0.2, W * 0.4, H * 1.2], fill=(10, 70, 50, 90))
bg = Image.alpha_composite(bg.convert("RGBA"), glow.filter(ImageFilter.GaussianBlur(70)))
d = ImageDraw.Draw(bg, "RGBA")

# Fawkes silüeti
cx, cy = W * 0.20, H * 0.48
w, h = 150, 190
d.polygon([(cx - w * 0.62, cy - h * 0.42), (cx + w * 0.62, cy - h * 0.42),
           (cx + w * 0.50, cy - h * 0.30), (cx - w * 0.50, cy - h * 0.30)], fill=(124, 255, 178, 235))
d.ellipse([cx - w * 0.44, cy - h * 0.34, cx + w * 0.44, cy + h * 0.26], fill=(124, 255, 178, 235))
for s in (-1, 1):
    ex = cx + s * w * 0.17
    d.ellipse([ex - w * 0.10, cy - h * 0.10, ex + w * 0.10, cy + h * 0.04], fill=(5, 12, 8, 255))
    d.ellipse([ex - w * 0.03, cy - h * 0.08, ex + w * 0.03, cy - h * 0.02], fill=(220, 255, 236, 255))
d.polygon([(cx - w * 0.30, cy + h * 0.10), (cx + w * 0.30, cy + h * 0.10),
           (cx, cy + h * 0.30)], fill=(124, 255, 178, 235))
d.rectangle([cx - w * 0.06, cy + h * 0.28, cx + w * 0.06, cy + h * 0.40], fill=(124, 255, 178, 235))

# metinler
def font(size, bold=True):
    for name in (["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/consola.ttf"] if bold else ["C:/Windows/Fonts/consola.ttf"]):
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            pass
    return ImageFont.load_default()

f_big = font(86)
f_sub = font(26, False)
f_small = font(17, False)
d.text((W * 0.33, H * 0.26), "WYRM OS", font=f_big, fill=(230, 255, 240, 255))
d.text((W * 0.335, H * 0.53), "çevrimdışı hacker simülasyonu", font=f_sub, fill=(124, 255, 178, 230))
d.text((W * 0.335, H * 0.68), "görevler · terminal · yetenek ağacı · iz sürme", font=f_small, fill=(120, 160, 140, 220))
d.text((W * 0.335, H * 0.80), "tamamen kurgusal · internet izni yok", font=f_small, fill=(255, 209, 102, 210))

bg.convert("RGB").save(os.path.join(OUT, "feature-1024x500.png"), quality=95)

# ikon
icon_src = os.path.join(ROOT, "android", "app", "src", "main", "res", "mipmap-xxxhdpi", "ic_launcher.png")
shutil.copyfile(icon_src, os.path.join(OUT, "icon-512.png"))

# ekran görüntüleri (16:9)
shots = [(ROOT + r"\shots\09-desktop-en.png", "screenshot-1-desktop-en.png"),
         (ROOT + r"\shots\06-terminal.png", "screenshot-2-terminal.png"),
         (ROOT + r"\shots\43-skills.png", "screenshot-3-skills.png"),
         (ROOT + r"\shots\44-gov-portal.png", "screenshot-4-gov.png"),
         (ROOT + r"\shots\47-trace.png", "screenshot-5-trace.png"),
         (ROOT + r"\shots\50-guide.png", "screenshot-6-guide.png")]
for src, dst in shots:
    if os.path.exists(src):
        shutil.copyfile(src, os.path.join(OUT, dst))
        print("shot:", dst)

print("store assets:", os.listdir(OUT))
