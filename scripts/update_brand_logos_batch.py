from PIL import Image
from pathlib import Path

ASSETS = Path(
    r"C:\Users\jorge\.cursor\projects\j-area-de-trabalho-Fron-End-Projetos-Projeto-Mundotenis\assets"
)
OUT = Path("assets/brands/official")
OUT.mkdir(parents=True, exist_ok=True)

mapping = {
    "mizuno": "c__Users_jorge_AppData_Roaming_Cursor_User_workspaceStorage_ed8e32338ad1a2d7f3efc87c3cccd0a9_images_mizuno-47e33c74-75b9-4d0f-8b6b-5f07885e03c6.png",
    "vans": "c__Users_jorge_AppData_Roaming_Cursor_User_workspaceStorage_ed8e32338ad1a2d7f3efc87c3cccd0a9_images_vans-572a8301-9444-417e-948e-c2f8cf209d27.png",
    "reebok": "c__Users_jorge_AppData_Roaming_Cursor_User_workspaceStorage_ed8e32338ad1a2d7f3efc87c3cccd0a9_images_reebok-c1a7d33c-4fc8-43aa-8891-99993054ece4.png",
    "puma": "c__Users_jorge_AppData_Roaming_Cursor_User_workspaceStorage_ed8e32338ad1a2d7f3efc87c3cccd0a9_images_puma-200dbe79-c8c9-41b2-83e8-60e344d4eb82.png",
    "newbalance": "c__Users_jorge_AppData_Roaming_Cursor_User_workspaceStorage_ed8e32338ad1a2d7f3efc87c3cccd0a9_images_New_Balance-71873f1d-7cad-44e7-ae69-5e8664fd1886.png",
    "underarmour": "c__Users_jorge_AppData_Roaming_Cursor_User_workspaceStorage_ed8e32338ad1a2d7f3efc87c3cccd0a9_images_uuuuuuu-b9c8e679-e2f7-405c-9f4c-c11d90c50ac5.png",
}


def convert(src: Path, dest: Path) -> None:
    img = Image.open(src).convert("RGBA")
    img.save(dest.with_name(dest.stem + "-original.png"))
    px = img.load()
    w, h = img.size
    xs, ys = [], []
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 10 and (r < 240 or g < 240 or b < 240):
                xs.append(x)
                ys.append(y)
    if xs and ys:
        img = img.crop((min(xs), min(ys), max(xs) + 1, max(ys) + 1))

    datas = list(img.getdata())
    new = []
    for r, g, b, a in datas:
        if r > 240 and g > 240 and b > 240:
            new.append((255, 255, 255, 0))
        else:
            intensity = (r + g + b) / 3.0
            alpha = int(min(255, max(0, (255 - intensity) * (a / 255.0))))
            new.append((247, 248, 250, alpha))
    out = Image.new("RGBA", img.size)
    out.putdata(new)
    pad = 8
    canvas = Image.new("RGBA", (out.width + pad * 2, out.height + pad * 2), (0, 0, 0, 0))
    canvas.paste(out, (pad, pad), out)
    canvas.save(dest)
    print(f"updated {dest.name} {canvas.size}")


for name, filename in mapping.items():
    convert(ASSETS / filename, OUT / f"{name}.png")

print("done")
