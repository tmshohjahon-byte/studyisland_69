# Code Structure

This guide maps the files that make up the current project. Keep the two browser apps separate. Do not move files unless a clear feature or ownership reason exists.

## Repository map

```text
.
├── docs/                    Project guides, reports, and screenshots
├── island-game/             Student 3D game (TypeScript + Three.js + Vite)
│   ├── public/              Public files such as the game favicon
│   ├── scripts/             Browser check scripts
│   ├── src/
│   │   ├── core/            Game data, rules, questions, and local save
│   │   ├── game/            Three.js world, input, placement, and game flow
│   │   │   ├── models/      Procedural 3D model builders
│   │   │   └── quests/      Pure quest model, registry, objectives, progress, manager
│   │   └── ui/              HUD and game panels (ui/quests/ for quest UI)
│   └── tests/unit/          Game rule, question, placement, and save tests
├── shared/
│   └── questions.json       Starter questions loaded by both browser apps
├── teacher-platform/        Teacher Panel (React + TypeScript + Vite)
│   ├── scripts/             Teacher Panel browser check
│   ├── src/
│   │   ├── app/             React app shell and screen components
│   │   ├── core/            Question, class, student, test, attempt, and results logic and local storage
│   │   └── styles/          Shared tokens and section screen styles
│   └── tests/               Unit tests
├── unity-game/              Unity folder skeleton; no game code yet
├── index.html               Legacy 2D game page
├── style.css                Legacy 2D game styles
└── game.js                  Legacy 2D game logic and content
```

Each Vite app has its own `package.json`, lock file, `index.html`, `vite.config.ts`, and `tsconfig.json`. Run npm commands inside that app's folder.

## Student game files

| File or folder | Responsibility |
| --- | --- |
| `src/main.ts` | Starts the app, connects panels to controller actions, and starts the render loop. |
| `src/core/types.ts` | Shared game types such as `GameState`, `Question`, and building definitions. |
| `src/core/balance.ts` | Resource, reward, level, and save constants. |
| `src/core/rules.ts` | Pure reward, XP, affordability, and purchase rules. |
| `src/core/questions.ts` | Starter questions, active bank, topic counts, and round selection. |
| `src/core/questionBank.ts` | Checks, reads, and writes question-bank JSON. |
| `src/core/bankStore.ts` | Loads an imported question bank or uses the built-in bank. |
| `src/core/storage.ts` | Creates, cleans, loads, saves, and resets student progress. |
| `src/game/controller.ts` | Connects game state and rules to the 3D world and UI. |
| `src/game/world.ts` | Owns the Three.js renderer, scene, camera, clicks, and world updates. |
| `src/game/island.ts`, `islandShape.ts` | Builds the 3D island and defines its terrain shape. |
| `src/game/buildingDefs.ts`, `decorDefs.ts`, `layout.ts` | Building, decoration, and fixed placement data. |
| `src/game/placement.ts` | Checks whether a building or decoration can fit at a position, including quest reserved spots. |
| `src/game/quests/Quest.ts` | Typed `Quest` and `QuestObjective` model, status labels, and validation (duplicate ids, unknown prerequisites, cycles). |
| `src/game/quests/QuestRegistry.ts` | Four initial quest definitions and registry validation. |
| `src/game/quests/QuestObjectives.ts` | Objective creation, target matching, progress clamp, and completion rules. |
| `src/game/quests/QuestProgress.ts` | Sanitizes, loads, saves, and resets quest progress under `study-island-quests-v1`. |
| `src/game/quests/QuestManager.ts` | Event-driven quest lifecycle, acceptance, prerequisite unlocking, and snapshots. |
| `src/game/quests/questTargets.ts` | Real world coordinates for the Island Guide, crystals, and visit locations, plus quest reserved spots. |
| `src/game/questActors.ts` | Builds and updates the 3D guide, crystals, location markers, and explorer avatar. |
| `src/game/models/` | Creates fixed structures, buildings, decorations, and shared model parts. |
| `src/ui/` | HUD, quiz, build, settings, tutorial, and building-information panels. |
| `src/ui/quests/QuestCard.ts`, `QuestPanel.ts` | Quest card rendering and the Quest Panel with statuses, progress, Accept, locked text, and close controls. |
| `src/ui/quests/QuestTracker.ts`, `QuestNotification.ts` | Active-only HUD tracker and brief quest notifications with duplicate suppression. |
| `src/styles.css`, `src/hud.css`, `src/quests.css` | Styles for the game interface and quest UI. |
| `tests/unit/` | 6 files, 84 tests: checks game rules, questions, placement, saved data, and quests (19 tests). |
| `scripts/browser-check.mjs` | Exercises the game flow in a browser. |
| `scripts/hud-check.mjs` | Checks HUD controls and layout at several screen sizes, including the live Quest button and panel. |
| `scripts/quest-check.mjs` | Checks the quest flow in a browser: panel, acceptance, real 3D interactions, tracker, notifications, unlock, reload persistence, reset, and five-size responsive layouts. |

