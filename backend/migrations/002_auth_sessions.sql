-- Teacher and student sign-in, sessions and authentication rate-limit records.
-- Existing teachers, classes, students, tests and attempts are kept unchanged.

CREATE TABLE IF NOT EXISTS user_credentials (
  user_type TEXT NOT NULL CHECK (user_type IN ('teacher', 'student')),
  user_id TEXT NOT NULL,
  login TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_type, user_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS user_credentials_login_unique
  ON user_credentials (lower(login));

CREATE TABLE IF NOT EXISTS auth_sessions (
  id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  user_type TEXT NOT NULL CHECK (user_type IN ('teacher', 'student')),
  user_id TEXT NOT NULL,
  csrf_token TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS auth_sessions_user_idx
  ON auth_sessions (user_type, user_id);

CREATE INDEX IF NOT EXISTS auth_sessions_expires_idx
  ON auth_sessions (expires_at);

CREATE TABLE IF NOT EXISTS auth_failures (
  id BIGSERIAL PRIMARY KEY,
  action TEXT NOT NULL,
  rate_key TEXT NOT NULL,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS auth_failures_key_time_idx
  ON auth_failures (action, rate_key, attempted_at);
