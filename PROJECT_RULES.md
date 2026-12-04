# PROJECT RULES - LAB 5 (EXERCISE 0.1)
**Topic:** Pure `useReducer` & Split Context (`AppStateContext` vs. `AppDispatchContext`)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Strictly execute ONE task and output ONE file per prompt as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate reducer logic, split context providers, custom consumer hooks, and isolated UI components into dedicated files.
- **No Unsolicited Files:** Do not generate extra files outside the defined directory structure.

## 2. Tech Stack & Coding Standards
- **Framework:** React 19 + Vite (JavaScript `.jsx` / `.js`).
- **Styling:** Pure CSS with CSS custom properties (`[data-theme="dark"]` and `[data-theme="light"]`).
- **Components:** 100% Functional Components.

## 3. Architectural & Lab 0.1 Requirements
- **Pure Reducer (`src/reducers/appReducer.js`):**
  - Strictly pure `appReducer(state, action)` returning new state objects without mutating inputs or executing DOM side effects (`document.documentElement.dataset.theme` MUST NOT appear inside the reducer).
  - Support actions: `TOGGLE_THEME` (inverts `'dark'` <-> `'light'`), `SET_TAB` (`'reels'`, `'live'`, `'agents'`), and `INCREMENT_LIVE_TICK` (simulating frequent live updates to prove dispatch-only consumers do not re-render).
- **Split Context Providers (`src/context/AppProvider.jsx`):**
  - Export `AppStateContext = createContext(null)` and `AppDispatchContext = createContext(null)`.
  - Initialize `useReducer(appReducer, { theme: 'dark', activeTab: 'reels', liveTick: 0 })`.
  - Synchronize `document.documentElement.dataset.theme = state.theme` inside a `useEffect` in `AppProvider` (never inside the reducer).
- **Legacy Bug Fixes & Render Isolation:**
  - Replace all legacy `class=` typos with valid JSX `className=`.
  - Demonstrate that `DispatchControls` (consuming only `AppDispatchContext`) stays at `1 render` even when `StateViewer` (consuming `AppStateContext`) re-renders repeatedly on theme toggles, tab switches, and live ticks.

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
        ├── reducers/
        │   └── appReducer.js
        ├── context/
        │   ├── AppProvider.jsx
        │   └── useAppContexts.js
        ├── components/
        │   ├── DispatchControls.jsx
        │   └── StateViewer.jsx
        └── App.jsx
