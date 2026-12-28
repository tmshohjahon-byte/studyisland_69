# Deployment Guide (Cloud-Ready Preparation)

No cloud deployment was performed. No paid service was created, and the local PostgreSQL database was not exposed publicly. This guide describes how to deploy later with environment configuration, HTTPS, secrets management, migrations and backups.

## Components

| Component | Build / run | Notes |
| --- | --- | --- |
| Backend API | Python 3.14 virtualenv with `backend/requirements.txt`; start `backend/.venv/bin/python backend/serve.py` | FastAPI + Uvicorn. Requires PostgreSQL via `DATABASE_URL`. Tesseract is needed for image/PDF OCR extraction. |
| Teacher Panel | `cd teacher-platform && npm ci && npm run build`; serve `teacher-platform/dist/` as static files | Set `VITE_API_BASE_URL` at build time to the public API origin (or proxy `/api` from the same origin). |
| Student game | `cd island-game && npm ci && npm run build`; serve `island-game/dist/` as static files | Uses same-origin `/api`. Serve it behind the same host/proxy as the API, or add the appropriate reverse-proxy rule so `/api` reaches FastAPI. |
| PostgreSQL | Managed PostgreSQL service (provider-neutral) | Private network/TLS; do not expose the local database. |

The legacy root 2D game and `unity-game/` skeleton are out of scope for deployment.

## Production checklist

1. **Provision PostgreSQL** with a dedicated database and least-privilege application user. Keep the database on a private network with TLS. Save the connection string as a secret.
2. **Configure backend environment variables** (see [ENVIRONMENT.md](ENVIRONMENT.md)):
   - `STUDY_ISLAND_ENV=production`
   - `DATABASE_URL=postgresql://...` (secret)
   - `STUDY_ISLAND_CORS_ORIGINS=https://your-teacher-origin.example,https://your-game-origin.example`
   - `STUDY_ISLAND_API_HOST` as required by the platform (for example `0.0.0.0` inside a container, behind a TLS reverse proxy)
   - `STUDY_ISLAND_API_PORT` or platform `PORT`
   - `STUDY_ISLAND_COOKIE_SECURE=true` (also the production default)
   - `STUDY_ISLAND_COOKIE_SAMESITE=lax` unless a cross-site setup requires `none` with HTTPS
   - Tune `STUDY_ISLAND_SESSION_TTL_HOURS`, `STUDY_ISLAND_AUTH_RATE_LIMIT_MAX`, `STUDY_ISLAND_AUTH_RATE_LIMIT_WINDOW_SECONDS`, `STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX` for your policy.
   - Do not set `STUDY_ISLAND_LOCAL_DB=1` in production.
3. **Secrets:** put database credentials and any future secrets in the platform secret manager, not in git or frontend variables. See [ENVIRONMENT.md](ENVIRONMENT.md#secrets-management).
4. **Back up first, then migrate.** The backend runs pending migrations at startup (`001_initial_schema`, `002_auth_sessions`, then future files). For controlled deployments, back up the database before the new release and verify the migration output. Follow [DATABASE_MIGRATIONS.md](DATABASE_MIGRATIONS.md).
5. **Deploy the backend** behind HTTPS. Terminate TLS at the platform load balancer/reverse proxy. Configure trusted proxy headers so client IP rate limiting sees real client addresses. Keep port/database private.
6. **Build and publish both frontends** with production `VITE_API_BASE_URL`/proxy configuration. Serve static files with HTTPS and cache headers; HTML should not be cached long, hashed assets can be cached.
7. **CORS and cookies:** CORS origins must exactly match the browser origins of the Teacher Panel and game. Cookies are `HttpOnly`, `Secure` in production, and `SameSite` as configured. If the Teacher Panel and game are on different hostnames, set `VITE_API_BASE_URL` to the API origin and ensure CORS allows both. Cookies are host-scoped; separate hostnames give each app its own session cookie.
8. **Verify after deploy:**
   - `GET https://<api-host>/api/health` returns `{"status":"ok","database":"postgresql","topics":16,"environment":"production"}`.
   - Teacher registration/sign-in works and the session cookie is `Secure`, `HttpOnly`, and `SameSite`.
   - A teacher creates a class and a student login, publishes a test, and the student signs in on the game origin and submits it.
   - Unauthenticated requests to `/api/english/teacher/tests` and `/api/english/student/classes` return `401`.
   - CORS preflight from each real frontend origin succeeds; unlisted origins fail.
   - Check server logs for errors; never log passwords, cookies or database URLs.
9. **Set up backups and monitoring** for the managed database (point-in-time recovery if available). Test a restore into a separate database. Record the backup schedule and owner.

## Runtime notes and limitations

- Uvicorn currently runs as a single process from `backend/serve.py`. For production, run it under a process manager/platform with proper worker configuration; sessions and rate limits are in PostgreSQL, so they work across workers.
- The backend extracts uploaded files in the request; enforce platform request-size limits consistent with the 10 MB app limit and run with enough memory for OCR/PDF work. Tesseract must be installed in the backend image/container (or `TESSERACT_CMD`/`TESSDATA_PREFIX` pointed at it).
- `backend/.tools` and the bundled local PostgreSQL are development conveniences; they are ignored and should not be shipped in a production image unless specifically required.
- Rate-limit client IP detection uses the peer address; configure proxy handling or platform-level rate limiting as needed.
- There is no teacher email verification/password-reset email flow, no OAuth/SSO, no cloud file storage and no background job queue. Add these only in a later approved phase.
- No paid hosting, domain, TLS certificate or managed database was purchased or configured in this phase.

## Local development

Local development does not require any cloud service. See [LOCAL_SETUP.md](LOCAL_SETUP.md) and [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md).
