from PIL import Image
import io
from collections import deque

src = r"C:\Users\Administrator\Desktop\WYRM-OS\brand\logo2-round-512.png"
out = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\wall-logo.js"

im = Image.open(src).convert("RGBA")
W, H = im.size
px = im.load()
red = [[False] * W for _ in range(H)]
for y in range(H):
    for x in range(W):
        r, g, b, a = px[x, y]
        if a > 60 and r > 55 and r > g * 1.3 and r > b * 1.3:
            red[y][x] = True

seen = [[False] * W for _ in range(H)]
comps = []
for y in range(H):
    for x in range(W):
        if not red[y][x] or seen[y][x]:
            continue
        q = deque([(x, y)])
        seen[y][x] = True
        pts = []
        while q:
            cx, cy = q.popleft()
            pts.append((cx, cy))
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = cx + dx, cy + dy
                if 0 <= nx < W and 0 <= ny < H and red[ny][nx] and not seen[ny][nx]:
                    seen[ny][nx] = True
                    q.append((nx, ny))
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        comps.append({"pts": pts, "x0": min(xs), "x1": max(xs), "y0": min(ys), "y1": max(ys), "n": len(pts)})

# halka geniş; ejderha merkezde ve daha küçük bbox
cands = [c for c in comps if (c["x1"] - c["x0"]) < 470 and c["n"] > 800]
if not cands:
    raise SystemExit("dragon bileşeni yok")
dragon = max(cands, key=lambda c: c["n"])
x0, x1, y0, y1 = dragon["x0"], dragon["x1"], dragon["y0"], dragon["y1"]
pad = 3
box = (max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + 1 + pad), min(H, y1 + 1 + pad))

mask = Image.new("L", (W, H), 0)
mp = mask.load()
for (x, y) in dragon["pts"]:
    r, g, b, a = px[x, y]
    mp[x, y] = min(255, int((r - max(g, b)) * 2.4))
mask = mask.crop(box)
cols = 160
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
while lines and not lines[0].strip():
    lines.pop(0)
while lines and not lines[-1].strip():
    lines.pop()

js = "/* yeni logo — ASCII duvar kağıdı */\nwindow.WALL_LOGO = [\n" + ",\n".join(
    "  " + repr(l).replace("'", '"') for l in lines) + "\n];\n"
io.open(out, "w", encoding="utf-8").write(js)
print("box", box, "cols", cols, "rows", len(lines))
print("\n".join(lines[:3]))
