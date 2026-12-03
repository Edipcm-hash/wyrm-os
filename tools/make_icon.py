from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

out_dir = r"C:\Users\Administrator\Desktop\WYRM-OS\android\app\src\main\res\mipmap-xxxhdpi"
os.makedirs(out_dir, exist_ok=True)

S = 512
img = Image.new("RGBA", (S, S), (5, 7, 10, 255))

# arka plan ışığı
glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([-S * 0.2, -S * 0.3, S * 1.2, S * 0.9], fill=(30, 120, 80, 90))
img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(60)))

d = ImageDraw.Draw(img, "RGBA")

# Guy Fawkes silüeti (basit)
cx, cy = S / 2, S * 0.47
w, h = S * 0.52, S * 0.56
# şapka
d.polygon([(cx - w * 0.62, cy - h * 0.42), (cx + w * 0.62, cy - h * 0.42),
           (cx + w * 0.50, cy - h * 0.30), (cx - w * 0.50, cy - h * 0.30)], fill=(124, 255, 178, 255))
# yüz
d.ellipse([cx - w * 0.44, cy - h * 0.34, cx + w * 0.44, cy + h * 0.26], fill=(124, 255, 178, 255))
# gözler
for s in (-1, 1):
    ex = cx + s * w * 0.17
    d.ellipse([ex - w * 0.10, cy - h * 0.10, ex + w * 0.10, cy + h * 0.04], fill=(5, 12, 8, 255))
    d.ellipse([ex - w * 0.03, cy - h * 0.08, ex + w * 0.03, cy - h * 0.02], fill=(214, 255, 232, 255))
# bıyık / çene
d.polygon([(cx - w * 0.30, cy + h * 0.10), (cx + w * 0.30, cy + h * 0.10),
           (cx, cy + h * 0.30)], fill=(124, 255, 178, 255))
d.rectangle([cx - w * 0.06, cy + h * 0.28, cx + w * 0.06, cy + h * 0.40], fill=(124, 255, 178, 255))

# alt yazı
try:
    font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 62)
except Exception:
    font = ImageFont.load_default()
txt = "WYRM"
bb = d.textbbox((0, 0), txt, font=font)
d.text((S / 2 - (bb[2] - bb[0]) / 2, S * 0.78), txt, font=font, fill=(255, 209, 102, 255))

# yuvarlak maske
mask = Image.new("L", (S, S), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=S // 5, fill=255)
final = Image.new("RGBA", (S, S), (0, 0, 0, 0))
final.paste(img, (0, 0), mask)

final.save(os.path.join(out_dir, "ic_launcher.png"))
print("icon written", os.path.join(out_dir, "ic_launcher.png"))