`controller.ts` coordinates many features and `island.ts` builds several large parts of the scene. Keep them unchanged unless a task needs work there. If a later feature makes either file harder to follow, split only that feature into a focused module and run the related checks.

## Teacher Panel files

| File or folder | Responsibility |
| --- | --- |
| `src/main.tsx` | Finds `#root` and mounts React. |
| `src/app/App.tsx` | Holds bank, classes, students, tests, attempts, tab and dialog state; connects actions to components; reconciles class links; passes submitted-attempt counts to Dashboard and Results. |
| `src/app/components/Dashboard.tsx` | Shows question-bank counts, the minimal submitted-attempts statistic, and local status. |
| `src/app/components/BankView.tsx` | Question Bank dashboard: total count, filters, empty/no-results states, question list, and delete state. |
| `src/app/components/QuestionFilters.tsx` | Search box and topic, type, difficulty, status filters with Clear filters. |
| `src/app/components/QuestionCard.tsx` | One question card with topic, type, difficulty, answer option count, details, Preview, Edit, and Delete. |
| `src/app/components/QuestionDeleteDialog.tsx` | Delete confirmation modal with saved-test count and warning. |
| `src/app/components/QuestionEditor.tsx` | Adds or edits a question, with validation and choice count hints. |
| `src/app/components/QuestionPreview.tsx` | Previews one question. |
| `src/app/components/QuestionBankTransfer.tsx` | Exports, imports (preview, merge, explicit replace, summary), and resets the question bank. |
| `src/app/components/ClassManagement/` | Class dashboard, cards, details/roster, editor, delete dialog, and `index.ts`. |
| `src/app/components/StudentManagement/` | Student dashboard, filters, cards, profile, editor, delete dialog, and `index.ts`. |
| `src/app/components/TestManagement/` | Tests dashboard, cards with Draft / Published status, Publish / Unpublish controls and submitted-attempt counts, filters, test editor, question selector, selected-question list, read-only preview, delete dialog, and `index.ts`. |
| `src/app/components/StudentTests/` | Student test-taking UI: dashboard and identification, test cards, instructions, runner, numbered navigation, countdown timer, submit confirmation dialog, and read-only result screen. |
| `src/app/components/Results/` | Teacher results review: `Results.tsx` owns search/filter/detail state, `ResultsFilters.tsx` renders search and four filters with Clear filters, `ResultsTable.tsx` and `ResultRow.tsx` show submitted rows, and `ResultDetail.tsx` shows the read-only summary. |
| `src/app/components/Icon.tsx` | Shared line icons, including tests and move up/down arrows. |
| `src/core/questions/schema.ts` | Question types, shared type labels, and file validation/serialization; reused by tests. |
| `src/core/questions/actions.ts` | Add, edit, delete, ID, and summary logic. |
| `src/core/questions/filter.ts` | Question search (including answer options) and topic/type/difficulty/status filter logic. |
| `src/core/questions/transfer.ts` | Import validation, duplicate detection, Imported/Skipped/Errors summary, safe merge, and explicit replace helpers. |
| `src/core/questions/baseline.ts` | Loads and copies the starter questions. |
| `src/core/classes/schoolClass.ts`, `actions.ts` | Class types, grade/subject options, validation, CRUD, unique names, and ID generation. |
| `src/core/students/student.ts`, `actions.ts` | Student types, validation, unique Student IDs, CRUD, class assignment helpers, and stale class-link cleanup. |
| `src/core/tests/teacherTest.ts` | Test model with `draft` / `published` status, validation, title normalization, test filters, and labels. |
| `src/core/tests/testQuestions.ts` | Picker search/filter, add/remove/move selection helpers, and ordered resolution with missing IDs. |
| `src/core/tests/actions.ts` | Test create/update/delete, publish/unpublish, published-edit guard, next ID, class/question reference validation, class-link reconciliation, and finding tests that reference one question. |
| `src/core/attempts/studentTestAttempt.ts` | Student test attempt model, status labels, and safe record validation. |
| `src/core/attempts/actions.ts` | Student eligibility, start/resume attempt, save answer, question navigation, timer helpers, progress counts, basic automatic grading, submission, duplicate prevention, and submitted-attempt counts. |
| `src/core/results/results.ts` | Submitted-only result row building from existing records, newest-first sorting, search (student name, Student ID, test title, subject), Class/Subject/Test/Score-range filters, missing-reference fallbacks, active-filter check, and count/score labels. |
| `src/core/storage/browserStorage.ts` | Shared browser storage adapter. |
| `src/core/storage/questionStore.ts` | Loads/saves the teacher bank under `study-island-teacher-questions-v1`. |
| `src/core/storage/classStorage.ts` | Loads/saves classes under `study-island-teacher-classes-v1`. |
| `src/core/storage/studentStorage.ts` | Loads/saves students under `study-island-teacher-students-v1`. |
| `src/core/storage/testStorage.ts` | Loads/saves tests under `study-island-teacher-tests-v1`. |
| `src/core/storage/attemptStorage.ts` | Loads/saves student test attempts under `study-island-student-attempts-v1` with versioned envelope, validation, duplicate id and student-test pair checks, and safe malformed-data cleanup. |
| `src/core/utils/format.ts` | Shared display date, display date-and-time for submitted results, and student count helpers. |
| `src/styles/global.css` | Imports tokens, layout, components, and section styles: dashboard, questions, transfer, forms, classes, students, tests, studentTests, results. |
| `tests/unit/` | 8 files, 166 tests: questions (30), question transfer (9), environment (3), classes (20), students (26), tests (34), attempts (29), results (15). |
| `scripts/browser-check.mjs` | Exercises the Teacher Panel in a browser (239 checks, including publication, student test-taking, and results review). |

