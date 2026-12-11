# System Architecture

This document describes the verified runtime architecture of **SANDIPOTSAV 2027** based on the current source files in `src/`.

## Overview

The application is a client-side React 19 + TypeScript single-page experience bundled with Vite 7. Navigation uses native browser URL hashes (`#home`, `#events`, `#gallery`, etc.) paired with conditional rendering so the homepage and 3D room environments remain cleanly decoupled.

## Core Modules

### 1. Entry & Route Orchestration (`src/main.tsx`, `src/route.ts`, `src/data.ts`)

- `src/data.ts` exports:
  - `route`: 15 hash-addressable destinations (`[id, label, backdropStem, glyph]`).
  - `rooms`: 8 `RoomDesign` configurations (`events`, `gaming`, `competitions`, `schedule`, `gallery`, `about`, `partners`, `contact`) specifying accent color, optional `.glb` model name, architectural `form` (`stage`, `console`, `machine`, `orbit`, `exhibition`, `colonnade`), and optional framed image textures.
  - `festival`, `events`, `gamingModes`, `scenes`: Centralized festival identity, illustrative 2027 schedule, historical 2026 notes, and external university URLs.
- `src/route.ts` re-exports `route` from `src/data.ts`.
- `src/main.tsx` listens to `hashchange`, resolves the active destination (`resolveRoom()`), resets `window.scrollTo(0, 0)` on route change, closes open dialogs, and manages shared state for category selection, schedule day/filter, gallery modal index, and the local-state Registration `<dialog>`.

### 2. Native-Scroll Homepage (`src/components/Home.tsx`)

- Mounted **only** when `active === "home"`.
- Renders six normal-flow `<section>` chapters (`arrival`, `chapter`, `venues`, `programme`, `chapter`, `closing`).
- Registers a passive `scroll` and `resize` listener inside `useLayoutEffect`, batching updates via `requestAnimationFrame` to write `--travel` (`-1` to `1`) onto visible chapters.
- Never mounts `NightWorld` or WebGL on `#home`.

### 3. On-Demand 3D Room Environment (`src/components/NightWorld.tsx`, `src/scenes/night.ts`)

- `NightWorld` mounts **only** when `active !== "home"`.
- Renders a `.room-backdrop` CSS background layer (`/images/world/<art>.webp`) and dynamically imports `src/scenes/night.ts` unless `?view=light` is present in the URL query string.
- `startWorld(host)` in `src/scenes/night.ts`:
  - Creates a `THREE.WebGLRenderer` (`alpha: true`, `powerPreference: "low-power"`, `antialias: innerWidth > 800`, pixel ratio capped at `1` below `800px` and `1.4` above).
  - Builds a shared `THREE.Scene` with hemisphere + directional lighting, 180 floating dust points (`540` float coordinates), and a clip-space GLSL mist-veil plane (`ShaderMaterial`) that fades out over 1100 ms on room entry.
  - Inside `build(spec)`: loads CC0 floor textures (`hangar_concrete_floor_diff_1k.jpg` or `marble_01_diff_1k.jpg`), constructs procedural architecture matching `spec.form` (stage wings/curtains, console banks with animated bars, rotating torus rings, colonnades, or curved gallery wall), attaches GLSL chromatic-rim shaders (`onBeforeCompile`) to exhibition frames in `exhibition` rooms, and loads the room's `.glb` model via `GLTFLoader` with an async `revision` ticket guard against stale rapid-navigation loads.
  - Raycasts pointer clicks onto exhibition frames in `#gallery`, smoothly lerps camera pose toward the artwork, and dispatches a `gallery-art` `CustomEvent` to open the enlarged modal.
  - On return to `#home` or unmount, `dispose()` cancels `requestAnimationFrame`, removes event listeners, traverses and disposes every geometry/material/texture via `release()`, calls `renderer.dispose()`, calls `renderer.forceContextLoss()`, and removes the `<canvas>`.

### 4. Navigation & Lazy Showcase Components (`src/components/FestivalMenu.tsx`, `src/components/Accents.jsx`)

- `FestivalMenu.tsx` renders the top navigation dock (`Home`, `Events`, `Schedule`, `Gallery`, `More`) with morphing `.room-menu` dropdowns, hover/focus backdrop previews, outside-pointer dismissal, Escape keyboard handling, mobile menu toggle, and the `RoomSearch` modal indexing all 15 `route` entries.
- `Accents.jsx` lazily imports components from `src/components/bits/` gated by `IntersectionObserver`, pointer/viewport media queries (`RoomEffect`), `?view=light`, and `(prefers-reduced-motion: reduce)`:
  - `Exhibit`: `MaskedHeading` (GSAP), `TechText`, `SplitFlapText`, `ProfileCard`, `DriftWall`
  - `Accent`: `HoloCard`, `Topography`, `CircularCarousel`, ASCII scan block
  - `RoomEffect`: `ParticleText` (`#journey`), `SwarmCursor` (`#gaming`), `SplashCursor` (`#creative`, `quality="low"`) on fine-pointer desktops (`min-width: 801px`).
  - `Sound`: Opt-in audio toggle playing `/sound/tap.wav` and `/sound/reveal.wav`.
