# DYSTOPIA Android — six-week delivery roadmap

The agreed route is **hybrid**: retain the existing WebGL world as the 3D viewport and add native Android lifecycle, storage, photo export, and progression services around it. A full Godot/Unity port is deferred because the repository contains procedural JavaScript geometry but no exported meshes or editable scene source.

## Week 1 — Foundation and preservation
- Keep `main` and the original `web/` assets untouched.
- Add the target-SDK-36 / compile-SDK-37.0 Kotlin/Compose shell, local WebView asset origin, landscape immersive mode, and debug CI.
- Preserve the source engine's touch movement/look system; add only action controls.
- Add local checkpoint/quality persistence and native JPEG export.
- Pass static checks and produce a CI debug APK.

**Exit gate:** CI builds; the app boots offline to the original game; original assets remain unchanged.

## Week 2 — Physical-device baseline
- Test low-, mid-, and high-tier Android devices.
- Confirm WebGL2 and float color-buffer extension support, worker loading, audio unlock, room arrival points, and renderer recovery.
- Measure cold start, FPS/1% low, PSS, GPU renderer, thermal behavior, battery use, and photo-export latency.
- Choose the default quality preset from measurements.

**Exit gate:** a low-tier and a mid/high-tier device complete a 15-minute run without OOM or renderer crash.

## Week 3 — Three-room gameplay slice
- The first playable photo-evidence field log is implemented across Pool Hall, Filter Gallery, Showers, Basin 2, and Iris checkpoints. CI builds the debug APK, validates target SDK 36 / minimum SDK 29, and verifies all five packaged lighting payloads.
- Extend the sequence with physical valve/light puzzles in Pool Hall, Filtration/Showers, and Bassin des Iris.
- Add room-specific valve/light puzzles, light-resource progression, photo evidence scoring, and room unlock state.
- Connect room completion and photo evidence to native saves and build the in-app photo album.

**Dependency:** obtain the original editable scene source or isolate a safe, versioned patch point in the minified bundles. The photo-evidence sequence is implemented; the physical valve/light interactions remain future work and must not be represented as already implemented.

## Week 4 — Performance and asset work
- Profile actual texture and light-bake residency per room.
- Test Iris atlas downscaling for low/mid tiers only if visual comparisons pass.
- Prototype KTX2/Basis with ASTC/ETC2 fallback behind a feature flag; retain WebP fallback.
- Re-run the same benchmark path and compare memory/frame time.

**Exit gate:** measurable improvement without missing textures, broken atlas UVs, or lighting regressions.

## Week 5 — Product and reliability
- Add accessible control layout, left-handed mode, sensitivity, reduced motion/bob, and calm mode.
- Finish photo album metadata and interrupted-export cleanup.
- Test process death, app background/foreground, screen lock, WebView updates, and low-memory recovery.
- Add privacy disclosures for locally stored photos.

## Week 6 — Release candidate
- Confirm code, art, and light-bake rights.
- Add release signing through GitHub Actions secrets; keep keystore material out of the repository and logs.
- Build and inspect a signed AAB, then run Play internal testing.
- Finalise store listing, rating, privacy policy, screenshots, and crash reporting.

**Release gate:** signed AAB passes Play pre-launch checks and closed internal testing. Do not publish before rights clearance.

## Principal risks
1. Source/art rights are not yet established.
2. WebGL2 float-buffer support varies by device/GPU.
3. Texture and bake memory can exceed mid-tier budgets.
4. The minified bundle is not a substitute for the editable game source.
5. ASTC requires a compatible KTX2/Basis path in the renderer.
6. WebView and GPU-driver fragmentation must be measured on real devices.
7. Photo export must keep bounded transfer sizes and avoid broad storage permissions.
8. The 126.22 MiB source payload requires APK/AAB size measurement before release.
