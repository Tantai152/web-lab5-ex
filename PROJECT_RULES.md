# PROJECT RULES - LAB 5 (EXERCISE 3.1)
**Topic:** Exposing React Tools via W3C WebMCP `navigator.modelContext`

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate telemetry clips dataset, WebMCP runtime shim/inspector helper, `useEvidenceMcp` hook, Copilot Agent Console UI, and root `App.jsx` into focused single-responsibility files.

## 2. Tech Stack & Coding Standards
- **Frontend:** React 19 + Vite (JavaScript `.jsx` / `.js`), pure modern CSS.
- **W3C WebMCP 2026 Compliance:** Strictly implement `navigator.modelContext.registerTool()` and `navigator.modelContext.unregisterTool()` with `readOnlyHint: true` for non-mutating client-side query tools.

## 3. Architectural & Lab 3.1 Requirements
- **WebMCP Hook (`client/src/hooks/useEvidenceMcp.js`):**
  - Strictly match the Lab 3.1 slide specification:
    ```js
    useEffect(() => {
      if (!('modelContext' in navigator)) return;

      navigator.modelContext.registerTool({
        name: 'searchEvidenceClips',
        description: 'Query FPS telemetry and handcam clips by player',
        parameters: {
          type: 'object',
          properties: { player: { type: 'string' } }
        },
        readOnlyHint: true,
        execute: async ({ player }) => queryClips(player)
      });

      return () => navigator.modelContext.unregisterTool('searchEvidenceClips');
    }, []);
    ```
  - Hold latest `queryClips` in a `useRef` so the effect dependency array stays `[]` without re-registering on every render.
- **Interactive Browser Copilot Simulator (`client/src/utils/webmcpShim.js` & `client/src/components/AgentCopilotPanel.jsx`):**
  - Provide a non-invasive W3C `navigator.modelContext` polyfill when running in browsers where the experimental flag is disabled, exposing registered tools, JSON schema, `readOnlyHint` badge, and live tool execution results so the user can invoke `searchEvidenceClips` interactively and verify `unregisterTool` on unmount.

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
        │   └── telemetryClips.js
        ├── utils/
        │   └── webmcpShim.js
        ├── hooks/
        │   └── useEvidenceMcp.js
        ├── components/
        │   ├── ClipsTable.jsx
        │   └── AgentCopilotPanel.jsx
        └── App.jsx
