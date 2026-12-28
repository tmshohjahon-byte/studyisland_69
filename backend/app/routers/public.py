from __future__ import annotations

from typing import Any

from fastapi import APIRouter

from .. import config, db

router = APIRouter(prefix="/api", tags=["public"])


@router.get("/health")
def health() -> dict[str, Any]:
    with db.connect() as conn:
        conn.execute("SELECT 1")
        count = conn.execute("SELECT count(*) AS n FROM english_topics").fetchone()["n"]
    return {
        "status": "ok",
        "database": "postgresql",
        "topics": count,
        "environment": config.APP_ENV,
    }


@router.get("/english/topics")
def get_topics() -> dict[str, Any]:
    with db.connect() as conn:
        rows = conn.execute(
            "SELECT id, category_id, title, description, difficulty FROM english_topics ORDER BY id"
        ).fetchall()
    return {"topics": [dict(row) for row in rows]}
