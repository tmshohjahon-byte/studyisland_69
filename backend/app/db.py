from __future__ import annotations

import json
from typing import Any

import psycopg
from psycopg.rows import dict_row

from . import config


def connect(dsn: str | None = None) -> psycopg.Connection:
    return psycopg.connect(dsn or config.DATABASE_URL, row_factory=dict_row, connect_timeout=5)


def load_topics() -> list[dict[str, Any]]:
    with config.SHARED_TOPICS_FILE.open('r', encoding='utf-8') as handle:
        return json.load(handle)


def seed_topics(conn: psycopg.Connection) -> None:
    for topic in load_topics():
        conn.execute(
            """
            INSERT INTO english_topics (id, category_id, title, description, difficulty)
            VALUES (%s, %s, %s, %s, %s)
            ON CONFLICT (id) DO UPDATE SET
              category_id = EXCLUDED.category_id,
              title = EXCLUDED.title,
              description = EXCLUDED.description,
              difficulty = EXCLUDED.difficulty
            """,
            (topic["id"], topic["categoryId"], topic["title"], topic["description"], topic["difficulty"]),
        )


def migration_files() -> list[Any]:
    if not config.MIGRATIONS_DIR.is_dir():
        raise RuntimeError(f"Migration folder not found: {config.MIGRATIONS_DIR}")
    return sorted(config.MIGRATIONS_DIR.glob("*.sql"))


def run_migrations(dsn: str | None = None) -> list[str]:
    """Applies pending SQL migrations once each and returns the applied versions."""
    with connect(dsn) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS schema_migrations (
              version TEXT PRIMARY KEY,
              applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
            )
            """
        )
        conn.commit()

    applied_now: list[str] = []
    for path in migration_files():
        version = path.stem
        with connect(dsn) as conn:
            exists = conn.execute(
                "SELECT 1 FROM schema_migrations WHERE version = %s", (version,)
            ).fetchone()
            if exists:
                continue
            conn.execute(path.read_text(encoding="utf-8"))
            conn.execute("INSERT INTO schema_migrations (version) VALUES (%s)", (version,))
            conn.commit()
            applied_now.append(version)
    return applied_now


def applied_migrations(dsn: str | None = None) -> list[str]:
    with connect(dsn) as conn:
        exists = conn.execute("SELECT to_regclass('public.schema_migrations') AS name").fetchone()
        if not exists or not exists["name"]:
            return []
        rows = conn.execute("SELECT version FROM schema_migrations ORDER BY version").fetchall()
    return [row["version"] for row in rows]


def init_schema(dsn: str | None = None) -> None:
    run_migrations(dsn)
    with connect(dsn) as conn:
        seed_topics(conn)
        conn.commit()
