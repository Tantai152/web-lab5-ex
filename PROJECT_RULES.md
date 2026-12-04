# PROJECT RULES - LAB 5 (EXERCISE 0.2)
**Topic:** Zero-Effect Pagination & CSS Container Queries (`EvidenceGrid` & Responsive Layout)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as specified in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate mock clip dataset, responsive container-query CSS, `EvidenceCard`, `EvidenceGrid`, pagination controls, and `App.jsx` into focused single-responsibility files.

## 2. Tech Stack & Coding Standards
- **Framework:** React 19 + Vite (JavaScript `.jsx` / `.js`).
- **Styling:** Pure CSS with `100dvh`, CSS Container Queries (`container-type: inline-size`, `@container`), and WCAG `44x44px` minimum touch targets.

## 3. Architectural & Lab 0.2 Requirements
- **Zero-useEffect Law (`src/components/EvidenceGrid.jsx`):**
  - Strictly NO `useEffect` for slicing or syncing pagination state.
  - Derive `totalPages`, `startIdx`, and `visibleItems` synchronously during the render pass:
    - `const totalPages = Math.ceil(clips.length / pageSize) || 1;`
    - `const startIdx = (page - 1) * pageSize;`
    - `const visibleItems = clips.slice(startIdx, startIdx + pageSize);`
  - Bind stable keys `key={clip._id}` on every `<EvidenceCard />`.
- **Fix React 8 Bugs (`src/App.jsx`):**
  - Initialize clip list state properly with `useState([])` (or seeded array) so `.length` and `.slice()` never throw on initial render.
  - Support dynamic `pageSize` switching (e.g., 4, 6, 8) and page navigation without extra render cascades.
- **Fix React 7 Layout (`src/index.css`):**
  - Eliminate rigid `800px` fixed widths.
  - Use `min-height: 100dvh`, `container-type: inline-size` on `.evidence-container`, `@container` breakpoints adapting `.grid-layout` columns based on container width, and `min-width: 44px; min-height: 44px;` on all interactive pagination buttons.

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
        │   └── mockClips.js
        ├── components/
        │   ├── EvidenceCard.jsx
        │   ├── EvidenceGrid.jsx
        │   └── PaginationControls.jsx
        └── App.jsx
