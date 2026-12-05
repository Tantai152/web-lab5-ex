# PROJECT RULES - LAB 5 (EXERCISE 3.2)
**Topic:** Human-in-the-Loop Consent, `/public/llms.txt` & Modern React 9 Refactor (`lucide-react` + Tailwind CSS)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate `/public/llms.txt`, WebMCP HITL consent shim & modal UI, `sendSupportMessage` tool hook/handler, Appeal Feed UI, and `App.jsx` into focused files.

## 2. Tech Stack & Coding Standards
- **Frontend:** React 19 + Vite, Tailwind CSS (`@tailwindcss/vite`), and `lucide-react` icons.
- **Zero Legacy Packages:** Strictly NO `styled-components` or `phosphor-react`.

## 3. Architectural & Lab 3.2 Requirements
- **Human-in-the-Loop Safety (`client/src/tools/sendSupportMessage.js`):**
  - Strictly implement the Lab 3.2 slide specification:
    ```js
    const confirmed = await navigator.modelContext.requestUserInteraction({
      type: 'confirm',
      prompt: `Post public appeal to room ${roomId}: "${message}"?`
    });
    if (!confirmed) throw new Error('Action canceled by user');
    return await postMessageToApi(roomId, message);
    ```
  - Enforce `readOnlyHint: false` on `sendSupportMessage` when registering via `navigator.modelContext.registerTool()`.
  - Include an interactive **Prompt Injection Defense Simulator** button (e.g., an untrusted webpage snippet attempting to invoke `sendSupportMessage` silently without consent) so the user can reject the confirmation modal and verify `Action canceled by user`.
- **Agent Discoverability (`client/public/llms.txt`):**
  - Provide a well-structured `/public/llms.txt` documenting endpoints, WebMCP tool schemas, rate limits (`10 req/min`), and mandatory Human-in-the-Loop approval rules.

## 4. Target Directory Structure
```text
web-lab5-ex/
├── PROJECT_RULES.md
├── TASK_DECOMPOSITION.md
└── client/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── llms.txt
    └── src/
        ├── main.jsx
        ├── index.css
        ├── utils/
        │   └── webmcpHitlShim.js
        ├── tools/
        │   └── sendSupportMessage.js
        ├── components/
        │   ├── HitlConsentModal.jsx
        │   └── AgentGovernanceConsole.jsx
        └── App.jsx
