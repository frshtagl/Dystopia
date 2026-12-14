# DYSTOPIA
### *Piscine des Ormes*

A first-person, atmospheric exploration game set in an abandoned municipal swimming pool at golden hour. You arrive with a bodycam and a flashlight. The water is still running. The light is the only warm thing left.

This repository is the **asset + technology handoff** for an Android adaptation. It contains a fully playable WebGL build of the world and an exhaustive dossier describing every byte, so a human team or an LLM can produce a concrete game plan.

---

## Status

| Item | State |
|---|---|
| Playable web build | ✅ Complete vertical slice |
| Asset manifest / tech dossier | ✅ `DYSTOPIA_ASSET_MANIFEST.txt` (~2,000 lines) |
| Android project | ⬜ Not started — plan first |
| Renamed branding | ✅ `DYSTOPIA` in loader, intro, title, settings |
| 3D meshes exported | ❌ Not included (geometry is procedural in JS) |
| Audio files | ❌ Not included (audio is synthesized at runtime) |

---

## Quick start

The build must be served over HTTP from the **folder root** because the JS requests absolute paths (`/art/...`, `/surface/...`, `/light/...`).

```bash
cd web
python3 -m http.server 8000
# open http://localhost:8000/
```

On a phone, open `http://<your-lan-ip>:8000/` (same Wi-Fi).

**Useful URL parameters**

| Param | Effect |
|---|---|
| `?start=iris` | Arrive at Bassin des Iris |
| `?start=filters` | Filtration room |
| `?start=basin2` | Bassin n° 2 |
| `?start=splash` | Pataugeoire |
| `?start=gallery2` | Galerie vitrée |
| `?qa` | QA/debug affordances |
| `?clean` | Hide UI chrome for clean capture |
| `?auto` | Auto-start without pressing Explore |

**Desktop controls:** WASD walk · mouse look · Shift hurry · C crouch · F flashlight · G bounced light · Esc pause.

**Touch:** drag to look; a coarse-pointer mode is detected automatically.

---

## What the game is

A quiet, non-combat exploration game about light and caretaking.

- **Core loop:** enter a room → read it with the flashlight → find/move a light source → photograph the result → spend the photo to unlock the next space.
- **Acts:** Pool Hall → Filtration & Showers → Galerie Vitrée → Bassin des Iris → optional Teaching/Garden chapter.
- **Mechanics the build already supports:** free-look bodycam, flashlight, bounced light, light shafts, reflections, exposure/lens/sharpness controls, HUD-free JPEG still export, six fast-travel arrival points.
- **Tone:** melancholy, warm, no jumpscares by default. A calm mode is recommended.

---

## Repository map

```
Dystopia/
├── DYSTOPIA_ASSET_MANIFEST.txt   ← the full dossier: tree, every file, hashes,
│                                    dimensions, roles, systems, Android plan
├── README.md                     ← this file
└── web/                          ← runnable WebGL build (serve from here)
    ├── index.html                entry point + UI shell
    ├── assets/                   JS modules, CSS, splash, worker
    ├── art/                      decals, prints, prop/material atlases
    ├── surface/                  architectural PBR textures, normals, LUTs
    ├── env/yard/                 exterior/courtyard backdrops and foliage
    ├── iris/                     Bassin des Iris materials + cover art
    ├── light/                    primary baked global-illumination field
    └── second/                   second area images + its baked light field
```

166 files, ~126 MiB. The zip handoff adds the same tree under a `Dystopia/` folder.

---

## Technology summary

- **Renderer:** WebGL2 via a minified Three.js r185-derived engine bundle.
- **Scene:** fully procedural geometry and material assignment in JavaScript; Vite-style route-split chunks per room.
- **Lighting:** two custom baked global-illumination bakes — a chart registry (`charts.json` / `data.json`) plus irradiance/specular WebP atlases and gzip-compressed volumetric/contact fields.
- **Materials:** PBR (roughness, metalness, normal, bump, alpha-test) with atlas UV regions hard-coded per room.
- **Audio:** procedural Web Audio (reverb zones, occlusion, footsteps, drips, showers); no audio assets.
- **UI:** loader, intro, settings panel, photo mode, pause, toasts, quality presets (Performance / Balanced / Native / Ultra), HDR probing, still-photo export.

See `DYSTOPIA_ASSET_MANIFEST.txt` Section 6 for module-level detail.

---

## Critical facts for Android

1. **There are no exported 3D models.** Architecture and props are generated in JS. A Unity/Godot/Unreal port needs a mesh-export pass (e.g. inject `THREE.GLTFExporter` into the running scene), a WebView wrapper, or a procedural rebuild.
2. **There are no audio files.** Reuse Web Audio in a WebView or re-author cues natively.
3. **Textures are WebP.** Convert to ASTC/ETC2 for Android; downscale the 4096² iris hero and large backdrops.
4. **Baked light fields are custom and heavy.** 34 MiB+ uncompressed. Keep only the hero room resident, or re-bake/reimplement.

Three production routes are detailed in the manifest (Section 8.3):

- **A — WebView/TWA wrapper:** fastest, 1:1 visuals, battery/thermal tradeoffs.
- **B — Engine port:** native performance and store features, largest effort.
- **C — Hybrid:** WebView 3D viewport + native menus, photo album, saves, progression.

**Recommended MVP:** wrap `web/` in a full-screen Android WebView with touch overlay, native save/continue, photo album, flashlight battery, three valve puzzles, golden-hour timer, quality auto-detect, haptics; ship the Pool Hall, Filtration, and Iris rooms; Gallery and Second follow.

---

## How to use this with an LLM

Give the model:

1. `DYSTOPIA_ASSET_MANIFEST.txt` (required — it is the brief).
2. The `web/` tree or the zip.
3. A goal prompt, for example:

> Read `DYSTOPIA_ASSET_MANIFEST.txt`. Design a 60–90 minute Android launch plan for DYSTOPIA using the recommended hybrid route. Specify the app architecture, asset conversion pipeline, touch controls, save/photo systems, performance tiers, store positioning, 6-week milestone schedule, and risks. Reference real files and sections from the manifest.

Useful manifest sections to cite directly:

| Section | Contents |
|---|---|
| 2 | Executive summary and what is/isn't in the mirror |
| 4 | Complete file tree with sizes |
| 5 | Per-category asset semantics |
| 6 | Code/runtime systems and module graph |
| 7 | Master inventory: every file, SHA-256, dimensions, role |
| 8 | Android constraints, format conversion, routes, touch, tiers |
| 9 | Game-design seeds, loop, acts, progression |
| 10 | Asset reuse matrix |
| 12 | Decision checklist + recommended MVP |

---

## Source, rights, and naming

This is a capture of a publicly reachable AI-generated web experience titled *Afterlight · Piscine des Ormes*, re-branded as **DYSTOPIA**. Asset filenames are preserved to keep code references intact. Treat the art as production reference until rights are confirmed; for a commercial release, commission or license clean replacements where needed. The Cloudflare challenge script and telemetry were removed.

---

## Roadmap

- [ ] Choose route A / B / C and lock the MVP scope.
- [ ] Generate the Android shell project and asset-conversion pipeline.
- [ ] Native touch controls, save system, photo album.
- [ ] Performance tiers and device auto-detect.
- [ ] Ship 3-room vertical slice to internal testing.
- [ ] Gallery + Second chapter, darkroom upgrades, daily challenge.
