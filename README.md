# Study Island

Study Island is a study game. A student answers questions, earns coins, wood, stone, gems and XP, then
builds a 3D floating island in the sky. A teacher manages the question bank in a separate platform.

![Study Island 3D at the start](docs/screenshots/island-3d-start.png)

## Status

The current roadmap is **Phase 3: Teacher Panel**. Phases 3.1 (Class Management), 3.2 (Student Management), 3.3 (Test & Quiz Creation), and 3.4 (Question Bank Enhancements) are complete. Phase 3.5 and later work have not started; wait for approval before starting them. Earlier project work and its status are recorded in [docs/MASTER_EXECUTION_REPORT.md](docs/MASTER_EXECUTION_REPORT.md) and [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md).

- [docs/ROADMAP.md](docs/ROADMAP.md) - current phase and planned phases.
- [docs/PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md) - how the game and Teacher Panel work.
- [docs/CODE_STRUCTURE.md](docs/CODE_STRUCTURE.md) - folders and important files.
- [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md) - install, run, test, and build commands.
- [docs/GAMEPLAY_RULES.md](docs/GAMEPLAY_RULES.md) - rewards, anti-farm, levels, unlocks, placement, decorations, saving.
- [docs/QUESTION_DATA_FORMAT.md](docs/QUESTION_DATA_FORMAT.md) - question schema and import/export steps.

![Study Island 3D with all buildings](docs/screenshots/phase6-full-island.png)

## Parts of the project

| Part | Folder | Technology | State |
| --- | --- | --- | --- |
| 3D island game | `island-game/` | Three.js + TypeScript + Vite (WebGL) | Playable. 3D island, workshop, decorations, quiz with anti-farm, upgrades, zones, welcome guide, settings, question file import, versioned save, reset. |
| Shared question bank | `shared/questions.json` | JSON | 57 starter questions (same wording as the legacy bank). Read by both apps. |
| Teacher platform | `teacher-platform/` | React + TypeScript + Vite | Local prototype: dashboard, question bank with search/filters, preview and editing, JSON import/export, local classes, local students, and local draft tests with question selection and read-only preview. No server, no sign-in, no test delivery or grading. |
| Unity game (target) | `unity-game/` | Unity + C# | Folder skeleton only. Blocked: Unity Editor and .NET are not installed on this machine. |
| Legacy 2D game | root: `index.html`, `style.css`, `game.js` | HTML, CSS, JavaScript | Works. Unchanged. |

No backend is chosen. The teacher platform is local-first (browser storage) and the game accepts a
teacher-exported question JSON file through Settings.

## 3D game quick start

```bash
cd island-game
npm install
npm run dev
```

Open http://127.0.0.1:5174.

How to play:

1. A fresh island starts with a 4-step welcome guide. Press **Next**, or **Skip guide**.
2. Press **Study** and choose a subject (Mixed, Math, Science, History, Geography or Language). Each
   round has 5 questions. A new question gives the full reward (coins, wood, stone, XP). A question you
   answered correctly before is a practice question: half coins and XP, no wood or stone, and no round
   gems. Unseen questions come first. Wrong answers show the right answer and why.
3. Press **Build**. Pick one of 13 buildings (Windmill, Flower Garden, Sunset House, School, Farm,
   Lumber Yard, Library, Gold Mine, Laboratory, Workshop, Watchtower, Academy, Observatory) or a
   decoration (Island Tree, Flower Bed, Park Bench, Path Lamp), then press **Place**. The ghost
   preview follows the pointer. The bottom bar states the result in words: "Spot is free" or
   "Cannot place here: <reason>". Click a free spot to build; resources are spent only on success.
4. Click a building (or the Sky Castle) to open its info panel and upgrade it to level 2 or 3.
5. Higher student levels open new buildings, decorations and areas: Sunny Orchard (2), Crystal Grove
   (4), Floating Sky Islets (6), Festival Garden (8).
6. Drag to rotate, scroll to zoom, double-click or double-tap to reset the view. Esc or right-click
   cancels placement.
7. The gear button under the level card opens **Settings**: reduced motion, show the welcome guide
   again, import a teacher question file, and reset progress (with a confirmation step).
8. Progress saves in the browser automatically (versioned save, key `study-island-3d-v1`).

![Study Island 3D after building](docs/screenshots/island-3d-built.png)

## Teacher platform quick start

```bash
cd teacher-platform
npm install
npm run dev
```

Open http://127.0.0.1:5173.

- Dashboard: counts per topic and difficulty, questions that still need an explanation.
- Question bank: total count, search by text or answer option, filter by topic / type / difficulty / status,
  clear filters, and responsive cards showing topic, type, difficulty and answer option count. Preview,
  add, edit and delete with a confirmation dialog. Delete warns when saved tests use the question and
  never changes those tests. Every save is validated; problems are listed in the form.
