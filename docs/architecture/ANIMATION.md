# Motion & Shader Design

## Homepage Motion (`src/components/Home.tsx`, `src/style.css`)

- **Hero Typography Reveal:** On arrival (`prefers-reduced-motion: no-preference`), each letter of `SANDIPOTSAV` animates with a staggered `42ms` CSS delay (`@keyframes title-form`) translating upward with blur-to-crisp focus.
- **Scroll-Linked Chapter Travel:** A passive `scroll` listener computes normalized viewport progress `--travel` (`-1` to `1`) for visible sections via `requestAnimationFrame`. CSS binds `.chapter-art` vertical translation and subtle scale (`1.02` + `travel * 0.06`), `.chapter-copy` counter-parallax (`-30px`), and `.arrival .intro` recession.
- **Reduced Motion:** Under `@media (prefers-reduced-motion: reduce)`, chapter transforms and opacity stay static (`transform: none; opacity: 1`) and entrance keyframe animations are disabled.

## Room Motion & WebGL Shaders (`src/scenes/night.ts`)

1. **Entry Mist Shader (`mist`):** A clip-space `THREE.ShaderMaterial` quad (`renderOrder = 100`) blends dual sine-wave cloud turbulence over the room's accent tint during the first `1100ms` of entering a room, smoothly revealing the WebGL architecture and backdrop.
2. **Scroll-Damped Camera Path:** Document `scrollY` normalized over `scrollHeight - innerHeight` feeds `progress` with frame-rate-independent exponential damping (`1 - Math.exp(-8 * delta)`).
   - Standard rooms advance forward and slightly right along the central axis.
   - `#gaming` sweeps across the 3-console bank (`x` from `-1.3` to `+2.0`, `z` from `7` to `2.8`).
   - `#gallery` arcs along a curved exhibition radius (`arc = (progress - 0.45) * 0.95`) facing the three framed artworks.
3. **Chromatic Rim Gallery Shader:** In `exhibition` rooms (`#gallery`, `#partners`), `MeshBasicMaterial.onBeforeCompile` injects edge-weighted RGB channel separation and a subtle `0.17` perimeter highlight into `#include <map_fragment>`.
4. **Gallery Raycast Focus:** Clicking a 3D artwork plane in `#gallery` smoothly lerps the camera (`900ms` cubic smoothstep) to `3` units in front of the selected frame before dispatching `gallery-art` to open the full-viewport modal.
5. **Ambient Motion & Cursor Effects:**
   - Dust points rotate gently (`t * 0.000012`), competition torus rings rotate proportionally, and gaming monitor bars oscillate via `Math.sin`.
   - `RoomEffect` mounts `SwarmCursor` (`#gaming`), `SplashCursor` (`#creative`), and `ParticleText` (`#journey`) **only** when `(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)` matches and `?view=light` is absent.

## CSS & UI Transitions (`src/style.css`)

- **Morphing Navigation Submenus:** `.room-menu` transitions width and height (`0.25s`) and plays directional `.room-slide` blur/translate entry (`from-right` for `More`).
- **Expanding-Dot Entrance Hover:** `.gate-link` uses a radial `::before` pseudo-element scaling smoothly on hover/focus.
- **Room Backdrop Reveal:** `.room-backdrop` plays a `1.1s` blur-and-scale settle animation when entering any non-home destination.
