# Development Guide

The game and Teacher Panel are separate apps. Use the Node.js and npm versions already supported by the package lock files. The checked environment uses Node.js 22 and npm 9.

## Install

Install each app's dependencies from its own folder:

```bash
cd island-game
npm ci

cd ../teacher-platform
npm ci
```

You can skip installation when that app's `node_modules/` is already present.

## Run the apps

Start each command from the matching folder:

```bash
cd island-game
npm run dev
```

The game runs at <http://127.0.0.1:5174>.

```bash
cd teacher-platform
npm run dev
```

The Teacher Panel runs at <http://127.0.0.1:5173>.

Both development servers bind to the local computer. Keep each server running in its own terminal while you use the app or run its browser check.

## Type check, tests, and build

Run these commands in each app folder:

| Goal | Command |
| --- | --- |
| Check TypeScript | `npm run typecheck` |
| Run unit tests | `npm test` |
| Make a production build | `npm run build` |
| View the production build locally | `npm run preview` |

`npm run build` runs the TypeScript check before Vite creates `dist/`. The game build may show a large-chunk warning because Three.js is included. It is a warning, not a build failure.

Current test folders:

- Game: `island-game/tests/unit/` (6 files, 84 tests: questions 10, rules 19, storage 7, placement 7, phase7 22, quests 19; the game was not changed in Teacher Panel Phases 3.1 to 3.6).
- Teacher Panel: `teacher-platform/tests/unit/` (8 files, 166 tests at Phase 3.6: questions 30, question transfer 9, environment 3, classes 20, students 26, tests 34, attempts 29, results 15).

Check the terminal result for the current test count after changes.

## Browser checks

Browser checks use Google Chrome and Chrome's remote debugging connection. Start the matching development server first. Start Chrome in a second terminal with a temporary profile:

```bash
google-chrome --headless=new --no-sandbox --hide-scrollbars --mute-audio \
  --remote-debugging-port=9222 --user-data-dir=/tmp/study-island-chrome about:blank
```

For the 3D game check, use software WebGL flags if the computer has no usable GPU:

```bash
google-chrome --headless=new --no-sandbox --hide-scrollbars --mute-audio --window-size=1440,900 \
  --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist \
  --remote-debugging-port=9222 --user-data-dir=/tmp/study-island-game-chrome about:blank
```

Run the Teacher Panel check from `teacher-platform/`:

```bash
node scripts/browser-check.mjs
```

It checks the dashboard, question search (including answer options) and topic/type/difficulty/status filters, clear filters, card details, preview, editor validation and clean create/edit state, delete confirmation with saved-test warnings, import preview and Imported/Skipped/Errors summary, safe merge, explicit replace, malformed JSON, reset, saved bank, class management, student management, test creation, editing, preview, filters, delete confirmation, publication (Publish / Unpublish, edit/delete blocking, preview status), student identification, availability and grade/class eligibility, test instructions, runner and timer display, answer selection and persistence, navigation, Save & exit, reload resume, submit confirmation and unanswered warning, cancel, final submission, basic grading, read-only result, duplicate submission prevention, submitted-attempt counts, timer warning and automatic submission on expiry, Results review (submitted-only rows and newest-first order, in-progress exclusion, search, filters, Clear filters, empty states, read-only detail, Back keeping state, dashboard submitted-attempts statistic, missing-student fallbacks), no-student empty state, existing data integrity, and reload persistence. The check writes its exported sample to `/tmp/study-island-teacher-export.json`. Set `SHOT_DIR` to save screenshots to another folder, for example `SHOT_DIR=docs/screenshots node scripts/browser-check.mjs`.

Run the game checks from `island-game/`:

```bash
node scripts/quest-check.mjs
node scripts/hud-check.mjs
node scripts/browser-check.mjs
```

The quest check covers the Game Phase 1 Quest System in the browser: Quest Panel open/close, available/locked/active/completed cards, accepting and duplicate rejection, active tracker, real 3D Island Guide interaction, real ground-click walking to the Old Library, crystal collect progress (1/3, 2/3, 3/3), notifications including unlock, the two-objective Island Explorer quest, reload persistence, completed-quest protection, reset, existing camera/HUD/navigation behavior, no console errors, and five-size responsive layouts (1440×900, 1366×768, 768×1024, 390×844, 320×700). It has 58 checks. The HUD check covers its controls and responsive layouts (91 checks). The full game check covers the guide, quiz rewards, practice questions, building and decoration placement, upgrades, saved progress, camera, settings, and question import. The full game check can take several minutes with software WebGL. It can use the Teacher Panel's exported sample file when that file exists.

The browser scripts use port `9222`. Run one browser check at a time. Use a temporary Chrome profile so the checks do not use your normal browser data. The scripts report checks and browser console errors. They return a non-zero exit code when a check fails.

## Student test-taking local prototype (Phase 3.5)

The student test area is the **Student tests** tab inside the Teacher Panel, not a separate app. This keeps it in the same browser storage origin as the saved students, classes, questions, and tests.