- Classes: create, edit, delete and view local classes with grade, subject and description.
- Students: create, edit, delete and view local students, with a unique Student ID and optional class assignment.
- Tests: create draft tests from Question Bank questions, search and filter tests, reorder selected questions,
  configure an optional class and time limit, preview read-only, edit, and delete with confirmation.
- Import / Export: download `study-island-questions.json`, import a file checked before saving, add only
  new questions while skipping duplicate ids, replace the whole bank only after explicit confirmation
  (blocked when the file has invalid records), see Imported / Skipped / Errors counts, and reset to the
  starter bank.
- To use a bank in the game: **Export JSON file** in the teacher platform, then in the game open
  **Settings → Question bank → Import question file** and choose that file.

The teacher platform is a local prototype: there is no sign-in and no server. The question bank,
classes, students and draft tests are saved in this browser under separate keys. Tests are local
drafts only; they are not delivered to students and are not graded. See
[docs/QUESTION_DATA_FORMAT.md](docs/QUESTION_DATA_FORMAT.md) and [docs/PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md).

## Tests and checks

```bash
cd island-game && npm run typecheck && npm test && npm run build
cd teacher-platform && npm run typecheck && npm test && npm run build
node --check game.js
```

Browser checks (real UI clicks through Chrome DevTools Protocol; start the dev server and a headless
Chrome with `--remote-debugging-port=9222` first):

- `island-game/scripts/browser-check.mjs` - full game flow (guide, quiz, practice rewards, placement,
  workshop, decorations, upgrades, save/load, camera, settings, question import, reset).
- `teacher-platform/scripts/browser-check.mjs` - dashboard, question filters and preview,
  add/edit/delete, export download, import of bad and valid files, safe merge and summary, malformed
  JSON, reset, classes, students, draft test creation, question selection and ordering, test preview,
  editing, deletion, filters, delete warnings for referenced questions, reload persistence, and
  unchanged existing data. It leaves the exported file at
  `/tmp/study-island-teacher-export.json`, which the game check imports when it is present.

## Unity Editor note

The Unity game is the agreed target for the student game. Unity Editor and the .NET SDK are not
installed on this machine, so C# code cannot be written, compiled or tested here. The playable student
game is the WebGL prototype in `island-game/` with the same rules and balance numbers as the legacy
game. The C# port in `unity-game/` starts when Unity Editor is available.

## Requirements, folders and troubleshooting

Requirements: Node.js 22 or newer, npm 9 or newer, and a browser with WebGL 2 for the game. The
browser checks also need Google Chrome. Unity is not needed for the WebGL game or the teacher platform.

| Folder | Content |
| --- | --- |
| `island-game/` | Student 3D game (Three.js, TypeScript, Vite). Start on port 5174 |
| `teacher-platform/` | Teacher platform (React, TypeScript, Vite). Start on port 5173 |
| `shared/` | `questions.json`: the starter question bank used by both apps |
| `unity-game/` | Unity C# game skeleton (blocked until Unity Editor is installed) |
| `docs/` | Reports, rules, data format and screenshots |
| root | Legacy 2D game: `index.html`, `style.css`, `game.js` (do not edit) |

Troubleshooting:

- **Port already in use:** stop the other dev server or read the URL that Vite prints.
- **Blank page or no island:** check that the browser has WebGL 2 (F12 -> Console). A fatal
  message shows on the page when WebGL is missing.
- **Old or broken save:** the game cleans bad data itself. To start over, use Settings -> Reset
  progress, or in the console: `localStorage.removeItem('study-island-3d-v1')` and reload.
- **Teacher bank looks wrong:** Import / Export -> Reset to starter bank, or
  `localStorage.removeItem('study-island-teacher-questions-v1')` and reload.
- **Imported question file is rejected:** the message under the button gives the first problem. Check
  the file against `docs/QUESTION_DATA_FORMAT.md`.
- **Browser check cannot start:** the check needs the dev server and a headless Chrome with
  `--remote-debugging-port=9222`. See `docs/DEVELOPMENT_GUIDE.md` for the exact Chrome command.

## Documentation

- [docs/MASTER_EXECUTION_REPORT.md](docs/MASTER_EXECUTION_REPORT.md)
- [docs/GAMEPLAY_RULES.md](docs/GAMEPLAY_RULES.md)
- [docs/QUESTION_DATA_FORMAT.md](docs/QUESTION_DATA_FORMAT.md)
- [docs/PROJECT_ARCHITECTURE.md](docs/PROJECT_ARCHITECTURE.md)
- [docs/CODE_STRUCTURE.md](docs/CODE_STRUCTURE.md)
- [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md)
- [docs/ROADMAP.md](docs/ROADMAP.md)
- [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md)
- [docs/PHASE_6_REPORT.md](docs/PHASE_6_REPORT.md)
