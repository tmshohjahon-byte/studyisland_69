from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from app import config, db  # noqa: E402
from app.runtime import ensure_postgres  # noqa: E402

if __name__ == "__main__":
    if config.USE_LOCAL_POSTGRES:
        ensure_postgres()
    else:
        # External managed PostgreSQL (cloud): apply pending migrations, never create a local server.
        db.init_schema()
    import uvicorn

    uvicorn.run("app.main:app", host=config.HOST, port=config.PORT, log_level="info")
