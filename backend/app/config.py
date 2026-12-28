from __future__ import annotations

import os
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_DIR = BACKEND_DIR.parent
TOOLS_DIR = BACKEND_DIR / ".tools"
MIGRATIONS_DIR = BACKEND_DIR / "migrations"
PG_BIN = TOOLS_DIR / "pg" / "usr" / "lib" / "postgresql" / "18" / "bin"
PG_LIB = TOOLS_DIR / "pg" / "usr" / "lib" / "x86_64-linux-gnu"
PGDATA = Path(os.environ.get("STUDY_ISLAND_PGDATA", BACKEND_DIR / ".pgdata"))
PGRUN = Path(os.environ.get("STUDY_ISLAND_PGRUN", BACKEND_DIR / ".pgrun"))
PGPORT = int(os.environ.get("STUDY_ISLAND_PGPORT", "55432"))
DEFAULT_DATABASE_URL = f"postgresql://postgres@127.0.0.1:{PGPORT}/study_island"
DATABASE_URL = os.environ.get("DATABASE_URL", DEFAULT_DATABASE_URL)
# Start the bundled local PostgreSQL only when no external DATABASE_URL is given.
USE_LOCAL_POSTGRES = "DATABASE_URL" not in os.environ or os.environ.get(
    "STUDY_ISLAND_LOCAL_DB", ""
).strip().lower() in {"1", "true", "yes"}
TESSERACT_DIR = TOOLS_DIR / "tesseract"
TESSERACT_CMD = os.environ.get(
    "TESSERACT_CMD",
    str(TESSERACT_DIR / "usr" / "bin" / "tesseract") if (TESSERACT_DIR / "usr" / "bin" / "tesseract").exists() else "tesseract",
)
TESSDATA_PREFIX = os.environ.get(
    "TESSDATA_PREFIX",
    str(TESSERACT_DIR / "usr" / "share" / "tesseract-ocr" / "5" / "tessdata"),
)
SHARED_TOPICS_FILE = PROJECT_DIR / "shared" / "english-topics.json"
MAX_UPLOAD_BYTES = 10 * 1024 * 1024
ALLOWED_EXTENSIONS = (".pdf", ".docx", ".jpg", ".jpeg", ".png")

# Server settings. Local development keeps defaults; production uses environment variables.
APP_ENV = os.environ.get("STUDY_ISLAND_ENV", "development").strip().lower() or "development"
IS_PRODUCTION = APP_ENV == "production"
HOST = os.environ.get("STUDY_ISLAND_API_HOST", "127.0.0.1")
PORT = int(os.environ.get("STUDY_ISLAND_API_PORT") or os.environ.get("PORT") or "8017")

DEFAULT_CORS_ORIGINS = (
    "http://127.0.0.1:5173,http://localhost:5173,"
    "http://127.0.0.1:5174,http://localhost:5174"
)
CORS_ORIGINS = [
    item.strip().rstrip("/")
    for item in os.environ.get("STUDY_ISLAND_CORS_ORIGINS", DEFAULT_CORS_ORIGINS).split(",")
    if item.strip()
]

SESSION_COOKIE_NAME = "study_island_session"
SESSION_TTL_HOURS = float(os.environ.get("STUDY_ISLAND_SESSION_TTL_HOURS", "24"))
COOKIE_SECURE = os.environ.get("STUDY_ISLAND_COOKIE_SECURE", "true" if IS_PRODUCTION else "false").strip().lower() in {
    "1",
    "true",
    "yes",
}
COOKIE_SAMESITE = os.environ.get("STUDY_ISLAND_COOKIE_SAMESITE", "lax").strip().lower()
if COOKIE_SAMESITE not in {"lax", "strict", "none"}:
    COOKIE_SAMESITE = "lax"

AUTH_RATE_LIMIT_MAX = int(os.environ.get("STUDY_ISLAND_AUTH_RATE_LIMIT_MAX", "5"))
AUTH_RATE_LIMIT_WINDOW_SECONDS = int(os.environ.get("STUDY_ISLAND_AUTH_RATE_LIMIT_WINDOW_SECONDS", "900"))
AUTH_REGISTER_RATE_LIMIT_MAX = int(os.environ.get("STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX", "10"))
