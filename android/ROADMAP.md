# DYSTOPIA Android: six-week delivery roadmap

The agreed route is **hybrid**: preserve the existing WebGL world as the 3D viewport and build Android-native services around it. A full Godot/Unity port is deferred because the repository has procedural JavaScript geometry but no exported meshes or source project suitable for a clean native port.

## Architecture boundary

| Layer | Owns | Must not own |
|---|---|---|
| Existing WebGL scene | Rendering, procedural room geometry, camera, collision/movement, synthesized ambience, original lighting and photo render | Android storage, Android permissions, long-term progression, app lifecycle |
| Kotlin/Compose shell | App lifecycle, immersive mode, device capability policy, local save metadata, MediaStore photo persistence, future album and progression UI | Reimplementing the scene or duplicating its joystick/camera controls |
| WebMessage bridge | Small versioned messages from the trusted local app origin: checkpoint, quality, haptic, photo transfer | Arbitrary JavaScript execution, network calls, unrestricted file paths |
| Android asset layer | Offline serving of the original `/web` tree using WebViewAssetLoader | Mutating the original assets during the first integration phase |

## Six-week milestones

### Week 1 — Foundation and preservation

- Keep `main` and the original `web/` tree untouched; create `android/hybrid-foundation`.
- Add the SDK 36 Android app shell, local asset origin, immersive landscape host, and debug CI.
- Preserve the source engine's coarse-pointer joystick/look gestures; add only action buttons.
- Add local checkpoint/quality persistence and native JPEG export.
- Pass static checks and produce the first debug APK in CI.

**Exit gate:** CI debug APK builds; offline app boots to the original intro; no source asset is changed.

### Week 2 — Physical-device baseline

- Test low-, mid-, and high-tier Android devices using `TEST_MATRIX.md`.
- Confirm WebGL2 plus float color-buffer extension support, worker loading, room arrival points, audio unlock, and renderer recovery.
- Capture FPS, 1% low, PSS, GPU renderer, thermal, battery, cold-start and photo-export measurements.
- Lock a safe default quality tier from evidence, not guessed device names.

**Exit gate:** one low-tier and one mid/high-tier device complete a 15-minute run without OOM or renderer crash.

### Week 3 — Three-room gameplay slice

- Scope only Pool Hall, Filtration/Showers, and Bassin des Iris.
- Add three room-specific valve/light puzzles, a simple light-resource loop, photo evidence scoring, and room unlock state.
- Connect room completion and photo evidence to the native save store.
- Add a minimal in-app photo album using saved MediaStore URIs and local metadata.

**Dependency:** obtain the original editable scene source or establish a safe, testable patch point in the minified bundles. Do not pretend these puzzles exist in the current walk-through.

**Exit gate:** all three rooms can be completed in sequence; state survives force-stop and relaunch.

### Week 4 — Performance and asset work

- Profile which textures and bake fields are actually resident during each room.
- Reduce the Iris 4K atlas for low/mid tiers only if visual comparisons pass.
- Prototype KTX2/Basis + ASTC/ETC" fallback behind a feature flag; retain original WebP as fallback.
- Add room-scoped asset release and memory-pressure recovery where the source renderer permits it.
- Re-run the same benchmark path and compare before/after.

**Exit gate:** measurable memory or frame-time improvement with no missing textures, broken atlas UVs, or lighting regressions.

### Week 5 — Product and reliability

- Add accessible control layout, left-handed mode, sensitivity, reduced motion/bob, and calm-mode settings.
- Complete photo album metadata, duplicate treatment, and cleanup of interrupted pending exports.
- Test process death, rotation policy, screen lock, app background/foreground, WebView updates, and low-memory kills.
- Add privacy disclosures for locally stored photos and confirm no network dependency is required for core play.

### Week 6 — Release candidate

- Confirm code/art/light-bake rights and replace any uncleared third-party material.
- Add release signing through GitHub Actions secrets; keep keystore material out of the repository and logs.
- Build a signed AAB, verify package ID/versioning, inspect the bundle, and run Play internal testing.
