# Contributing to SANDIPOTSAV 2027

Thank you for your interest in contributing to **SANDIPOTSAV 2027**! Contributions that improve performance, accessibility, documentation, WebGL stability, or customizable event authoring are warmly welcome.

---

## Local Setup

### Prerequisites

- **Node.js:** `22.12` or later (verified on Node.js `v24.20.0`)
- **npm:** `10+`
- **Browser for tests:** Microsoft Edge (Windows) or Chromium (`BROWSER_PATH=/path/to/chromium`)

### Install & Run

```bash
git clone https://github.com/iamprince3/SANDIPOTSAV-2027.git
cd SANDIPOTSAV-2027
npm ci
npm run dev
```

Open the local URL printed by Vite (by default `http://localhost:5173/`).

---

## Branch Naming

Create a focused branch from `main` using one of these prefixes:

- `feat/<short-topic>` — new features or environment refinements
- `fix/<short-topic>` — bug fixes (scrolling, layout, WebGL disposal, accessibility)
- `docs/<short-topic>` — README, architecture, or customization guides
- `perf/<short-topic>` — bundle size, texture, or rendering optimizations

---

## Coding Conventions

1. **TypeScript & Strictness:** Keep TypeScript strict-mode clean (`tsc --noEmit` must pass with zero errors).
2. **Centralized Content:** Keep event names, schedules, routes, room presets, and contact copy inside `src/data.ts` rather than hardcoding them into components.
3. **GPU & Event Cleanup:** Any Three.js scene, geometry, material, texture, `requestAnimationFrame`, or window event listener must be properly disposed/unregistered on unmount or route change (see `release()` and `dispose()` in `src/scenes/night.ts`).
4. **Accessibility & Reduced Motion:**
   - Preserve keyboard focus visibility and Escape dismissal on menus and dialogs.
   - Respect `(prefers-reduced-motion: reduce)` and `?view=light` fallbacks.
   - Never rely exclusively on WebGL canvases for readable content.
5. **Licensing Compliance:**
   - Do **not** commit copyrighted photographs, proprietary fonts, or unlicensed audio/video.
   - Do **not** extract or redistribute `src/components/bits/` outside of application use (see `src/components/bits/LICENSE.md`).
   - Do **not** imply official Sandip University endorsement or publish personal contact data.

---

## Testing & Verification

Before opening a pull request, run both the production build and browser verification suite:

```bash
npm run build
npm test
```

- `npm run build` runs `tsc --noEmit && vite build`.
- `npm test` runs `scripts/check.mjs` against `dist/` across five viewport configurations (`1366×768`, `390×844`, `768×1024`, `1440×900`, `1920×1080`) plus `?view=light#schedule`.
- If running on Linux/macOS without Edge, pass `BROWSER_PATH` or install Chromium for `playwright-core`.

---

## Pull Request Process

1. Ensure your branch is rebased on the latest `main`.
2. Verify `npm run build` and `npm test` pass cleanly with zero console/page errors.
3. Include before/after screenshots if your change affects visual rendering or responsive layouts.
4. Fill out the pull request template clearly describing what changed, why, and how it was verified.
