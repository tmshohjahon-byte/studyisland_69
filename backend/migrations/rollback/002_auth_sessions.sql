-- Manual rollback for 002_auth_sessions.sql.
-- Run only after a backup and only when you accept losing sign-in sessions and credentials.
DROP TABLE IF EXISTS auth_failures;
DROP TABLE IF EXISTS auth_sessions;
DROP TABLE IF EXISTS user_credentials;
DELETE FROM schema_migrations WHERE version = '002_auth_sessions';
