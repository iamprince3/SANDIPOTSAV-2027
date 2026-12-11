# Verification Report

This report records actual measured verification results run against the production build (`npm run build && npm test`) prior to public release.

## 1. Production Build (`tsc --noEmit && vite build`)

- **Result:** Passed (`exit code 0`, built in `2.22s`, `67` modules transformed).
- **Output Summary:**
  - Core shell: `dist/assets/index-*.js` (`257.77 kB` / `81.07 kB` gzip) and `dist/assets/index-*.css` (`24.68 kB` / `7.14 kB` gzip).
  - Lazy WebGL room renderer: `dist/assets/night-*.js` (`635.27 kB` / `162.11 kB` gzip) — triggers Vite's 500 kB minified chunk advisory; dynamically imported only when navigating outside `#home` without `?view=light`.
  - Lazy React Bits chunks (`DriftWall`, `SplitFlapText`, `ProfileCard`, `ParticleText`, `SwarmCursor`, `CircularCarousel`, `TechText`, `HoloCard`, `SplashCursor`, `Topography`, `MaskedHeading`): `5.08 kB` to `81.07 kB` minified each.

## 2. Automated Browser Regression Suite (`npm test` / `scripts/check.mjs`)

- **Environment:** Microsoft Edge (`158.0.4370.61`) via `playwright-core` serving `dist/` over `127.0.0.1` with `--enable-unsafe-swiftshader`.
- **Viewports Tested:**
  - `1366 × 768` (Desktop laptop) — **Passed**
  - `390 × 844` (Mobile touch emulation) — **Passed**
  - `768 × 1024` (Tablet with `prefers-reduced-motion: reduce`) — **Passed**
  - `1440 × 900` (Large desktop) — **Passed**
  - `1920 × 1080` (Full HD desktop) — **Passed**
- **Assertions Verified Per Viewport:**
  - Zero horizontal overflow (`document.documentElement.scrollWidth <= innerWidth`).
  - Top navigation (`Home`, `Events`, `Schedule`, `Gallery`, `More`) and mobile menu trigger.
  - Navigation into `#events`, `#gaming`, `#competitions`, `#schedule`, `#gallery`, `#about`, `#partners`, `#contact`.
  - Event tile selection & registration prefill; gaming mode toggle; schedule day filter, category dropdown & `<details>` expansion; gallery keyboard navigation (`ArrowRight`, `Enter`, `Escape`); contact FAQ disclosure.
  - Browser `goBack()` / `goForward()` history sync; `RoomSearch` query & jump to `#campus`; Registration form `required` validation & demo pass creation; Sound toggle; rapid hash switching & scroll extremes.
  - Lightweight `?view=light#schedule` mode (`0` WebGL `<canvas>` elements mounted).
  - **Collected Errors:** `0` page errors, `0` console errors, `0` HTTP `>= 400` responses.

## 3. Additional 15-Route Scroll & Camera Audit (`1920 × 1080`)

- Verified `#home` normal-flow scroll height (`6156 px` at `1920 × 1080`) and mouse wheel scroll forward/backward (`scrollY` `0 -> 900 -> 2900 -> 1400`).
- Verified all 15 hash destinations (`home`, `journey`, `about`, `events`, `gaming`, `days`, `competitions`, `creative`, `schedule`, `gallery`, `campus`, `partners`, `media`, `team`, `contact`) render visibly with zero horizontal overflow, zero console/page errors, and active WebGL `progress` / camera `pose` updates on wheel scroll.

## 4. Known Limitations

- **Secondary Route Geometry:** Six secondary routes (`#journey`, `#days`, `#creative`, `#campus`, `#media`, `#team`) are absent from `rooms` in `src/data.ts` and render backdrop + particles + mist without dedicated 3D models or structural props; they are reached via `Search`, in-room links, or the `#contact` footer rather than the top bar.
- **Device & Browser Coverage:** Mobile checks used Playwright touch emulation; physical mobile devices, Safari, Firefox, assistive-technology audio output, and sustained hardware GPU frame rates were not benchmarked.
- **Static & Demo Boundaries:** Registration creates an ephemeral client-side preview pass only; 2027 dates, venues, sponsors, and organizing committee names are illustrative placeholders.
- **Mobile Concept Label Overlap:** On narrow `390×844` screens inside tall rooms such as `#gallery`, the fixed bottom-left `Unofficial concept` badge can visually overlap lower list text while scrolling.
