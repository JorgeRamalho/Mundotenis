#!/usr/bin/env python3
"""Fix double-encoded UTF-8 in pages/*.html and apply Phase 0 polish."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = ["catalogo.html", "sobre.html", "cadastro.html"]
CSS_VERSION = "8"


def fix_mojibake(text: str) -> str:
    text = text.lstrip("\ufeff")
    for _ in range(3):
        try:
            nxt = text.encode("latin-1").decode("utf-8")
        except UnicodeError:
            break
        if nxt == text:
            break
        text = nxt
    return text


def polish(text: str) -> str:
    text = re.sub(r"styles\.css\?v=\d+", f"styles.css?v={CSS_VERSION}", text)
    text = text.replace(
        'logo-mark.png" type="image/png"',
        'logo-mark.svg" type="image/svg+xml"',
    )
    text = text.replace(
        'src="../assets/logo/logo-mark.png"',
        'src="../assets/logo/logo-mark.svg"',
    )

    # Catalog filters: text-only labels (no emoji)
    text = re.sub(
        r'(data-filter="nacional">)\s*[^<]*Nacional',
        r"\1Nacional",
        text,
    )
    text = re.sub(
        r'(data-filter="importado">)\s*[^<]*Importado',
        r"\1Importado",
        text,
    )
    text = re.sub(
        r'(data-filter="running">)\s*[^<]*Running',
        r"\1Running",
        text,
    )
    text = re.sub(
        r'(data-filter="street">)\s*[^<]*Street',
        r"\1Street",
        text,
    )
    text = re.sub(
        r'(data-filter="lifestyle">)\s*[^<]*Lifestyle',
        r"\1Lifestyle",
        text,
    )

    # Cadastro: replace emoji decorations with brand-neutral markers
    text = re.sub(
        r'<div class="form-success__icon"[^>]*>.*?</div>',
        '<div class="form-success__icon" aria-hidden="true">OK</div>',
        text,
        flags=re.S,
    )
    text = re.sub(
        r'<span class="badge badge--lime">[^<]*</span>',
        '<span class="badge badge--lime">Premio surpresa</span>',
        text,
    )
    # Fix badge text with proper accent after mojibake fix path
    text = text.replace(
        '<span class="badge badge--lime">Premio surpresa</span>',
        '<span class="badge badge--lime">Prêmio surpresa</span>',
    )
    text = re.sub(
        r'(<span class="prize-item__icon"[^>]*>).*?(</span>)',
        r"\1·\2",
        text,
        flags=re.S,
    )

    text = text.replace("\r\n", "\n").replace("\r", "\n")
    if not text.endswith("\n"):
        text += "\n"
    return text


def still_broken(text: str) -> bool:
    return bool(re.search(r"Ã.|â.|ðŸ|ï¸|Â·", text))


def main() -> None:
    for name in PAGES:
        path = ROOT / "pages" / name
        original = path.read_text(encoding="utf-8")
        fixed = polish(fix_mojibake(original))
        path.write_text(fixed, encoding="utf-8", newline="\n")

        title = re.search(r"<title>(.*?)</title>", fixed)
        brand = re.search(r'brand__name">(.*?)<', fixed)
        print(
            f"{name}: broken={still_broken(fixed)} "
            f"title={title.group(1) if title else None!r} "
            f"brand={brand.group(1) if brand else None!r}"
        )


if __name__ == "__main__":
    main()
