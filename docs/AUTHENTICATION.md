# Authentication and Authorization

Study Island now uses real teacher and student accounts on the FastAPI backend. The old honor-system teacher header and typed student name are gone. No AI or external identity provider is used.

## Roles and account creation

| Role | How an account is created | Who can sign in |
| --- | --- | --- |
| Teacher | Self-registration on the Teacher Panel sign-in screen: name, email and password. | Only the teacher account owning the email. |
| Student | A signed-in teacher creates the student login inside **English tests -> Student accounts and submitted tests**, for a class the teacher owns: display name, username and password. | Only the student with that username/password. |

Logins are stored lowercase and are unique across both roles (`lower(login)`), so a student cannot take a teacher's email and a teacher cannot take a student's username. The backend never trusts a role, teacher ID or student ID sent by the client; the session cookie is the only identity source.

## Passwords

- Passwords are hashed with **Argon2id** using `argon2-cffi` (`time_cost=2`, `memory_cost=19456` KiB = 19 MiB, `parallelism=1`, 32-byte hash, 16-byte salt). This is the OWASP interactive minimum profile and is maintained by a standard library.
- Rules: 8 to 128 characters, at least one letter and one digit. Teacher passwords are checked on registration; student passwords are checked when the teacher creates or updates the account and when the student password is reset.
- Plaintext passwords are never stored in the database or returned by any API. Password hashes are never returned by any API. The only API fields for a user are `id`, `role`, `display_name` and `login`.
- Tests assert that student responses contain no `password`, `hash` or `argon2` text.

## Sessions and cookies

- After registration or sign-in, the backend creates an opaque random session token (`secrets.token_urlsafe(32)`), stores only its SHA-256 hash in `auth_sessions.token_hash`, and sends the raw token in the `study_island_session` cookie.
- Cookie settings: `HttpOnly`, `Path=/`, `SameSite` from `STUDY_ISLAND_COOKIE_SAMESITE` (default `lax`), and `Secure` from `STUDY_ISLAND_COOKIE_SECURE`. Local development defaults `Secure=false`; production (`STUDY_ISLAND_ENV=production`) defaults `Secure=true`.
- Session lifetime is `STUDY_ISLAND_SESSION_TTL_HOURS` (default 24 hours). Expired sessions are rejected by the database check (`expires_at > now()`) and cleaned up when new sessions are created.
- Sign-out revokes the session in the database, clears the cookie and returns `{"ok": true}`. Deleting a student or changing a student's password revokes that student's sessions.
- Sessions are stored in PostgreSQL, so multiple backend workers can share them.

Browser note: cookies are scoped to the host, not the port. In local development the Teacher Panel (`http://127.0.0.1:5173`) and game (`http://127.0.0.1:5174`) share `127.0.0.1`. If a teacher session is open when a student opens the game Tests tab, the game shows a student sign-in prompt instead of loading data; signing in with a student account replaces the cookie. In production, put the apps on separate hostnames if separate cookies are desired (for example `teacher.example.com` and `play.example.com`), and set CORS and `VITE_API_BASE_URL` accordingly.

## CSRF protection

- Each session has a random CSRF token stored in `auth_sessions.csrf_token`.
- `GET /api/auth/me` returns the signed-in user and this CSRF token.
- Every authenticated `POST`, `PUT` and `DELETE` — including sign-out, document extraction and student submission/review — requires the `X-CSRF-Token` header matching the session's token. A missing or wrong token returns `403` with a safe error.
- Sign-in and registration are exempt because they establish the session.
- Tokens are compared with `hmac.compare_digest` over SHA-256 hashes.
- The Teacher Panel and game keep the CSRF token in memory only and send it from their API clients.

## Rate limiting

Authentication attempts are limited in PostgreSQL (`auth_failures`):

| Action | Default limit | Key | Behavior |
| --- | --- | --- | --- |
| Student/teacher sign-in | 5 failed attempts per 900 seconds (`STUDY_ISLAND_AUTH_RATE_LIMIT_MAX`, `STUDY_ISLAND_AUTH_RATE_LIMIT_WINDOW_SECONDS`) | client IP + normalized login | Failed attempts are recorded; a successful sign-in clears that login's failures. |
| Teacher registration | 10 attempts per 900 seconds (`STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX`) | client IP | Every registration attempt counts, including successful ones; extra attempts return `429` with `Retry-After`. |

Rate-limit responses use `429` and the safe message "Too many attempts. Wait a few minutes and try again." Tests cover both limits. Behind a reverse proxy, configure trusted proxy handling so the client IP is correct; the current code uses the request peer address.

## API endpoints

