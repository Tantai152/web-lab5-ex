# PROJECT RULES - LAB 5 (EXERCISE 2.1)
**Topic:** Killing the Slide 16 WebSocket Leak & Firebase v10+ Modular SDK

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate environment template, Firebase v10+ Modular config, `useRealtimeRoom` hook, Room Chat UI, and root `App.jsx` into focused single-responsibility files.

## 2. Tech Stack & Coding Standards
- **Frontend:** React 19 + Vite (JavaScript `.jsx` / `.js`), `pusher-js`, `firebase` (v10+ Modular SDK).
- **Zero Secret Exposure:** Never hardcode Pusher keys or Firebase credentials in source code. Load all keys strictly via `import.meta.env.VITE_*` with safe fallback demo mode when env keys are placeholders.

## 3. Architectural & Lab 2.1 Requirements
- **Strict WebSocket Teardown (`client/src/hooks/useRealtimeRoom.js`):**
  - Implement `export function useRealtimeRoom(roomId, onMessage)` matching the Lab 2.1 slide specification:
    - Hold the latest `onMessage` callback in a `useRef` (`onMessageRef.current = onMessage`) so the effect dependency array stays strictly `[roomId]` without stale closures or socket reconnect loops.
    - Instantiate `new Pusher(import.meta.env.VITE_PUSHER_KEY, { cluster: import.meta.env.VITE_PUSHER_CLUSTER })`, subscribe to `` `room-${roomId}` ``, and bind `'chat-message'`.
    - Return cleanup function calling `channel.unbind_all()`, `client.unsubscribe(\`room-${roomId}\`)`, and `client.disconnect()`, while logging lifecycle teardown events for screenshot verification.
- **Firebase v10+ Modular Auth (`client/src/config/firebase.js`):**
  - Import `{ initializeApp }` from `'firebase/app'` and `{ getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged }` from `'firebase/auth'`.
  - Never use legacy `firebase.auth()` v8 namespace calls.

## 4. Target Directory Structure
```text
web-lab5-ex/
├── PROJECT_RULES.md
├── TASK_DECOMPOSITION.md
└── client/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── index.css
        ├── config/
        │   └── firebase.js
        ├── hooks/
        │   └── useRealtimeRoom.js
        ├── components/
        │   ├── AuthBar.jsx
        │   └── RealtimeRoomPanel.jsx
        └── App.jsx
