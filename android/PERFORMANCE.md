# DYSTOPIA Android performance policy

## Known baseline from `DYSTOPIA_ASSET_MANIFEST.txt`

| Measure | Existing mirror | Consequence |
|---|---:|---|
| On-disk web payload | 126.22 MiB | Large base payload; measure final APK/AAB before deciding on asset packs. |
| Images | 144 | Texture memory, not just download size, is the main risk. |
| Theoretical full-res RGBA8 image residency | 1,047.8 MiB | Never assume all full-resolution images can remain resident on a phone. |
| Gzip light-field data after decompression | 53.7 MiB | Avoid simultaneously retaining both primary and secondary bake data unless measured. |
| Largest image | `iris/iris.webp`, 4096×4096 | Keep this hero texture scoped to the Iris room; evaluate 2048²/1024² variants only after visual testing. |

## First-launch policy

- Default to the existing `low` quality preset on Android. The source engine already chooses its low preset for coarse-pointer devices; the wrapper preserves that safe baseline and persists a user override.
- Keep the source renderer's internal pixel cap and ray/step limits intact. Do not force `high` or `ultra` on first launch.
- Do not enable the optional HDR output, reflections, or high-cost lighting features by default on lower tiers.
- Keep the existing touch controller and audio synthesis; do not add a second joystick or ship unnecessary audio files.
- Preserve original WebP and bake assets for the baseline. Any conversion must be a separate, reversible variant and must pass a visual comparison.

## Hardware gate

The game requires WebGL 2 plus either `EXT_color_buffer_float` or `EXT_color_buffer_half_float`; the current bootstrap throws an explicit error if neither extension exists. The manifest also specifies OpenGL ES 3.0. These are minimum compatibility checks, not proof of acceptable frame rate.

## Profiling gates before raising quality

Measure on physical low-, mid-, and high-tier Android devices:

- cold start and time-to-first-interactive frame;
- steady-state FPS and 1% low over a repeatable 3-minute walk;
- peak PSS / Java heap / native heap and WebView renderer memory;
- GPU frame time, thermal throttling, and battery drain;
- texture upload spikes when entering Pool Hall, Filtration, and Iris;
- photo capture latency and peak memory at the largest supported JPEG size;
- recovery after backgrounding, screen lock, WebGL context loss, and renderer termination.

## Asset conversion decision

ASTC is a native GPU texture format, but the current game is a WebView/WebGL application whose minified renderer consumes WebP assets. ASTC conversion is not a drop-in replacement. Before converting, add and test a KTX2/Basis loader compatible with the renderer or produce a native renderer port. Keep WebP as a fallback for devices without the required ASTC profile. Preserve atlas dimensions/UV regions and normal-map color-space settings.

## Release performance targets (provisional)

- Low tier: stable 30 FPS, no sustained thermal throttling, no renderer crash during a 15-minute room loop.
- Mid tier: 30–45 FPS target with a consistent frame-time profile.
- High tier: 60 FPS target where supported; never sacrifice stability to hit the number.

These are acceptance targets, not measured results. Update this document only with device model, Android version, WebView version, renderer/GPU, test duration, and measured values.