Public:

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/health` | Health check with database, topic count and environment. |
| `GET` | `/api/english/topics` | 16 English topics. |
| `POST` | `/api/auth/teacher/register` | Teacher registration; sets session cookie; returns user + CSRF token. |
| `POST` | `/api/auth/login` | Teacher or student sign-in; sets session cookie; returns user + CSRF token. |

Authenticated (any role):

| Method | Path | Notes |
| --- | --- | --- |
| `GET` | `/api/auth/me` | Current user, CSRF token and session expiry. |
| `POST` | `/api/auth/logout` | Requires CSRF; revokes session and deletes cookie. |

Teacher only (session role must be `teacher`; writes require CSRF):

| Method | Path | Ownership check |
| --- | --- | --- |
| `GET` | `/api/english/teacher/classes` | Own classes only. |
| `POST` | `/api/english/teacher/classes/sync` | Creates/updates classes under the signed-in teacher. |
| `GET`, `POST` | `/api/english/teacher/tests` | List/create tests owned by the signed-in teacher. |
| `GET`, `PUT`, `DELETE` | `/api/english/teacher/tests/{id}` | Test must belong to the signed-in teacher. |
| `POST` | `/api/english/teacher/tests/{id}/approve`, `/publish`, `/unpublish` | Test must belong to the signed-in teacher and follow lifecycle rules. |
| `POST` | `/api/english/extract` | Requires a teacher session and CSRF. |
| `GET`, `POST` | `/api/english/teacher/students` | List students only for own class; create student only in own class. |
| `PUT`, `DELETE` | `/api/english/teacher/students/{id}` | Student must belong to the teacher's own class. |
| `GET` | `/api/english/teacher/attempts` | Only attempts in the teacher's own classes; optional `class_id` filter. |
| `GET` | `/api/english/teacher/attempts/{id}` | Attempt must belong to the teacher's own class. |

Student only (session role must be `student`; writes require CSRF):

| Method | Path | Ownership check |
| --- | --- | --- |
| `GET` | `/api/english/student/classes` | Only the student's assigned class. |
| `GET` | `/api/english/student/tests?class_id=...` | Only published tests in the student's own class; sanitized payload without answers/explanations. |
| `POST` | `/api/english/student/tests/{id}/start` | Student must be in the test's class; returns sanitized questions or an existing submitted result. |
| `POST` | `/api/english/student/attempts/{id}/submit` | Attempt must belong to the signed-in student; graded on the server. |
| `GET` | `/api/english/student/attempts/{id}/result` | Own submitted attempt only. |
| `POST` | `/api/english/student/attempts/{id}/review` | Own attempt only; marks a mistake reviewed. |

Authorization failure rules:

- No valid session or an expired/tampered session: `401` ("Sign in is required." / safe message).
- Valid session with the wrong role: `403` ("Teacher access is required." / "Student access is required.").
- Another user's object (class, student, test, attempt): `403` or `404` without exposing another user's data.
- Old `X-Teacher-Id` header is ignored; requests without a session get `401`.
- Old public `/api/english/published/*` endpoints were removed and return `404`.

## Validation and safe errors

- Pydantic request bodies use strict field validation with extra fields forbidden; string lengths are bounded; question/test validation happens again in the backend service.
- All SQL uses parameterized queries.
- API errors use a small shape `{"detail": {"errors": ["..."]}}` with generic messages. Login failure never says whether a login exists. Validation errors are normalized to the same safe shape.
- Security headers include `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store` for `/api/`.
- CORS allows only configured origins with credentials; default origins are the two local Vite dev servers.
- Uploads are checked for extension, magic bytes, size (10 MB) and basic file validity before extraction.

## Teacher Panel behavior

- `App.tsx` checks `GET /api/auth/me` on load. While checking it shows a loading card; with no valid teacher session it shows `AuthScreen` (sign in / create teacher account) instead of the dashboard.
- After sign-in the header shows the teacher's name and a **Sign out** button. All nine existing tabs stay available; local-first tabs continue using `localStorage`, while the English tab and student accounts/results use the authenticated backend.
- Any protected API call that returns `401` clears the in-memory CSRF token and returns the app to the sign-in screen.
- Teacher registration creates a new teacher account and signs in immediately. New accounts do not inherit another teacher's classes or tests.
- The English workspace includes **Student accounts and submitted tests** for the teacher's own synced classes: create a student login, list students, delete a student (with confirmation), list attempts, and review submitted attempt answers.
- Local tests in `src/app/components/StudentTests` and `Results` remain the earlier local browser prototype and are separate from the authenticated English tests workspace.

## Game behavior

- The Tests tab is signed-in-student only. On entry it calls `/api/auth/me`; with no session it shows the student sign-in form.
- The student enters username and password, sees only their assigned class and published tests, starts/resumes/submits tests, sees server-graded results, and marks mistakes reviewed on the server.
- Wrong password shows a safe error. Reload keeps the session through the HttpOnly cookie. Sign out returns to the sign-in form.
- Learner progress, Quest, HUD, movement, game save and local quizzes do not require sign-in and remain local browser storage.

## Legacy data and provisioning

The original database tables and rows are preserved. The old `teachers` rows created under the honor-system prototype have **no `user_credentials` row**, so those old teacher IDs cannot sign in. This is intentional: no password was invented for them and no data was reset. A privileged administrator can attach credentials to an existing teacher ID manually:

1. Find the teacher ID and choose a unique login email:

   ```bash
   psql "$DATABASE_URL" -c "SELECT id, display_name FROM teachers ORDER BY created_at;"
   ```

2. Generate an Argon2id hash without saving the plaintext anywhere:

   ```bash
   backend/.venv/bin/python - <<'PY'
   import sys
   sys.path.insert(0, "backend")
   from app.security import hash_password
   print(hash_password("REPLACE_WITH_A_STRONG_PASSWORD"))
   PY
   ```

3. Insert the credential row with a parameterized client or `psql`, using a login that is not already in `user_credentials`. Do not paste hashes into logs or commit them. The old teacher's classes and tests remain attached to that teacher ID and become available after sign-in.

Student rows created under the old prototype also have no credentials until a teacher creates a login for them or updates the row through the teacher student update API. See [DATABASE_MIGRATIONS.md](DATABASE_MIGRATIONS.md) for backup and rollback steps.

## Known limitations

- A teacher registers a new account; there is no password reset/email verification flow for teachers yet.
- Registration and login rate limiting use the socket peer IP. Configure a reverse proxy carefully if deploying behind one.
- The CSRF token is kept in memory and re-fetched from `/api/auth/me` after reload.
- Local-first Teacher Panel tabs (non-English) and local game learning/Quest progress are still browser-only and not tied to the authenticated account.
- No cloud deployment or external identity provider is configured.
