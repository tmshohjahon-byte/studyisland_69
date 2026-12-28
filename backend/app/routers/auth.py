from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, Request, Response

from .. import auth_service, config
from ..deps import require_session, verify_csrf
from ..errors import api_error
from ..schemas import LoginBody, TeacherRegisterBody

router = APIRouter(prefix="/api/auth", tags=["auth"])


def _client_ip(request: Request) -> str:
    return request.client.host if request.client else "unknown"


def _set_session_cookie(response: Response, token: str) -> None:
    response.set_cookie(
        value=token,
        max_age=int(config.SESSION_TTL_HOURS * 3600),
        **auth_service.session_cookie_options(),
    )


@router.post("/teacher/register", status_code=201)
def register_teacher(body: TeacherRegisterBody, request: Request, response: Response) -> dict[str, Any]:
    user, token, csrf_token = auth_service.register_teacher(
        body.display_name, body.email, body.password, _client_ip(request)
    )
    _set_session_cookie(response, token)
    return {"user": auth_service.public_user(user), "csrf_token": csrf_token}


@router.post("/login")
def login(body: LoginBody, request: Request, response: Response) -> dict[str, Any]:
    user, token, csrf_token = auth_service.login(body.login, body.password, _client_ip(request))
    _set_session_cookie(response, token)
    return {"user": auth_service.public_user(user), "csrf_token": csrf_token}


@router.post("/logout")
def logout(request: Request, response: Response, _csrf: None = Depends(verify_csrf)) -> dict[str, bool]:
    token = request.cookies.get(config.SESSION_COOKIE_NAME, "")
    auth_service.revoke_session(token)
    cookie_options = auth_service.session_cookie_options()
    response.delete_cookie(
        key=cookie_options["key"],
        path=cookie_options["path"],
        secure=cookie_options["secure"],
        httponly=cookie_options["httponly"],
        samesite=cookie_options["samesite"],
    )
    return {"ok": True}


@router.get("/me")
def me(session: auth_service.AuthSession = Depends(require_session)) -> dict[str, Any]:
    return {
        "user": auth_service.public_user(session.user),
        "csrf_token": session.csrf_token,
        "expires_at": auth_service.session_expires_iso(session),
    }
