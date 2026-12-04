# PROJECT RULES - LAB 5 (EXERCISE 1.2)
**Topic:** Express 5 & Mongoose 8 Atomic `$inc` (Reels Backend & Concurrency Guard)

## 1. Workflow & Anti-Monolithic Constraints
- **Atomic Execution:** Execute tasks sequentially and perform an atomic Git commit after every single task as defined in `TASK_DECOMPOSITION.md`.
- **No Monolithic Code:** Separate Mongoose connection config, `Reel` schema/model, Express 5 router, central error middleware, Express server entrypoint, and concurrency verification script into focused files.

## 2. Tech Stack & Coding Standards
- **Backend:** Node.js + Express 5 (`express: ^5.0.0`) + Mongoose 8 (`mongoose: ^8.0.0`) using ES Modules (`"type": "module"`).
- **Modern Async/Await Only:** Zero legacy Mongoose callbacks (`Model.find(..., (err, doc) => ...)`). Zero obsolete Mongoose connection flags (`useNewUrlParser`, `useUnifiedTopology`).

## 3. Architectural & Lab 1.2 Requirements
- **Schema Correction (`server/models/Reel.js`):**
  - Replace legacy `likes: String` with validated numeric field:
    `endorsements: { type: Number, default: 0, min: 0 }`.
  - Include `title`, `author`, `videoUrl`, and `{ timestamps: true }`.
- **Atomic Concurrency Guard (`server/routes/reels.js`):**
  - Implement `GET /api/v2/reels` (auto-seeding 2 sample reels if collection is empty so endpoints are immediately testable).
  - Implement `PATCH /api/v2/reels/:id/endorse` strictly matching the Lab 1.2 slide specification:
    - Validate `mongoose.isValidObjectId(req.params.id)` (return `400` if invalid).
    - Execute `await Reel.findByIdAndUpdate(req.params.id, { $inc: { endorsements: 1 } }, { new: true, runValidators: true })`.
    - Return `404` JSON `{ error: 'Reel not found' }` when `!updated`; otherwise return `res.json(updated)`.
- **Concurrency Verification Script (`server/scripts/testConcurrency.js`):**
  - Fire 25 parallel `PATCH /api/v2/reels/:id/endorse` requests using `Promise.all` and assert that `finalEndorsements === initialEndorsements + 25` (zero lost updates).

## 4. Target Directory Structure
```text
web-lab5-ex/
├── PROJECT_RULES.md
├── TASK_DECOMPOSITION.md
└── server/
    ├── .env.example
    ├── package.json
    ├── config/
    │   └── db.js
    ├── models/
    │   └── Reel.js
    ├── routes/
    │   └── reels.js
    ├── middleware/
    │   └── errorHandler.js
    ├── scripts/
    │   └── testConcurrency.js
    └── index.js
