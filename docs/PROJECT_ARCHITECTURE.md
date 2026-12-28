# Project Architecture

Study Island has two browser apps and one backend API. The student game and Teacher Panel are separate Vite projects; they share JSON data and talk to the same FastAPI backend. There is no shared TypeScript source between the apps.

## Applications

| Part | Folder | Main tools | Entry point |
| --- | --- | --- | --- |
| Student game | `island-game/` | TypeScript, Three.js, Vite, WebGL | `index.html` loads `src/main.ts` |
| Teacher Panel | `teacher-platform/` | React, TypeScript, Vite | `index.html` loads `src/main.tsx` |
| Backend API | `backend/` | Python, FastAPI, PostgreSQL 18, Tesseract | `backend/serve.py` starts API on port 8017 |
| Shared data | `shared/` | JSON | `questions.json`, `english-topics.json` |

The root also contains a working legacy 2D game (`index.html`, `style.css`, `game.js`), kept unchanged as a reference. `unity-game/` is a folder skeleton for a future Unity port; it has no C# game code yet.

Data flow:

```text
Teacher Panel (5173) ── sign in / register / CSRF ──┐
        │                                             │
        │ /api via Vite proxy                         ▼
        └──────────────────────────────────► FastAPI backend (8017) ──► PostgreSQL (55432 local or DATABASE_URL)
                                                             ▲
        ┌────────────────────────────────────────────────────┘
Student game (5174) ── student sign-in / tests / results ───┘
```

## Backend architecture

`backend/app/` is split by responsibility so routes stay small and security checks are centralized:

| Module | Responsibility |
| --- | --- |
| `config.py` | Environment variables, defaults, CORS origins, cookie/session/rate-limit settings, local paths, production detection. |
| `db.py` | PostgreSQL connection helper, migration runner (`schema_migrations`), topic seeding. |
| `runtime.py` | Local bundled PostgreSQL startup/creation for development only. |
| `security.py` | Argon2id hashing/verification, password/login rules, session and CSRF token creation, SHA-256 hashing, constant-time compare. |
| `schemas.py` | Pydantic request bodies with strict validation and extra fields forbidden. |
| `errors.py`, `utils.py` | Shared API error shape, timestamps, IDs and safe helpers. |
| `auth_service.py` | Registration, login, session lookup/revocation, public user mapping, rate-limit checks, cookie options. |
| `deps.py` | FastAPI dependencies: current session, teacher/student role checks, CSRF verification. |
| `validation.py` | Question/test validation, lifecycle rules, server-side grading. |
| `english_service.py` | Classes, tests, student accounts, attempts, results and ownership checks for every business operation. |
| `documents.py` | PDF (PyMuPDF), DOCX (python-docx) and image (Tesseract) extraction. |
| `routers/auth.py` | `/api/auth/teacher/register`, `/login`, `/logout`, `/me`. |
| `routers/public.py` | `/api/health`, `/api/english/topics`. |
| `routers/teacher.py` | Teacher classes, tests, extraction, student accounts and attempt review. |
| `routers/student.py` | Student classes, published tests, start, submit, result and review. |
| `main.py` | App wiring, CORS with credentials, security headers, validation-error shape, lifespan init. |

### Authentication and authorization flow

1. **Register/login:** credentials are verified against the Argon2id hash in `user_credentials`. A random session token is generated; only its SHA-256 hash is stored in `auth_sessions`. The token is set in an `HttpOnly` cookie; the CSRF token is returned in the JSON body.
2. **Every request:** `deps.get_session` reads the cookie, hashes the token and looks up a non-expired session joined to credentials/display name. No role, teacher ID or student ID is trusted from the client.
3. **Roles:** `require_teacher`/`require_student` return `403` for a valid session of the wrong role; missing/expired/tampered sessions return `401`.
4. **Writes:** `require_teacher_write`/`require_student_write` also verify `X-CSRF-Token` against the session's CSRF token. Login and registration are exempt. Logout uses `verify_csrf`.
5. **Ownership:** `english_service.py` checks that a teacher owns the class/student/test/attempt, or that a student belongs to the class and owns the attempt. Another user's object is rejected.
6. **Responses:** user payloads contain only `id`, `role`, `display_name` and `login`; password hashes are never serialized. Student published payloads omit answers/explanations until server grading.
7. **Rate limits:** login failures and registration attempts are counted in `auth_failures`; limits return `429` with `Retry-After`.

