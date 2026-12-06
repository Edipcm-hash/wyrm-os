from PIL import Image
import io, math

src = r"C:\Users\Administrator\Desktop\WYRM-OS\brand\logo2-round-512.png"
out = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wall-logo.js"

im = Image.open(src).convert("RGBA")
W, H = im.size
# daire dışını ve halkayı at, sadece ejderhayı al
cx, cy = W / 2, H / 2
mask = Image.new("L", (W, H), 0)
mp = mask.load()
px = im.load()
xs, ys = [], []
for y in range(H):
    for x in range(W):
        r, g, b, a = px[x, y]
        if a > 40 and math.hypot(x - cx, y - cy) < 238 and r > 55 and r > g * 1.35 and r > b * 1.35:
            mp[x, y] = min(255, int((r - max(g, b)) * 2.2))
            xs.append(x); ys.append(y)
if not xs:
    raise SystemExit("dragon bulunamadi")
x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
pad = 4
box = (max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + pad))
mask = mask.crop(box)
cols = 120
rows = max(30, round(cols * mask.height / mask.width * 0.58))
mask = mask.resize((cols, rows), Image.LANCZOS)
ramp = " .·:-=+*#%@"
lines = []
for y in range(rows):
    row = []
    for x in range(cols):
        v = mask.getpixel((x, y))
        row.append(ramp[min(len(ramp) - 1, v * len(ramp) // 256)])
    lines.append("".join(row).rstrip())
# baş/sondaki boş satırları at
while lines and not lines[0].strip():
    lines.pop(0)
while lines and not lines[-1].strip():
    lines.pop()
js = "/* yeni logo — ASCII duvar kağıdı */\nwindow.WALL_LOGO = [\n" + ",\n".join(
    "  " + repr(l).replace("'", '"') for l in lines) + "\n];\n"
io.open(out, "w", encoding="utf-8").write(js)
print("cols", cols, "rows", len(lines), "bytes", len(js))
print("\n".join(lines[:20]))
