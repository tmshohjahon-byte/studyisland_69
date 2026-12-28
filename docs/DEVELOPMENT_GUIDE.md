# Development Guide

The game, Teacher Panel and backend are three separate processes. Local development needs no cloud service. Start with [LOCAL_SETUP.md](LOCAL_SETUP.md) for installation.

## Install and run

```bash
# once
cd island-game && npm ci && cd ..
cd teacher-platform && npm ci && cd ..
bash backend/setup.sh

# terminal 1: backend (API + local PostgreSQL/Tesseract)
backend/.venv/bin/python backend/serve.py
# http://127.0.0.1:8017, health: curl http://127.0.0.1:8017/api/health

# terminal 2: Teacher Panel
cd teacher-platform && npm run dev     # http://127.0.0.1:5173

# terminal 3: Student game
cd island-game && npm run dev          # http://127.0.0.1:5174
```

Both Vite dev servers proxy `/api` to `http://127.0.0.1:8017`. If your shell sets `PORT` for another tool, use `STUDY_ISLAND_API_PORT=8017 backend/.venv/bin/python backend/serve.py`.

On first backend start, pending SQL migrations run without resetting data and the 16 topics are seeded. With no `DATABASE_URL`, bundled PostgreSQL starts on `127.0.0.1:55432` with data in `backend/.pgdata`. Never commit `backend/.venv/`, `backend/.tools/`, `backend/.pgdata/`, `backend/.pgrun/`, `.env`, or `dist/`.

## Environment variables

- Backend: see [ENVIRONMENT.md](ENVIRONMENT.md) and `backend/.env.example`. The backend reads process environment variables; export them or `set -a; source backend/.env; set +a` locally (backend does not auto-load `.env`).
- Frontend: `teacher-platform/.env.example` documents `VITE_APP_NAME` and `VITE_API_BASE_URL`. `VITE_TEACHER_ID` was removed.
- Never commit secrets or put them in `VITE_*` variables.

For repeated local browser checks, the registration rate limit can be raised in the test shell only:

```bash
STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX=1000 STUDY_ISLAND_AUTH_RATE_LIMIT_MAX=1000 \
STUDY_ISLAND_API_PORT=8017 backend/.venv/bin/python backend/serve.py
```

Production keeps real limits (defaults: login 5 failures, registration 10 attempts per 15 minutes).

## Typecheck, unit tests and builds

Run commands inside each app folder:

```bash
cd island-game && npm run typecheck && npm test && npm run build
cd teacher-platform && npm run typecheck && npm test && npm run build
backend/.venv/bin/python -m unittest discover -s backend/tests -v
node --check game.js
```

Current test counts (Phase 2):

- Game: 7 files, 115 tests (`questions` 10, `rules` 19, `storage` 7, `placement` 7, `phase7` 22, `quests` 19, `learning` 31).
- Teacher Panel: 10 files, 185 tests (`questions` 30, `questionTransfer` 9, `env` 3, `classes` 20, `students` 26, `tests` 34, `attempts` 29, `results` 15, `auth` 4, `english` 15).
- Backend: 18 tests in `backend/tests/test_backend.py` covering validation, lifecycle, grading, extraction/upload rejection, auth, CSRF, session expiry, rate limits, password/hash non-exposure, roles/ownership, student sanitization, review/duplicate submit and migrations.

`npm run build` runs typecheck before Vite builds `dist/`. The game build shows a large-chunk warning because Three.js is included; it is a warning only. Build output `dist/` is ignored by git.

## Browser checks

Browser checks drive the real UI through Chrome DevTools Protocol. Start the matching dev server(s) first, plus the backend for Teacher Panel/game Tests flows. Start headless Chrome with a temporary profile in a separate terminal:

```bash
google-chrome --headless=new --no-sandbox --hide-scrollbars --mute-audio --window-size=1440,900 \
  --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist \
  --remote-debugging-port=9222 --user-data-dir=/tmp/study-island-game-chrome about:blank
```

Run one browser check at a time (all use port 9222). Set `SHOT_DIR` to save screenshots elsewhere; default is `/tmp`. Scripts exit non-zero if a check fails and print browser console errors.

Teacher Panel (from `teacher-platform/` or project root):

```bash
node teacher-platform/scripts/browser-check.mjs          # 245 checks
node teacher-platform/scripts/english-browser-check.mjs  # 39 checks; writes /tmp/study-island-english-published.json
```