### Database and migrations

Migrations are plain SQL files in `backend/migrations/` and run once each through `schema_migrations`:

- `001_initial_schema.sql`: idempotent baseline for domain tables.
- `002_auth_sessions.sql`: `user_credentials`, `auth_sessions`, `auth_failures`.
- Rollback: `backend/migrations/rollback/002_auth_sessions.sql`.

Domain tables: `teachers`, `classes`, `students`, `english_topics`, `tests`, `test_questions`, `test_assignments`, `student_attempts`, `student_answers`. Existing rows are kept by migrations. Local mode starts bundled PostgreSQL; external `DATABASE_URL` mode runs migrations against the managed database and never starts a local server. See [DATABASE_MIGRATIONS.md](DATABASE_MIGRATIONS.md).

### Teacher business rules

- A teacher syncs local class names into backend classes owned by that teacher; duplicate teacher+class names are rejected/handled by validation.
- Tests belong to a teacher and are created as `draft`, approved, then published; editing resets to `draft`; publish requires `approved`; unpublish returns to `draft`. Published tests cannot be edited or deleted until unpublished.
- Student accounts are created by a teacher only for a class that teacher owns. Usernames are globally unique; passwords are Argon2id-hashed. Updating/deleting a student is restricted to the owning teacher; deleting removes credentials and sessions. Password reset revokes that student's sessions.
- Attempt review is limited to submissions in the teacher's own classes. The detail includes student answers and correct answers for teacher review; students never see another student's attempts.

### No-AI document extraction and generators

The backend uses deterministic tools only: PyMuPDF, python-docx, Tesseract OCR and fixed template/generator logic in the Teacher Panel. Uploaded text is never converted into questions automatically. No AI, LLM, paid AI API, local model or AI OCR is used.

### Cloud-ready configuration

- Environment variables control database URL, environment, host/port, CORS, cookie flags, session lifetime and rate limits (`docs/ENVIRONMENT.md`).
- CORS allows only configured origins with credentials; security headers are set on every response; `/api/` responses use `Cache-Control: no-store`.
- Health check: `GET /api/health`.
- Production defaults to `Secure` cookies; local defaults work over HTTP.
- No deployment was performed; local PostgreSQL stays on `127.0.0.1`. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Student game (`island-game/`)

```text
src/main.ts
  ├── creates HUD and panels
  ├── creates GameController
  ├── creates World (Three.js scene and input)
  └── starts animation frame loop

UI events ──> GameController ──> core rules ──> new GameState
                     │                            ├── localStorage game save
                     ├── update World             └── refresh HUD/panels
                     └── open/close panels
```

- `src/core/`: game types, balance values, question bank loading/selection, scoring, XP, purchasing rules, save/load helpers. Core rules do not depend on Three.js or the UI.
- `src/game/`: 3D scene, camera, island shape, terrain/water, buildings/decorations, placement, models, effects, wildlife, zones and quest actors.
- `src/game/quests/`: pure quest model, registry, objective rules, persistence, `QuestManager`.
- `src/learning/`: English-only learning content (16 topics, 80 questions), quiz engine, mastery, mistake review, local storage, lesson service, and `data/english.ts`.
- `src/learning/components/`: Learning Panel, category/topic selectors, lesson, quiz/results, progress, mistake review, and `TestsView.ts` for authenticated server tests.
- `src/learning/english-test-service.ts`: typed student API client. Uses `fetch` with cookie credentials (`include`), keeps the CSRF token in memory, calls `/api/auth/login`, `/logout`, `/me`, `/api/english/student/classes`, `/student/tests`, `/start`, `/submit`, `/result`, `/review`.
- `src/ui/`: HUD and panels; `src/ui/quests/`: Quest Panel, cards, tracker, notifications.
- Styles: `src/styles.css`, `src/hud.css`, `src/quests.css`, `src/learning.css`.

### Game learning, Quest, HUD and saves

