# Study Island

Study Island is an English-learning study game. A student answers questions, earns coins, wood, stone, gems and XP, then builds a 3D floating island in the sky. Teachers manage the question bank, classes, English tests and student accounts in a separate platform.

![Study Island 3D at the start](docs/screenshots/island-3d-start.png)

## Status

**Phase 2 — Codebase Cleanup, Secure Authentication & Cloud-Ready Architecture: complete; waiting for approval.** The English-only Learning System, Teacher Panel English tests, deterministic generators, PDF/DOCX/image extraction, server-side grading, mistake review, local learning progress, Quest, HUD, movement and game save are preserved. No AI services, models or AI OCR are used. Earlier Teacher Panel Phases 3.1–3.6 remain as local-first browser tabs.

Phase 2 adds real teacher and student accounts on the backend:

- Argon2id password hashing; HttpOnly session cookies; hashed session tokens in PostgreSQL; CSRF tokens for writes; login/registration rate limiting.
- Role and ownership checks on every protected endpoint: teachers manage only their own classes, students, tests and attempts; students see only their assigned class, published tests and their own attempts/results.
- Teacher Panel sign-in/registration gate, session persistence, sign-out, and a **Student accounts and submitted tests** panel inside English tests.
- Game **Tests** tab requires student sign-in and uses the authenticated student API. Local learning, Quest, HUD and island gameplay do not require sign-in.
- Environment-based backend configuration, CORS, health check, SQL migrations with rollback, and deployment/migration/backup documentation. No cloud deployment was performed.

- [docs/ROADMAP.md](docs/ROADMAP.md) — current phase and planned phases.
- [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) — detailed status and verification results.
- [docs/PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md) — how the apps and backend work.
- [docs/CODE_STRUCTURE.md](docs/CODE_STRUCTURE.md) — folder and file map.
- [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md) — install, run, test, build and browser checks.
- [docs/LOCAL_SETUP.md](docs/LOCAL_SETUP.md) — local development quick start.
- [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md) — accounts, sessions, CSRF, permissions and legacy data.
- [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md) — environment variables and secrets.
- [docs/DATABASE_MIGRATIONS.md](docs/DATABASE_MIGRATIONS.md) — migrations, rollback, backup and restore.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — cloud-ready deployment checklist.
- [docs/CODEBASE_CLEANUP_REPORT.md](docs/CODEBASE_CLEANUP_REPORT.md) — cleanup audit, deletions and kept files.
- [docs/GAMEPLAY_RULES.md](docs/GAMEPLAY_RULES.md) — rewards, anti-farm, levels, unlocks, placement, decorations, saving.
- [docs/QUESTION_DATA_FORMAT.md](docs/QUESTION_DATA_FORMAT.md) — question schema and import/export steps.

![Study Island 3D with all buildings](docs/screenshots/phase6-full-island.png)

## Parts of the project

| Part | Folder | Technology | State |
| --- | --- | --- | --- |
| 3D island game | `island-game/` | Three.js + TypeScript + Vite (WebGL) | Playable. 3D island, workshop, decorations, quiz with anti-farm, upgrades, zones, welcome guide, settings, question file import, versioned save, reset, Quest System, English-only Learning System, and a signed-in **Tests** tab for published English tests. |
| Shared question bank | `shared/questions.json` | JSON | 57 starter questions (same wording as the legacy bank). Read by both apps. |
| Teacher platform | `teacher-platform/` | React + TypeScript + Vite | Requires teacher sign-in. Earlier dashboard, question bank, classes, students, tests, student tests, results, and import/export tabs remain local-first browser features. **English tests** uses the authenticated backend: manual 4 types, generators, upload extraction, draft/approve/publish/unpublish, delete confirmation, student account creation and submitted-attempt review. |
| English backend | `backend/` | Python + FastAPI + PostgreSQL 18 + Tesseract | API on `127.0.0.1:8017` for auth, classes sync, student accounts, English tests, extraction, server grading, attempts and review. Local defaults work offline; external `DATABASE_URL` is supported for cloud deployment. No AI. |
| Unity game (target) | `unity-game/` | Unity + C# | Folder skeleton only. Blocked: Unity Editor and .NET are not installed on this machine. |
| Legacy 2D game | root: `index.html`, `style.css`, `game.js` | HTML, CSS, JavaScript | Works. Unchanged legacy reference. |