- **Student flow:** choose a saved Student record (not secure sign-in), see published tests for that student's grade and class, open instructions, press Begin test, answer multiple-choice or true/false questions, move with Previous / Next or numbered navigation, use Save & exit to keep the attempt in progress, reopen with Continue test, submit from the confirmation dialog, and view the read-only basic result. Submitted tests show View result.
- **Publication lifecycle:** tests are `draft` or `published`. Teachers publish valid tests and unpublish them back to draft. Publishing validates fields, class/question references, and auto-gradable question answer indexes. Published tests cannot be edited or deleted (unpublish first). Student dashboards show only published, grade-and-class-eligible tests. Card counts show Draft / Published and submitted attempts.
- **Attempt model:** `src/core/attempts/studentTestAttempt.ts` stores the attempt id, test id, student id, status (`in-progress` / `submitted`), answers as `questionId -> selected choice index text`, started/submitted dates, remaining time, current question index, timer deadline, and score counts. Question text is not copied. There is one attempt per student and test pair; an in-progress attempt resumes, and a submitted attempt cannot be started or changed again.
- **Storage:** attempts use the separate versioned key `study-island-student-attempts-v1` (`schema: study-island-attempts`, `version: 1`). `src/core/storage/attemptStorage.ts` validates every record, rejects duplicate attempt ids and duplicate student/test pairs, and removes malformed saved attempt data with a notice. Other storage keys are not changed.
- **Grading:** basic automatic grading compares the selected index with the stored correct index for multiple-choice and true/false questions. Missing questions, unsupported types, and out-of-range answers count as unanswered. The result shows correct, incorrect, unanswered, total, and rounded score percentage. No correct answers appear before submission; there is no advanced, AI, or subjective grading.
- **Timer:** timed tests save a fixed deadline and show a countdown, low-time warning during the last 60 seconds, and automatic submission at zero. Untimed tests show no timer. The timer restores after reload using the saved deadline.
- **Authentication limitation:** selecting a saved student is a local prototype convenience, not secure authentication. There are no passwords, sessions, or accounts. Real sign-in needs a backend in a later phase.
- **Timer limitation:** the browser timer is not secure enforcement. Local data and the system clock can be changed by the user; a future server must enforce time limits.
- **Cross-app limitation:** the game (`island-game/`) and Teacher Panel are separate Vite apps with separate browser storage origins. The game cannot read Teacher Panel students, tests, or attempts, and this phase did not change the game. There is no live delivery, cloud sync, or shared result storage between the apps.
- **Local scope:** all data is saved in one browser's `localStorage`. No analytics, results charts, performance dashboards, result export, backend, accounts, or cloud sync were added.

The browser check ends by deleting both synthetic test students through the UI to verify the empty student state, so the browser used for the check keeps the two published tests and two submitted attempts but has no students afterward. Results still shows those attempts with missing-student fallback labels. Rerun the check from a clean state when needed.

## Teacher results review local prototype (Phase 3.6)

The teacher reviews submitted attempts in the **Results** tab inside the Teacher Panel. It uses the same browser storage and does not add another data model or key.

- **Submitted only:** rows come from `StudentTestAttempt` records with `status === 'submitted'`; in-progress attempts are excluded. Rows join saved students, classes, and tests by id and sort newest `submittedAt` first.
- **Missing references:** deleted or missing students, classes, and tests show fallback labels (`Student not found`, `Unknown`, `No class assigned`, `Class not found`, `Test not found`, `Unknown subject`). Missing records are never recreated or filled with invented data.
- **Table:** Student, Student ID, Class, Test, Subject, Status, Score, Correct, Incorrect, Unanswered, Submitted At. Desktop uses a table; 1060 px and below uses labelled cards. Timestamps use `formatDisplayDateTime` (`en-US`, browser local time).
- **Search and filters:** search covers student name, Student ID, test title, and subject. Filters cover Class, Subject, Test, and Score range (`All scores`, `0–49%`, `50–69%`, `70–89%`, `90–100%`). All controls combine; Clear filters resets them; no-results and no-submitted-attempts states are honest.
- **Read-only detail:** clicking a row opens student, Student ID, class, test, subject, submitted time, score, correct, incorrect, unanswered, and total questions. It shows no student answers, correct answers, question text, or per-question review and has no inputs. Back to results keeps the current search and filter state.
- **Dashboard:** one minimal Submitted attempts card counts submitted attempts only. The Results tab badge shows the same count.
- **Core location:** `src/core/results/results.ts` holds row building, sorting, search/filter, fallbacks, and labels. UI lives in `src/app/components/Results/`. The formatting helper `formatDisplayDateTime` is in `src/core/utils/format.ts`.
- **Scope limits:** local browser storage only; no accounts, backend, cloud sync, charts, advanced analytics, answer editing, results export, assignments, or game changes. Search and filter state is local to the Results screen and resets on reload or after leaving the tab.
- **Checks:** `npm test` has 166 tests across 8 files (15 results tests); the browser check has 239 checks (22 for Phase 3.6); the responsive sweep has 36 checks across the five standard sizes. Phase 3.6 screenshots are `teacher-147` through `teacher-163` in `docs/screenshots/`.