- Study rounds use `shared/questions.json` (or a valid imported question file) and give normal rewards. Learning quizzes are separate, English-only, and give no XP/coins.
- Quest lifecycle is `locked → available → active → completed` with `interact`, `reach-location` and `collect` objectives using real 3D positions. Quest UI opens from the HUD; notifications use the toast host.
- Local browser keys: `study-island-3d-v1` (game progress), `study-island-quests-v1` (quests), `study-island-learning-v1` (learning), `study-island-questions-v1` (imported bank). They do not overwrite each other and are not cloud sync.
- Reset in Learning clears learning only; Settings reset clears game, quest and learning progress.

### Game Tests tab (authenticated)

- On entering Tests, `TestsView.ts` calls `/api/auth/me`. A student session loads the assigned class list; a teacher session or no session shows the student sign-in form.
- Student signs in with username/password. Wrong passwords show a safe error. The class selector shows only the student's assigned class and only published tests; start re-checks class membership on the server.
- Test runner submits answers to the server; grading, results, mistake review marks and persistence are server-side. Reload keeps the session through the cookie and restores submitted results.
- Sign-out revokes the session and returns to the sign-in form. Learning/Quest/HUD and island play remain available without sign-in and are unchanged.

## Teacher Panel (`teacher-platform/`)

```text
src/main.tsx
  └── mounts React App
        ├── auth gate: AuthScreen (sign in / create teacher account)
        ├── signed-in shell: header badge + Sign out + nine tabs
        ├── local-first tabs: bank, classes, students, tests, student tests, results, import/export
        └── English tests tab: authenticated backend workspace + EnglishStudents
```

- `src/core/api/client.ts`: shared fetch wrapper with cookie credentials (`include`), in-memory CSRF header for non-GET requests, normalized `ApiError`, and handler for 401 responses (returns to auth gate; login/register excluded).
- `src/core/auth/api.ts`: `getSession`, `registerTeacher`, `login`, `logout`, user mapping and CSRF storage.
- `src/app/components/AuthScreen.tsx`: sign-in/registration gate, validation errors, role check (teacher only).
- `src/app/App.tsx`: checks the session on load; shows loading/auth screen until an authenticated teacher is present; handles sign-out and unauthorized responses. Earlier local tabs keep their existing `localStorage` behavior.
- `src/core/english/api.ts`: authenticated API client for classes sync, tests/lifecycle, extraction, students, and attempts/review, using CSRF-aware `apiRequest`.
- `src/app/components/EnglishTests.tsx`: manual 4 question types, deterministic generators, DOCX/PDF/image upload + editable extraction, preview, draft/approve/publish/unpublish/delete, and embeds `EnglishStudents`.
- `src/app/components/EnglishStudents.tsx`: per-class student accounts (create/list/delete with confirmation) and submitted/in-progress attempt list with answer review.
- Existing local features stay in `src/core/{questions,classes,students,tests,attempts,results,storage}` and `src/app/components/*` (Dashboard, ClassManagement, StudentManagement, TestManagement, StudentTests, Results, BankView, QuestionBankTransfer). Local tests/attempts/results in those tabs are not backend-authenticated; real accounts/tests/results live in the English workspace.
- Styles: `src/styles/global.css` imports section styles including `english.css` and `auth.css`.

## Shared boundaries and limitations

- The game and Teacher Panel do not import each other's source. They share JSON data (`shared/questions.json`, `shared/english-topics.json`) and the backend API.
- Authenticated backend owns teacher/student accounts, classes, English tests, attempts, results and review marks. Local browser storage still holds game progress, quests, English learning progress, and the earlier Teacher Panel prototype data; these are not cloud-synced.
- Matching Words is single-prompt multiple-choice; fill-in-the-blank/matching are graded by choice index. OCR has layout limits.
- No paid cloud deployment, Unity integration, teacher password reset email, analytics, or AI features were added.

## Quality checks

- Game unit tests: `island-game/tests/unit/` — 7 files, 115 tests.
- Teacher unit tests: `teacher-platform/tests/unit/` — 10 files, 185 tests (including auth client 4 and English 15).
- Backend: `backend/tests/test_backend.py` — 18 tests covering validation, extraction, auth, CSRF, rate limits, session expiry, roles/ownership, lifecycle, grading and migrations.
- Browser checks: Teacher 245, Teacher English 39, Game learning 45, HUD 86, Quest 58, full game 103. Exact results are in [PROJECT_STATUS.md](PROJECT_STATUS.md).

See [CODE_STRUCTURE.md](CODE_STRUCTURE.md) for files and [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) for commands.