Most earlier Teacher Panel tabs are a local browser prototype (not shared between computers); the English tests workspace, teacher/student accounts, published tests and server-graded attempts use the backend. The game also accepts a teacher-exported question JSON file through Settings.

## Local quick start

See [docs/LOCAL_SETUP.md](docs/LOCAL_SETUP.md) for full steps. In short:

```bash
bash backend/setup.sh                          # once
backend/.venv/bin/python backend/serve.py      # API at http://127.0.0.1:8017

cd teacher-platform && npm ci && npm run dev   # http://127.0.0.1:5173
cd island-game && npm ci && npm run dev        # http://127.0.0.1:5174
```

Both Vite dev servers proxy `/api` to `http://127.0.0.1:8017`. Health check: `curl http://127.0.0.1:8017/api/health`.

Local development needs no cloud service. The backend starts bundled PostgreSQL on `127.0.0.1:55432` (data in `backend/.pgdata`) when `DATABASE_URL` is not set. Local PostgreSQL is never exposed publicly.

## How sign-in works

1. **Teacher:** open the Teacher Panel, choose **Create teacher account**, then enter name, email and password. The dashboard is protected by the sign-in gate; sessions persist through reload via an HttpOnly cookie; **Sign out** ends the session.
2. **Class and student login:** in **English tests**, create/sync a class, then in **Student accounts and submitted tests** create a student login for that class.
3. **Student:** in the game open **Learning → Tests**, sign in with the student username/password, open the assigned class and take a published test.
4. Sign-out, password-reset/delete effects, CSRF protection, rate limiting and ownership checks are enforced by the backend. Old `X-Teacher-Id` headers and typed student names are no longer accepted.

Cookies are host-scoped. In local development, `127.0.0.1:5173` and `127.0.0.1:5174` share the cookie; if a teacher is signed in, the game asks for a student sign-in and the student login replaces the cookie. See [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md).

