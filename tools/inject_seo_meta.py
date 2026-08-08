#!/usr/bin/env python3
"""Inject shared SEO meta tags into HTML pages."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

PAGES = {
    "index.html": {
        "prefix": "",
        "title": "Mundo Tênis | O mundo aos seus pés",
        "description": "Mundo Tênis — loja de tênis nacionais e importados. O mundo aos seus pés.",
        "og_image": "assets/logo/logo-horizontal.png",
    },
    "pages/catalogo.html": {
        "prefix": "../",
        "title": "Catálogo | Mundo Tênis",
        "description": "Catálogo Mundo Tênis — tênis nacionais e importados.",
        "og_image": "../assets/logo/logo-horizontal.png",
    },
    "pages/sobre.html": {
        "prefix": "../",
        "title": "Sobre | Mundo Tênis",
        "description": "Sobre a Mundo Tênis — identidade, tipografia e experiência.",
        "og_image": "../assets/logo/logo-horizontal.png",
    },
    "pages/cadastro.html": {
        "prefix": "../",
        "title": "Cadastro & Cupom | Mundo Tênis",
        "description": "Cadastre-se no Mundo Tênis e concorra a um prêmio surpresa com cupom.",
        "og_image": "../assets/logo/logo-horizontal.png",
    },
}


def seo_block(cfg: dict) -> str:
    return f"""    <meta name="theme-color" content="#0E0F12" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="{cfg['title']}" />
    <meta property="og:description" content="{cfg['description']}" />
    <meta property="og:image" content="{cfg['og_image']}" />
    <meta name="twitter:card" content="summary_large_image" />
"""


def main() -> None:
    for rel, cfg in PAGES.items():
        path = ROOT / rel
        text = path.read_text(encoding="utf-8")
        # Remove previous injected SEO if re-running
        text = re.sub(
            r"\n    <meta name=\"theme-color\"[\s\S]*?<meta name=\"twitter:card\"[^>]*>\n",
            "\n",
            text,
            count=1,
        )
        # Insert after favicon link
        text = re.sub(
            r"(<link rel=\"icon\"[^>]*>\n)",
            r"\1" + seo_block(cfg),
            text,
            count=1,
        )
        path.write_text(text, encoding="utf-8", newline="\n")
        print(f"SEO updated: {rel}")


if __name__ == "__main__":
    main()
