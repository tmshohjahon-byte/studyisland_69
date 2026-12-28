# Project Status

Last updated: Phase 2 — Codebase Cleanup, Secure Authentication & Cloud-Ready Architecture, 2026-12-28.

## Current phase

**Phase 2 — Codebase Cleanup, Secure Authentication & Cloud-Ready Architecture: complete; waiting for approval.**

Phase 2 preserved the existing architecture and working features, removed verified unused placeholder/build files, replaced the honor-system identity mechanism with secure teacher/student authentication and authorization, and prepared environment-based cloud-ready configuration with migrations and documentation. No AI, LLM, paid AI API, local AI model or AI OCR is used. No cloud deployment was performed.

Earlier work remains in place:

- English-only Learning System (Vocabulary 4, Grammar 8, Reading 4 = 16 topics, 80 quiz questions) and no-reward learning quizzes.
- Teacher Panel English tests: manual 4 question types, deterministic generators, PDF/DOCX/image extraction, preview, draft/approve/publish/unpublish, delete confirmation, student accounts and attempt review.
- Server-side grading and mistake review.
- Earlier local-first Teacher Panel phases 3.1–3.6, Quest System, HUD, movement, game save and legacy 2D reference game.

## Phase 2 implementation

### Cleanup and maintainability

- Removed verified unused items: 0-byte root `main`, empty `backend/fixtures/`, six placeholder `.gitkeep` scaffolds under `teacher-platform` (including empty `tests/integration`), and tracked `dist/` build artifacts. Added `dist/`, `.backups/`, `.cloud-attachments/`, `.freebuff/` to `.gitignore`.
- Kept working/required files: legacy root 2D game, `unity-game/` skeleton, docs/link stubs, screenshots, shared JSON data, real fixtures, migrations and lockfiles. Full audit in [CODEBASE_CLEANUP_REPORT.md](CODEBASE_CLEANUP_REPORT.md).
- No unused dependencies found; no broad upgrades; lockfiles unchanged. Added `argon2-cffi==25.1.0` for password hashing.
- Backend refactored into small modules: `errors.py`, `utils.py`, `security.py`, `schemas.py`, `auth_service.py`, `deps.py`, `english_service.py`, `routers/{auth,public,teacher,student}.py`, `main.py`, `config.py`, `db.py`. Routes, auth, authorization, validation, business logic and config are separated.
- Teacher Panel gained `core/api/client.ts`, `core/auth/api.ts`, `AuthScreen.tsx`, `EnglishStudents.tsx`, `styles/auth.css`; game Tests tab gained authenticated service/UI.

### Authentication and authorization

- **Teacher accounts:** self-registration with name, email, password; sign-in; sign-out; protected dashboard; session persistence; role-aware header/navigation.
- **Student accounts:** created by a teacher for a class the teacher owns, with a unique username and password; sign-in in game Tests tab; sign-out.
- **Passwords:** Argon2id (`argon2-cffi`, 19 MiB, t=2, p=1); no plaintext storage; no hashes or passwords in API responses; minimum 8 chars with letter and digit.
- **Sessions:** opaque random token in `HttpOnly` `study_island_session` cookie; only SHA-256 hash stored in PostgreSQL `auth_sessions`; 24-hour default TTL; `Secure` default true in production; `SameSite` configurable; expired/tampered sessions rejected; logout revokes; password reset/delete revokes.
- **CSRF:** per-session CSRF token returned by `/api/auth/me`; required in `X-CSRF-Token` for protected POST/PUT/DELETE including logout; login/register exempt; constant-time compare.
- **RBAC and ownership:** teachers manage only their own classes, students in those classes, their own tests and attempts in their classes; students see only their assigned class, published tests assigned to them, and their own attempts/results/mistakes. All checks are server-side in dependencies/service functions.
- **Rate limiting:** login 5 failures per IP+login per 900 s; registration 10 attempts per IP per 900 s (configurable); `429` with `Retry-After`.
- **Other security:** Pydantic strict validation (extra fields forbidden), parameterized SQL, safe generic error messages, security headers, CORS restricted to configured origins with credentials, old `X-Teacher-Id` header ignored/rejected, old `/api/english/published/*` endpoints removed, upload validation unchanged.
- **Teacher Panel UI:** `AuthScreen` gate (sign in/register), loading state during session check, signed-in badge and sign-out, 401 handling returns to gate; earlier nine tabs preserved; English workspace adds student account management and submitted-attempt review.
- **Game UI:** Tests tab requires student sign-in, wrong-password safe error, assigned class/published tests, server submit/result/review, session survives reload, sign-out returns to form; local learning/Quest/HUD/gameplay unchanged and does not need login.

