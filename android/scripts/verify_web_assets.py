#!/usr/bin/env python3
"""Fail fast if the original web build or its local module references are incomplete."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
WEB = ROOT / "web"
INDEX = WEB / "index.html"
REQUIRED_DIRS = ("art", "assets", "env", "iris", "light", "second", "surface")


RELATIVE_JS_REFERENCE = re.compile(
    r'''(?:\bfrom\s*|\bimport\s*\(\s*|\bnew\s+URL\s*\(\s*)["']([^"']+)["']'''
)
CSS_URL = re.compile(r'''url\(\s*["']?([^"')]+)["']?\s*\)''', re.IGNORECASE)
ABSOLUTE_GAME_ASSET = re.compile(
    r'''["'](/(?:art|surface|env|iris|light|second)/[^"']+\.(?:webp|jpg|jpeg|png|bin|gz|json))["']''',
    re.IGNORECASE,
)


def main() -> int:
    if not INDEX.is_file():
        print("ERROR: web/index.html is missing. Place the original DYSTOPIA web build at /web.")
        return 1

    missing_dirs = [name for name in REQUIRED_DIRS if not (WEB / name).is_dir()]
    if missing_dirs:
        print("ERROR: required web asset directories are missing:", ", ".join(missing_dirs))
        return 1

    missing: set[str] = set()

    html = INDEX.read_text(encoding="utf-8")
    html_refs = re.findall(r'''(?:src|href)=["']([^"']+)["']''', html, re.IGNORECASE)
    for ref in html_refs:
        if ref.startswith(("http://", "https://", "data:", "#")):
            continue
        path = ref.split("?", 1)[0].split("#", 1)[0]
        if path.startswith("/"):
            path = path[1:]
        if path and not (WEB / path).is_file():
            missing.add(ref)

    for js_file in (WEB / "assets").glob("*.js"):
        source = js_file.read_text(encoding="utf-8")
        for ref in RELATIVE_JS_REFERENCE.findall(source):
            if ref.startswith(("http://", "https://", "data:", "blob:", "/")):
                continue
            path = (js_file.parent / ref).resolve()
            if not path.is_file():
                missing.add(f"{js_file.relative_to(WEB)} -> {ref}")
        for ref in ABSOLUTE_GAME_ASSET.findall(source):
            if not (WEB / ref.lstrip("/")).is_file():
                missing.add(ref)

    for css_file in (WEB / "assets").glob("*.css"):
        source = css_file.read_text(encoding="utf-8")
        for ref in CSS_URL.findall(source):
            if ref.startswith(("http://", "https://", "data:", "blob:", "/")):
                if ref.startswith("/") and not (WEB / ref.lstrip("/")).is_file():
                    missing.add(ref)
                continue
            path = (css_file.parent / ref.split("?", 1)[0].split("#", 1)[0]).resolve()
            if not path.is_file():
                missing.add(f"{css_file.relative_to(WEB)} -> {ref}")

    if missing:
        print("ERROR: missing local web asset references:")
        for item in sorted(missing):
            print(" -", item)
        return 1

    total_bytes = sum(p.stat().st_size for p in WEB.rglob("*") if p.is_file())
    count = sum(1 for p in WEB.rglob("*") if p.is_file())
    print(f"Web build OK: {count} files, {total_bytes / (1024 * 1024):.2f} MiB")
    print("Android asset source: android/app/src/main/assets + /web")
    return 0


if __name__ == "__main__":
    sys.exit(main())
