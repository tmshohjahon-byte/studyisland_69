# Project Architecture

Study Island has two browser apps. The student game and the Teacher Panel are separate Vite projects. They use the same question file, but they do not share TypeScript source code.

## Applications

| App | Folder | Main tools | Entry point |
| --- | --- | --- | --- |
| Student game | `island-game/` | TypeScript, Three.js, Vite, WebGL | `index.html` loads `src/main.ts` |
| Teacher Panel | `teacher-platform/` | React, TypeScript, Vite | `index.html` loads `src/main.tsx` |
| Shared question data | `shared/` | JSON | `shared/questions.json` |

The root also contains a working older 2D game (`index.html`, `style.css`, `game.js`). It is separate from both apps. `unity-game/` contains folders for a possible Unity version, but it has no Unity project or C# game code yet.

## Student game flow

```text
src/main.ts
  ├── creates the HUD and panels
  ├── creates GameController
  ├── creates World (Three.js scene and input)
  └── starts the animation frame loop

UI events ──> GameController ──> core rules ──> new GameState
                     │                            ├── save to localStorage
                     ├── update World             └── refresh HUD and panels
                     └── open or close panels
```

`main.ts` connects the parts. `GameController` coordinates study rounds, rewards, building, placement, settings, and saved state. It calls pure game rules in `src/core/` and tells `World` and the UI what to show. `World` owns the Three.js scene, renderer, camera, pointer input, island, buildings, and animation updates. UI panels show information and send user actions back through callbacks.

### Game code areas

- `src/core/`: game types, balance values, question data and selection, scoring, XP, purchasing rules, and save/load helpers. Core rules do not depend on Three.js or the UI.
- `src/game/`: 3D scene, camera, island shape, terrain and water, building and decoration definitions, placement checks, models, effects, wildlife, and level zones.
- `src/game/quests/`: pure quest core (typed model and validation, registry, objective rules, progress sanitizing/storage, and the event-driven `QuestManager`).
- `src/game/questActors.ts`: low-poly quest objects in the 3D world (Island Guide, Knowledge Crystals, location markers, and the explorer avatar) and their visual updates.
- `src/game/models/`: functions that create the Three.js models for fixed structures, buildings, and decorations.
- `src/ui/`: HUD and panels for studying, building, building details, settings, tutorial, and feature placeholders.
- `src/ui/quests/`: Quest Panel, quest card, active Quest Tracker, and quest notifications.
- `src/main.ts`: app setup, event connections, render loop, and a development-only check hook.
- `src/styles.css`, `src/hud.css`, and `src/quests.css`: game panels, HUD styles, and quest UI styles.

### Study, resources, level, and saving

The built-in question bank is loaded from `shared/questions.json`. The game validates it and can use a valid question file imported from the Teacher Panel. It prefers that saved import for new rounds when present.

`GameController` asks `src/core/questions.ts` for a round. `src/core/rules.ts` applies correct or wrong answers, practice rewards, XP, level-ups, costs, and purchases. The `GameState` type in `src/core/types.ts` describes progress, resources, buildings, decorations, and learning counts.

The game saves progress in browser local storage under `study-island-3d-v1`. The imported question file has its own key, `study-island-questions-v1`, so resetting progress does not remove that file. `src/core/storage.ts` cleans saved data before the game uses it. Quest progress uses its own key, `study-island-quests-v1`; it does not overwrite the game save, and it is local browser storage only, not cloud sync.

### Quest system (Game Phase 1)

```text
src/game/quests/Quest.ts          typed Quest/QuestObjective model and validation
src/game/quests/QuestRegistry.ts  four initial quest definitions and registry checks
src/game/quests/QuestObjectives.ts objective creation, target matching, progress, completion
src/game/quests/QuestProgress.ts  sanitize, load, save, reset (study-island-quests-v1)
src/game/quests/QuestManager.ts   lifecycle, prerequisites, acceptance, events, unlocking
src/game/quests/questTargets.ts   real world coordinates and reserved spots
src/game/questActors.ts           3D guide, crystals, location markers, explorer avatar
```

