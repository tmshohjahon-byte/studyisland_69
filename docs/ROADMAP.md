# Study Island Roadmap

This roadmap records planned work. Only one phase should be developed at a time. Do not treat a planned feature as an existing feature.

## Current development phase

**Phase 2 — Codebase Cleanup, Secure Authentication & Cloud-Ready Architecture: complete; waiting for approval.** This phase cleaned verified unused files, implemented Argon2id teacher/student accounts with cookie sessions, CSRF, RBAC and ownership checks, added the Teacher Panel auth gate/student accounts/results panel, gated game Tests behind student sign-in, and prepared environment/migration/deployment documentation. No cloud deployment was performed.

Earlier completed work:

- **Phase 1 — Project Audit, Architecture, and Code Organization: complete.**
- **Phase 2 (visual design) — Visual Design Completion: complete.**
- **Teacher Panel Phase 3.1 — Class Management: complete** (local browser prototype).
- **Teacher Panel Phase 3.2 — Student Management: complete** (local browser prototype).
- **Teacher Panel Phase 3.3 — Test & Quiz Creation: complete** (local browser prototype).
- **Teacher Panel Phase 3.4 — Question Bank Enhancements: complete** (local browser prototype).
- **Teacher Panel Phase 3.5 — Student Test-Taking System: complete** (local browser prototype).
- **Teacher Panel Phase 3.6 — Basic Teacher Results Review: complete** (local browser prototype).
- **Game Phase 1 — Quest System: complete.**
- **Game Phase 2 — Learning System: complete, updated to English-only.**
- **English-only Learning System (No AI) phase: complete** (16 topics/80 questions, Teacher English tests workspace, deterministic generators, PDF/DOCX/image extraction, local FastAPI + PostgreSQL backend, server grading, mistake review).

## Phase 2 delivered scope

- Cleanup report at `docs/CODEBASE_CLEANUP_REPORT.md`; removed verified unused placeholder/build artifacts; kept working/required files and lockfiles; no unused dependencies found.
- Backend modular split and migrations `001_initial_schema.sql` + `002_auth_sessions.sql` with rollback; existing data preserved.
- Teacher registration/sign-in/sign-out, session persistence, protected dashboard, sign-out, and nine tabs preserved; English workspace adds student account creation and attempt review.
- Student accounts/logins, game Tests sign-in, assigned-class/published-test access, server submission/results/review; local learning/Quest/HUD/gameplay unchanged.
- Security: Argon2id, hashed session tokens in HttpOnly cookies, CSRF, server RBAC/ownership, validation, safe errors, rate limits, removed `X-Teacher-Id` and typed student identity, removed old `/api/english/published/*`.
- Cloud-ready config and docs: `AUTHENTICATION.md`, `ENVIRONMENT.md`, `DATABASE_MIGRATIONS.md`, `DEPLOYMENT.md`, `LOCAL_SETUP.md`, updated README/architecture/structure/development/status.
- Full backend/unit/typecheck/build/browser regression checks passed; exact counts are in [PROJECT_STATUS.md](PROJECT_STATUS.md).

## Future phases (not started; need approval)

1. **Legacy data provisioning and staging deployment validation.** Add a safe admin workflow to attach credentials to legacy honor-system teacher/student rows, deploy to a staging environment with managed PostgreSQL/HTTPS/backups, configure trusted proxy IP handling, and verify end-to-end on staging. No deployment has been done yet.
2. **Decide the future of local-first Teacher Panel tabs.** Either migrate Dashboard/Question Bank/Classes/Students/Tests/Student tests/Results/Import-Export to backend-backed authenticated data or keep some explicitly as local prototypes; avoid two competing identity systems.
3. **Account lifecycle polish.** Teacher password reset/email verification, optional ownership transfer tools, audit logs, server-side time limits for timed tests.
4. **Unity port.** Blocked until Unity Editor and .NET SDK are installed; `unity-game/` is a skeleton only.
5. **Potential later features (only with approval):** shared cloud progress for local learning/Quest saves, parent/teacher analytics, adaptive practice, exports. No AI/LLM/AI OCR features are planned or allowed by the current scope.

## Phase rules

- Preserve existing architecture and working features; do not rebuild the project.
- No AI, LLM, paid AI APIs, local AI models or AI OCR.
- No cloud deployment or paid service without explicit approval; do not expose the local database publicly.
- Do not edit the legacy 2D game (`index.html`, `style.css`, `game.js`).
- Do not redesign the island or HUD as part of backend/auth work.
- Keep migrations additive and documented with backup/rollback; do not reset existing data.
- Run the relevant backend/unit/typecheck/build/browser checks before reporting completion; report only observed results.

## Existing work boundaries

The WebGL game already has a playable island, question rounds, resources, XP and levels, building/decoration placement, local saves, settings, welcome guide, Quest System, English-only Learning System and an authenticated Tests tab.

The Teacher Panel has a signed-in shell with local-first Dashboard/Question Bank/Classes/Students/Tests/Student tests/Results/Import-Export tabs, plus the authenticated **English tests** workspace with student accounts and attempt review.

The backend now owns accounts, sessions, classes synced for English tests, English tests, student accounts, attempts, results and review marks. Local game learning/Quest/game progress and local Teacher Panel prototype data remain browser storage and are not cloud-synced. Unity remains a folder skeleton.

See [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md) for boundaries, [PROJECT_STATUS.md](PROJECT_STATUS.md) for verified status and [AUTHENTICATION.md](AUTHENTICATION.md) for the security model.
