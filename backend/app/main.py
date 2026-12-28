from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from . import config, db
from .routers import auth, public, student, teacher
from .runtime import ensure_postgres


@asynccontextmanager
async def lifespan(_app: FastAPI):
    if config.USE_LOCAL_POSTGRES:
        ensure_postgres()
    else:
        db.init_schema()
    yield


app = FastAPI(title="Study Island English API", version="2.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-CSRF-Token"],
)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "no-referrer")
    if request.url.path.startswith("/api/"):
        response.headers.setdefault("Cache-Control", "no-store")
    return response


@app.exception_handler(RequestValidationError)
async def validation_error_handler(_request: Request, exc: RequestValidationError) -> JSONResponse:
    errors: list[str] = []
    for error in exc.errors():
        location = ".".join(str(part) for part in error.get("loc", []) if part != "body")
        message = str(error.get("msg", "Invalid value."))
        errors.append(f"{location}: {message}" if location else message)
    return JSONResponse(status_code=422, content={"detail": {"errors": errors or ["Invalid request."]}})


app.include_router(public.router)
app.include_router(auth.router)
app.include_router(teacher.router)
app.include_router(student.router)
