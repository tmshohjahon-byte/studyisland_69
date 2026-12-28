from __future__ import annotations

import re
import uuid
from datetime import datetime, timezone
from typing import Any

from .errors import api_error


def new_id(prefix: str) -> str:
    return f"{prefix}-{uuid.uuid4().hex[:16]}"


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def iso(value: datetime | None) -> str | None:
    if value is None:
        return None
    return value.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def clean_name(value: Any, field: str, max_len: int = 120) -> str:
    if not isinstance(value, str):
        api_error(400, f"{field} is required.")
    name = re.sub(r"\s+", " ", value).strip()
    if not name:
        api_error(400, f"{field} is required.")
    if len(name) > max_len:
        api_error(400, f"{field} must be {max_len} characters or fewer.")
    return name
