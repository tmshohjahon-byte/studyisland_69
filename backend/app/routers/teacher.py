from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Body, Depends, File, Query, Response, UploadFile

from .. import auth_service, config, db, english_service
from ..deps import require_teacher, require_teacher_write
from ..documents import DocumentError, extract_document
from ..errors import api_error
from ..schemas import StudentCreateBody, StudentUpdateBody

router = APIRouter(prefix="/api/english", tags=["teacher"])


@router.get("/teacher/classes")
def list_classes(session: auth_service.AuthSession = Depends(require_teacher)) -> dict[str, Any]:
    with db.connect() as conn:
        return {"classes": english_service.class_rows_for_teacher(conn, session.user.id)}


@router.post("/teacher/classes/sync")
def sync_classes(
    payload: dict[str, Any] = Body(...), session: auth_service.AuthSession = Depends(require_teacher_write)
) -> dict[str, Any]:
    with db.connect() as conn:
        classes = english_service.sync_teacher_classes(conn, session.user.id, payload)
        conn.commit()
    return {"classes": classes}


@router.get("/teacher/tests")
def list_tests(session: auth_service.AuthSession = Depends(require_teacher)) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.list_teacher_tests(conn, session.user.id)


@router.post("/teacher/tests", status_code=201)
def create_test(
    payload: dict[str, Any] = Body(...), session: auth_service.AuthSession = Depends(require_teacher_write)
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.create_teacher_test(conn, session.user.id, payload)


@router.get("/teacher/tests/{test_id}")
def get_test(test_id: str, session: auth_service.AuthSession = Depends(require_teacher)) -> dict[str, Any]:
    with db.connect() as conn:
        test = english_service.fetch_teacher_test(conn, test_id, session.user.id)
    if not test:
        api_error(404, "Test not found.")
    return test  # type: ignore[return-value]


@router.put("/teacher/tests/{test_id}")
def update_test(
    test_id: str,
    payload: dict[str, Any] = Body(...),
    session: auth_service.AuthSession = Depends(require_teacher_write),
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.update_teacher_test(conn, session.user.id, test_id, payload)


@router.post("/teacher/tests/{test_id}/approve")
def approve_test(test_id: str, session: auth_service.AuthSession = Depends(require_teacher_write)) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.approve_teacher_test(conn, session.user.id, test_id)


@router.post("/teacher/tests/{test_id}/publish")
def publish_test(test_id: str, session: auth_service.AuthSession = Depends(require_teacher_write)) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.publish_teacher_test(conn, session.user.id, test_id)


@router.post("/teacher/tests/{test_id}/unpublish")
def unpublish_test(test_id: str, session: auth_service.AuthSession = Depends(require_teacher_write)) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.unpublish_teacher_test(conn, session.user.id, test_id)


@router.delete("/teacher/tests/{test_id}", status_code=204)
def delete_test(test_id: str, session: auth_service.AuthSession = Depends(require_teacher_write)) -> Response:
    with db.connect() as conn:
        english_service.delete_teacher_test(conn, session.user.id, test_id)
    return Response(status_code=204)


@router.post("/extract")
async def extract_upload(
    file: UploadFile = File(...), _session: auth_service.AuthSession = Depends(require_teacher_write)
) -> dict[str, Any]:
    try:
        data = await file.read(config.MAX_UPLOAD_BYTES + 1)
        result = extract_document(file.filename or "upload", data)
    except DocumentError as exc:
        api_error(exc.status_code, exc.message)
    return result


@router.get("/teacher/students")
def list_students(
    class_id: str | None = Query(default=None),
    session: auth_service.AuthSession = Depends(require_teacher),
) -> dict[str, Any]:
    with db.connect() as conn:
        return {"students": english_service.list_students(conn, session.user.id, class_id)}


@router.post("/teacher/students", status_code=201)
def create_student(
    body: StudentCreateBody, session: auth_service.AuthSession = Depends(require_teacher_write)
) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.create_student_for_teacher(
            conn, session.user.id, body.class_id, body.display_name, body.username, body.password
        )


@router.put("/teacher/students/{student_id}")
def update_student(
    student_id: str,
    body: StudentUpdateBody,
    session: auth_service.AuthSession = Depends(require_teacher_write),
) -> dict[str, Any]:
    payload = body.model_dump(exclude_unset=True)
    with db.connect() as conn:
        return english_service.update_student_for_teacher(conn, session.user.id, student_id, payload)


@router.delete("/teacher/students/{student_id}", status_code=204)
def delete_student(student_id: str, session: auth_service.AuthSession = Depends(require_teacher_write)) -> Response:
    with db.connect() as conn:
        english_service.delete_student_for_teacher(conn, session.user.id, student_id)
    return Response(status_code=204)


@router.get("/teacher/attempts")
def list_attempts(
    class_id: str | None = Query(default=None),
    test_id: str | None = Query(default=None),
    session: auth_service.AuthSession = Depends(require_teacher),
) -> dict[str, Any]:
    with db.connect() as conn:
        return {"attempts": english_service.list_teacher_attempts(conn, session.user.id, class_id, test_id)}


@router.get("/teacher/attempts/{attempt_id}")
def get_attempt(attempt_id: str, session: auth_service.AuthSession = Depends(require_teacher)) -> dict[str, Any]:
    with db.connect() as conn:
        return english_service.get_teacher_attempt_result(conn, session.user.id, attempt_id)
