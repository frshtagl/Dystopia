# DYSTOPIA Android hybrid shell

This is the first Android implementation layer for the existing DYSTOPIA WebGL vertical slice. It packages the original `web/` directory as Android assets and leaves every original web file untouched.

## What is implemented in this foundation

- Kotlin + Jetpack Compose Android launcher, immersive landscape mode, and a hardware-accelerated WebView.
- `WebViewAssetLoader` serves the game from `https://appassets.androidplatform.net/`; this preserves the original absolute `/art`, `/surface`, `/light`, `/iris`, and `/second` paths and gives WebGL a secure origin.
- Offline-only WebView configuration: network loads, file access, content access, cleartext traffic, and untrusted navigation are blocked.
- Origin-restricted AndroidX `WebMessageListener` bridge. Only the local app-assets origin and main frame can send native messages.
- Existing game touch input is preserved: the source engine already implements a left-thumb virtual stick and right-thumb look drag on coarse-pointer devices. The Android overlay adds pause, flashlight, hold-to-crouch, bounced-light, and photo actions; it does not replace the movement controller.
- Local save foundation: last selected arrival point and graphics quality are persisted and restored on the next launch. Supported arrival values are the existing web build's `filters`, `basin2`, `splash`, `gallery2`, and `iris`, plus the default pool start.
- Native photo export: the existing HUD-free JPEG is streamed in bounded chunks to `Pictures/DYSTOPIA` through MediaStore. No broad storage permission is requested. A bounded local photo-record index is retained for the future in-app album screen.
- WebView renderer termination is handled by disposing and recreating the WebView host.
- GitHub Actions builds a debug APK against Android SDK 36 and uploads it as a workflow artifact.

## Build locally

Requirements: JDK 17, Android SDK platform 36, Build Tools 36.0.0, and Gradle 8.13. The repository intentionally uses the CI-provisioned Gradle distribution rather than committing an unverified wrapper JAR.

From the repository root:

```bash
python3 android/scripts/verify_android_scaffold.py
python3 android/scripts/verify_web_assets.py
gradle --no-daemon -p android :app:assembleDebug
```

The workflow installs the Android 36 SDK packages and runs the same verification before building.

APK output:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## Launch scope

The source manifest recommends this three-room vertical slice:

1. **Pool Hall** — default arrival (no `start` query); learn movement, flashlight, and photography. `basin2` remains an optional existing arrival point, not a separate MVP chapter.
2. **Filtration / Showers** — `filters`; first repair-and-water progression chapter.
3. **Bassin des Iris** — `iris`; visual climax and signature photo.

The Galerie Vitrée and the `second/` teaching/garden area remain post-launch candidates. The current native shell does not yet implement the proposed valve puzzles, battery economy, photo scoring, or room-unlock rules; those require a separately verified gameplay integration layer rather than pretending that the existing walk-through already contains them.

## Source constraint and rights gate

The repository contains the playable, minified web build and an asset manifest, but not the original editable JavaScript project or its package/build manifest. The room geometry is generated at runtime; there are no exported GLB/FBX meshes or audio files. Therefore this foundation does not rewrite hashed runtime bundles.

The asset manifest also identifies the mirror as a capture of a publicly reachable experience and says to treat its art as reference until rights are confirmed. Keep this build private/test-only until the code, textures, light bakes, and cover art are confirmed as owned or licensed for distribution.

## Texture pipeline status

No textures are converted in this foundation. Original WebP files and light bakes remain byte-for-byte unchanged. Do not simply rename WebP files to `.astc`: the current WebView runtime loads WebP through its existing JavaScript texture path. ASTC/KTX2 requires a compatible Basis/KTX2 loader and renderer integration, which cannot be safely added by changing filenames or the native wrapper alone.

The correct order is: baseline APK → physical-device profiling → identify dominant texture/bake memory → add a measured KTX2/Basis path or room-specific downscaled variants → verify visual parity and memory again.

## Current verification status

- JavaScript syntax check for the injected mobile-controls layer: passed.
- Android manifest XML parse: included in the local validation script.
- Asset verifier: checks the repository's actual `web/` tree when run in the repository.
- Full Gradle build and physical-device WebGL2 test: **not yet run** in this environment because the Android SDK/Gradle toolchain and the complete repository asset tree are not mounted here.

Do not treat this starter as a release APK until GitHub Actions succeeds and a physical Android device passes the test matrix in `TEST_MATRIX.mdd`.

## Version baseline

- Android Gradle Plugin 8.13.2
- Gradle 8.13
- Kotlin / Compose compiler plugin 2.3.21
- Compile SDK / Target SDK 36
- Minimum SDK 29 (Android 10; required for the MediaStore pending-write path used here)
- AndroidX Compose BOM 2026.12.00
- AndroidX Activity Compose 1.13.0
- AndroidX Core KTX 1.19.1
- AndroidX WebKit 1.18.0