`App.tsx` owns the data for all sections. Feature components receive data and typed callbacks instead of changing storage directly. Each core area has pure model/actions code, and each storage area has its own adapter and versioned envelope. The import/export screen stays separate from `App.tsx` in `QuestionBankTransfer.tsx`.

## Where to make a change

- Change reward or level behavior in `island-game/src/core/` and its unit tests.
- Change 3D drawing or pointer behavior in `island-game/src/game/`.
- Change quest rules or lifecycle in `island-game/src/game/quests/`; change quest world objects and markers in `island-game/src/game/questActors.ts` and `questTargets.ts`; change quest screens in `island-game/src/ui/quests/` and `src/quests.css`.
- Change a game panel in `island-game/src/ui/`.
- Change a teacher screen in `teacher-platform/src/app/components/`.
- Change question validation or bank actions in `teacher-platform/src/core/questions/`.
- Change class rules in `teacher-platform/src/core/classes/`; change student rules in `core/students/`; change test and publication rules in `core/tests/`; change attempt, timer, and grading rules in `core/attempts/`.
- Change student test-taking screens in `teacher-platform/src/app/components/StudentTests/` and publication controls in `TestManagement/`.
- Change submitted result filtering, sorting, or fallback rules in `teacher-platform/src/core/results/results.ts`; change results screens in `teacher-platform/src/app/components/Results/`.
- Change local storage behavior in `teacher-platform/src/core/storage/`, keeping each key separate, including `attemptStorage.ts` for `study-island-student-attempts-v1`.
- Change starter questions in `shared/questions.json` and keep both app validators compatible.
- Change a browser test only when the behavior it checks changes.

Start with the architecture guide for data flow. Use the development guide for commands.