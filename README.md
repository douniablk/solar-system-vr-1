# Solar System VR

A real-time, interactive Solar System simulation that runs in the browser.

This project includes two complementary experiences:
- A rich Three.js simulation with procedural space visuals, orbiting planets, HUD, and controls (see [index.html](index.html)).
- A minimal A-Frame demo scene that loads GLB models and animates simple orbits (see [examples/demo-scene.html](examples/demo-scene.html)).

## Features
- Realistic starfield and Milky Way sky sphere (procedurally generated).
- The Sun, 8 planets, selected moons, and asteroid belt.
- Orbits visualization with show/hide toggle.
- Object inspection: click a body to update the HUD and show an info panel.
- Camera navigation with smooth `OrbitControls`.
- Playback controls: pause/resume, reset view, and adjustable simulation speed (1x/5x/10x).
- Responsive HUD styled for desktop and mobile.

## Tech Stack
- Three.js (ES Modules via CDN import map) in [index.html](index.html).
- A-Frame 1.2.0 for the demo in [examples/demo-scene.html](examples/demo-scene.html).
- Plain HTML/CSS/JS, no build step required.

## Project Structure
- [index.html](index.html): Main Three.js experience (no bundler needed; served over HTTP).
- [examples/demo-scene.html](examples/demo-scene.html): Minimal A-Frame sample using GLB models.
- [css/styles.css](css/styles.css): Basic styles for the A-Frame demo and UI helpers.
- [js/main.js](js/main.js): Script used by the A-Frame demo to spawn and animate bodies.
- [js/aframe-components.js](js/aframe-components.js): Example custom A-Frame components (not wired by default).
- assets/models/: GLB and GLTF models (Sun, Earth, Moon, placeholder).

## Prerequisites
- Node.js 16+ recommended.
- A simple static HTTP server (due to ES module imports). You can use:
  - `npx http-server` (no install), or
  - VS Code Live Server extension, or
  - Install globally: `npm i -g http-server`.

## Usage (Three.js experience)
- Click any visible body (planet/moon/Sun) to:
  - Update the HUD with name, radius, distance, period, temperature, and moons.
  - Show an info panel with a short description.
- Use the on-screen buttons:
  - Reset View: Repositions the camera and target.
  - Pause/Resume: Toggles animation.
  - Speed: Cycles simulation speed (1x → 5x → 10x).
  - Show/Hide Orbits: Toggles orbit line visibility.

### Mouse/Touch Controls
- Orbit: Left-drag
- Pan: Right-drag (or two-finger drag on touchpads)
- Zoom: Mouse wheel / pinch

## A‑Frame Demo
Open [examples/demo-scene.html](examples/demo-scene.html). It loads models from [assets/models](assets/models) and performs simple scripted orbits via [js/main.js](js/main.js). This is a lightweight showcase of using A‑Frame with GLB assets.

> Note about [js/aframe-components.js](js/aframe-components.js): it registers custom components using `AFRAME`, but uses `require()` in its current form. To use it in the browser, adapt it to the global `AFRAME` (remove `require`) or bundle it with a build tool.

## Immersion & VR Concepts
- Presence and scale: Large‑scale sky sphere and distant starfield support spatial presence; planetary sizes are stylized for readability while keeping relative feel.
- Depth cues: Parallax starfield, orbital motion, soft lighting, and shadows enhance depth perception in headset and desktop.
- Interaction model: Simple gaze/click selection via raycasting carries over naturally to VR; controller raycasters can be added in A‑Frame.
- Locomotion: Desktop uses orbit/pan/zoom. In VR, current demo emphasizes comfortable, stand‑in‑place observation. Teleportation can be added (e.g., A‑Frame `teleport-controls`).
- Comfort: Smooth, low‑acceleration motions, stable horizon, and limited camera snapping reduce motion sickness risk.
- Performance: For VR, target 72/90Hz. Tune star/asteroid counts, geometry segments, and shadows on low‑end devices.



