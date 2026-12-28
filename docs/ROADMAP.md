# Study Island Roadmap

This roadmap records the planned work. Only one phase should be developed at a time. Do not treat a planned feature as an existing feature.

## Current development phase

**Teacher Panel Phase 3: in progress.** **Student game Game Phase 1 (Quest System): complete.**

- **Phase 1 — Project Audit, Architecture, and Code Organization: complete.** The two browser apps, shared question data, existing game and teacher features, local saves, and tests were inspected. The project guides describe the current code. The Teacher Panel import/export screen has its own component.
- **Phase 2 — Visual Design Completion: complete.** The game HUD and Teacher Panel visual design were aligned with the shared design language.
- **Phase 3.1 — Class Management: complete.** Local class create, edit, delete, details, validation, search-independent dashboard, and dedicated storage (`study-island-teacher-classes-v1`).
- **Phase 3.2 — Student Management: complete.** Local student create, edit, delete, unique Student ID, profile, class assignment stored on `Student.classId`, and dedicated storage (`study-island-teacher-students-v1`).
- **Phase 3.3 — Test & Quiz Creation: complete.** Teachers can create, search, filter, edit, preview read-only, and delete draft tests that reference Question Bank questions by ID. Tests store optional description, instructions, assigned class, and time limit in `study-island-teacher-tests-v1`. Missing question references are shown safely, and class links are cleared when a class is deleted or its grade changes. This is local draft authoring only: tests are not delivered to students and there is no grading, results, or analytics.
- **Phase 3.4 — Question Bank Enhancements: complete.** The Question Bank now has a total count, search (including answer options), topic, type, difficulty, and status filters, clear filters, separate empty-bank and no-results states, and cards that show topic, type, difficulty, answer option count, preview, edit, and delete. Question deletion uses a confirmation dialog that lists how many saved tests use the question and warns it will be missing; tests are never changed. JSON import validates every record, detects duplicate ids and malformed JSON, adds only new questions by default, keeps replace explicit, and shows Imported / Skipped / Errors counts. The existing question model, storage keys, file format, classes, students, tests, and game are unchanged.
- **Phase 3.5 — Student Test-Taking System: complete.** A local Student tests tab in the Teacher Panel lets a student choose a saved Student record, see published tests for their grade and class, read instructions, take a test with multiple-choice and true/false questions, navigate questions, see a timer for timed tests, submit with a confirmation dialog, and view a basic automatic score. Tests have a Draft / Published lifecycle with validation, edit/delete blocking while published, unpublishing, and submitted-attempt counts. Attempts use the separate versioned key `study-island-student-attempts-v1`, one attempt per student and test, with resume, timer deadline, duplicate submission prevention, and read-only submitted results. This is a local prototype, not secure authentication; the browser timer is not secure enforcement; the game does not share the Teacher Panel's storage origin. No analytics, advanced grading, backend, cloud sync, or game changes were added.

- **Phase 3.6 — Basic Teacher Results Review: complete.** An eighth Teacher Panel tab, Results, lists submitted student test attempts in a table with Student, Student ID, Class, Test, Subject, Status, Score, Correct, Incorrect, Unanswered, and Submitted At columns. Rows are submitted-only and newest first. Search covers student name, Student ID, test title, and subject; filters cover Class, Subject, Test, and Score range and combine with search, with Clear filters and honest empty states. Clicking a row opens a read-only detail summary with no answer editing, correct-answer reveal, or per-question review; Back keeps the search and filter state. The Dashboard adds a minimal Submitted attempts statistic for submitted attempts only. The work reuses `StudentTestAttempt` and the existing attempts store; no storage key, data model, backend, cloud sync, charts, advanced analytics, export, or game change was added.

- **Game Phase 1 — Quest System: complete (student game, separate approved phase).** The 3D game now has a local, event-driven quest system with a typed model, validation, prerequisites, and the `locked → available → active → completed` lifecycle. Objective types are `interact` (Island Guide), `reach-location` (Old Library and Sunset Deck), and `collect` (three Knowledge Crystals). Four chained starter quests use real world positions, a small explorer avatar walks to clicked ground points, and the HUD gets a live Quest button, Quest Panel, active-only tracker, and brief notifications. Progress saves to the dedicated versioned key `study-island-quests-v1`; this is local browser storage, not cloud sync. XP, coins, the Learning System, Island Building, Friends, Clubs, League, and Daily Rewards were not added. Teacher Panel Phase 3.7 and later work have not started.

**Next: wait for approval. Teacher Panel Phase 3.6 and Game Phase 1 (Quest System) are complete. Do not start Teacher Panel Phase 3.7 or any later phase without approval.**

## Phases

| Phase | Name | Scope | Status |
| --- | --- | --- | --- |
| 1 | Project Audit & Code Organization | Inspect the game and Teacher Panel, improve needed file boundaries, explain the code, and record the roadmap. | Complete |
| 2 | Visual Design Completion | Compare the game HUD with its reference and improve the Teacher Panel visual design while keeping one design language. | Complete |
| 3 | Teacher Panel | Dashboard, student and class management, test and quiz creation, question bank, results, and analytics. | In progress: 3.1, 3.2, 3.3, 3.4, 3.5, and 3.6 complete; later work not started |
| 4 | Learning System | Subject and topic selection, quizzes, XP and coin rewards, mistake analysis, and learning progress. | Planned; quiz, subjects, rewards, and basic learning counts exist in the game |
| 5 | Game Features | Quests, friends, clubs, league, daily rewards, and island progression. | In progress: Game Phase 1 Quest System complete; friends, clubs, league, daily rewards, and later game phases not started; some HUD entries are placeholders and island progression already exists |
| 6 | Backend & Integration | Accounts, database, cloud progress, teacher-created tests, and student-teacher links. | Planned; no backend or accounts exist |
| 7 | Final Quality | Performance, security, real-device checks, bug fixes, and deployment. | Planned |

## Phase rules

- Keep working features and the current frameworks.
- Do not start later phases while a phase is in progress.
- Confirm what exists in source code before calling a feature missing.
- Keep the question file and game rules compatible while there is no backend.
- Do not add accounts, cloud storage, or server features before Phase 6.
- Finish one approved subphase before starting the next. Stop after Game Phase 1 (Quest System) and Teacher Panel Phase 3.6. Wait for approval before Teacher Panel Phase 3.7 or later work.
- Phase 3.6 provides basic local teacher results review only: a submitted-attempt table, search, simple filters, read-only detail, and a minimal submitted-attempt statistic. Do not add detailed analytics, results charts, performance dashboards, per-question review, results export, advanced or AI grading, accounts, a backend, or cloud sync without approval.
- Do not edit the island environment or redesign the HUD as part of Phase 1.

## Existing work that is not a completed future phase

The roadmap describes future product scope, not the old execution report numbering. The WebGL game already has a playable island, question rounds, resources, XP and levels, building and decoration placement, local saves, settings, and a welcome guide. The Teacher Panel already has a local question bank, search and filters, preview, editing, validation, import and export, classes, students, tests with Draft / Published status, local student test-taking, basic automatic grading, and saved attempts. These features must be preserved as later phases are planned.

The Unity folder is not a working game yet. Teacher accounts, secure student sign-in, game-side test delivery, shared student results, cloud progress, and a backend are not present. Classes, students, tests, published status, student attempts, basic grading, and basic teacher results review exist only in the local Teacher Panel browser storage. The game and Teacher Panel do not share the same browser storage origin. See [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md) for the current boundaries and [PROJECT_STATUS.md](PROJECT_STATUS.md) for project status and earlier history.
