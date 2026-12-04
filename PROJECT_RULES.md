# PROJECT RULES - LAB 5 (EXERCISE 1.1)
**Topic:** 60fps Vertical Reels & `IntersectionObserver` (Zero-Dep Short-Video Frontend)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate Reels sample dataset, scroll-snap & keyframe marquee CSS, `ReelCard` (with `IntersectionObserver`), `ReelsFeed`, and `App.jsx` into focused files.

## 2. Tech Stack & Coding Standards
- **Framework:** React 19 + Vite (JavaScript `.jsx` / `.js`).
- **Zero-Dep UI:** Strictly NO `react-ticker`, `MUI v4`, or external animation/icon libraries. Use native CSS `@keyframes` marquee and semantic HTML `<button>` elements with ARIA labels and `44x44px` touch targets.

## 3. Architectural & Lab 1.1 Requirements
- **Viewport & Scroll-Snap Layout (`src/index.css`):**
  - `.reels-feed`: `height: 100dvh; overflow-y: scroll; scroll-snap-type: y mandatory;`.
  - `.reel-card`: `height: 100dvh; scroll-snap-align: start; position: relative;`.
  - `.reel-video`: `width: 100%; height: 100%; object-fit: cover;`.
  - Native CSS `@keyframes marquee` scrolling the audio track ticker smoothly at 60fps.
- **Auto-Play Lifecycle (`src/components/ReelCard.jsx`):**
  - Use `videoRef` and `containerRef` with `IntersectionObserver` at `{ threshold: 0.75 }`:
    - When `entry.isIntersecting` is true: call `videoRef.current?.play().catch(() => {})` and update playing indicator state.
    - When `entry.isIntersecting` is false: call `videoRef.current?.pause()` and update playing indicator state.
    - Clean up via `return () => observer.disconnect();`.
  - Include reliable public sample MP4 video streams (`muted`, `loop`, `playsInline`) plus interactive Mute/Unmute, Play/Pause tap, and Endorse (`+1`) semantic buttons (`min-width: 44px; min-height: 44px;`).

## 4. Target Directory Structure
```text
web-lab5-ex/
├── PROJECT_RULES.md
├── TASK_DECOMPOSITION.md
└── client/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── index.css
        ├── data/
        │   └── mockReels.js
        ├── components/
        │   ├── ReelCard.jsx
        │   └── ReelsFeed.jsx
        └── App.jsx