### Backend architecture and database

- Migrations added: `backend/migrations/001_initial_schema.sql` (idempotent baseline), `backend/migrations/002_auth_sessions.sql` (`user_credentials`, `auth_sessions`, `auth_failures` + indexes), rollback `backend/migrations/rollback/002_auth_sessions.sql`.
- Migrations recorded in `schema_migrations`. Applied to local DB without resetting existing data; existing domain rows kept. Existing legacy teachers have no credentials and need admin provisioning (documented); old domain rows were not deleted.
- Backend environment config: `STUDY_ISLAND_ENV`, `DATABASE_URL`, `STUDY_ISLAND_LOCAL_DB`, host/port, `STUDY_ISLAND_CORS_ORIGINS`, session/cookie settings, rate limits. External DB mode applies migrations only; local mode keeps bundled PostgreSQL on `127.0.0.1:55432`.
- Health check, CORS credentials, security headers, API cache-control and environment docs added.
- Docs added: `AUTHENTICATION.md`, `ENVIRONMENT.md`, `DATABASE_MIGRATIONS.md`, `DEPLOYMENT.md`, `LOCAL_SETUP.md`, `CODEBASE_CLEANUP_REPORT.md`; README/architecture/structure/development/roadmap/status updated.

### Frontend integration summary

- Teacher `App.tsx` checks `/api/auth/me` on load; `AuthScreen.tsx` signs in/registers; sign-out in header; English tests use `apiRequest` with CSRF and no `X-Teacher-Id`; `EnglishStudents.tsx` manages backend student accounts/results.
- Game `TestsView.ts` shows sign-in when unauthenticated (and a student sign-in prompt if a teacher account is active in the same browser host); `english-test-service.ts` uses cookie credentials + CSRF for student endpoints; removes typed student name.
- Student flow in game shows `Signed in as ...`, class selector, published test cards, runner, server result, mistake review, sign-out.

## Phase 2 verification (executed 2026-12-28)

### Automated tests

| Check | Exact result |
| --- | --- |
| Backend `backend/.venv/bin/python -m unittest discover -s backend/tests -v` | **18 tests, 18 passed, OK** (exit 0) |
| Teacher Panel `npm test` | **185 tests, 185 passed across 10 files** (exit 0) |
| Game `npm test` | **115 tests, 115 passed across 7 files** (exit 0) |

Backend coverage includes: health/topics/public endpoint vs protected `401`; old header rejected; teacher registration/login/cookie/logout/no password leak; wrong password; CSRF missing/wrong/tampered cookie; expired session; login rate limit; registration rate limit; full teacher/student workflow; students blocked from teacher endpoints (including publish); teacher cross-class/student/test/attempt protection; draft/approved/published visibility; sanitized student payload; duplicate submit prevention; server grading; review ownership; student update/delete/password reset session revocation; document extraction checks; migration versions + existing 16 topics; lifecycle and validation.

### Typecheck and build

| Command | Result |
| --- | --- |
| `cd teacher-platform && npm run typecheck` | passed (exit 0) |
| `cd island-game && npm run typecheck` | passed (exit 0) |
| `cd teacher-platform && npm run build` | passed (exit 0); `dist/index.html` 0.96 kB, CSS 67.59 kB, JS 472.17 kB |
| `cd island-game && npm run build` | passed (exit 0); `dist/index.html` 0.82 kB, CSS 83.40 kB, JS 899.55 kB; only the existing Three.js large-chunk warning |

### Browser checks

| Check | Exact result |
| --- | --- |
| `node teacher-platform/scripts/english-browser-check.mjs` | **39/39 passed** (exit 0) — teacher registration, class sync, manual 4 types, generators, DOCX extraction/edit/copy, preview, draft approve/publish/unpublish, teacher-created student login, student sign-in, draft/approved hidden, published visible + sanitized, edit/delete block, delete confirmation |
| `node island-game/scripts/learning-check.mjs` | **45/45 passed** (exit 0) — English local learning regressions, signed-out gate, wrong password error, signed-in account name, assigned class, published test list, runner, 95% server result, review saved on server, session reload, local progress unchanged, no rewards, mobile width, sign-out and `401` after sign-out |
| `node teacher-platform/scripts/browser-check.mjs` | **245/245 passed** (exit 0) — auth gate/registration/session reload/sign-out/sign-in plus all earlier Teacher Panel flows; expected signed-out `/api/auth/me` 401 network logs ignored by console check |
| `node island-game/scripts/hud-check.mjs` | **86/86 passed** (exit 0) |
| `node island-game/scripts/quest-check.mjs` | **58/58 passed** (exit 0) |
| `node island-game/scripts/browser-check.mjs` | **103/103 passed** (exit 0) |
| `node --check game.js` | passed (exit 0) |