## Student game quest system (Game Phase 1)

The 3D game has a local Quest System in `src/game/quests/`, `src/game/questActors.ts`, `src/ui/quests/`, and `src/quests.css`. It is separate from the Teacher Panel and does not add XP, coins, the Learning System, Island Building changes, Friends, Clubs, League, or Daily Rewards.

- **Lifecycle:** `locked → available → active → completed`. Locked quests have unmet prerequisites. Available quests show Accept Quest. Active quests track objective progress from real world events. A quest completes only when all objectives are complete; completion unlocks eligible dependents to available. No duplicate active quests; completed quests cannot repeat. State restores after reload.
- **Objective types:** `interact` (click the Island Guide), `reach-location` (walk the explorer avatar to the Old Library or Sunset Deck and arrive inside the 1.6 radius), and `collect` (click three Knowledge Crystals while the objective is active).
- **Initial quest sequence:** **Welcome to Study Island** (talk to the Island Guide) → **Explore the Island** (visit the Old Library) → **Discover Knowledge** (collect 3 Knowledge Crystals) → **Island Explorer** (visit the Sunset Deck and talk to the Island Guide again).
- **World positions:** Island Guide (3.4, 4.0); Knowledge Crystals (4.2, 8.6), (4.6, 6.2), (-3.2, 2.2); Old Library (6.0, -4.9); Sunset Deck (2.0, 9.0); avatar home (1.2, 5.8). Ground clicks move the avatar at speed 6.5. Quest reserved spots keep decorations and buildings off quest objects. Only markers for active objectives and collectible crystals show.
- **UI:** The existing Quest HUD button opens the live Quest Panel (title, description, status, objectives and progress, Accept Quest, locked prerequisite text, completed status, Back/X/Escape/backdrop close, empty states, local-save note). The compact active-only Quest Tracker shows progress immediately. Brief non-blocking notifications appear for accepted, objective complete, quest complete, and new quest unlocked, with a 5-second duplicate guard. Notifications use the existing toast host.
- **Storage:** dedicated versioned key `study-island-quests-v1`, shape `{ version: 1, active: { questId: { objectiveId: number } }, completed: string[] }`. Stored data is validated; unknown quests, objectives, and targets are dropped, amounts are clamped, duplicates are removed, and malformed data falls back to a fresh state. The game save `study-island-3d-v1` is not overwritten. Reset progress clears quest progress, crystals, avatar position, tracker, and notifications.
- **Local-only limitation:** quest progress is stored only in this browser's `localStorage`. It is not cloud synchronization and does not move between browsers, devices, or the Teacher Panel.
- **Limits:** no rewards, daily tasks, weekly missions, branching or repeatable quests, teacher-authored quests, or avatar pathfinding. The avatar walks in a straight line to a ground click and stops inside the location radius.
- **Checks:** `npm test` has 84 tests across 6 files (19 quest tests in `tests/unit/quests.test.ts`). `node scripts/quest-check.mjs` has 58 checks, including five responsive sizes. Screenshots are `quest-01` through `quest-20` in `docs/screenshots/`.

## Shared question bank

`shared/questions.json` is read by both apps. The Teacher Panel can export a JSON bank for the game. The game imports the file from its Settings panel. There is no live connection between the apps.

The browser saves are separate:

- Student progress: `study-island-3d-v1`.
- Game quest progress: `study-island-quests-v1` (version 1; local browser storage, not cloud sync).
- Game's imported question file: `study-island-questions-v1`.
- Teacher question bank: `study-island-teacher-questions-v1`.
- Teacher classes: `study-island-teacher-classes-v1`.
- Teacher students: `study-island-teacher-students-v1`.
- Teacher tests: `study-island-teacher-tests-v1`.
- Student test attempts: `study-island-student-attempts-v1`.

Do not clear these keys in a regular browser unless you intend to remove that browser's data. Tests and attempts reference questions, students, and tests by ID and do not change the question bank storage.

## Legacy game and Unity folder

The older 2D game is at the repository root. Check its JavaScript syntax with:

```bash
node --check game.js
```

`unity-game/` is only a folder skeleton. It needs Unity Editor to become a runnable app. The current browser game is `island-game/`.

## Before finishing a code change

1. Run the type check for the app you changed.
2. Run its focused unit tests, or all unit tests if the change crosses modules.
3. Run its production build.
4. For a visible or interactive change, start the app and run the matching browser check. For layout changes, check the five responsive widths: 1440×900, 1366×768, 768×1024, 390×844, and 320×700.
5. Report checks that you did not run. Do not say that an unchecked browser or device was verified.

See [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md) for data flow and [CODE_STRUCTURE.md](CODE_STRUCTURE.md) for file ownership.