from __future__ import annotations

from pydantic import BaseModel, ConfigDict


class StrictBody(BaseModel):
    """Small request schemas for auth and student account endpoints."""

    model_config = ConfigDict(extra="forbid")


class TeacherRegisterBody(StrictBody):
    display_name: str = ""
    email: str = ""
    password: str = ""


class LoginBody(StrictBody):
    login: str = ""
    password: str = ""


class StudentCreateBody(StrictBody):
    class_id: str = ""
    display_name: str = ""
    username: str = ""
    password: str = ""


class StudentUpdateBody(StrictBody):
    class_id: str | None = None
    display_name: str | None = None
    username: str | None = None
    password: str | None = None


class StartTestBody(StrictBody):
    class_id: str = ""
