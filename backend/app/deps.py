from __future__ import annotations

from fastapi import Depends, Request

from . import auth_service, config
from .errors import api_error
from .security import secrets_equal


def get_session(request: Request) -> auth_service.AuthSession | None:
    cached = getattr(request.state, "auth_session", None)
    if cached is not None:
        return cached
    token = request.cookies.get(config.SESSION_COOKIE_NAME)
    session = auth_service.get_session_by_token(token or "")
    request.state.auth_session = session
    return session


def require_session(request: Request) -> auth_service.AuthSession:
    session = get_session(request)
    if session is None:
        api_error(401, "Sign in is required.")
    return session  # type: ignore[return-value]


def require_teacher(session: auth_service.AuthSession = Depends(require_session)) -> auth_service.AuthSession:
    if session.user.role != "teacher":
        api_error(403, "Teacher access is required.")
    return session


def require_student(session: auth_service.AuthSession = Depends(require_session)) -> auth_service.AuthSession:
    if session.user.role != "student":
        api_error(403, "Student access is required.")
    return session


def verify_csrf(request: Request, session: auth_service.AuthSession = Depends(require_session)) -> None:
    header = request.headers.get("X-CSRF-Token", "")
    if not header or not secrets_equal(header, session.csrf_token):
        api_error(403, "Invalid or missing CSRF token.")


def require_teacher_write(
    session: auth_service.AuthSession = Depends(require_teacher),
    _csrf: None = Depends(verify_csrf),
) -> auth_service.AuthSession:
    return session


def require_student_write(
    session: auth_service.AuthSession = Depends(require_student),
    _csrf: None = Depends(verify_csrf),
) -> auth_service.AuthSession:
    return session
