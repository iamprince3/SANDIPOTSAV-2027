# Third-Party Notices and Asset Attribution

This repository contains original application code licensed under the [MIT License](LICENSE) alongside third-party open-source packages, UI components, typography, surface textures, and external references that retain their own licenses and conditions.

---

## 1. UI & Visual Effect Components (`src/components/bits/`)

- **Source:** [React Bits](https://github.com/DavidHDev/react-bits) by David Haz
- **Files:** `CircularCarousel.*`, `DriftWall.*`, `HoloCard.*`, `MaskedHeading.*`, `ParticleText.*`, `ProfileCard.*`, `SplashCursor.*`, `SplitFlapText.*`, `SwarmCursor.*`, `TechText.*`, `Topography.*`
- **License:** **MIT + Commons Clause License Condition v1.0** ([full text](src/components/bits/LICENSE.md))
- **Conditions:** Permitted to use, modify, and distribute **as part of an application, website, or product**. You must **not** sell, sublicense, or redistribute these components on their own, in a component bundle, or as a ported component library.

---

## 2. Interaction & Motion References

- **Magic UI (Expanding-Dot Button Technique)**
  - **Source:** [Magic UI](https://magicui.design/) (`interactive-hover-button`)
  - **Usage:** Adapted for `.gate-link` hover interaction in `src/style.css`.
  - **License:** MIT License (Copyright Magic UI).
- **MotionSites & Experience Benchmarks**
  - Inspected strictly as conceptual/motion references (e.g., morphing menus, atmospheric particles, chromatic rim framing, mist transitions, and spatial portals). Original implementations were written for this project in `src/components/FestivalMenu.tsx`, `src/components/Home.tsx`, and `src/scenes/night.ts`. No proprietary templates, prompts, or protected third-party media are redistributed.

---

## 3. Fonts (`public/fonts/`)

- **Cinzel** (`public/fonts/cinzel-latin.woff2`)
  - **License:** SIL Open Font License 1.1 ([cinzel-OFL.txt](public/fonts/cinzel-OFL.txt))
- **Manrope** (`public/fonts/manrope-latin.woff2`)
  - **License:** SIL Open Font License 1.1 ([manrope-OFL.txt](public/fonts/manrope-OFL.txt))

---

## 4. 3D Surface Textures & Architectural Props (`public/rooms/`)

- **Hangar Concrete Floor** (`public/rooms/hangar_concrete_floor_diff_1k.jpg`)
  - **Author / Source:** Dimitrios Savva via [Poly Haven](https://polyhaven.com/a/hangar_concrete_floor)
  - **License:** CC0 1.0 Universal ([Poly Haven License](https://polyhaven.com/license))
- **Marble 01** (`public/rooms/marble_01_diff_1k.jpg`)
  - **Author / Source:** Rob Tuytel via [Poly Haven](https://polyhaven.com/a/marble_01)
  - **License:** CC0 1.0 Universal ([Poly Haven License](https://polyhaven.com/license))
- **Architectural GLB Models** (`floating-bronze-pavilions.glb`, `industrial-stage.glb`, `kinetic-orbit-relic.glb`, `ornamental-processional-gate.glb`, `violet-exhibition.glb`)
  - **Origin:** Original procedural Blender geometry authored for this project. See [public/rooms/ASSET-LICENSE.txt](public/rooms/ASSET-LICENSE.txt).

---

## 5. Audio Cues (`public/sound/`)

- `public/sound/reveal.wav` and `public/sound/tap.wav` are original synthesized 48 kHz stereo audio cues authored for opt-in UI feedback. No external copyrighted music or third-party samples are included.

---

## 6. Environment Illustrations & Concept Branding (`public/images/world/`, `public/festival-mark.svg`)

- All 18 `.webp` environment plates in `public/images/world/` are original fictional illustrations generated for this concept project. They are not photographs of Sandip University or any real event.
- `public/festival-mark.svg` is an original rosette concept mark created for this demo, **not** an official Sandip University emblem.

---

## 7. Institutional & External Links (`src/data.ts`)

- `src/data.ts` includes reference links to public pages on `sandipuniversity.edu.in` (general contact, campus directions, official social channels, and the 2026 event report) for context only.
- No photographs or copyrighted media from Sandip University are hosted in this repository.
- This project is an **unofficial independent concept** and carries no institutional endorsement or affiliation.

---

## 8. Runtime & Build Dependencies (`package.json`)

| Package | Purpose | License |
|---|---|---|
| `react`, `react-dom` | UI rendering & state | MIT |
| `three`, `@types/three` | WebGL 3D scenes & GLTF loading | MIT |
| `gsap` | Heading mask & reveal animations | Standard "No Charge" GreenSock License |
| `lenis` | Declared in `package.json` from an earlier scroll phase (currently unused at runtime) | MIT |
| `vite` | Development server & bundler | MIT |
| `typescript` | Static type checking | Apache-2.0 |
| `playwright-core` | Automated browser verification | Apache-2.0 |
