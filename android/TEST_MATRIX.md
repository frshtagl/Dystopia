# DYSTOPIA Android device test matrix

A build is not accepted as playable until all required rows pass on physical hardware.

| Tier | Device profile | Preset at first launch | Required outcome |
|---|---|---|---|
| Low | Android 10+, 4–6 GB RAM, GLES 3.0 GPU with required float color-buffer extension | Low | 30 FPS target; no OOM or renderer reset in a 15-minute Pool Hall loop. |
| Mid | Android 12+, 6–8 GB RAM, modern Adreno/Mali GPU | Low, then Balanced manually | Stable 30–45 FPS; all three MVP rooms load; no persistent thermal throttling. |
| High | Android 13+, 8 GB+ RAM, recent flagship GPU | Low, then High manually | 60 FPS target where thermals allow; photo capture and room transitions remain responsive. |

## Functional checklist

- [ ] App installs and launches offline with airplane mode enabled.
- [ ] WebGL2 context initializes; `EXT_color_buffer_float` or `EXT_color_buffer_half_float` is present.
- [ ] Absolute asset paths under `/art`, `/surface`, `/light`, `/iris`, and `/second` resolve through WebViewAssetLoader.
- [ ] Worker `scree.worker-0HoopEZn.js` loads from the app-assets origin.
- [ ] Left-thumb movement and right-thumb camera drag work simultaneously.
- [ ] Pause/resume, flashlight, crouch, bounced light, and quality controls work.
- [ ] Last selected arrival point and quality preset survive force-stop and relaunch.
- [ ] JPEG export appears in `Pictures/DYSTOPIA` and opens in the system photo viewer.
- [ ] Repeated photo exports do not leave pending or partial MediaStore rows.
- [ ] Back button pauses the game; system bars can be revealed and hidden again.
- [ ] App survives background/foreground, screen lock, WebGL context loss, and WebView renderer termination.
- [ ] No untrusted external URL or network request is needed for core play.

## Gameplay field-log test sequence

1. Enter the Pool Hall and capture evidence through the Field Notes card.
2. Use Next Checkpoint to travel to Filter Gallery, Showers, Basin 2, then Iris.
3. Confirm each successful native photo export updates progress once only.
4. Force-stop at Showers, relaunch, and confirm the app resumes at the same station with previous evidence retained.
5. Select an optional arrival point and confirm it does not incorrectly complete a survey checkpoint.

## Capture with every test report

Record device model, Android build, WebView package/version, GPU renderer, RAM, selected quality, room, average FPS, 1% low, peak PSS, temperature before/after, crash logs, and a short screen recording. A test report without these fields is not a comparable benchmark.
