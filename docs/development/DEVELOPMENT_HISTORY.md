# Development History

This project evolved across three structured engineering phases prior to its initial `v1.0.0` open-source release.

## Phase 1 — Spatial Concept & Content Architecture
- Established the centralized `src/data.ts` schema separating festival identity, proposed 2027 events, historical 2026 notes, and route definitions from UI components.
- Integrated foundational React Bits interactive components (`HoloCard`, `CircularCarousel`, `MaskedHeading`, `TechText`, `SplitFlapText`, `ProfileCard`, `DriftWall`, `Topography`) with reduced-motion and intersection-observer gating.
- Added local SIL OFL fonts (`Cinzel`, `Manrope`), the custom rosette mark (`public/festival-mark.svg`), and the local-state Festival Pass demo dialog.

## Phase 2 — Dedicated 3D Rooms, Models & Audio Cues
- Replaced uniform panel layouts with room-specific architectural presets (`stage`, `console`, `machine`, `orbit`, `exhibition`, `colonnade`).
- Integrated five procedural GLB architectural props and two CC0 Poly Haven surface textures (`hangar_concrete_floor`, `marble_01`) into `src/scenes/night.ts`.
- Added custom GLSL shaders (entry mist veil and gallery chromatic rim sampling), raycast gallery frame focusing, opt-in synthesized audio cues (`/sound/tap.wav`, `/sound/reveal.wav`), and desktop-only cursor/particle effects (`SwarmCursor`, `SplashCursor`, `ParticleText`).
- Added the `Gaming Arena` (`#gaming`) and `RoomSearch` modal.

## Phase 3 — Native Homepage Scroll & Lifecycle Refactor
- **Root Cause Resolved:** Earlier iterations hid non-active chapters behind the room switcher, causing `#home` document height to equal viewport height and blocking wheel/touch scrolling on the homepage.
- **Solution Implemented:**
  - Refactored `#home` into six normal-flow chapters in `src/components/Home.tsx` driven by passive native scroll transforms (`--travel`).
  - Scoped `NightWorld` WebGL mounting strictly to non-home room hashes (`active !== "home"`), ensuring full Three.js resource and context disposal (`dispose()`, `forceContextLoss()`) when returning Home.
  - Replaced the bottom floating pill dock with a shared sticky top navigation bar (`src/components/FestivalMenu.tsx`) featuring morphing category dropdowns, Escape key dismissal, and mobile menu toggle.
  - Verified native wheel, keyboard (`PageUp`/`PageDown`), and touch scroll across viewports from `320px` to `1920px`.
