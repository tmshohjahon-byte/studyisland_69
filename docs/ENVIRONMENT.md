# Environment Variables and Secrets

Configuration is environment-based. Local defaults work without a `.env` file; production must set the variables below. Never commit real `.env` files, database passwords, session secrets or student data.

Backend configuration is read from process environment variables in `backend/app/config.py`. The backend does not automatically load a `.env` file, so export variables in the shell, use your process manager/container environment, or `set -a; source backend/.env; set +a` for local testing. `teacher-platform/.env.example` and `backend/.env.example` are templates only.

## Backend variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `STUDY_ISLAND_ENV` | `development` | Environment name. `production` changes cookie defaults and is returned by `/api/health`. |
| `DATABASE_URL` | `postgresql://postgres@127.0.0.1:55432/study_island` | PostgreSQL connection string. When set, the backend does not start the bundled local PostgreSQL; it applies migrations to this database and serves. |
| `STUDY_ISLAND_LOCAL_DB` | unset | Set to `1`/`true`/`yes` to force the bundled local PostgreSQL even if `DATABASE_URL` is set. |
| `STUDY_ISLAND_API_HOST` | `127.0.0.1` | Bind host. Keep `127.0.0.1` locally. In a container/platform set it according to the platform (for example `0.0.0.0`) behind TLS. |
| `STUDY_ISLAND_API_PORT` | `8017` | API port. Prefer this variable; `PORT` is used only as a fallback. Some tool shells set `PORT` automatically, so set `STUDY_ISLAND_API_PORT` explicitly when 8017 is required. |
| `PORT` | unset | Fallback API port when `STUDY_ISLAND_API_PORT` is not set. |
| `STUDY_ISLAND_CORS_ORIGINS` | `http://127.0.0.1:5173,http://localhost:5173,http://127.0.0.1:5174,http://localhost:5174` | Comma-separated exact allowed origins for credentialed CORS. Set to real frontend origins in production; no wildcard is allowed with credentials. |
| `STUDY_ISLAND_SESSION_TTL_HOURS` | `24` | Session lifetime in hours. |
| `STUDY_ISLAND_COOKIE_SECURE` | `true` when `STUDY_ISLAND_ENV=production`, otherwise `false` | Adds the `Secure` cookie attribute. Must be `true` with HTTPS in production. |
| `STUDY_ISLAND_COOKIE_SAMESITE` | `lax` | `lax`, `strict` or `none` (invalid values fall back to `lax`). Use `none` only with `Secure=true` and cross-site cookies. |
| `STUDY_ISLAND_AUTH_RATE_LIMIT_MAX` | `5` | Failed sign-in attempts allowed per IP + login per window. |
| `STUDY_ISLAND_AUTH_RATE_LIMIT_WINDOW_SECONDS` | `900` | Sign-in rate-limit window and registration window in seconds. |
| `STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX` | `10` | Teacher registration attempts allowed per IP per window (all attempts count). |

Local bundled PostgreSQL/Tesseract variables (only needed if you customize the local tools):

| Variable | Default | Purpose |
| --- | --- | --- |
| `STUDY_ISLAND_PGPORT` | `55432` | Local PostgreSQL port bound to `127.0.0.1`. |
| `STUDY_ISLAND_PGDATA` | `backend/.pgdata` | Local PostgreSQL data directory. |
| `STUDY_ISLAND_PGRUN` | `backend/.pgrun` | Local PostgreSQL socket/runtime directory. |
| `TESSERACT_CMD` | bundled `backend/.tools/tesseract/usr/bin/tesseract` when present, otherwise `tesseract` | Tesseract executable path for image/PDF OCR. |
| `TESSDATA_PREFIX` | bundled tessdata when present | Tesseract language data directory. |

## Frontend variables (Vite)

Vite reads `VITE_*` values at build time. They are public values embedded in the browser bundle; never put secrets in them.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_APP_NAME` | `Study Island Teacher` | Name shown in the Teacher Panel. |
| `VITE_API_BASE_URL` | empty | Backend origin. Empty uses the Vite dev proxy `/api -> http://127.0.0.1:8017` locally. In production set the public API URL (for example `https://api.example.com`) for the Teacher Panel build. The browser client sends cookies with `credentials: 'include'` and the backend allows configured origins with credentials. If API and frontend use different sites (not just subdomains), set `STUDY_ISLAND_COOKIE_SAMESITE=none` with HTTPS; same-site subdomains work with `lax`. The game uses same-origin `/api`; serve it behind the same origin/proxy as the API or update the client base if you change deployment topology. |

`VITE_TEACHER_ID` was removed. There is no client-provided teacher ID or secret. The game has no secret frontend variables.

## Development vs production

| Setting | Local development | Production |
| --- | --- | --- |
| `STUDY_ISLAND_ENV` | `development` (default) | `production` |
| Database | Bundled local PostgreSQL on `127.0.0.1:55432`; data in `backend/.pgdata` | Managed/external PostgreSQL over TLS via `DATABASE_URL` |
| Backend start | `backend/.venv/bin/python backend/serve.py` starts bundled PostgreSQL and API on `127.0.0.1:8017` | Run the API process with `DATABASE_URL`; it applies pending migrations and does not create a local database |
| CORS | Local Vite origins | Exact public frontend origins |
| Cookies | `Secure=false`, `SameSite=lax` | `Secure=true` (required with HTTPS), `SameSite=lax` unless cross-site is truly required |
| API bind | `127.0.0.1` | Platform/reverse-proxy bind; TLS terminates at the proxy/platform |
| Secrets | No secrets needed locally; `.env` ignored | Platform secret manager/environment variables |
| Teacher registration limit | Default 10 or override for local browser checks | Set to a realistic public limit |

## Secrets management

- No secret is hardcoded in source, tests, docs or examples.
- `.env` is ignored in `.gitignore`; only `.env.example` templates are committed and contain no real values.
- Production database credentials belong in the hosting platform's secret manager or an encrypted environment file with restricted permissions. Do not put them in `VITE_*` variables, git, screenshots or logs.
- Passwords are hashed with Argon2id before storage. Database backups contain password hashes and session hashes; protect backups as sensitive data.
- Use a dedicated database user with only the privileges it needs for the application database; do not use a superuser in production.
- Rotate database credentials if a backup or environment file is exposed. Session signing is opaque random tokens stored hashed in the database, so there is no application secret key to rotate; delete rows from `auth_sessions` to force all users to sign in again.
- Never expose local PostgreSQL (`127.0.0.1:55432`) publicly. It binds to localhost by default; keep it that way locally.
- Serve production over HTTPS so the `Secure`, `HttpOnly` cookie travels encrypted. Do not set `STUDY_ISLAND_COOKIE_SECURE=false` in production.
