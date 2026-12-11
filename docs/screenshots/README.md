# Screenshot Gallery

All screenshots below were captured directly from the running production build (`npm run build && npm run preview`) in Microsoft Edge via Playwright after fonts, WebGL rooms, and entrance animations settled.

## Desktop — Homepage & Navigation (`1920 × 1080` & `1440 × 900`)

| Capture | Description |
|---|---|
| ![Cinematic Homepage](01-homepage.webp)<br>**01 — Cinematic Homepage (`1920×1080`)** | Arrival hero featuring the sunset floating-academy artwork, Cinzel character-staggered display title, primary header dock, and scroll indicator. |
| ![Festival Floor 1440p](18-festival-floor-1440.webp)<br>**02 — Festival Floor Chapter (`1440×900`)** | Native normal-flow parallax scroll chapter on `#home` linking directly to Cultural Arena, Gaming Arena, and Competition Chamber. |
| ![Central Hall Branding](02-branding-central-hall.webp)<br>**03 — Central Hall & Particle Branding (`1920×1080`)** | `#journey` destination combining three perspective hall portals with interactive `ParticleText` branding. |
| ![Main Navigation](03-main-navigation.webp)<br>**04 — Main Navigation (`1920×1080`)** | Top navigation bar with the morphing `More` submenu (`About`, `Sponsors`, `Contact Us`) and destination preview thumbnail. |
| ![Events Navigation](04-events-navigation.webp)<br>**05 — Events Navigation (`1920×1080`)** | Top navigation `Events` dropdown previewing `Cultural Arena`, `Gaming Arena`, and `Competition Chamber`. |
| ![Closing Scene](14-closing-scene.webp)<br>**06 — Closing Scene (`1920×1080`)** | Final `#home` chapter featuring the moonlit gateway backdrop, `Registration` trigger, and `Contact & FAQs` link. |

## Desktop — Interactive 3D Chambers (`1920 × 1080`)

| Capture | Description |
|---|---|
| ![Cultural Arena](05-cultural-arena.webp)<br>**07 — Cultural Arena (`#events`)** | `ornamental-processional-gate.glb`, crimson stage wings, `MaskedHeading`, category selector, and `HoloCard` showcase. |
| ![Gaming Arena](06-gaming-arena.webp)<br>**08 — Gaming Arena (`#gaming`)** | Procedural cyan 3D console bank with animated equalizer bars, `TechText` heading, `SwarmCursor` desktop effect, and format selector. |
| ![Competition Chamber](07-competition-chamber.webp)<br>**09 — Competition Chamber (`#competitions`)** | `industrial-stage.glb`, rotating copper torus rings, ASCII scan accent, `TechText`, and `HoloCard`. |
| ![Schedule Chamber](08-schedule-chamber.webp)<br>**10 — Schedule Chamber (`#schedule`)** | `kinetic-orbit-relic.glb`, orbital rings, `SplitFlapText` day board, day tabs, category filter, and expandable session rows. |
| ![Immersive Gallery](09-immersive-gallery.webp)<br>**11 — Immersive Gallery (`#gallery`)** | `violet-exhibition.glb`, curved 3D exhibition wall with GLSL chromatic-rim image planes (clickable via raycaster), and `CircularCarousel`. |
| ![About Environment](10-about.webp)<br>**12 — About Environment (`#about`)** | `floating-bronze-pavilions.glb`, colonnade geometry, and institutional summary with links to `#campus` and the 2026 university record. |
| ![Sponsors Environment](11-sponsors.webp)<br>**13 — Sponsors Environment (`#partners`)** | `violet-exhibition.glb`, `ProfileCard` displaying pending 2027 committee status, and sponsor placeholder state. |
| ![Contact Environment](12-contact.webp)<br>**14 — Contact & FAQs (`#contact`)** | Colonnade 3D geometry, official university enquiry address, social links, and expandable FAQ disclosures. |
| ![Registration Interface](13-registration.webp)<br>**15 — Registration Demo Modal** | Native `<dialog>` preview registration interface generating a local React-state pass with zero personal data collection. |

## Mobile Experience (`390 × 844`)

| Mobile Homepage | Mobile Navigation | Mobile Gallery |
|---|---|---|
| ![Mobile Homepage](15-mobile-homepage.webp) | ![Mobile Navigation](16-mobile-navigation.webp) | ![Mobile Gallery](17-mobile-gallery.webp) |
| Touch-ready hero framing with responsive `clamp()` Cinzel title and compact header. | Mobile `Menu` drawer expanded with the `Events` preview submenu. | Responsive `#gallery` layout pairing WebGL canvas (`dpr=1`, `fov=61`) with `CircularCarousel`. |
