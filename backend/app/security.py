from __future__ import annotations

import hashlib
import hmac
import re
import secrets

from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerificationError, VerifyMismatchError

# Argon2id with the OWASP interactive minimum parameters (19 MiB, 2 passes, 1 thread).
_password_hasher = PasswordHasher(time_cost=2, memory_cost=19456, parallelism=1, hash_len=32, salt_len=16)

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
USERNAME_PATTERN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.-]{2,39}$")


def hash_password(password: str) -> str:
    return _password_hasher.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return _password_hasher.verify(password_hash, password)
    except (VerifyMismatchError, VerificationError, InvalidHashError):
        return False


def password_error(password: object, field: str = "Password") -> str | None:
    if not isinstance(password, str) or password == "":
        return f"{field} is required."
    if len(password) < 8:
        return f"{field} must be at least 8 characters."
    if len(password) > 128:
        return f"{field} must be 128 characters or fewer."
    if not any(char.isalpha() for char in password) or not any(char.isdigit() for char in password):
        return f"{field} must include at least one letter and one number."
    return None


def clean_login(value: object, kind: str) -> tuple[str, str | None]:
    """Returns the normalized login and an error message for teacher email or student username."""
    raw = value.strip() if isinstance(value, str) else ""
    if kind == "teacher":
        email = raw.lower()
        if not email:
            return "", "Email is required."
        if len(email) > 254 or not EMAIL_PATTERN.match(email):
            return "", "Enter a valid email address."
        return email, None
    username = raw.lower()
    if not username:
        return "", "Username is required."
    if not USERNAME_PATTERN.match(username):
        return "", "Username must be 3 to 40 characters and use only letters, numbers, dot, dash or underscore."
    return username, None


def new_session_token() -> str:
    return secrets.token_urlsafe(32)


def new_csrf_token() -> str:
    return secrets.token_urlsafe(24)


def hash_secret(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def secrets_equal(left: str, right: str) -> bool:
    return hmac.compare_digest(hash_secret(left), hash_secret(right))
