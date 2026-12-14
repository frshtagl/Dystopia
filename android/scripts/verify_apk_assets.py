#!/usr/bin/env python3
"""Verify the final APK contains the WebView assets in their packaged runtime form."""
from pathlib import Path
import gzip
import re
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[2]
WEB = ROOT / "web"


def fail(message: str) -> int:
    print(f"ERROR: {message}")
    return 1


def main() -> int:
    if len(sys.argv) != 2:
        return fail("usage: verify_apk_assets.py path/to/app-debug.apk")

    apk = Path(sys.argv[1])
    if not apk.is_file():
        return fail(f"APK not found: {apk}")

    source_assets = sorted(WEB.rglob("*.bin.gz"))
    if not source_assets:
        return fail("no .bin.gz source assets were found")

    try:
        with zipfile.ZipFile(apk) as archive:
            bad_member = archive.testzip()
            if bad_member:
                return fail(f"APK ZIP CRC check failed at {bad_member}")
            names = set(archive.namelist())
            missing = []
            transformed = 0

            for source in source_assets:
                relative = source.relative_to(WEB).as_posix()
                packaged_gzip = f"assets/{relative}"
                packaged_raw = f"assets/{relative[:-3]}"

                if packaged_gzip in names:
                    actual = archive.read(packaged_gzip)
                    expected = source.read_bytes()
                elif packaged_raw in names:
                    actual = archive.read(packaged_raw)
                    try:
                        expected = gzip.decompress(source.read_bytes())
                    except OSError as exc:
                        return fail(f"source gzip asset is invalid ({relative}): {exc}")
                    transformed += 1
                else:
                    missing.append(relative)
                    continue

                if actual != expected:
                    return fail(f"packaged lighting payload differs from source: {relative}")

            if missing:
                return fail("APK is missing source lighting payloads: " + ", ".join(missing))

            index_path = "assets/index.html"
            if index_path not in names:
                return fail("APK is missing assets/index.html")
            index = archive.read(index_path).decode("utf-8")
            match = re.search(r'<script[^>]+src=["\']([^"\']+\.js)["\']', index)
            if not match:
                return fail("could not locate the main game JavaScript bundle from assets/index.html")

            bundle_path = "assets/" + match.group(1).removeprefix("./")
            if bundle_path not in names:
                return fail(f"main game JavaScript bundle is missing: {bundle_path}")
            bundle = archive.read(bundle_path).decode("utf-8")
            if 'type: "engine-ready"' not in index or "[DYSTOPIA_RUNTIME_ERROR]" not in index or "[DYSTOPIA_ENGINE_READY]" not in index:
                return fail("APK is missing the startup diagnostics and engine-ready handshake")

            required_fragments = (
                '".bin.gz"+e',
                '".bin"+e',
                'r[0]===31&&r[1]===139',
                'typeof matchMedia==="function"',
                'typeof k?.addEventListener==="function"',
                'typeof w?.addEventListener==="function"',
                'Required game canvas #world is missing',
            )
            absent = [fragment for fragment in required_fragments if fragment not in bundle]
            if absent:
                return fail(
                    "game bundle does not support both original gzip and Android raw asset names; "
                    "missing: " + ", ".join(absent)
                )

            print(
                f"APK asset verification passed: {len(source_assets)} gzip source assets checked, "
                f"{transformed} exposed by Android as raw .bin assets; payload bytes match and "
                "the game loader supports both forms."
            )
            return 0
    except (OSError, zipfile.BadZipFile, UnicodeDecodeError) as exc:
        return fail(f"could not inspect APK: {exc}")


if __name__ == "__main__":
    sys.exit(main())
