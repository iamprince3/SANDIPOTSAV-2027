<div align="center">

<img src="docs/screenshots/hero-banner.webp" alt="SANDIPOTSAV 2027 — Immersive Cinematic Festival Website Banner" width="100%" />

# SANDIPOTSAV 2027 — Immersive Cinematic Festival Website Concept

<p>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9" /></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 7" /></a>
  <a href="https://threejs.org/"><img src="https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=three.js&logoColor=white" alt="Three.js 0.187" /></a>
  <a href="https://gsap.com/"><img src="https://img.shields.io/badge/GSAP-3.13-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP 3.13" /></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API"><img src="https://img.shields.io/badge/WebGL-GLSL-990000?style=flat-square&logo=webgl&logoColor=white" alt="WebGL and GLSL" /></a>
  <img src="https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-8B5CF6?style=flat-square" alt="Responsive Design Verified" />
</p>

<p>
  <a href="https://github.com/iamprince3/SANDIPOTSAV-2027/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/iamprince3/SANDIPOTSAV-2027/ci.yml?branch=main&style=flat-square&label=CI%20Build%20%26%20Tests" alt="CI Build and Tests" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT%20%2B%203rd%20Party%20Notices-EAC68B?style=flat-square" alt="MIT License with Third-Party Notices" /></a>
  <a href="https://github.com/iamprince3/SANDIPOTSAV-2027/stargazers"><img src="https://img.shields.io/github/stars/iamprince3/SANDIPOTSAV-2027?style=flat-square" alt="GitHub Stars" /></a>
  <a href="https://github.com/iamprince3/SANDIPOTSAV-2027/network/members"><img src="https://img.shields.io/github/forks/iamprince3/SANDIPOTSAV-2027?style=flat-square" alt="GitHub Forks" /></a>
  <a href="https://github.com/iamprince3/SANDIPOTSAV-2027/issues"><img src="https://img.shields.io/github/issues/iamprince3/SANDIPOTSAV-2027?style=flat-square" alt="GitHub Issues" /></a>
</p>

</div>

---

## Project Overview

**SANDIPOTSAV 2027** is an independently developed, open-source **immersive 3D college festival website concept** and customizable event website template built with **React, TypeScript, Vite, Three.js, GSAP, and WebGL**.

The goal of this project is to reimagine conventional college event websites as cohesive digital environments—combining a normal-flow cinematic landing story with on-demand spatial 3D chambers, scroll-damped camera travel, custom GLSL shaders, interactive media galleries, and a centralized data model (`src/data.ts`) that other developers can adapt for their own college festivals, conferences, or creative showcases.

> **Disclaimer:** This is an **unofficial, independent design and engineering concept** referencing Sandip University (Nashik) and publicly documented 2026 festival themes. It is **not** an official university website, carries no institutional affiliation or endorsement, and presents illustrative 2027 dates, event schedules, and demo registration flows.

---

## Project Preview

<div align="center">

<img src="docs/screenshots/01-homepage.webp" alt="SANDIPOTSAV 2027 Cinematic Homepage" width="92%" />

<br />

*Cinematic arrival hero (`#home`) featuring the floating-academy panorama, character-staggered Cinzel display typography, and shared top navigation dock.*

<br />

<img src="docs/screenshots/preview.gif" alt="Genuine animated walkthrough of SANDIPOTSAV 2027 homepage scroll, Cultural Arena, and Immersive Gallery" width="84%" />

<br />

*Genuine 8-second capture showing native homepage parallax scroll, morphing Events dropdown navigation, Cultural Arena 3D camera entry, and the Immersive Gallery.*

</div>

---

## Key Features