- **Lifecycle:** `locked → available → active → completed`. A quest is locked while any prerequisite is incomplete. Available quests can be accepted. Locked, active, and completed quests reject acceptance. Event handling updates only matching active objectives. A quest completes when all its objectives are complete, then unlocks dependent quests from locked to available. Completed quests cannot repeat. State is saved after every change and restored on reload after validation.
- **Objective types:** `interact` (click a world NPC or object), `reach-location` (the explorer avatar arrives inside a real location radius), and `collect` (collect a required number of world objects). Each objective stores `targetId`, `requiredAmount`, `currentAmount`, and `completed`.
- **Initial quests:** **Welcome to Study Island** (talk to the Island Guide) → **Explore the Island** (visit the Old Library) → **Discover Knowledge** (collect 3 Knowledge Crystals) → **Island Explorer** (visit the Sunset Deck and talk to the Island Guide again). They give no XP or coin rewards and do not depend on future systems.
- **World integration:** Quest objects use real island ground coordinates. The Island Guide sits at (3.4, 4.0); Knowledge Crystals sit at (4.2, 8.6), (4.6, 6.2), and (-3.2, 2.2); the Old Library is at (6.0, -4.9) and the Sunset Deck at (2.0, 9.0), each with a 1.6 radius. The explorer avatar starts at (1.2, 5.8). A ground click walks the avatar there in a straight line at speed 6.5, and arrival checks proximity to the location. Existing camera orbit is unchanged. Quest targets and buildings or building plot markers are picked by nearest hit. Quest reserved spots in `layout.ts` and `placement.ts` keep decorations and buildings from covering quest objects. Only markers for active objectives and collectible crystals show.
- **Quest UI:** The existing **Quest** HUD button opens the real Quest Panel. The panel shows title, description, status, objectives with progress, Accept Quest, locks with prerequisite text, completed status, empty states, and X / Escape / backdrop / Back to the island close controls. The compact active-only Quest Tracker shows active quests and objective progress. Brief notifications show quest accepted, objective complete, quest complete, and new quest unlocked messages, with a 5-second duplicate guard, in the existing toast host. The Quest button is no longer a placeholder; the other placeholder navigation entries remain.
- **Storage:** `study-island-quests-v1` stores `{ version: 1, active: { questId: { objectiveId: number } }, completed: string[] }`. Validation drops unknown quests, objectives, and targets, clamps amounts, removes duplicate ids, ignores malformed data, and repairs unusable data to a fresh state without touching unrelated keys. Reset progress clears this key and restores the quest world state. Local browser storage is not cloud sync.
- **Quest files:** `src/game/quests/*`, `src/game/questActors.ts`, `src/ui/quests/QuestCard.ts`, `QuestPanel.ts`, `QuestTracker.ts`, `QuestNotification.ts`, `src/quests.css`, `tests/unit/quests.test.ts`, and `scripts/quest-check.mjs`.
- **Scope limits:** Local browser storage only; no accounts, cloud sync, rewards, daily tasks, weekly missions, branching quests, repeatable quests, or teacher-authored quests. The avatar has no pathfinding or collision avoidance.

## Teacher Panel flow

```text
src/main.tsx
  └── mounts React App
        ├── keeps question bank, classes, students, tests, and attempts
        ├── calls core actions and storage for each section
        ├── clears class links when a class is missing or changed grade
        └── renders Dashboard, ClassManagement, StudentManagement,
            TestManagement, StudentTests, Results, BankView (with QuestionFilters,
            QuestionCard, QuestionDeleteDialog), QuestionEditor,
            QuestionPreview, and QuestionBankTransfer
```

`src/app/App.tsx` is the app shell. It loads the question bank, classes, students, tests, and student attempts from separate browser storage keys, checks class links, and connects user actions to the pure core logic. Feature UI lives under `src/app/components/`. The eight tabs are Dashboard, Students, Classes, Tests, Student tests, Results, Question bank, and Import / Export.

