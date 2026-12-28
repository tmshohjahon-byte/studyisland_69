# Database Migrations, Backup and Restore

The backend uses PostgreSQL and plain SQL migrations in `backend/migrations/`. The migration runner is in `backend/app/db.py`. It never drops or resets existing tables or rows.

## Migration files

| File | Applies | Contents |
| --- | --- | --- |
| `backend/migrations/001_initial_schema.sql` | Baseline for the existing English tests schema | Idempotent `CREATE TABLE IF NOT EXISTS` statements for `teachers`, `classes`, `students`, `english_topics`, `tests`, `test_questions`, `test_assignments`, `student_attempts`, `student_answers` and their indexes. Safe on the pre-migration database because all statements use `IF NOT EXISTS`. |
| `backend/migrations/002_auth_sessions.sql` | Authentication tables | Creates `user_credentials`, `auth_sessions` and `auth_failures` plus unique/login/expiry indexes. Existing domain rows are untouched. |
| `backend/migrations/rollback/002_auth_sessions.sql` | Manual rollback for 002 | Drops the three auth tables and removes the `002_auth_sessions` version row. Keeps all existing teachers, classes, students, tests, attempts and answers. |
| `schema_migrations` table | Created by the runner | Stores each applied migration version once. |

There is no automatic rollback script for `001_initial_schema.sql`, because rolling back the baseline would drop the application's domain tables. To undo the baseline, restore a pre-migration backup instead (see below).

## How migrations run

- `run_migrations()` creates `schema_migrations` if needed, then reads `backend/migrations/*.sql` in sorted filename order.
- For each file it checks whether the version (filename without `.sql`) is already recorded. If not, it executes the SQL and inserts the version row, then commits that migration.
- `init_schema()` runs migrations and then seeds/updates the 16 English topics from `shared/english-topics.json`.
- The FastAPI lifespan and `backend/serve.py` call initialization on startup. With no external `DATABASE_URL`, the local bundled PostgreSQL is started first. With an external `DATABASE_URL`, no local database is created; the API applies pending migrations to that external database.
- Startup is safe to repeat: applied versions are skipped.

On the existing local development database, Phase 2 applied `001_initial_schema` and `002_auth_sessions` without resetting data. Existing teachers, classes, students, tests and topics remained in the database; no old rows were deleted. The backend test `test_migrations_applied_and_existing_content_kept` checks that both versions are recorded and that the 16 topics are present.

## Apply migrations manually

Normally just start the backend. To run migrations against a specific database without starting the API server:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DBNAME" \
STUDY_ISLAND_LOCAL_DB=0 \
backend/.venv/bin/python - <<'PY'
import sys
sys.path.insert(0, "backend")
from app import db
print(db.run_migrations())
print(db.applied_migrations())
PY
```

Do not pass `STUDY_ISLAND_LOCAL_DB=1` when targeting an external database. For local development, `backend/.venv/bin/python backend/serve.py` uses the bundled database on `127.0.0.1:55432` by default.

Before applying production migrations:

1. Take a backup (below) and store it securely.
2. Review the SQL files and `docs/CODEBASE_CLEANUP_REPORT.md` / this document.
3. Run the migration during a maintenance window or with the backend instances stopped/updated in a controlled way.
4. Check `GET /api/health` and `SELECT version, applied_at FROM schema_migrations ORDER BY version;`.

## Rollback strategy

Preferred rollback: restore the backup taken immediately before the migration. This is the only full rollback if a migration changed data or indexes.

Partial rollback of only authentication tables (destructive: deletes all teacher/student credentials, sessions and rate-limit rows; existing teachers, classes, students, tests, attempts and answers stay):

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f backend/migrations/rollback/002_auth_sessions.sql
```

Stop the backend from serving new logins before running a rollback. After dropping the auth tables, deactivate the Phase 2 backend or roll back the application code too: the Phase 2 code requires `user_credentials` and `auth_sessions`. Users whose accounts were removed cannot sign in; legacy honor-system credentials are not restored automatically because Phase 2 removed the old `X-Teacher-Id` flow. Never run the rollback on production without a verified backup.

## Backup and restore

Use PostgreSQL's matching tools. For the bundled local PostgreSQL, the binaries are under `backend/.tools/pg/usr/lib/postgresql/18/bin/`. The local database runs on `127.0.0.1:55432` with user `postgres` and database `study_island`.

### Backup

External/managed PostgreSQL:

```bash
pg_dump "$DATABASE_URL" --format=custom --no-owner --file="study-island-$(date +%Y%m%d-%H%M%S).dump"
```

Local bundled PostgreSQL (from the repository root while the local database is running):

```bash
PG_BIN=backend/.tools/pg/usr/lib/postgresql/18/bin
"$PG_BIN/pg_dump" -h 127.0.0.1 -p 55432 -U postgres -d study_island \
  --format=custom --file="/tmp/study-island-local-backup.dump"
```

Keep production backups encrypted and access-controlled. Do not commit `.dump` files.

### Restore

Restore into a new/empty database when possible, then point `DATABASE_URL` at it. This makes verification safe and avoids overwriting live data.

```bash
# Example: create a fresh database and restore the custom-format backup.
createdb -h HOST -p 5432 -U USER study_island_restore
pg_restore --no-owner --dbname="postgresql://USER:PASSWORD@HOST:5432/study_island_restore" \
  --single-transaction study-island-YYYYMMDD-HHMMSS.dump
```

Local bundled PostgreSQL example:

```bash
PG_BIN=backend/.tools/pg/usr/lib/postgresql/18/bin
"$PG_BIN/createdb" -h 127.0.0.1 -p 55432 -U postgres study_island_restore
"$PG_BIN/pg_restore" -h 127.0.0.1 -p 55432 -U postgres -d study_island_restore \
  --no-owner /tmp/study-island-local-backup.dump
```

Test the restored database before switching production traffic: start the backend with that `DATABASE_URL`, check `GET /api/health`, sign in with a known account, and confirm classes/tests/attempts are present. Do not restore over a live database without explicit approval and a fresh backup.

## Existing data and legacy accounts

- Existing domain rows (teachers, classes, students, tests, attempts, answers, topics) were preserved by the migrations.
- Teachers created before Phase 2 have no `user_credentials` rows. They cannot sign in until an administrator provisions credentials for their existing teacher ID. See [AUTHENTICATION.md](AUTHENTICATION.md#legacy-data-and-provisioning).
- Do not run `DROP`/`TRUNCATE` or reinitialize the database to "fix" login problems. Use provisioning, student account updates, or backup/restore.
- Verification checks and browser tests create sample accounts and tests in the local development database. They are not production data; use a separate database for production.