### Confirmed Implemented Functionality
- **Cinematic Native-Scroll Homepage (`src/components/Home.tsx`):** Six full-viewport chapters (`Arrival`, `Inside Sandipotsav`, `The festival floor`, `On the programme`, `From the archive`, `Join the festival`) driven by passive `scroll` parallax (`--travel` CSS custom property) and character-staggered Cinzel arrival typography.
- **On-Demand 3D Room Environments (`src/components/NightWorld.tsx`, `src/scenes/night.ts`):** Lazy-loaded Three.js renderer mounted strictly on room routes (`active !== "home"`), featuring 5 procedural `.glb` architectural centerpieces, CC0 Poly Haven floor textures, ambient floating dust particles, and full GPU resource disposal upon returning Home.
- **Custom GLSL Shaders & Spatial Camera Travel:**
  - Clip-space `mist` transition veil (`ShaderMaterial`) that dissolves across `1100 ms` on room entry.
  - Chromatic-rim edge sampling injected via `onBeforeCompile` on gallery exhibition frames.
  - Frame-rate-independent scroll-damped camera paths tailored per room (linear advance, lateral gaming sweep, and curved gallery arc).
- **Morphing Navigation & Room Search (`src/components/FestivalMenu.tsx`):** Sticky top navigation (`Home`, `Events`, `Schedule`, `Gallery`, `More`) with animated preview dropdowns, Escape key dismissal, responsive mobile menu drawer, and a searchable `RoomSearch` modal indexing all 15 hash-addressable routes.
- **Interactive Chambers & Showcases (`src/main.tsx`, `src/components/Accents.jsx`):**
  - **Cultural Arena (`#events`):** 7 interactive event categories (`Dance`, `Music`, `Culture`, `Fashion`, `Technology`, `Sports`, `Creative arts`), `MaskedHeading` (GSAP), `HoloCard` preview, and prefilled registration trigger.
  - **Gaming Arena (`#gaming`):** Procedural 3D cyan console bank with oscillating level bars, `TechText` heading, interactive mode selector (`Strategy`, `Time trial`), and desktop `SwarmCursor`.
  - **Competition Chamber (`#competitions`):** Rotating copper torus geometry, `industrial-stage.glb`, ASCII scan accent, `TechText`, `HoloCard`, and participation FAQ.
  - **Schedule Chamber (`#schedule`):** `kinetic-orbit-relic.glb`, `SplitFlapText` day board, Day 01 / Day 02 toggles, category filter dropdown, empty-state handling, and expandable session rows.
  - **Immersive Gallery (`#gallery`):** Curved 3D exhibition wall with raycast artwork click-to-focus camera lerp, `CircularCarousel` with keyboard/touch support, and full-viewport modal viewer.
  - **Additional Destinations:** `#about` (`floating-bronze-pavilions.glb`), `#partners` (`ProfileCard`), `#contact` (enquiries, social links, FAQs, footer), `#journey` (`ParticleText` + 3D-perspective hall portals), `#days`, `#creative` (`SplashCursor`), `#campus` (`Topography`), `#media` (`DriftWall`), and `#team`.
- **Opt-In Sound Controls & Accessibility:** Synthesized UI audio cues (`/sound/tap.wav`, `/sound/reveal.wav`) off by default, `(prefers-reduced-motion: reduce)` snapping/static fallbacks, keyboard focus outlines, and a `?view=light` WebGL-free fallback mode.
- **Centralized Event Customization (`src/data.ts`):** Single TypeScript module holding event identity, routes, room presets, schedule items, and copy.

### Demo-Only & Partial Scope Notes
- **Registration Interface (Demo Only):** The Festival Pass `<dialog>` validates selections and generates a preview pass in local React state with no backend submission or personal data storage.
- **Pending Institutional Data:** Sponsor marks (`festival.sponsors`), organizing committee appointments, and 2027 event schedules are illustrative placeholders.
- **Secondary Route Geometry:** Six secondary hash routes (`#journey`, `#days`, `#creative`, `#campus`, `#media`, `#team`) are absent from `rooms` in `src/data.ts`, so they render the WebP backdrop, particles, and mist veil without dedicated 3D models or room props.

---

## Visual Experience Gallery

Browse all 18 full-resolution desktop (`1920×1080`, `1440×900`) and mobile (`390×844`) captures in the **[Dedicated Screenshot Gallery](docs/screenshots/README.md)**.