- `src/core/questions/schema.ts`: question types, shared type labels, validation, and JSON parsing/serialization. Tests reuse this model.
- `src/core/questions/actions.ts`: question add, update, delete, ID generation, and dashboard counts.
- `src/core/questions/filter.ts`: question search (including answer options) and topic, type, difficulty, and status filters.
- `src/core/questions/transfer.ts`: safe import preparation, duplicate handling, Imported/Skipped/Errors summary, merge and replacement helpers.
- `src/core/questions/baseline.ts`: reads the shared starter bank.
- `src/core/classes/schoolClass.ts` and `actions.ts`: class types, grade and subject options, validation, CRUD, and unique names.
- `src/core/students/student.ts` and `actions.ts`: student types, unique Student ID, validation, CRUD, class assignment, and removing stale class links.
- `src/core/tests/teacherTest.ts`: test model with Draft / Published status, validation, title normalization, filters, and labels.
- `src/core/tests/testQuestions.ts`: picker filters, add/remove/move helpers, and ordered question resolution with missing references.
- `src/core/tests/actions.ts`: test create, update, delete, publish/unpublish, ID generation, class/question reference checks, class link reconciliation, and finding tests that use one question.
- `src/core/attempts/studentTestAttempt.ts`: student test attempt model and validation.
- `src/core/attempts/actions.ts`: student test availability, start/resume, answer saving, question navigation, timer helpers, answer progress, automatic grading, submission, and submitted-attempt counts.
- `src/core/results/results.ts`: submitted-result row building from existing records, submitted-only counting, newest-first sorting, search and filter logic, score ranges, missing-reference fallbacks, and display labels.
- `src/core/storage/`: `browserStorage.ts`, `questionStore.ts`, `classStorage.ts`, `studentStorage.ts`, `testStorage.ts`, and `attemptStorage.ts`. Each data type has its own versioned browser-storage envelope.
- `src/core/utils/format.ts`: shared display date, display date-and-time (for submitted results), and student count formatting.
- `src/app/components/BankView.tsx`, `QuestionFilters.tsx`, `QuestionCard.tsx`, `QuestionDeleteDialog.tsx`, `QuestionEditor.tsx`, `QuestionPreview.tsx`, and `QuestionBankTransfer.tsx`: Question Bank dashboard, filters, cards, editor, preview, delete confirmation, and import/export UI.
- `src/app/components/ClassManagement/`, `StudentManagement/`, `TestManagement/`: feature components and their dialogs. Test cards include publication controls and submitted-attempt counts.
- `src/app/components/StudentTests/`: `StudentTests.tsx`, `StudentTestDashboard.tsx`, `StudentTestCard.tsx`, `StudentTestIntro.tsx`, `StudentTestRunner.tsx`, `QuestionNavigation.tsx`, `TestTimer.tsx`, `SubmitTestDialog.tsx`, and `TestSubmissionResult.tsx`.
- `src/app/components/Results/`: `Results.tsx`, `ResultsFilters.tsx`, `ResultsTable.tsx`, `ResultRow.tsx`, `ResultDetail.tsx`, and `index.ts`. These read submitted attempts and saved records; they do not change storage.
- `src/styles/global.css`: imports the shared tokens and section style files, including `classes.css`, `students.css`, `tests.css`, `studentTests.css`, and `results.css`.

The browser saves are separate:

- Teacher question bank: `study-island-teacher-questions-v1` (schema `study-island-questions`, version 1).
- Teacher classes: `study-island-teacher-classes-v1` (schema `study-island-classes`, version 1).
- Teacher students: `study-island-teacher-students-v1` (schema `study-island-students`, version 1).
- Teacher tests: `study-island-teacher-tests-v1` (schema `study-island-tests`, version 1).
- Student test attempts: `study-island-student-attempts-v1` (schema `study-island-attempts`, version 1).

A class assignment for a student is stored only as `Student.classId`. A test stores ordered `questionIds` that reference existing Question Bank records; it does not copy question content. Tests also store `classId`, `grade`, and `status` (`draft` or `published`).

If a saved class is missing or changes grade, the student or test class link is cleared and the cleaned list is saved. If a question referenced by a test is deleted from the bank, the test keeps the ID and shows it as missing in cards, the editor, selected list, preview, and the student question runner. Creating or updating a test rejects unknown, duplicate, or missing question IDs. Deleting a test does not change Question Bank questions. Before a question is deleted, the confirmation dialog lists how many saved tests use it and warns that it will be missing; deleting a question never changes saved tests. Question edits keep the same ID, so previews and student tests show the current saved question content.

Question Bank import checks the whole file before saving. Malformed JSON, a wrong file shape, and schema problems stop the import. Invalid records are reported with question numbers and cannot change saved data. Add new questions keeps all saved questions, skips ids already in the bank or repeated in the file, and preserves ids for valid new questions. Replace bank removes the current bank only after an explicit confirmation and is blocked while the file has invalid records. The preview and result show Imported, Skipped, and Errors counts.

## Student test-taking system (Phase 3.5)

The student test area lives in the Teacher Panel as the **Student tests** tab. It must be in the same app because the Student, Class, Question, and Test records are saved only in the Teacher Panel's browser storage. The game is a separate app/origin and cannot read those keys.

### Publication lifecycle

1. New tests are saved as `draft`. Existing draft tests stay valid after the update.
2. A draft is visible only to teachers.
3. **Publish** calls `publishTest` and checks:
   - the test fields are valid;
   - the assigned class, when set, exists and matches the test grade;
   - every question id exists in the Question Bank;
   - every question is `multiple-choice` or `true-false` with a valid stored answer index (0 to choices length - 1).