### Security scenarios verified

- Student reading another student's result/attempt: rejected by ownership check; covered by backend authorization workflow test.
- Teacher reading/editing another teacher's class/students/test/attempts: rejected; covered by cross-teacher tests.
- Student attempting to publish/approve/edit a test or use teacher endpoints: `403`; covered by backend tests.
- Unauthenticated request to protected endpoints: `401`; covered by backend tests and browser checks.
- Invalid, tampered, expired or logged-out session: `401`; covered by backend tests and browser checks.
- Attempt to modify another user's test: rejected; covered by backend test.
- Missing/wrong CSRF: `403`; password/hash exposure absent; login/registration rate limits `429`; old `X-Teacher-Id` rejected.

## Remaining limitations

- Legacy honor-system teacher/student rows are preserved but have no credentials; no UI/script yet to claim them automatically. Admin provisioning steps are documented in AUTHENTICATION.md. No data reset occurred.
- Teacher accounts have no email verification or password-reset email flow; registration creates a new teacher account and does not inherit legacy classes.
- Earlier Teacher Panel tabs (Dashboard, Question Bank, Classes, Students, Tests, Student tests, Results, Import/Export) remain local browser prototypes, not tied to the backend account; local student selection/browser timer there are not secure enforcement. Authenticated tests/accounts/results live in the English workspace.
- Local game learning, Quest, HUD, game save and local teacher data remain `localStorage`, not cloud sync; no multi-device sync.
- Cloud deployment was not performed; no paid service, managed PostgreSQL, domain or TLS certificate is configured. Backend still presents uploads/extraction and OCR requirements; Tesseract/pg tools are local runtime helpers.
- Rate limiting uses socket peer IP; reverse-proxy client IP handling needs configuration in deployment.
- Cookies are host-scoped; local Teacher Panel and game on the same `127.0.0.1` host share the session cookie (game handles this with student sign-in prompt).
- Matching Words is single-prompt multiple-choice; fill-in-the-blank/matching graded by choice index; OCR layout limits remain.
- Unity Editor/.NET unavailable; `unity-game/` remains a skeleton.
- No AI/LLM/AI OCR features exist or were added.

## Recommended next phase

**Phase 3 — Cloud deployment readiness validation and legacy data provisioning** (requires approval). Suggested scope:

1. Add a safe admin migration path to attach credentials to legacy teacher/student rows and verify old data ownership.
2. Run a staging deployment with managed PostgreSQL and HTTPS, configure trusted proxy IP handling, CORS, cookie flags and backups, and verify the full teacher/student flow on staging (this phase did not deploy).
3. Decide whether earlier local-first Teacher Panel tabs (Classes/Students/Tests/Student tests/Results) should migrate to backend-backed, authenticated equivalents or stay clearly labeled local prototypes; avoid duplicate identity systems.
4. Optional polish: teacher password reset/email verification, structured audit logging, and server-side timer enforcement for timed tests. Do not add AI features.

## Earlier phase history

- **English-only Learning System (No AI) phase:** complete before Phase 2; 16 English topics/80 questions, 16 shared topics, Teacher English tests workspace, deterministic generators, PDF/DOCX/image extraction, local FastAPI/PostgreSQL backend, server grading and mistake review. Its reported checks at that time were backend 12/12, teacher 181/181, game 115/115, teacher English browser 35/35, game learning 39/39, teacher browser 239/239, HUD 86/86, Quest 58/58, all typechecks/builds passing. Phase 2 updated auth, tests and docs as above.
- **Game Phase 1 — Quest System:** complete; four chained quests, real 3D quest actors, Quest Panel/tracker/notifications, `study-island-quests-v1`, 58-check browser check.
- **Game Phase 2 — Learning System:** complete and later made English-only; lessons, local quizzes, mastery, progress, mistake review, `study-island-learning-v1`, no rewards.
- **Teacher Panel Phases 3.1–3.6:** complete local-first dashboard, question bank/import-export, classes, students, tests, local student test-taking, and results review; preserved in Phase 2.

Detailed historical reports are in `docs/MASTER_EXECUTION_REPORT.md`, `docs/PHASE_6_REPORT.md` and `docs/STUDY_ISLAND_FEATURE_MATRIX.md`.
