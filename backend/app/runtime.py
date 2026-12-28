from __future__ import annotations

import os
import subprocess
import time
import urllib.parse

import psycopg

from . import config, db


def pg_env() -> dict[str, str]:
    env = os.environ.copy()
    lib = str(config.PG_LIB)
    if config.PG_LIB.is_dir():
        current = env.get("LD_LIBRARY_PATH", "")
        if lib not in current.split(":"):
            env["LD_LIBRARY_PATH"] = f"{lib}:{current}" if current else lib
    return env


def _run(args: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(args, env=pg_env(), text=True, capture_output=True, check=check)


def pg_running() -> bool:
    if not config.PGDATA.is_dir():
        return False
    result = _run([str(config.PG_BIN / "pg_ctl"), "-D", str(config.PGDATA), "status"], check=False)
    return result.returncode == 0


def ensure_database(dsn: str) -> None:
    parts = urllib.parse.urlparse(dsn)
    database = parts.path.lstrip("/")
    if not database:
        return
    params = psycopg.conninfo.make_conninfo(
        host=parts.hostname or "127.0.0.1",
        port=parts.port or config.PGPORT,
        user=parts.username or "postgres",
    )
    with psycopg.connect(params, autocommit=True, connect_timeout=5) as conn:
        row = conn.execute("SELECT 1 FROM pg_database WHERE datname = %s", (database,)).fetchone()
        if not row:
            safe = database.replace('"', '""')
            conn.execute(f'CREATE DATABASE "{safe}"')


def ensure_postgres(dsn: str | None = None) -> None:
    """Starts the local PostgreSQL 18 runtime from backend/.tools and prepares the database."""
    config.PGRUN.mkdir(parents=True, exist_ok=True)
    if not config.PG_BIN.is_dir():
        raise RuntimeError(
            "PostgreSQL runtime not found in backend/.tools/pg. Run backend/setup.sh first."
        )
    if not (config.PGDATA / "PG_VERSION").exists():
        _run(
            [
                str(config.PG_BIN / "initdb"),
                "-D",
                str(config.PGDATA),
                "-U",
                "postgres",
                "--auth=trust",
                "--encoding=UTF8",
            ]
        )
    if not pg_running():
        log = config.PGRUN / "postgres.log"
        _run(
            [
                str(config.PG_BIN / "pg_ctl"),
                "-D",
                str(config.PGDATA),
                "-o",
                f"-p {config.PGPORT} -k {config.PGRUN} -h 127.0.0.1",
                "-l",
                str(log),
                "start",
            ]
        )
        for _ in range(30):
            _run([str(config.PG_BIN / "pg_ctl"), "-D", str(config.PGDATA), "status"], check=False)
            try:
                with psycopg.connect(
                    f"postgresql://postgres@127.0.0.1:{config.PGPORT}/postgres", connect_timeout=2
                ):
                    break
            except Exception:
                time.sleep(0.25)
    ensure_database(dsn or config.DATABASE_URL)
    db.init_schema(dsn or config.DATABASE_URL)