4. A published test is delivered to eligible students in the Student tests tab.
5. A published test cannot be edited. `updateTest` returns `Unpublish this test before editing it.`, and the card disables Edit and Delete. Delete is also blocked in `App.tsx` while published.
6. **Unpublish** moves the test back to `draft` without changing its questions, attempts, or other fields. It becomes hidden from students and can be edited or deleted again.
7. Submitted attempts keep their test id and count even when the test is unpublished or has no currently eligible students.

### Student workflow

1. Open **Student tests**.
2. Choose a saved Student record. The list shows name, Student ID, grade, and assigned class, or an honest empty state when no students exist.
3. The dashboard filters tests with `test.status === 'published' && test.grade === student.grade && (test.classId === null || student.classId === test.classId)`. Each card shows title, subject, grade, question count, time limit, assigned class, and status Available / In progress / Submitted.
4. **Start test** opens instructions. The timer does not start yet.
5. **Begin test** creates the attempt and opens the runner. **Continue test** opens the saved in-progress attempt directly.
6. The runner shows title, subject, student, question progress, answered count, optional timer, current question number, choices, Previous / Next, numbered navigation (answered / unanswered / current), Save & exit, and Submit test.
7. Choosing an answer saves the selected choice index immediately. Navigation and answers persist through reload.
8. **Submit test** opens a confirmation dialog with answered, total, and unanswered counts. Cancel keeps the attempt in progress. Confirm submits once and opens the read-only result. A submitted attempt cannot be changed and cannot be started again.
9. **View result** reopens the read-only result after reload.

### Attempt model and storage

`StudentTestAttempt` in `src/core/attempts/studentTestAttempt.ts` stores:

- `id`: stable attempt id (`attempt-001`, ...);
- `testId`, `studentId`: stable ids, not copied test or student data;
- `status`: `in-progress` or `submitted`;
- `answers`: question id to selected choice index as text (for example `"1"`), matching the existing numeric `Question.answer` index;
- `startedAt`, `submittedAt`;
- `remainingTimeSeconds`: last saved seconds, `null` for untimed tests;
- `currentQuestionIndex`: last question shown;
- `timerDeadlineAt`: fixed timer end time, `null` for untimed tests;
- `scorePercentage`, `correctCount`, `incorrectCount`, `unansweredCount`: `null` while in progress.

The attempt store is `attemptStorage.ts` under `study-island-student-attempts-v1`, with envelope `{ schema: 'study-island-attempts', version: 1, attempts: [...] }`. The parser checks every record, validates answer values, rejects duplicate attempt ids and duplicate `(studentId, testId)` pairs, and removes malformed storage with a notice instead of crashing. Attempts store ids and selected indexes only; they never copy question text. One attempt exists per student and test pair, so starting an in-progress pair resumes it and starting a submitted pair is rejected. Deleted students or tests do not corrupt saved attempts; the dashboard simply hides rows it cannot resolve and the teacher submitted count still works by test id.

### Timer behavior and limits

- Timed tests save a fixed `timerDeadlineAt` at attempt creation. The displayed countdown recomputes from that deadline, so navigation and reload restore the real remaining time.
- A warning appears during the last 60 seconds. At zero, the runner calls the same submit action automatically, saves the submitted attempt once, and shows the result.
- Untimed tests have `timeLimitMinutes: null`, no deadline, and no visible timer.
- The timer is a browser convenience for this local prototype. It is not secure enforcement: a user can change local data or the system clock. A future backend must enforce time server-side.

### Automatic grading

- Only `multiple-choice` and `true-false` questions with a stored answer index between 0 and choices length - 1 are auto-graded.
- The stored correct index is compared with the selected index. The engine counts correct, incorrect, and unanswered answers, and computes `scorePercentage = Math.round(correctCount / totalQuestions * 100)` over the test's ordered question ids.
- Missing questions, unsupported types (for example `short-answer`), and selections outside the choices count as unanswered. `gradingIssues` reports missing and ungradable ids so the result can show an honest note.
- Correct answers are never shown before submission. No correct answers are invented and there is no advanced, AI, or subjective grading.

### Local prototype limitations

- **Authentication:** choosing a saved Student record is not secure authentication. There are no passwords, sessions, or accounts. Any person using this browser can select any saved student. Real student accounts and authorization need a backend in a later phase.
- **Timer:** the browser timer is not tamper-proof. Secure enforcement needs server-side time checks in a later phase.
- **Cross-app storage:** the game (`island-game/`) and Teacher Panel are separate Vite apps with separate browser storage origins. The game cannot read the Teacher Panel's students, tests, or attempts. Test-taking is in the Teacher Panel only; there is no live game delivery, cloud sync, or shared result storage. The game is unchanged.
- **Local data:** all records are saved in one browser's `localStorage` and are not shared between computers or browsers.
- **Scope:** no detailed analytics, results charts, student performance dashboards, exporting results, advanced grading, or backend was added.

