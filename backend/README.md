# English Backend (FastAPI + PostgreSQL, No AI)

Backend API for authentication, English tests, student accounts, server grading and mistake review. It uses ordinary code, fixed templates and standard libraries. There are no AI APIs, local language models or AI OCR.

## Setup and run

```bash
bash backend/setup.sh                      # creates backend/.venv, unpacks local PostgreSQL 18 and Tesseract
backend/.venv/bin/python backend/serve.py  # API at http://127.0.0.1:8017
```

- API: `http://127.0.0.1:8017` (`STUDY_ISLAND_API_PORT`; `PORT` is only a fallback). Set `STUDY_ISLAND_API_PORT=8017` explicitly if your shell sets `PORT`.
- Local PostgreSQL: `127.0.0.1:55432`, data in `backend/.pgdata` (override with `STUDY_ISLAND_PGPORT`, `STUDY_ISLAND_PGDATA`, or `DATABASE_URL`).
- With no `DATABASE_URL`, startup launches the bundled local PostgreSQL, applies pending migrations in `backend/migrations/` and seeds 16 topics from `shared/english-topics.json`.
- With an external `DATABASE_URL`, no local PostgreSQL is launched; pending migrations are applied to the external database. See [../docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md).
- Both Vite dev servers proxy `/api` to `http://127.0.0.1:8017`. Health check: `GET /api/health`.
- Configuration and secrets are documented in [../docs/ENVIRONMENT.md](../docs/ENVIRONMENT.md).

## Authentication and permissions

Real teacher and student accounts replaced the honor-system `X-Teacher-Id` header. Details are in [../docs/AUTHENTICATION.md](../docs/AUTHENTICATION.md).

- **Teacher:** registers with name, email and password on `POST /api/auth/teacher/register`. A teacher manages only their own classes, students in those classes, their tests and attempts in their classes.
- **Student:** created by a teacher for a class the teacher owns; signs in with username and password on `POST /api/auth/login`. A student sees only their assigned class, published tests for that class and their own attempts/results.
- Passwords are hashed with Argon2id (`argon2-cffi`); plaintext passwords and hashes are never stored/returned in API responses.
- Sessions use the `study_island_session` HttpOnly cookie with a random token; only its SHA-256 hash is stored in `auth_sessions`. Default lifetime is 24 hours.
- Protected writes (`POST`/`PUT`/`DELETE`, including logout) require the `X-CSRF-Token` header matching the session's CSRF token. `/api/auth/me` returns the user and CSRF token.
- Login rate limit: 5 failed attempts per IP + login per 15 minutes (successful login clears failures). Registration limit: 10 attempts per IP per 15 minutes. Both return `429` with `Retry-After`; configure with `STUDY_ISLAND_AUTH_RATE_LIMIT_MAX`, `STUDY_ISLAND_AUTH_RATE_LIMIT_WINDOW_SECONDS`, `STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX`.
- Legacy honor-system teacher and student rows are preserved but have no credentials until provisioned. See [../docs/AUTHENTICATION.md](../docs/AUTHENTICATION.md#legacy-data-and-provisioning).

## Database

Tables from the baseline plus auth migration:

- Domain: `teachers`, `classes`, `students`, `english_topics`, `tests`, `test_questions`, `test_assignments`, `student_attempts`, `student_answers`.
- Auth: `user_credentials`, `auth_sessions`, `auth_failures`.
- Runner: `schema_migrations`.

Migrations: `backend/migrations/001_initial_schema.sql` (idempotent baseline), `backend/migrations/002_auth_sessions.sql` (auth tables), rollback `backend/migrations/rollback/002_auth_sessions.sql`. See [../docs/DATABASE_MIGRATIONS.md](../docs/DATABASE_MIGRATIONS.md) for applying, rollback, backup and restore.

## API endpoints

Public:

- `GET /api/health` — health check: status, database, topics count, environment.
- `GET /api/english/topics` — 16 English topics.
- `POST /api/auth/teacher/register` — teacher registration (sets session cookie).
- `POST /api/auth/login` — teacher or student sign-in (sets session cookie).

Authenticated:

- `GET /api/auth/me` — current user + CSRF token + expiry.
- `POST /api/auth/logout` — revoke session (CSRF required).

Teacher (`/api/english` prefix; writes require CSRF):

- `GET /api/english/teacher/classes`, `POST /api/english/teacher/classes/sync`
- `GET/POST /api/english/teacher/tests`, `GET/PUT/DELETE /api/english/teacher/tests/{id}`
- `POST /api/english/teacher/tests/{id}/approve|publish|unpublish`
- `POST /api/english/extract` — PDF/DOCX/JPG/JPEG/PNG text extraction (max 10 MB).
- `GET/POST /api/english/teacher/students`, `PUT/DELETE /api/english/teacher/students/{id}`
- `GET /api/english/teacher/attempts`, `GET /api/english/teacher/attempts/{id}`

Student (`/api/english/student` prefix; writes require CSRF):

- `GET /api/english/student/classes`
- `GET /api/english/student/tests?class_id=...`
- `POST /api/english/student/tests/{id}/start` (body `{class_id}`)
- `POST /api/english/student/attempts/{id}/submit`
- `GET /api/english/student/attempts/{id}/result`
- `POST /api/english/student/attempts/{id}/review`

The old `/api/english/published/*` endpoints and the old `X-Teacher-Id` header are no longer supported (`404` / `401`).

## Test workflow rules

- New/edited tests are `draft`; editing resets to `draft`.
- `publish` requires `approved`; `unpublish` returns to `draft`.
- Published tests cannot be edited or deleted until unpublished.
- Students see only `published` tests assigned to their own class; student payloads omit answers and explanations until server grading.
- The server validates all input again, checks ownership and role on every endpoint, prevents duplicate question IDs/texts, grades submissions and stores attempts, answers and review marks.

## Document extraction

- PDF: PyMuPDF (`fitz`) text extraction. Pages without selectable text use Tesseract OCR (up to 10 pages); PDFs are limited to 30 pages.
- DOCX: python-docx paragraphs and tables (`cell | cell`).
- Images: Tesseract OCR with English data; response warns that OCR can miss spelling, line breaks, missing words and layout.
- File extension, magic bytes, empty files, size (10 MB) and basic image/PDF damage are checked.
- Extracted text is shown in an editable box and never turned into questions automatically.

## Tests

```bash
backend/.venv/bin/python -m unittest discover -s backend/tests -v
```

18 tests cover validation, lifecycle, grading, extraction, upload rejection, auth registration/login/logout, session expiry, tampered cookies, missing/wrong CSRF, password/hash non-exposure, login/registration rate limits, role separation, teacher/student ownership, cross-user protection, draft hiding, publish permissions, sanitized student payloads, duplicate submit prevention, student password reset/delete and migrations preserving existing content. Fixtures in `backend/tests/fixtures/` are real DOCX, PDF and PNG files.

## Limitations

- No teacher email verification or password-reset flow.
- Rate limiting uses the socket peer IP; configure trusted proxy handling when deploying.
- `matching-words` questions are single prompt multiple-choice items, not a drag-and-drop pair grid.
- Fill-in-the-blank and matching questions are graded by choice index, not typed text.
- OCR is deterministic Tesseract output and cannot understand every layout.
- No cloud deployment was performed; local PostgreSQL remains local only.
