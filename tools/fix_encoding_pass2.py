#!/usr/bin/env python3
"""Second-pass cleanup for leftover mojibake fragments in pages/*.html."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = ["catalogo.html", "sobre.html", "cadastro.html"]

# Common UTF-8 → Latin-1 leftovers still present as literal characters
REPLACEMENTS = {
    "\u00c3\u00ad": "í",  # Ã + soft hyphen
    "\u00c3\u00a1": "á",
    "\u00c3\u00a9": "é",
    "\u00c3\u00aa": "ê",
    "\u00c3\u00b3": "ó",
    "\u00c3\u00ba": "ú",
    "\u00c3\u00a3": "ã",
    "\u00c3\u00b5": "õ",
    "\u00c3\u00a7": "ç",
    "\u00c3\u0081": "Á",
    "\u00c3\u0089": "É",
    "\u00c3\u008d": "Í",
    "\u00c3\u0093": "Ó",
    "\u00c3\u009a": "Ú",
    "\u00c3\u0083": "Ã",
    "\u00c3\u0095": "Õ",
    "\u00c3\u0087": "Ç",
    "\u00c3\u00a0": "à",
    "\u00c2\u00b7": "·",
    "\u00c2\u00a0": "\u00a0",
    "Ã¡": "á",
    "Ã©": "é",
    "Ã­": "í",
    "Ã³": "ó",
    "Ãº": "ú",
    "Ã£": "ã",
    "Ãµ": "õ",
    "Ã§": "ç",
    "Ã¢": "â",
    "Ãª": "ê",
    "Ã´": "ô",
    "Ã ": "à",
    "Ã‰": "É",
    "Ã–": "Ö",
    "â€”": "—",
    "â€“": "–",
    "â€œ": "“",
    "â€": "”",
    "â€˜": "‘",
    "â€™": "’",
    "â€¦": "…",
    "Â·": "·",
    "Â ": " ",
}


def still_broken(text: str) -> list[str]:
    hits = []
    if "\u00c3" in text:
        hits.append("U+00C3 present")
    if "\u00c2" in text:
        hits.append("U+00C2 present")
    if "\ufffd" in text:
        hits.append("replacement char")
    # Soft hyphen only suspicious when next to letters oddly — flag leftover Ã patterns
    for m in re.finditer(r".{0,12}\u00ad.{0,12}", text):
        hits.append(f"soft-hyphen context: {m.group(0)!r}")
    return hits


def main() -> None:
    for name in PAGES:
        path = ROOT / "pages" / name
        text = path.read_text(encoding="utf-8")
        for old, new in REPLACEMENTS.items():
            text = text.replace(old, new)
        # Normalize "Início" if any hybrid remains
        text = text.replace("In\u00c3\u00adcio", "Início")
        text = text.replace("in\u00c3\u00adcio", "início")
        text = text.replace("\r\n", "\n").replace("\r", "\n")
        if not text.endswith("\n"):
            text += "\n"
        path.write_text(text, encoding="utf-8", newline="\n")
        issues = still_broken(text)
        title = re.search(r"<title>(.*?)</title>", text)
        print(f"{name}: issues={issues or 'none'} title={title.group(1) if title else None}")


if __name__ == "__main__":
    main()
