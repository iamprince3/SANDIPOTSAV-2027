# Changelog

All notable milestones and changes in **SANDIPOTSAV 2027** are documented in this file.

## [1.0.0] — 2026-12-11 (Initial Public Release)

### Implemented Features
- **Normal-Flow Cinematic Homepage (`src/components/Home.tsx`):** Six full-viewport chapters (`Arrival`, `Inside Sandipotsav`, `The festival floor`, `On the programme`, `From the archive`, `Join the festival`) driven by passive native scroll parallax (`--travel` CSS custom property) and character-staggered Cinzel hero typography.
- **15 Hash-Addressable Destinations (`src/data.ts`, `src/main.tsx`):**
  - Core interactive 3D/GLB rooms: Cultural Arena (`#events`), Gaming Arena (`#gaming`), Competition Chamber (`#competitions`), Schedule Chamber (`#schedule`), Immersive Gallery (`#gallery`), About (`#about`), Sponsors (`#partners`), and Contact (`#contact`).
  - Secondary hash routes: Central Hall (`#journey`), Themed Days (`#days`), Creative Zone (`#creative`), Campus (`#campus`), Media (`#media`), and Registration (`#team`).
- **On-Demand WebGL Renderer (`src/components/NightWorld.tsx`, `src/scenes/night.ts`):**
  - Lazy-loaded Three.js renderer mounted only outside `#home` (and skipped under `?view=light`).
  - Five procedural GLB room props (`ornamental-processional-gate`, `industrial-stage`, `kinetic-orbit-relic`, `violet-exhibition`, `floating-bronze-pavilions`) paired with CC0 Poly Haven floor textures, custom GLSL mist-veil entry shader, chromatic-rim gallery shader, raycast artwork focus in `#gallery`, and full GPU resource disposal on return to Home.
- **Interactive Navigation & UI (`src/components/FestivalMenu.tsx`, `src/components/Accents.jsx`):**
  - Morphing category dropdowns (`Events`, `More`) with live destination preview thumbnails, mobile drawer trigger, `RoomSearch` modal, opt-in synthesized audio cues (`Sound on/off`), and local-state demo registration modal.
  - Lazy-loaded React Bits showcases (`HoloCard`, `CircularCarousel`, `MaskedHeading`, `TechText`, `SplitFlapText`, `ProfileCard`, `DriftWall`, `Topography`, `ParticleText`, `SwarmCursor`, `SplashCursor`).
- **Public Release Engineering & Documentation:**
  - Added `README.md`, `LICENSE`, `THIRD_PARTY_NOTICES.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, GitHub issue/PR templates, CI workflow (`.github/workflows/ci.yml`), architecture/development docs, and 18 verified WebP screenshots + animated walkthrough preview.
  - Updated `scripts/check.mjs` to support `BROWSER_PATH` and non-Windows Chromium execution alongside Windows Edge.

### Known Limitations
- Six secondary routes (`#journey`, `#days`, `#creative`, `#campus`, `#media`, `#team`) render the illustrated backdrop, particle dust, and mist transition without dedicated room geometry in `rooms` (`src/data.ts`), and are accessed via `Search`, contextual links, or the `#contact` footer rather than the top 5-item bar.
- `dist/assets/night-*.js` (Three.js + GLTFLoader) triggers Vite's 500 kB chunk-size advisory (~635 kB minified / ~162 kB gzip), though it is dynamically imported and never fetched on `#home` or `?view=light`.
- The Registration modal is a client-side React state demonstration with no backend persistence; 2027 dates, venues, sponsors, and organizing committee names are illustrative placeholders.
- `lenis` remains listed in `package.json` from an earlier iteration while native browser scrolling is active at runtime.
- Automated verification ran in Chromium/Edge across desktop and emulated mobile viewports; physical mobile handsets, Safari, Firefox, and sustained GPU frame rates were not benchmarked.