## Teacher results review (Phase 3.6)

The **Results** tab lives in the Teacher Panel next to Student tests. It reads the existing `attempts`, `students`, `classes`, and `tests` state from `App.tsx`; it does not create attempts, duplicate attempt records, or change storage.

### Results rows

`buildSubmittedResultRows` in `src/core/results/results.ts` keeps only attempts with `status === 'submitted'`, joins them to saved students, classes, and tests by stable id, and sorts them by `submittedAt` newest first. In-progress attempts are excluded completely. The row keeps the full attempt plus display fields for the table and detail view.

Missing references never crash the view and are never filled with invented data:

- Missing student: name `Student not found`, Student ID `Unknown`, class `Unknown`.
- Student with `classId: null`: class `No class assigned`.
- Student with a class id that is no longer saved: class `Class not found`.
- Missing test: title `Test not found`, subject `Unknown subject`. Total questions falls back to the sum of the stored correct, incorrect, and unanswered counts when all three exist, otherwise it is unavailable.
- A saved test with an empty subject also shows `Unknown subject`.

Submission timestamps use `formatDisplayDateTime` from `src/core/utils/format.ts` with one `en-US` date-and-time format and the browser's local time zone. The saved ISO value stays in the `<time datetime>` attribute.

### Search, filters, and detail

- Search is case-insensitive and covers student name, Student ID, test title, subject name, and subject id.
- Filters cover Class (saved classes), Subject (subjects present in submitted rows), Test (tests present in submitted rows), and Score range (`all`, `0-49`, `50-69`, `70-89`, `90-100`). Search and every filter combine with logical AND.
- `Clear filters` resets the owned filter state in `Results.tsx`. Filtering never edits attempts.
- The Results table renders a real `<table>` on desktop. At 1060 px and below, CSS keeps the same semantic cells and shows each row as a labelled card so phones and tablets stay readable without horizontal scrolling.
- Clicking a row selects its attempt id in local `Results` state and renders `ResultDetail`. The detail shows student, Student ID, class, test, subject, submitted timestamp, score, correct, incorrect, unanswered, and total questions. It does not render answers, correct answer indexes, question text, inputs, or per-question review.
- `Back to results` clears only the selected attempt id. The search and filter state stays in `Results.tsx`, so the table returns with the same filters. Leaving the Results tab or reloading resets that local UI state.

The Dashboard receives only a submitted-attempt count computed by `countSubmittedAttempts`, adding one minimal **Submitted attempts** card. The Results tab badge uses the same count. The count includes only `submitted` attempts.

### Scope limits

Results review is a local read-only prototype. It has no charts, advanced analytics, per-question review, answer editing, correct-answer reveal, export, teacher notes, or assignments. Deleted references only show fallbacks. The game remains separate and unchanged.

## Shared data and boundaries

Both apps validate the same question-file shape in their own code. The shared file contains 57 starter questions. Keep the JSON format compatible when editing either validator. The two apps do not import one another's source code.

The game owns student rewards, levels, and island state. The Teacher Panel owns local question editing, classes, students, tests, publication, student test-taking, saved attempts, and read-only results review. It does not change game progress. A backend, secure sign-in, cloud sync, game-side test delivery, shared student results, analytics, and Unity integration are not implemented.

## Quality checks

- Game rules and storage: `island-game/tests/unit/` (6 files, 84 tests, including 19 quest tests).
- Teacher core logic, storage, and environment: `teacher-platform/tests/unit/` (8 files, 166 tests).
- Game UI checks: `island-game/scripts/browser-check.mjs`, `island-game/scripts/hud-check.mjs`, and `island-game/scripts/quest-check.mjs` (quest flow, persistence, and five-size responsive checks).
- Teacher UI checks: `teacher-platform/scripts/browser-check.mjs` (239 checks for dashboard, question bank, transfer, classes, students, test creation, publication, student test-taking, attempts, grading, results review, and reload persistence).
- Teacher responsive sweep: 36 checks at 1440×900, 1366×768, 768×1024, 390×844, and 320×700 for the Phase 3.6 Results review and detail (reported in [PROJECT_STATUS.md](PROJECT_STATUS.md)).

See [CODE_STRUCTURE.md](CODE_STRUCTURE.md) for the file map and [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) for commands.