### Homepage & Navigation

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/18-festival-floor-1440.webp" alt="Festival Floor scroll chapter at 1440x900" />
      <br /><strong>Festival Floor Chapter (1440×900)</strong><br />
      <sub>Native scroll parallax chapter linking directly to each arena.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/04-events-navigation.webp" alt="Events navigation dropdown with live preview thumbnail" />
      <br /><strong>Events Navigation Dropdown (1920×1080)</strong><br />
      <sub>Morphing submenu with hover/focus destination preview imagery.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/02-branding-central-hall.webp" alt="Central Hall portals and ParticleText branding" />
      <br /><strong>Central Hall &amp; Particle Branding (1920×1080)</strong><br />
      <sub>Three perspective hall portals layered with <code>ParticleText</code>.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/14-closing-scene.webp" alt="Homepage closing chapter with moonlit gateway" />
      <br /><strong>Closing Scene (1920×1080)</strong><br />
      <sub>Final homepage chapter pairing the moonlit gateway with registration &amp; contact CTAs.</sub>
    </td>
  </tr>
</table>

### Cultural & Gaming Environments

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/05-cultural-arena.webp" alt="Cultural Arena 3D gate and event explorer" />
      <br /><strong>Cultural Arena (<code>#events</code>)</strong><br />
      <sub>Processional gate GLB, stage wings, <code>MaskedHeading</code>, and <code>HoloCard</code>.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/06-gaming-arena.webp" alt="Gaming Arena procedural 3D console bank" />
      <br /><strong>Gaming Arena (<code>#gaming</code>)</strong><br />
      <sub>Cyan console bank, animated monitor bars, <code>TechText</code>, and format toggles.</sub>
    </td>
  </tr>
</table>

### Competition & Schedule

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/07-competition-chamber.webp" alt="Competition Chamber industrial stage and rotating rings" />
      <br /><strong>Competition Chamber (<code>#competitions</code>)</strong><br />
      <sub><code>industrial-stage.glb</code>, rotating torus rings, ASCII scan, and <code>HoloCard</code>.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/08-schedule-chamber.webp" alt="Schedule Chamber orbital relic and split-flap timetable" />
      <br /><strong>Schedule Chamber (<code>#schedule</code>)</strong><br />
      <sub><code>kinetic-orbit-relic.glb</code>, <code>SplitFlapText</code> day header, and filterable accordion schedule.</sub>
    </td>
  </tr>
</table>

### Gallery & Architectural Rooms

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/09-immersive-gallery.webp" alt="Immersive Gallery curved wall and CircularCarousel" />
      <br /><strong>Immersive Gallery (<code>#gallery</code>)</strong><br />
      <sub>Raycast-clickable 3D gallery frames with GLSL chromatic rims and <code>CircularCarousel</code>.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/10-about.webp" alt="About environment floating bronze pavilions" />
      <br /><strong>About Environment (<code>#about</code>)</strong><br />
      <sub><code>floating-bronze-pavilions.glb</code> and colonnade architecture.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/11-sponsors.webp" alt="Sponsors and organizers room with ProfileCard" />
      <br /><strong>Sponsors &amp; Organizers (<code>#partners</code>)</strong><br />
      <sub>Violet exhibition room paired with <code>ProfileCard</code> committee status.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/13-registration.webp" alt="Registration pass demonstration dialog" />
      <br /><strong>Registration Interface (Demo)</strong><br />
      <sub>Local-state Festival Pass modal supporting preselected events.</sub>
    </td>
  </tr>
</table>

### Desktop & Mobile Experience

<table>
  <tr>
    <td width="33.3%" align="center">
      <img src="docs/screenshots/15-mobile-homepage.webp" alt="Mobile homepage at 390x844" />
      <br /><strong>Mobile Homepage (390×844)</strong>
    </td>
    <td width="33.3%" align="center">
      <img src="docs/screenshots/16-mobile-navigation.webp" alt="Mobile navigation menu drawer open" />
      <br /><strong>Mobile Navigation (390×844)</strong>
    </td>
    <td width="33.3%" align="center">
      <img src="docs/screenshots/17-mobile-gallery.webp" alt="Mobile gallery view with CircularCarousel" />
      <br /><strong>Mobile Gallery (390×844)</strong>
    </td>
  </tr>
</table>

---

## Technology Stack

| Technology | Purpose |
|---|---|
| **React (`^19`)** | Component-based frontend architecture, hash routing state, and native `<dialog>` workflows. |
| **TypeScript (`~5.9.3`)** | Strict-mode type-safe application development (`tsc --noEmit`). |
| **Vite (`^7`)** | Local development server, ES module dynamic chunk splitting, and production bundling. |
| **Three.js (`^0.187.0`)** | On-demand 3D room scenes, `GLTFLoader`, procedural geometry, lighting, raycasting, and GPU disposal. |
| **GSAP (`^3.13`)** | Motion orchestration inside `MaskedHeading` character/mask reveal timelines. |
| **WebGL / GLSL** | Custom `ShaderMaterial` mist-veil transition, `onBeforeCompile` chromatic rim sampling, and particle/fluid effects. |
| **CSS (`src/style.css`)** | Responsive layout, `--travel` scroll parallax transforms, morphing submenus, and `prefers-reduced-motion` rules. |

*Additional project dependencies:* `playwright-core` (`devDependencies`) powers the automated cross-viewport regression suite (`scripts/check.mjs`). `lenis` (`^1.3`) remains declared in `package.json` from an earlier scroll iteration and is unused at runtime.

---

## System Architecture

```mermaid
flowchart TD
    Entry["index.html & src/main.tsx"] --> Data["src/data.ts & src/route.ts\n(15 routes, 8 rooms, events, festival config)"]
    Entry --> Menu["src/components/FestivalMenu.tsx\n(Top dock, morphing submenus, RoomSearch)"]
    Entry --> Reg["Native Dialogs\n(Registration demo & Gallery viewer)"]
    Entry -->|active == 'home'| Home["src/components/Home.tsx\n(6 normal-flow chapters, passive scroll --travel)"]
    Entry -->|active != 'home'| NW["src/components/NightWorld.tsx\n(WebP backdrop & lifecycle wrapper)"]
    Entry --> Accents["src/components/Accents.jsx\n(Lazy IntersectionObserver showcases & Sound)"]

    NW -->|Dynamic import unless ?view=light| Scene["src/scenes/night.ts\n(Three.js WebGLRenderer, GLTFLoader, GLSL shaders, raycaster)"]
    Accents -->|Lazy chunks| Bits["src/components/bits/*\n(HoloCard, CircularCarousel, MaskedHeading, TechText,\nSplitFlapText, ProfileCard, DriftWall, ParticleText,\nSwarmCursor, SplashCursor, Topography)"]
    Scene --> Assets["public/\n(rooms/*.glb & CC0 textures, images/world/*.webp)"]
    Accents --> SoundAssets["public/sound/*.wav & public/images/world/*.webp"]
```

For deeper module and shader details, see [docs/architecture/ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md) and [docs/architecture/ANIMATION.md](docs/architecture/ANIMATION.md).

---

## Getting Started

### Prerequisites

- **Node.js:** `22.12` or later (verified on Node.js `v24.20.0` and npm `11.19.0`; Vite 7 requires Node `20.19+` or `22.12+`).
- **Browser for `npm test`:** Microsoft Edge on Windows, or Chromium via `BROWSER_PATH`.

### Installation & Local Development

```bash
git clone https://github.com/iamprince3/SANDIPOTSAV-2027.git
cd SANDIPOTSAV-2027
npm ci
npm run dev
```

Once Vite starts, open the local development URL printed in your terminal (by default `http://localhost:5173/`). Append `?view=light` (for example `http://localhost:5173/?view=light#events`) to test the WebGL-free fallback mode.

### Production Build, Preview & Tests

```bash
# Type-check with TypeScript and build production bundle to dist/
npm run build

# Serve the production dist/ bundle locally
npm run preview

# Run the automated 5-viewport Playwright browser verification suite against dist/
npm test
```

---

## Customize for Your Own Event

You can adapt this entire codebase into a website for a **college festival, university event, cultural programme, technical symposium, gaming tournament, creative exhibition, conference, or event portfolio** primarily by editing **`src/data.ts`**.

### 1. Edit Centralized Branding, Routes & Programme (`src/data.ts`)

Below is an excerpt from the actual structure in `src/data.ts`:

```ts
export const route = [
  ["home", "Arrival", "sunset", "◇"],
  ["events", "Cultural Arena", "arena", "✧"],
  ["schedule", "Schedule Chamber", "chamber", "◷"],
  ["gallery", "Immersive Gallery", "archive", "▧"],
  // ...
] as const;

// Editable festival identity, programme, media and published contact references.
export const festival = {
  name: "Sandipotsav",
  year: "2027",
  university: "Sandip University",
  city: "Nashik",
  hero: "An annual celebration of student culture, creativity and competition.",
  logo: "/festival-mark.svg",
  accent: "#eac68b",
  contact: "info@sandipuniversity.edu.in",
  directions: "https://www.sandipuniversity.edu.in/contact.php",
  social: ["https://www.linkedin.com/...", "https://www.facebook.com/...", "https://www.youtube.com/..."],
  sponsors: [] as { name: string; logo: string }[],
  events,
  route,
};

export const rooms: Record<string, RoomDesign> = {
  events: { color: "#ffa65d", model: "ornamental-processional-gate", form: "stage", pictures: ["dance", "tradition"] },
  schedule: { color: "#8ad4f2", model: "kinetic-orbit-relic", form: "orbit" },
};
```

- **Event Name, Year & Organization:** Update `festival.name`, `festival.year`, `festival.university`, `festival.city`, `festival.hero`, and HTML `<title>` / `<meta name="description">` in `index.html`.
- **Theme Accent Color:** Change `festival.accent` (applied to `--festival-accent` in `src/main.tsx`) and per-room `rooms[id].color` lighting/emissive tints, or customize CSS variables (`--ink`, `--gold`, `--line`, `--cream`) in `src/style.css`.
- **Logo & Branding:** Replace `public/festival-mark.svg` (or point `festival.logo` to your own SVG/PNG) and update the inline `<Flower />` rosette in `src/main.tsx`.
- **Event Categories & Schedule:** Edit the `events` array (`name`, `title`, `day`, `time`, `venue`, `detail`), `gamingModes`, `festival.dayNames`, and `festival.activityNames`.
- **Sponsors & Contact Info:** Populate `festival.sponsors` (`{ name, logo }[]`), `festival.organizer`, `festival.contact`, `festival.directions`, `festival.social`, and `festival.videos`.
- **Environment Images & 3D Models:** Replace the `.webp` files in `public/images/world/` (referenced by filename stem in `route` and `rooms[id].pictures`) or swap `.glb` models in `public/rooms/`.

### 2. Asset & License Considerations When Adapting

- **Replace institutional references:** Remove or update all Sandip University URLs, copy, and `info@sandipuniversity.edu.in` before deploying for another event.
- **Third-party component terms:** `src/components/bits/` components are licensed under **MIT + Commons Clause v1.0**, allowing free use inside your deployed event website, while forbidding standalone component-pack redistribution.
- **Fonts & textures:** `Cinzel` / `Manrope` fonts carry **SIL OFL 1.1** notices (`public/fonts/`), and floor textures in `public/rooms/` are **CC0 1.0** from Poly Haven. Keep notices intact or swap in your own licensed assets.

---

## Project Structure

```text
SANDIPOTSAV-2027/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report and feature request templates
│   ├── workflows/ci.yml        # GitHub Actions build + Playwright verification workflow
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── architecture/           # ARCHITECTURE.md and ANIMATION.md
│   ├── development/            # DEVELOPMENT_HISTORY.md and VERIFICATION.md
│   └── screenshots/            # Hero banner, animated preview.gif, 18 WebPs & gallery README
├── public/
│   ├── festival-mark.svg       # Custom rosette concept emblem
│   ├── fonts/                  # Local Cinzel & Manrope WOFF2 fonts + OFL-1.1 notices
│   ├── images/world/           # 18 original WebP environment & illustration plates
│   ├── rooms/                  # 5 procedural .glb props, 2 CC0 floor textures & ASSET-LICENSE.txt
│   └── sound/                  # Opt-in synthesized reveal.wav & tap.wav audio cues
├── scripts/
│   └── check.mjs               # Automated 5-viewport Playwright regression suite
├── src/
│   ├── components/
│   │   ├── bits/               # React Bits interactive visual components + LICENSE.md
│   │   ├── Accents.d.ts        # Type declarations for Accents.jsx
│   │   ├── Accents.jsx         # Lazy IntersectionObserver showcase & audio wrapper
│   │   ├── FestivalMenu.tsx    # Top dock, morphing dropdowns, mobile menu & RoomSearch
│   │   ├── Home.tsx            # 6-chapter native-scroll landing page
│   │   ├── HudIcon.tsx         # SVG icon primitives
│   │   ├── NightWorld.tsx      # Conditional WebGL room wrapper & lifecycle manager
│   │   └── foundry-ascii.txt   # ASCII scan artwork for Competition Chamber
│   ├── scenes/
│   │   └── night.ts            # Three.js renderer, GLTFLoader, GLSL shaders & disposal
│   ├── data.ts                 # Centralized festival identity, routes, rooms & events
│   ├── main.tsx                # App root, hash router, dialogs & local registration state
│   ├── route.ts                # Route re-export
│   └── style.css               # Responsive layout, scroll parallax & reduced-motion styles
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── THIRD_PARTY_NOTICES.md
├── index.html
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## Engineering and Performance

- **Route-Scoped Lazy Code Splitting:** `src/scenes/night.ts` (Three.js + `GLTFLoader`) is dynamically imported only when visiting a non-home destination without `?view=light`. React Bits components (`MaskedHeading`, `TechText`, `HoloCard`, `CircularCarousel`, `Topography`, `SwarmCursor`, `SplashCursor`, `ParticleText`, `ProfileCard`, `DriftWall`, `SplitFlapText`) are loaded via `React.lazy` and gated by `IntersectionObserver`.
- **Measured Bundle Footprint (`npm run build`):**
  - Core shell: `dist/assets/index-*.js` (`257.77 kB` minified / `81.07 kB` gzip) and `dist/assets/index-*.css` (`24.68 kB` / `7.14 kB` gzip).
  - On-demand WebGL module: `dist/assets/night-*.js` (`635.27 kB` minified / `162.11 kB` gzip), which triggers Vite's 500 kB chunk-size advisory.
- **Explicit GPU Resource Disposal:** Returning to `#home` or unmounting `NightWorld` executes `dispose()` in `src/scenes/night.ts`, canceling `requestAnimationFrame`, removing global listeners, traversing the scene to dispose every `BufferGeometry`, `Material`, and `Texture` (`release()`), calling `renderer.dispose()`, forcing context loss (`forceContextLoss()`), and detaching the canvas.
- **Adaptive Mobile & Desktop Rendering:** Pixel ratio is clamped to `1` below `800px` viewport width (`1.4` on desktop), antialiasing is disabled below `800px`, camera FOV widens from `50` to `61` on narrow viewports (`<700px`), and desktop-only cursor shaders (`SwarmCursor`, `SplashCursor`) require `(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)`.
- **Graceful Degradation & Reduced Motion:** Supports `?view=light` (zero WebGL bundle fetch), `webglcontextlost` fallback to CSS backdrops, and `(prefers-reduced-motion: reduce)` static headings and disabled parallax/particles.
- **No Unverified FPS Claims:** All runtime verification was performed locally via Playwright/Edge; hardware GPU frame rates on physical mobile devices are not claimed or guaranteed.

---

## Verification

Full verification evidence and logs are recorded in [docs/development/VERIFICATION.md](docs/development/VERIFICATION.md).

- **Production Build (`npm run build`):** `tsc --noEmit` and `vite build` passed (`exit code 0`, `67` modules transformed in `2.22s`).
- **Automated Browser Regression (`npm test`):** Passed in Microsoft Edge (`158.0.4370.61`) across `1366×768`, `390×844` (touch emulation), `768×1024` (reduced motion), `1440×900`, and `1920×1080` plus `?view=light#schedule`, verifying navigation, filters, gallery keyboard controls, registration validation, browser history, `RoomSearch`, sound toggle, zero horizontal overflow, and zero console/page/HTTP errors.
- **Manual & Scripted 15-Route Scroll Audit (`1920×1080`):** Confirmed `#home` native document scroll height (`6156 px`), wheel forward/backward scroll (`scrollY`: `0 → 900 → 2900 → 1400`), visibility and zero horizontal overflow across all 15 hash destinations, and visual inspection of all 18 captured screenshots.

### Known Issues & Remaining Limitations
- **Secondary Route Geometry:** Six secondary routes (`#journey`, `#days`, `#creative`, `#campus`, `#media`, `#team`) lack entries in `rooms` (`src/data.ts`) and display backdrop artwork + particles without room-specific 3D props.
- **Mobile Fixed Badge Overlap:** On `390×844` screens inside tall rooms such as `#gallery`, the fixed bottom-left `Unofficial concept` label can overlap lower list items during scroll.
- **Environment Scope:** Mobile touch verification used Playwright emulation rather than physical phones; Safari, Firefox, screen-reader audio output, and sustained physical-device frame rates remain untested.

---

## Roadmap

- Add dedicated procedural/GLB room presets or architectural framing for the six secondary hash routes (`#journey`, `#days`, `#creative`, `#campus`, `#media`, `#team`).
- Refine `Unofficial concept` footer/badge placement on narrow mobile viewports (`<= 480px`) to eliminate scroll overlap.
- Further split or optimize the lazy Three.js/GLTF chunk and add compressed `.glb` / KTX2 texture support.
- Expand physical mobile device, Safari, Firefox, and screen-reader accessibility testing.
- Remove unused legacy `lenis` package dependency and `HudIcon` import if no longer required.
- Add optional static deployment guides (GitHub Pages / Cloudflare Pages / Vercel) and multi-theme JSON presets.

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a branch or pull request:

1. Fork the repository and create a feature branch (`git checkout -b feat/your-improvement`).
2. Keep festival data modular inside `src/data.ts` and ensure WebGL/event resources are disposed cleanly.
3. Verify `npm run build` and `npm test` pass with zero errors.
4. Submit a pull request using the repository PR template.

---

## Acknowledgments and Licensing

- **Original Code & Project Assets:** Licensed under the [MIT License](LICENSE) (Copyright © 2026 Prince Kumar).
- **Third-Party Attribution:** See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for complete license details:
  - **[React Bits](https://github.com/DavidHDev/react-bits)** (`src/components/bits/`) — **MIT + Commons Clause License Condition v1.0** (application/website use permitted; standalone component redistribution prohibited).
  - **[Three.js](https://threejs.org/)** — MIT License.
  - **[GSAP](https://gsap.com/)** — Standard GreenSock License.
  - **[Magic UI](https://magicui.design/) / 21st.dev references** — MIT expanding-dot hover technique adapted in `src/style.css`.
  - **MotionSites** — Inspected strictly as conceptual/motion design references; no proprietary templates or source code redistributed.
  - **[Poly Haven](https://polyhaven.com/)** — CC0 1.0 Universal floor surface textures (`hangar_concrete_floor` by Dimitrios Savva, `marble_01` by Rob Tuytel).
  - **Google Fonts (`Cinzel`, `Manrope`)** — SIL Open Font License 1.1 (`public/fonts/`).

---

## Developer

**Prince Kumar**  
Electrical Engineering Student | Engineering Software & Creative Web Development  
GitHub: [https://github.com/iamprince3](https://github.com/iamprince3)

---

If you find this project useful, consider **starring the repository**, exploring the 3D implementation, reporting issues, or contributing improvements!