- `browser-check.mjs` clears localStorage and cookies, verifies the sign-in gate hides the protected dashboard, registers a fresh teacher via the UI, checks session persistence after reload, and runs the earlier dashboard, question bank, import/export, classes, students, tests, local student test-taking, timer, results and persistence flows. It signs out, verifies `/api/english/teacher/tests` returns `401` without a cookie, then signs back in. Expected `401` network logs from the signed-out `/api/auth/me` probe are ignored by the console check.
- `english-browser-check.mjs` registers a fresh teacher, creates a local class, syncs it, creates manual questions of all four types, runs vocabulary/grammar/fill-in generators, extracts editable DOCX text, previews and saves the draft, creates a student login via the UI, verifies the student can sign in and that draft/approved tests are hidden, approves/publishes and verifies the sanitized student payload, unpublishes/re-publishes, checks edit/delete blocking and delete confirmation. The plan file contains class/test IDs, questions with answers, and the created `studentUsername`/`studentPassword`/`studentName` for the game check. Run this before the game learning check.

Game (from `island-game/`):

```bash
node scripts/learning-check.mjs   # 45 checks; needs plan file from english-browser-check
node scripts/hud-check.mjs        # 86 checks
node scripts/quest-check.mjs      # 58 checks
node scripts/browser-check.mjs    # 103 checks; full game, can take several minutes with software WebGL
```

- `learning-check.mjs` covers English-only categories/topics, lesson, local quiz, 80% result, mistake review/retry, 16-topic progress, reload persistence, signed-out Tests sign-in gate, wrong-password rejection, student sign-in, account bar, assigned class and published test list, sanitized runner, server grading, mistake review mark on server, session survival after reload, unchanged local learning progress, no rewards, 390px mobile overflow, sign-out, and `401` after sign-out.
- `hud-check.mjs`, `quest-check.mjs` and `browser-check.mjs` cover HUD, Quest, Study/Build/save/camera/settings/import regressions.

## Auth development notes

- Teacher Panel: `src/core/api/client.ts` handles credentials, CSRF header and 401 sign-out; `src/core/auth/api.ts` has auth calls; `AuthScreen.tsx` is the gate; `EnglishStudents.tsx` manages backend student accounts and attempt review.
- Game: the Tests tab uses `src/learning/english-test-service.ts`. Local learning, Quest, HUD and game save do not call the backend.
- CSRF: non-GET protected requests need `X-CSRF-Token`. Sign-in/register are exempt; `/api/auth/me` returns the CSRF token for the current session.
- Cookies are host-scoped. In local development the Teacher Panel (5173) and game (5174) on `127.0.0.1` share `study_island_session`; the game shows a student sign-in prompt if a teacher session is active, and student sign-in replaces the cookie.
- Backend structure and ownership rules are in [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md) and [AUTHENTICATION.md](AUTHENTICATION.md).

## Database migrations, backup and legacy data

- Migrations live in `backend/migrations/` and run automatically at startup; applied versions are recorded in `schema_migrations`. Do not edit applied migration files; add a new numbered SQL file.
- Never drop/reset the database to fix a problem. Existing rows are preserved; old honor-system teacher rows need credential provisioning (see [AUTHENTICATION.md](AUTHENTICATION.md#legacy-data-and-provisioning)).
- Backup, restore and rollback commands are in [DATABASE_MIGRATIONS.md](DATABASE_MIGRATIONS.md). Test a restore into a separate database; do not restore over live data without approval.
- Cloud deployment steps are in [DEPLOYMENT.md](DEPLOYMENT.md). No paid service is required for local work.

## Local prototype limitations still present

- Earlier Teacher Panel tabs (Dashboard, Question Bank, Classes, Students, Tests, Student tests, Results, Import/Export) remain browser-local prototypes. Their local student selection, local attempts and browser timer are not secure authentication/enforcement; authenticated backend accounts/tests/results live in the **English tests** workspace.
- Game learning progress, Quest progress, game save and local Teacher Panel data remain in `localStorage` and do not sync across devices.
- Matching Words is a single-prompt multiple-choice item; fill-in-the-blank and matching are graded by choice index; OCR can miss layout/spelling. Teachers must review extracted text.
- Teacher password reset/email verification, Unity port, cloud deployment, and AI features are not implemented.

## Legacy game and Unity folder

The older 2D game at repository root stays unchanged; check syntax with `node --check game.js`. `unity-game/` is only a folder skeleton until Unity Editor is installed. The current browser game is `island-game/`.

## Before finishing a code change

1. Run typecheck and focused unit tests (or all unit tests if modules cross).
2. Run production builds for changed apps.
3. For visible/interactive changes, start the app and run the matching browser check; for layout changes check 1440×900, 1366×768, 768×1024, 390×844 and 320×700.
4. Report checks not run. Do not claim unverified behavior.

See [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md) for data flow and [CODE_STRUCTURE.md](CODE_STRUCTURE.md) for file ownership.
