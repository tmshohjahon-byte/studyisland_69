from __future__ import annotations

from dataclasses import dataclass
from datetime import timedelta
from typing import Any

import psycopg

from . import config, db
from .errors import api_error
from .security import (
    clean_login,
    hash_password,
    hash_secret,
    new_csrf_token,
    new_session_token,
    password_error,
    verify_password,
)
from .utils import clean_name, iso, new_id, utcnow


@dataclass(frozen=True)
class AuthUser:
    id: str
    role: str
    display_name: str
    login: str


@dataclass(frozen=True)
class AuthSession:
    session_id: str
    user: AuthUser
    csrf_token: str
    expires_at: Any


def public_user(user: AuthUser) -> dict[str, str]:
    return {
        "id": user.id,
        "role": user.role,
        "display_name": user.display_name,
        "login": user.login,
    }


def _rate_limit_check(conn: psycopg.Connection, action: str, key: str, maximum: int) -> None:
    window_start = utcnow() - timedelta(seconds=config.AUTH_RATE_LIMIT_WINDOW_SECONDS)
    conn.execute(
        "DELETE FROM auth_failures WHERE action = %s AND attempted_at < %s", (action, window_start)
    )
    row = conn.execute(
        "SELECT count(*) AS n FROM auth_failures WHERE action = %s AND rate_key = %s AND attempted_at >= %s",
        (action, key, window_start),
    ).fetchone()
    if row and row["n"] >= maximum:
        conn.commit()
        raise_api_429()


def raise_api_429() -> None:
    from fastapi import HTTPException

    raise HTTPException(
        status_code=429,
        detail={"errors": ["Too many attempts. Wait a few minutes and try again."]},
        headers={"Retry-After": str(config.AUTH_RATE_LIMIT_WINDOW_SECONDS)},
    )


def _record_failure(conn: psycopg.Connection, action: str, key: str) -> None:
    conn.execute(
        "INSERT INTO auth_failures (action, rate_key) VALUES (%s, %s)", (action, key)
    )


def _clear_failures(conn: psycopg.Connection, action: str, key: str) -> None:
    conn.execute("DELETE FROM auth_failures WHERE action = %s AND rate_key = %s", (action, key))


def _create_session(conn: psycopg.Connection, user: AuthUser) -> tuple[str, str]:
    raw_token = new_session_token()
    csrf_token = new_csrf_token()
    expires_at = utcnow() + timedelta(hours=config.SESSION_TTL_HOURS)
    conn.execute("DELETE FROM auth_sessions WHERE expires_at <= now()")
    conn.execute(
        """
        INSERT INTO auth_sessions (id, token_hash, user_type, user_id, csrf_token, expires_at)
        VALUES (%s, %s, %s, %s, %s, %s)
        """,
        (new_id("session"), hash_secret(raw_token), user.role, user.id, csrf_token, expires_at),
    )
    return raw_token, csrf_token


def register_teacher(
    display_name: str, email: str, password: str, client_ip: str
) -> tuple[AuthUser, str, str]:
    cleaned_name = clean_name(display_name, "Name", 100)
    login, login_error = clean_login(email, "teacher")
    if login_error:
        api_error(400, login_error)
    pwd_error = password_error(password)
    if pwd_error:
        api_error(400, pwd_error)

    with db.connect() as conn:
        _rate_limit_check(conn, "register", client_ip, config.AUTH_REGISTER_RATE_LIMIT_MAX)
        _record_failure(conn, "register", client_ip)
        existing = conn.execute(
            "SELECT 1 FROM user_credentials WHERE lower(login) = lower(%s)", (login,)
        ).fetchone()
        if existing:
            conn.commit()
            api_error(409, "An account with this email already exists.")
        teacher_id = new_id("teacher")
        conn.execute(
            "INSERT INTO teachers (id, display_name) VALUES (%s, %s)", (teacher_id, cleaned_name)
        )
        conn.execute(
            """
            INSERT INTO user_credentials (user_type, user_id, login, password_hash)
            VALUES ('teacher', %s, %s, %s)
            """,
            (teacher_id, login, hash_password(password)),
        )
        user = AuthUser(id=teacher_id, role="teacher", display_name=cleaned_name, login=login)
        raw_token, csrf_token = _create_session(conn, user)
        conn.commit()
        return user, raw_token, csrf_token


