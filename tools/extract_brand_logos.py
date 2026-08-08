from PIL import Image
from pathlib import Path

src = Path("assets/brands/referencia-marcas.png")
img = Image.open(src).convert("RGBA")
w, h = img.size
px = img.load()


def is_content(x, y, thresh=245):
    r, g, b, a = px[x, y]
    return a > 10 and (r < thresh or g < thresh or b < thresh)


ys = [y for y in range(h) for x in range(0, w, max(1, w // 200)) if is_content(x, y)]
xs = [x for x in range(w) for y in range(0, h, max(1, h // 200)) if is_content(x, y)]
left, right = min(xs), max(xs)
top, bottom = min(ys), max(ys)
cropped = img.crop((left, top, right + 1, bottom + 1))
cw, ch = cropped.size

cols, rows = 5, 2
cell_w, cell_h = cw / cols, ch / rows
# inset to avoid bleeding into neighbor logos
inset_x = cell_w * 0.08
inset_y = cell_h * 0.08

names = [
    "nike",
    "adidas",
    "asics",
    "fila",
    "mizuno",
    "vans",
    "reebok",
    "puma",
    "newbalance",
    "underarmour",
]
out_dir = Path("assets/brands/official")
out_dir.mkdir(parents=True, exist_ok=True)

for i, name in enumerate(names):
    r = i // cols
    c = i % cols
    x0 = int(c * cell_w + inset_x)
    y0 = int(r * cell_h + inset_y)
    x1 = int((c + 1) * cell_w - inset_x)
    y1 = int((r + 1) * cell_h - inset_y)
    cell = cropped.crop((x0, y0, x1, y1)).convert("RGBA")

    cp = cell.load()
    cw2, ch2 = cell.size
    ys2, xs2 = [], []
    for y in range(ch2):
        for x in range(cw2):
            p = cp[x, y]
            if p[3] > 10 and (p[0] < 245 or p[1] < 245 or p[2] < 245):
                ys2.append(y)
                xs2.append(x)
    if xs2 and ys2:
        pad_trim = 2
        cell = cell.crop(
            (
                max(0, min(xs2) - pad_trim),
                max(0, min(ys2) - pad_trim),
                min(cw2, max(xs2) + 1 + pad_trim),
                min(ch2, max(ys2) + 1 + pad_trim),
            )
        )

    datas = list(cell.getdata())
    new = []
    for r_, g_, b_, a_ in datas:
        if r_ > 240 and g_ > 240 and b_ > 240:
            new.append((255, 255, 255, 0))
        else:
            intensity = (r_ + g_ + b_) / 3.0
            alpha = int(min(255, max(0, (255 - intensity) * (a_ / 255.0))))
            new.append((247, 248, 250, alpha))
    out = Image.new("RGBA", cell.size)
    out.putdata(new)

    pad = 10
    canvas = Image.new("RGBA", (out.width + pad * 2, out.height + pad * 2), (0, 0, 0, 0))
    canvas.paste(out, (pad, pad), out)
    path = out_dir / f"{name}.png"
    canvas.save(path)
    print("saved", path, canvas.size)

print("done")
