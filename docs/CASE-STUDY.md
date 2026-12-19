# SANDIPOTSAV 2027: spatial festival navigation

## Goal

Make an event programme easy to scan on mobile without losing the sense of arrival that a festival site can create. Keep route and event information separate from scene construction so another team can adapt the template.

## Architecture

~~~mermaid
flowchart LR
  A[Browser location hash] --> B[React app shell]
  C[Central festival data] --> B
  B --> D[Home: native-scroll story]
  B --> E[Room: lazy WebGL scene]
  B --> F[Search, schedule and dialogs]
  E --> G[Static backdrop in light mode or context loss]
~~~

## Development walkthrough

1. Build six native-scroll chapters and a shared dock. Use URL hashes so destinations have stable anchors and browser history.
2. Mount Three.js only on spatial room routes. Release scene resources when leaving a room; keep the home experience independent of the renderer.
3. Connect camera motion and shader transitions to each room. Leave accessible text and visual fallbacks available for reduced-motion settings.
4. Add programme filtering, room search, keyboard gallery controls and a demonstration registration flow.
5. Capture the real browser walkthrough and desktop/mobile screenshots after the documented Edge/Playwright checks.

## Evidence and limits

| Evidence | What to review |
| --- | --- |
| [Actual animated browser capture](screenshots/preview.gif) | Homepage movement, Events menu, Cultural Arena entry and gallery |
| [Original screenshots](screenshots/README.md) | Navigation, festival rooms, registration concept and narrow layouts |
| [Architecture](architecture/ARCHITECTURE.md) | Application and renderer lifecycle |
| [Animation notes](architecture/ANIMATION.md) | Camera and shader effects |
| [Verification](development/VERIFICATION.md) | Recorded build and browser checks, rather than claimed physical-device performance |

The captures document a prototype, not a deployed registration service. The repository records that some secondary routes have static artwork rather than 3D props, and lists a small-screen overlap issue. This presentation update did not change the application or rerun its test suite.
