from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Body, Depends, Query

from .. import auth_service, db, english_service
from ..deps import require_student, require_student_write
from ..schemas import StartTestBody

router = APIRouter(prefix="/api/english/student", tags=["student"])


@router.get("/classes")
def classes(session: auth_service.AuthSession = Depends(require_student)) -> dict[str, Any]:
    with db.connect() as conn:
        return {"classes": english_service.student_classes(conn, session.user.id)}


@router.get("/tests")
def tests(
    class_id: str = Query(...), session: auth_service.AuthSession = Depends(require_student)
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.student_published_tests(conn, session.user.id, class_id)


@router.post("/tests/{test_id}/start")
def start_test(
    test_id: str,
    body: StartTestBody,
    session: auth_service.AuthSession = Depends(require_student_write),
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.start_published_test(conn, session.user.id, test_id, body.class_id.strip())


@router.post("/attempts/{attempt_id}/submit")
def submit_attempt(
    attempt_id: str,
    payload: dict[str, Any] = Body(...),
    session: auth_service.AuthSession = Depends(require_student_write),
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.submit_published_attempt(
            conn, session.user.id, attempt_id, payload.get("answers")
        )


@router.get("/attempts/{attempt_id}/result")
def attempt_result(attempt_id: str, session: auth_service.AuthSession = Depends(require_student)) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.get_student_attempt_result(conn, session.user.id, attempt_id)


@router.post("/attempts/{attempt_id}/review")
def review_mistake(
    attempt_id: str,
    payload: dict[str, Any] = Body(...),
    session: auth_service.AuthSession = Depends(require_student_write),
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.review_student_mistake(
            conn, session.user.id, attempt_id, payload.get("question_id"), payload.get("reviewed")
        )
