from __future__ import annotations

from fastapi import HTTPException


def api_error(status_code: int, errors: str | list[str]) -> None:
    """Raises the API's common error shape: {"detail": {"errors": [...]}}."""
    if isinstance(errors, str):
        errors = [errors]
    raise HTTPException(status_code=status_code, detail={"errors": errors})