def _find_credential(conn: psycopg.Connection, login: str) -> dict[str, Any] | None:
    return conn.execute(
        """
        SELECT c.user_type, c.user_id, c.login, c.password_hash,
          COALESCE(t.display_name, s.display_name) AS display_name
        FROM user_credentials c
        LEFT JOIN teachers t ON c.user_type = 'teacher' AND t.id = c.user_id
        LEFT JOIN students s ON c.user_type = 'student' AND s.id = c.user_id
        WHERE lower(c.login) = lower(%s)
        """,
        (login,),
    ).fetchone()


def login(raw_login: str, password: str, client_ip: str) -> tuple[AuthUser, str, str]:
    login_value = raw_login.strip().lower() if isinstance(raw_login, str) else ""
    pwd = password if isinstance(password, str) else ""
    if not login_value or not pwd:
        api_error(400, "Enter your login and password.")
    if len(login_value) > 254 or len(pwd) > 128:
        api_error(400, "Enter your login and password.")
    key = f"{client_ip}|{login_value}"
    with db.connect() as conn:
        _rate_limit_check(conn, "login", key, config.AUTH_RATE_LIMIT_MAX)
        credential = _find_credential(conn, login_value)
        if not credential or not verify_password(pwd, credential["password_hash"]):
            _record_failure(conn, "login", key)
            conn.commit()
            api_error(401, "Invalid login or password.")
        user = AuthUser(
            id=credential["user_id"],
            role=credential["user_type"],
            display_name=credential["display_name"] or credential["login"],
            login=credential["login"],
        )
        _clear_failures(conn, "login", key)
        raw_token, csrf_token = _create_session(conn, user)
        conn.commit()
        return user, raw_token, csrf_token


def get_session_by_token(token: str) -> AuthSession | None:
    if not token or len(token) > 256:
        return None
    with db.connect() as conn:
        row = conn.execute(
            """
            SELECT a.id AS session_id, a.user_type, a.user_id, a.csrf_token, a.expires_at,
              c.login, COALESCE(t.display_name, s.display_name) AS display_name
            FROM auth_sessions a
            JOIN user_credentials c ON c.user_type = a.user_type AND c.user_id = a.user_id
            LEFT JOIN teachers t ON a.user_type = 'teacher' AND t.id = a.user_id
            LEFT JOIN students s ON a.user_type = 'student' AND s.id = a.user_id
            WHERE a.token_hash = %s AND a.expires_at > now()
            """,
            (hash_secret(token),),
        ).fetchone()
    if not row:
        return None
    user = AuthUser(
        id=row["user_id"],
        role=row["user_type"],
        display_name=row["display_name"] or row["login"],
        login=row["login"],
    )
    return AuthSession(
        session_id=row["session_id"], user=user, csrf_token=row["csrf_token"], expires_at=row["expires_at"]
    )


def revoke_session(token: str) -> None:
    if not token:
        return
    with db.connect() as conn:
        conn.execute("DELETE FROM auth_sessions WHERE token_hash = %s", (hash_secret(token),))
        conn.commit()


def revoke_user_sessions(conn: psycopg.Connection, role: str, user_id: str) -> None:
    conn.execute(
        "DELETE FROM auth_sessions WHERE user_type = %s AND user_id = %s", (role, user_id)
    )


def session_cookie_options() -> dict[str, Any]:
    return {
        "key": config.SESSION_COOKIE_NAME,
        "httponly": True,
        "secure": config.COOKIE_SECURE,
        "samesite": config.COOKIE_SAMESITE,
        "path": "/",
    }


def session_expires_iso(session: AuthSession) -> str | None:
    return iso(session.expires_at)
