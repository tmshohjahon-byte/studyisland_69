# Local Development Setup

This project runs fully on one computer. No cloud account or paid service is needed. Local PostgreSQL binds to `127.0.0.1:55432` and the API to `127.0.0.1:8017`.

## Requirements

- Node.js 22 or newer and npm 9 or newer (the checked environment uses Node 22 and npm 9).
- Python 3 with `venv` for the backend; `backend/setup.sh` creates `backend/.venv`.
- A browser with WebGL 2 for the game. Google Chrome is needed only for the optional browser checks.
- `backend/setup.sh` uses `apt-get download` without sudo to unpack local PostgreSQL 18 and Tesseract into `backend/.tools/` on first setup.

## 1. Install dependencies

```bash
cd island-game && npm ci && cd ..
cd teacher-platform && npm ci && cd ..
bash backend/setup.sh
```

`backend/setup.sh` creates `backend/.venv`, installs Python packages, and unpacks local PostgreSQL and Tesseract if needed. Tools/data directories (`backend/.venv`, `backend/.tools`, `backend/.pgdata`, `backend/.pgrun`) are ignored by git.

## 2. Start the backend first

```bash
backend/.venv/bin/python backend/serve.py
```

In a second terminal, check the health endpoint:

```bash
curl http://127.0.0.1:8017/api/health
```

Expected status: `{"status":"ok","database":"postgresql","topics":16,"environment":"development"}`.

On startup the backend starts the local PostgreSQL runtime if no external `DATABASE_URL` is set, applies pending migrations (`backend/migrations/*.sql`) without resetting existing data, and seeds the 16 English topics from `shared/english-topics.json`.

If your shell sets `PORT` for another purpose, set the backend port explicitly:

```bash
STUDY_ISLAND_API_PORT=8017 backend/.venv/bin/python backend/serve.py
```

Neither Vite app works with the English tests workspace until this API is running.

## 3. Start the two web apps

```bash
cd teacher-platform && npm run dev
# http://127.0.0.1:5173
```

```bash
cd island-game && npm run dev
# http://127.0.0.1:5174
```

Both Vite dev servers proxy `/api` to `http://127.0.0.1:8017`. Keep all three processes running in separate terminals.

## 4. Create accounts and try the flow

1. Open the Teacher Panel at `http://127.0.0.1:5173`. The old dashboard is protected by the new sign-in gate.
2. Click **Create teacher account**, enter a name, email and password (at least 8 characters with a letter and a number). You are signed in to the dashboard.
3. The earlier tabs (Dashboard, Students, Classes, Tests, Student tests, Results, Question bank, Import / Export) still use this browser's `localStorage`.
4. Open **English tests**. The workspace syncs your local classes to the backend. Create a test, questions, approve and publish it.
5. In the **Student accounts and submitted tests** section of the English workspace, select your synced class and create a student login (username and password).
6. Open the game at `http://127.0.0.1:5174`, open **Learning** and then the **Tests** tab. Sign in with the student username/password. Only published tests for that student's class appear. Submit a test and review mistakes.
7. Local learning, Quest, HUD, movement and the island save still work without sign-in.

Browser cookies are shared between `127.0.0.1:5173` and `127.0.0.1:5174` because cookies are host-scoped, not port-scoped. If a teacher is signed in on the same browser, the game Tests tab asks for a student sign-in; signing in as a student replaces the cookie. Use a separate browser profile if you want both sessions open at once.

## Environment overrides

Local defaults work without `.env`. To override settings, export variables in the shell or use a local `.env` file you do not commit. Backend example variables are in `backend/.env.example`; frontend variables are in `teacher-platform/.env.example`. See [ENVIRONMENT.md](ENVIRONMENT.md) for every variable. Never commit real secrets.

For local browser checks, the registration rate limit can be raised in the test shell only:

```bash
STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX=1000 STUDY_ISLAND_AUTH_RATE_LIMIT_MAX=1000 \
STUDY_ISLAND_API_PORT=8017 backend/.venv/bin/python backend/serve.py
```

Do not use raised test limits in production.

## Local database and backups

- Local database: `postgresql://postgres@127.0.0.1:55432/study_island`, data in `backend/.pgdata`.
- Existing data from earlier phases is preserved by migrations. Old honor-system teacher rows have no credentials until provisioned (see [AUTHENTICATION.md](AUTHENTICATION.md#legacy-data-and-provisioning)).
- Backup and restore commands, migration rules and rollback are in [DATABASE_MIGRATIONS.md](DATABASE_MIGRATIONS.md).
- Do not bind local PostgreSQL or the API to a public interface. Do not share `backend/.pgdata` or database dumps.

## Run tests and builds

```bash
cd island-game && npm run typecheck && npm test && npm run build
cd ../teacher-platform && npm run typecheck && npm test && npm run build
backend/.venv/bin/python -m unittest discover -s backend/tests -v
node --check game.js
```

Browser checks need the backend, both Vite dev servers, and headless Chrome with remote debugging on port 9222. Run them one at a time. The exact Chrome command and script descriptions are in [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md).

## Troubleshooting

- **API not reachable / "Cannot reach the English backend":** start `backend/serve.py` and check `curl http://127.0.0.1:8017/api/health`.
- **Backend starts on a random port:** your shell has `PORT` set; start with `STUDY_ISLAND_API_PORT=8017`.
- **Port 8017 or 5173/5174 already in use:** stop the older process or update the dev proxy/config consistently. Do not kill unrelated services on port 8000.
- **Sign-in says too many attempts:** local rate limit hit after repeated wrong passwords or test registrations. Wait for the window (default 900 seconds), or clear only `auth_failures` test rows in the local dev database; do not disable limits in production.
- **Old teacher cannot sign in:** old honor-system rows have no credentials. Provision credentials for that teacher ID as described in [AUTHENTICATION.md](AUTHENTICATION.md#legacy-data-and-provisioning).
