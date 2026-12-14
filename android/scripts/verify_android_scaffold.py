#!/usr/bin/env python3
"""Static checks for the Android wrapper before invoking Gradle."""
from pathlib import Path
import re
import subprocess
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
ANDROID = ROOT / "android"
APP = ANDROID / "app"
WEB = ROOT / "web"


def fail(message: str) -> int:
    print(f"ERROR: {message}")
    return 1


def main() -> int:
    manifest = APP / "src/main/AndroidManifest.xml"
    try:
        tree = ET.parse(manifest)
    except (OSError, ET.ParseError) as exc:
        return fail(f"AndroidManifest.xml is invalid: {exc}")

    app = tree.getroot().find("application")
    if app is None or app.get("{http://schemas.android.com/apk/res/android}hardwareAccelerated") != "true":
        return fail("application must explicitly enable hardware acceleration")

    build_file = (APP / "build.gradle.kts").read_text(encoding="utf-8")
    required_build_tokens = (
        "version = release(37)",
        "minorApiLevel = 0",
        'buildToolsVersion = "36.0.0"',
        "targetSdk = 36",
        "minSdk = 29",
        'assets.srcDir("../../web")',
        'androidx.webkit:webkit:1.18.0',
    )
    missing = [token for token in required_build_tokens if token not in build_file]
    root_build = (ANDROID / "build.gradle.kts").read_text(encoding="utf-8")
    if 'version "9.1.1"' not in root_build or 'version "2.2.10"' not in root_build:
        missing.append("AGP 9.1.1 / Compose compiler plugin 2.2.10")
    if missing:
        return fail("app build configuration is missing: " + ", ".join(missing))

    webview = (APP / "src/main/java/com/dystopia/game/GameWebView.kt").read_text(encoding="utf-8")
    bridge = (APP / "src/main/java/com/dystopia/game/GameMessageBridge.kt").read_text(encoding="utf-8")
    if "WebViewAssetLoader" not in webview or "blockNetworkLoads = true" not in webview:
        return fail("WebView must use local asset loading and block network loads")
    if "setOf(DYSTOPIA_ORIGIN)" not in bridge or "isMainFrame" not in bridge:
        return fail("native message bridge must enforce origin and main-frame restrictions")
    if '"engine-ready" -> mainHandler.post' not in bridge:
        return fail("native shell must wait for the WebGL engine-ready signal")
    activity = (APP / "src/main/java/com/dystopia/game/MainActivity.kt").read_text(encoding="utf-8")
    if 'status != "ready" && status != "fieldlog-ready"' not in activity:
        return fail("native loading overlay must remain hidden after field-log readiness")
    fieldlog_js = (APP / "src/main/assets/native/gameplay-mvp.js").read_text(encoding="utf-8")
    required_fieldlog_controls = (
        '<button class="df-expand" id="df-expand"',
        '<button class="df-collapse" id="df-collapse"',
        '<button class="df-action" id="df-action"',
    )
    missing_fieldlog_controls = [token for token in required_fieldlog_controls if token not in fieldlog_js]
    if missing_fieldlog_controls:
        return fail("Android field log is missing required control IDs: " + ", ".join(missing_fieldlog_controls))
    defined_fieldlog_ids = re.findall(r'\bid="([^"]+)"', fieldlog_js)
    referenced_fieldlog_ids = set(re.findall(r'\bel\("([^"]+)"\)', fieldlog_js))
    missing_referenced_ids = sorted(referenced_fieldlog_ids - set(defined_fieldlog_ids))
    duplicate_fieldlog_ids = sorted(
        item for item in set(defined_fieldlog_ids) if defined_fieldlog_ids.count(item) > 1
    )
    if missing_referenced_ids or duplicate_fieldlog_ids:
        return fail(
            "Android field-log DOM IDs are inconsistent: "
            f"missing={missing_referenced_ids}, duplicates={duplicate_fieldlog_ids}"
        )
    if 'current === "freplay"' in fieldlog_js:
        return fail("Android field log uses invalid checkpoint key 'freplay'; expected 'freeplay'")

    html_bootstrap = (WEB / "index.html").read_text(encoding="utf-8")
    if 'type: "engine-ready"' not in html_bootstrap or "[DYSTOPIA_RUNTIME_ERROR]" not in html_bootstrap or "[DYSTOPIA_ENGINE_READY]" not in html_bootstrap:
        return fail("web bootstrap must report engine readiness and JavaScript error locations")

    required_sources = (
        APP / "src/main/java/com/dystopia/game/GameSaveStore.kt",
        APP / "src/main/java/com/dystopia/game/NativePhotoStore.kt",
        APP / "src/main/assets/native/mobile-controls.js",
        APP / "src/main/assets/native/gameplay-mvp.js",
        ANDROID / "scripts/verify_apk_assets.py",
    )
    absent = [str(path.relative_to(ROOT)) for path in required_sources if not path.is_file()]
    if absent:
        return fail("required Android source files are missing: " + ", ".join(absent))

    # The shell must not request broad legacy/shared storage access.
    permissions = [
        node.get("{http://schemas.android.com/apk/res/android}name", "")
        for node in tree.getroot().findall("uses-permission")
    ]
    forbidden = {"android.permission.READ_EXTERNAL_STORAGE", "android.permission.WRITE_EXTERNAL_STORAGE"}
    if forbidden.intersection(permissions):
        return fail("broad legacy storage permission found in AndroidManifest.xml")

    js_files = [
        APP / "src/main/assets/native/mobile-controls.js",
        APP / "src/main/assets/native/gameplay-mvp.js",
        WEB / "assets/index-android-bridge.js",
        WEB / "assets/index-DTApfuKV.js",
    ]
    try:
        for js in js_files:
            subprocess.run(["node", "--check", str(js)], check=True, capture_output=True, text=True)
    except FileNotFoundError:
        print("NOTE: Node.js not installed; skipped injected JavaScript syntax checks")
    except subprocess.CalledProcessError as exc:
        return fail(f"injected JavaScript syntax check failed: {exc.stderr.strip()}")

    android_bundle = WEB / "assets/index-android-bridge.js"
    if not android_bundle.is_file():
        return fail("Android-only game bridge bundle is missing")
    bundle_text = android_bundle.read_text(encoding="utf-8")
    if "DystopiaAndroidGame" not in bundle_text:
        return fail("Android-only game bridge does not expose the guarded Android API")
    lighting_fragments = ('".bin.gz"+e', '".bin"+e', "r[0]===31&&r[1]===139")
    if any(fragment not in bundle_text for fragment in lighting_fragments):
        return fail("Android lighting loader must support both gzip and raw .bin asset names")

    runtime_guard_fragments = (
        'typeof matchMedia==="function"',
        'typeof k?.addEventListener==="function"',
        'typeof w?.addEventListener==="function"',
        'Required game canvas #world is missing',
    )
    if any(fragment not in bundle_text for fragment in runtime_guard_fragments):
        return fail("Android game bundle is missing WebView-safe startup guards")

    workflow = ROOT / ".github/workflows/android-ci.yml"
    if not workflow.is_file():
        return fail(".github/workflows/android-ci.yml is missing")
    workflow_text = workflow.read_text(encoding="utf-8")
    if '"platforms;android-37.0"' not in workflow_text or '"build-tools;36.0.0"' not in workflow_text:
        return fail("CI must install Android platform 37, target SDK 36, and Build Tools 36.0.0")

    print("Android scaffold OK: compile SDK 37 / target SDK 36, local WebView assets, restricted bridge, save/photo layer, and JS syntax.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
