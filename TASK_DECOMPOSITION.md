#### File 2: `TASK_DECOMPOSITION.md`
```markdown
# TASK DECOMPOSITION - EXERCISE 0.1

Execute each task sequentially (1 prompt = 1 task). Mark `[x]` once verified.

- [ ] **Task 1: Project Scaffold (`client/package.json`, `client/vite.config.js`, `client/index.html`, `client/src/main.jsx`)**
  - Setup Vite + React 19 (render `<App />` cleanly so render counters accurately reflect Split Context isolation).
- [ ] **Task 2: Theme Variables & Split-Context Dashboard CSS (`client/src/index.css`)**
  - Style `[data-theme="dark"]` and `[data-theme="light"]` CSS variables, valid `className` layouts, cards, buttons, and render-count badges.
- [ ] **Task 3: Pure Reducer Function (`client/src/reducers/appReducer.js`)**
  - Implement side-effect-free `appReducer(state, action)` handling `TOGGLE_THEME`, `SET_TAB`, and `INCREMENT_LIVE_TICK`.
- [ ] **Task 4: Split Context Providers (`client/src/context/AppProvider.jsx`)**
  - Create `AppStateContext` and `AppDispatchContext`, wire `useReducer`, and sync `document.documentElement.dataset.theme` via `useEffect`.
- [x] **Task 5: Safe Context Consumer Hooks (`client/src/context/useAppContexts.js`)**
  - Export `useAppState()` and `useAppDispatch()` with boundary error checks.
- [x] **Task 6: Dispatch-Only Consumer Component (`client/src/components/DispatchControls.jsx`)**
  - Consume ONLY `useAppDispatch()` to trigger theme toggles, tab switches, and live ticks while tracking its own render count (stays locked at 1 render).
- [ ] **Task 7: State Consumer Component (`client/src/components/StateViewer.jsx`)**
  - Consume `useAppState()` to display active theme, tab, live tick counter, and its own re-render count.
- [ ] **Task 8: Root Application Assembly (`client/src/App.jsx`)**
  - Wrap `DispatchControls` and `StateViewer` inside `AppProvider` using clean JSX `className` attributes.