Legacy rows from the earlier honor-system prototype are preserved by migrations. Old teacher rows have no password credentials and cannot sign in until an administrator provisions them; no data was reset. See [docs/DATABASE_MIGRATIONS.md](docs/DATABASE_MIGRATIONS.md) and [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md#legacy-data-and-provisioning).

## 3D game quick start

```bash
cd island-game
npm install
npm run dev
```

Open http://127.0.0.1:5174.

How to play:

1. A fresh island starts with a 4-step welcome guide. Press **Next**, or **Skip guide**.
2. Press **Study** and choose a subject (Mixed, Math, Science, History, Geography or Language). Each round has 5 questions. A new question gives the full reward (coins, wood, stone, XP). A question you answered correctly before is a practice question: half coins and XP, no wood or stone, and no round gems. Unseen questions come first. Wrong answers show the right answer and why.
3. Press **Build**. Pick one of 13 buildings (Windmill, Flower Garden, Sunset House, School, Farm, Lumber Yard, Library, Gold Mine, Laboratory, Workshop, Watchtower, Academy, Observatory) or a decoration (Island Tree, Flower Bed, Park Bench, Path Lamp), then press **Place**. The ghost preview follows the pointer. The bottom bar states the result in words: "Spot is free" or "Cannot place here: <reason>". Click a free spot to build; resources are spent only on success.
4. Click a building (or the Sky Castle) to open its info panel and upgrade it to level 2 or 3.
5. Higher student levels open new buildings, decorations and areas: Sunny Orchard (2), Crystal Grove (4), Floating Sky Islets (6), Festival Garden (8).
6. Drag to rotate, scroll to zoom, double-click or double-tap to reset the view. Esc or right-click cancels placement.
7. The gear button under the level card opens **Settings**: reduced motion, show the welcome guide again, import a teacher question file, and reset progress (with a confirmation step).
8. The **Learning** panel contains English-only lessons/quizzes (16 topics, 80 questions), Progress, Mistakes and a **Tests** tab. Tests require student sign-in; local learning quizzes give no XP/coins.
9. Progress saves in the browser automatically (`study-island-3d-v1`). Quest, learning, and game saves are separate local keys.

![Study Island 3D after building](docs/screenshots/island-3d-built.png)

## Teacher platform quick start

```bash
cd teacher-platform
npm install
npm run dev
```

Open http://127.0.0.1:5173 and sign in or create a teacher account.

- Dashboard: counts per topic and difficulty, questions that still need an explanation.
- Question bank: total count, search by text or answer option, filter by topic / type / difficulty / status, clear filters, responsive cards, preview, add/edit/delete with confirmation, and saved-test usage warnings. Every save is validated.
- Classes: create, edit, delete and view local classes with grade, subject and description.
- Students: create, edit, delete and view local students, with a unique Student ID and optional class assignment.
- Tests: create draft tests from Question Bank questions, search/filter, reorder selected questions, optional class and time limit, preview read-only, edit, and delete with confirmation.
- Import / Export: download/import a question file, add new questions, explicit replace, Imported/Skipped/Errors summary, reset to starter bank.
- English tests: class sync to backend, manual questions of four types, deterministic generators, PDF/DOCX/image extraction with editable text, preview, draft → approved → published lifecycle, unpublish, confirmed delete, **Student accounts and submitted tests** (create/delete student logins, review submitted attempts and per-question answers).
- The earlier tabs (question bank, classes, students, tests, student tests, results) save in this browser under separate `localStorage` keys. The local **Student tests** and **Results** tabs are the earlier browser prototype; authenticated backend student accounts and results live in **English tests**.

## English backend quick start

```bash
bash backend/setup.sh                     # once: creates backend/.venv and local PostgreSQL/Tesseract tools
backend/.venv/bin/python backend/serve.py  # API at http://127.0.0.1:8017
```

Port 8017 is used because another local service may use port 8000. On startup the backend applies pending SQL migrations in `backend/migrations/` without resetting existing data, and seeds the 16 English topics. Use `STUDY_ISLAND_API_PORT=8017` explicitly if your shell sets `PORT`.

Backend environment variables, production settings and secret handling are documented in [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md). Migrations, rollback, backup and restore are in [docs/DATABASE_MIGRATIONS.md](docs/DATABASE_MIGRATIONS.md). API and backend details are in [backend/README.md](backend/README.md).

## Tests and checks

```bash
cd island-game && npm run typecheck && npm test && npm run build
cd teacher-platform && npm run typecheck && npm test && npm run build
backend/.venv/bin/python -m unittest discover -s backend/tests -v
node --check game.js
```

Current automated counts:

- Backend: 18 tests.
- Teacher Panel: 185 unit tests across 10 files.
- Game: 115 unit tests across 7 files.

Browser checks (real UI clicks through Chrome DevTools Protocol; start the backend, the dev servers and headless Chrome with `--remote-debugging-port=9222` first; run one check at a time):

- `teacher-platform/scripts/browser-check.mjs` — 245 checks: auth gate, registration, session reload, sign-out/sign-in, earlier Teacher Panel flows, local test-taking, timer, results and persistence.
- `teacher-platform/scripts/english-browser-check.mjs` — 39 checks: teacher registration, class sync, manual 4 types, generators, DOCX extraction, preview, authenticated student account creation/login, draft/approved hiding, publish visibility, sanitized payload, unpublish, edit/delete block, delete confirmation. Writes `/tmp/study-island-english-published.json` for the game check.
- `island-game/scripts/learning-check.mjs` — 45 checks: English learning, local quiz/progress/mistakes, student sign-in, wrong-password rejection, published Tests tab, server grading, mistake review, session reload, sign-out, mobile overflow.
- `island-game/scripts/hud-check.mjs`, `quest-check.mjs`, `browser-check.mjs` — HUD (86), Quest (58), and full game (103) regressions.

If repeated local browser checks trigger registration rate limiting, start the backend for the test session with `STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX=1000 STUDY_ISLAND_AUTH_RATE_LIMIT_MAX=1000` (local test only; see [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md)).

## Unity Editor note

The Unity game is the agreed target for the student game. Unity Editor and the .NET SDK are not installed on this machine, so C# code cannot be written, compiled or tested here. The playable student game is the WebGL game in `island-game/` with the same rules and balance numbers as the legacy game. The C# port in `unity-game/` starts when Unity Editor is available.

## Requirements, folders and troubleshooting

Requirements: Node.js 22 or newer, npm 9 or newer, Python 3 for the backend, and a browser with WebGL 2 for the game. Browser checks also need Google Chrome. Unity is not needed.

| Folder | Content |
| --- | --- |
| `island-game/` | Student 3D game (Three.js, TypeScript, Vite). Port 5174 |
| `teacher-platform/` | Teacher platform (React, TypeScript, Vite). Port 5173 |
| `backend/` | FastAPI + PostgreSQL + Tesseract API. Port 8017 (local PostgreSQL 55432) |
| `shared/` | `questions.json` (starter bank) and `english-topics.json` (16 English topics) |
| `unity-game/` | Unity folder skeleton (blocked until Unity Editor is installed) |
| `docs/` | Reports, guides, rules, data format and screenshots |
| root | Legacy 2D game: `index.html`, `style.css`, `game.js` (do not edit) |

Troubleshooting:

- **Port already in use:** stop the other dev server or read the URL Vite prints. Backend on a random port usually means `PORT` is set in your shell; use `STUDY_ISLAND_API_PORT=8017`.
- **Blank page or no island:** check WebGL 2 in the browser console. A fatal message appears when WebGL is missing.
- **Old or broken save:** the game cleans bad data itself. Use Settings → Reset progress, or remove `study-island-3d-v1` and reload.
- **Teacher bank looks wrong:** Import / Export → Reset to starter bank, or remove `study-island-teacher-questions-v1` and reload.
- **Sign-in says too many attempts:** rate limit hit; wait for the window (default 900 s). Do not disable limits in production.
- **Old teacher cannot sign in:** legacy rows need credential provisioning; see [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md#legacy-data-and-provisioning).
- **Browser check cannot start:** it needs the dev server and headless Chrome with `--remote-debugging-port=9222`; commands are in [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md).

## Documentation

- [docs/LOCAL_SETUP.md](docs/LOCAL_SETUP.md)
- [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md)
- [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md)
- [docs/DATABASE_MIGRATIONS.md](docs/DATABASE_MIGRATIONS.md)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- [docs/CODEBASE_CLEANUP_REPORT.md](docs/CODEBASE_CLEANUP_REPORT.md)
- [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md)
- [docs/PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md)
- [docs/CODE_STRUCTURE.md](docs/CODE_STRUCTURE.md)
- [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md)
- [docs/ROADMAP.md](docs/ROADMAP.md)
- [docs/GAMEPLAY_RULES.md](docs/GAMEPLAY_RULES.md)
- [docs/QUESTION_DATA_FORMAT.md](docs/QUESTION_DATA_FORMAT.md)
- [docs/MASTER_EXECUTION_REPORT.md](docs/MASTER_EXECUTION_REPORT.md)
- [docs/PHASE_6_REPORT.md](docs/PHASE_6_REPORT.md)
