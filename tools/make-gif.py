"""Makes images/crank-toys.gif, all four toys turning, from the pictures in docs/img. Needs Pillow."""
from PIL import Image
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent; W, H, B = 220, 300, 14
toys = ["jackalope", "santa", "hippogriff", "owl"]
bg = {t: re.search(t + r":\{.*?bg:'(#\w+)'", (R / "tools/toys.mjs").read_text(), re.S)[1] for t in toys}
sheets = {t: Image.open(R / f"docs/img/{t}-turn.webp").convert("RGBA") for t in toys}
frames = []
for i in range(48):
    f = Image.new("RGB", (W * 4, H + 2 * B))
    for k, t in enumerate(toys):
        s = sheets[t]; w, h = s.width / 8, s.height / 6
        c = s.crop((round(i % 8 * w), round(i // 8 * h), round(i % 8 * w + w), round(i // 8 * h + h))).resize((W, H), Image.LANCZOS)
        p = Image.new("RGB", (W, H + 2 * B), bg[t]); p.paste(c, (0, B), c); f.paste(p, (k * W, 0))
    frames.append(f)
strip = Image.new("RGB", (W * 4, (H + 2 * B) * 4)); [strip.paste(frames[i * 12], (0, i * (H + 2 * B))) for i in range(4)]
pal = strip.quantize(128, method=Image.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.NONE) for f in frames]
(R / "images").mkdir(exist_ok=True)
q[0].save(R / "images/crank-toys.gif", save_all=True, append_images=q[1:], duration=70, loop=0, optimize=True)
