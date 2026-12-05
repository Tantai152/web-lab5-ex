# PROJECT RULES - LAB 5 (EXERCISE 2.2)
**Topic:** MongoDB Change Streams & Token-Verified API (Express 5 + Mongoose 8 + Pusher Server)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate env config, Mongoose `Message` model, Pusher server client, Firebase ID token verification middleware, MongoDB Change Stream watcher, Express 5 message router, and server entrypoint into focused files.

## 2. Tech Stack & Coding Standards
- **Backend:** Node.js + Express 5 (`express: ^5.0.0`), Mongoose 8 (`mongoose: ^8.0.0`), `pusher` (server SDK), `firebase-admin`, `dotenv` using ES Modules (`"type": "module"`).
- **Production Security:** Load all Pusher, MongoDB, and Firebase credentials strictly via `process.env` (zero hardcoded secrets).

## 3. Architectural & Lab 2.2 Requirements
- **Normalized `Message` Schema (`server/models/Message.js`):**
  - Fields: `roomId` (String, required, index), `senderUid` (String, required), `senderName` (String, required), `role` (String, enum `['user', 'moderator', 'agent']`, default `'user'`), `text` (String, required, trim), and `{ timestamps: true }`.
- **MongoDB Change Streams (`server/streams/changeStream.js`):**
  - Watch `Message.watch([{ $match: { operationType: 'insert' } }])`.
  - On `'change'` event, extract `const doc = change.fullDocument;` and broadcast via `await pusher.trigger(\`room-${doc.roomId}\`, 'chat-message', { _id: doc._id.toString(), text: doc.text, senderName: doc.senderName, role: doc.role, createdAt: doc.createdAt })`.
  - Gracefully catch standalone MongoDB non-replica-set warnings so local development never crashes silently.
- **Token-Verified API (`server/middleware/verifyFirebaseToken.js` & `server/routes/messages.js`):**
  - Verify `Authorization: Bearer <idToken>` using Firebase Admin `verifyIdToken()` (with a clearly documented `DEV_ALLOW_MOCK_TOKEN=true` fallback for offline grading without a service account JSON).
  - `POST /api/v2/messages`: Persists the normalized `Message` document to MongoDB (triggering the Change Stream -> Pusher pipeline automatically).

## 4. Target Directory Structure
```text
web-lab5-ex/
├── PROJECT_RULES.md
├── TASK_DECOMPOSITION.md
└── server/
    ├── .env.example
    ├── package.json
    ├── config/
    │   ├── db.js
    │   └── pusher.js
    ├── models/
    │   └── Message.js
    ├── middleware/
    │   └── verifyFirebaseToken.js
    ├── streams/
    │   └── changeStream.js
    ├── routes/
    │   └── messages.js
    └── index.js
