# Master Execution Report

Run date: 2026-12-26. Scope: "Study Island 3D Master Execution Prompt", phases 0-11.
Workspace: `/home/shohjahon/Music/leran_N` (not a Git repository).

## 1. Overall status

**PARTIAL**

| Part | Status |
| --- | --- |
| Student game (`island-game/`, WebGL 3D prototype) | **PASS** - all requested gameplay, UI, save, guide, settings and question import features are implemented and tested |
| Teacher platform (`teacher-platform/`, local prototype) | **PASS** - dashboard, bank, filters, preview, CRUD with validation, JSON import/export, persistence |
| Shared question bank (`shared/questions.json`) | **PASS** |
| Unity game (`unity-game/`, C#) | **BLOCKED** - Unity Editor and the .NET SDK are not installed on this machine |
| Backend, database, real sign-in, class sync | **BLOCKED / not started** - no backend was chosen. Both apps use local browser storage behind small storage adapters. No fake auth or fake sync is claimed anywhere |

The overall status is PARTIAL only because of the two blockers above. The working product of this run is the WebGL student game plus the local-first teacher platform. Nothing that was tested is marked PASS without a test result.

## 2. What was actually implemented

### Student game (`island-game/`)

- **Shared question bank:** `shared/questions.json` with 57 starter questions (same wording as the legacy bank). Each question has `id` (`<topic>-NN`), `topic`, `type`, `difficulty` (easy = items 1-4 per topic, medium = 5-8, hard = 9+), `choices`, `answer`, `why`, `source`. Both apps read the same file at build time.
- **Anti-farm rewards (configurable, deterministic, unit-tested):**
  - `state.learning[questionId] = { correct, wrong }` is saved with progress.
  - First-ever correct answer pays the full legacy reward (coins with streak and town bonus, wood, stone on every 2nd correct answer, XP, round gems).
  - A repeated correct answer is a **practice question**: `Math.round(full coins x PRACTICE_COIN_FACTOR)` coins, `Math.round(full XP x PRACTICE_XP_FACTOR)` XP, no wood, no stone, no round gems. Factors live in `src/core/balance.ts` (both 0.5).
  - Round gems need first-time correct answers: 5 of 5 new -> 2 gems; 4 or more new -> 1 gem; otherwise 0.
  - A wrong answer never makes a question "seen": a later first correct answer still pays the full reward.
- **Question picking:** `pickRoundQuestions(count, random, topic, learning)` puts unseen questions first (`correct === 0`), then seen questions.
- **Quiz UI:** topic + difficulty tags, subject picker with counts, practice note in feedback ("Practice question: ... half coins and XP, and no materials."), practice reward line ("Practice: +18 coins +5 XP"), summary shows "New correct answers: X of 5", mistake review with the explanation.
- **Workshop building:** `createWorkshop(level)` with 3 visual levels (gear sign, saw horse, chimney steam, annex, gold chimney, crane, flag). Unlocks at level 2, costs 90 coins / 10 wood / 6 stone, placed like other buildings. There are now 13 placeable buildings plus the Sky Castle landmark.
- **Placeable decorations:** Island Tree, Flower Bed, Park Bench, Path Lamp (`src/game/decorDefs.ts`, `src/game/models/decor.ts`). They share the placement preview, collision checks and placement bar with buildings. Cost: tree 35 coins + 2 wood (level 1), flower bed 30 coins (level 1), bench 45 coins + 4 wood (level 2), lamp 40 coins + 2 wood (level 3). Decorations give no XP and no town bonus. Placed decorations block later placements and are saved.
- **Placement bar text states:** "Spot is free. Click to place." or "Cannot place here: <reason>". Not shown by color alone.
- **Welcome guide:** 4-step modal (`TUTORIAL_STEPS = 4`), Next and Skip guide, remembered in `tutorialStep` (4 = done). A save that already has progress skips the guide. Can be shown again from Settings.
- **Settings panel (gear button):**
  - Reduced motion switch: saved in `settings.reducedMotion`, turns off the idle camera sway, adds `reduce-motion` to the page root (CSS shortens UI motion).
  - Show guide again.
  - Question bank: shows "Current bank: built-in · 57 questions" or "imported file · N questions"; Import question file; Use built-in questions; import message line.
  - Reset progress: starts a confirm box ("Delete all progress? You cannot undo this.") with Keep my island / Yes, delete everything.
- **Question import:** the whole file is validated with the same rules as the teacher platform. A broken file shows "The file was not imported. ..." and changes nothing (bank and progress stay). A valid file is saved under `study-island-questions-v1` (separate from the progress save), does not touch progress, and is used by the subject picker and new rounds. Reset progress keeps the imported bank.
- **Reset progress:** clears buildings, positions, decorations, resources, learning, topic, tutorial and settings; removes decoration models with `world.clearDecor()`; rebuilds the island; shows the guide again. The question bank is kept.
- **Save version 2:** key `study-island-3d-v1`; fields `version`, `coins`, `wood`, `stone`, `gems`, `xp`, `level`, `streak`, `bestStreak`, `totalAnswered`, `totalCorrect`, `buildings`, `positions`, `topic`, `learning`, `decorations`, `tutorialStep`, `settings`, `flags`. Version 1 saves are upgraded in `sanitizeState`; invalid values and entries are dropped; broken JSON falls back to a fresh island.
- **Modal rules:** overlays block the scene (pointer-events), Esc closes Settings, the welcome guide, the build panel, the info panel, the quiz and placement mode; Esc closes one layer at a time (guide, then settings). Right-click cancels placement.
- **HUD:** unchanged look and identity, added gear button (`settings-btn`), placement bar text states, Workshop and decoration icons.

### Visual redesign (reference: `living-island.mp4`, visual pass only)

- **Reference inspected:** the 10 s 1920x1080 video was compared with the running game. Main gaps found: flat green checkerboard turf, no sea or beach depth, simple gray-beige castle, repeated trees, pale sky, and a low camera angle.
- **Island and environment (`island.ts`, `islandShape.ts`, `world.ts`, `clouds.ts`):**
  - Grass top is now a 12-ring, 96-segment mesh with smooth blended green patches (deep, mid, light, sunny) instead of per-triangle checker colors; gently rolling `islandHeight`, more organic outline.
  - Golden sand beach ring with wet band, layered warm-to-gray rock cliff with sediment bands and rock buttresses, and large boulders in the shallow water.
  - Turquoise sea with a shallow-to-deep gradient, a white foam line around the shore, white wave sparkles and a moving shimmer.
  - River now runs over the beach into the sea with a short waterfall and mist at the water line; pond has a sandy bank, ripples and lily pads.
  - Brighter sky gradient, adjusted sun/hemisphere/fill light and soft shadows (shadow radius), warmer exposure.
  - Large soft white clouds behind the island and near the horizon, built from more and flatter puffs; they drift slowly and bob. Floating rocks restyled with a grass cap and a small pine on the larger ones. Added a wooden pier at the front shore and a small sailboat with white and gold sails.
- **Castle (`models/fixed.ts`):** bigger white-stone keep with corner pilasters, battlement merlons on all four sides, arched gold-portcullis gate with stone frame and steps, glowing windows on front and sides, banners, tall central round tower with a large red conical roof, gold ball and flag, four corner towers with blue roofs (gold roofs on the back towers at level 3) and flags. Level 2 adds gold finials, gate torches and front-tower flags; level 3 adds a crown ring, tower gold rings, gold star and golden back roofs.
- **Trees and nature (`decorations.ts`, `models/decor.ts`):** five-tier pines in three green variants, six-blob round trees, pink blossom trees and saplings; clustered groves around the outer ring plus single trees (up to 58 trees), merged grass tufts, stacked rocks in clusters, fuller bushes, clustered flowers, mushrooms and cream stone paths.
- **Camera (`camera.ts`):** higher isometric angle (`polar 0.9`, was `0.97`), slightly wider field of view (33.5, was 30), new look target and the same base azimuth 0.52 and reset radius 45. Smooth drag, zoom, clamp, reset and idle sway are unchanged.
- **No gameplay change:** no rules, costs, saves, storage keys, UI flows or DOM hooks changed. All placement, study, build, decoration, settings, import and reset checks still pass.
- **Verified after the redesign:** game typecheck exit 0, game build exit 0, unit tests 5 files / 65 pass, game browser check **103 of 103 PASS, console messages [], exit 0**. Screenshots in `docs/screenshots/island-*.png` were replaced from this run; clean scene views are `island-24-visual-clean-full.png` and `island-25-visual-clean-start.png`. Viewed and compared: start view, full island, rotated view, zoomed view, reset view, clean full and clean start views.

### Realistic environment upgrade (ocean, shoreline, terrain, camera, HUD)

- **Ocean (`island.ts` `buildOcean`):** replaced the flat vertex-coloured sea disc with a shader-driven ocean mesh (radial grid, 180 segments, about 10k vertices, radius 360 m). The vertex shader moves the surface with three swells of different sizes, directions and speeds and damps them in shallow water. The fragment shader computes per-pixel normals from swell + wind waves + noise, depth colour (turquoise shallows to mid blue to deep blue), Fresnel sky reflection with soft cloud streaks, sun specular and moving glitter, swash and breaker foam at the shoreline, crest whitecaps, and transparency near the beach so the sand shows through. Far water blends into the horizon colour, and the sky dome (radius 360) uses the same horizon colour with fog 105-320 m, so the horizon has no seam.
- **Beach and shoreline (`islandShape.ts`, `island.ts`):** sea level is now `SEA_Y = -0.38` (was -2.55). The beach slopes from y = 0 at the grass rim down to -0.68 at its outer edge; the waterline is where this slope crosses sea level (`waterlineRadius(angle)`, shared with the ocean shader). Sand continues under shallow water as a shelf (5.5 m wide, 2.5 m deep). A generated sand texture (grain, specks, ripple lines) is used as map and bump map; vertex colours give dry to damp wet sand; a thin glossy strip marks damp sand. The coast line has extra harmonics for coves and sand bars; two layered rock headlands plus waterline boulders give a rock-to-sand transition. The old 2 m vertical cliff gap between sand and sea is gone.
- **Terrain (`islandShape.ts`, `island.ts`):** the grass top is now a 22-ring, 128-segment mesh with a broad central upland, a higher castle ridge, a west hill, a low east hill and a shallow valley (max height about 3.17 m, rim exactly y = 0) plus a smooth rim fade. Grass colours respond to height (lighter high ground, deeper hollows, warm tint at the sand rim). A layered rock outcrop sits on the west hill slope.
- **Camera (`camera.ts`):** full unlimited 360-degree horizontal orbit (azimuth clamp removed); mouse and touch drag with inertia, pinch zoom, wheel zoom, vertical tilt limits (polar 0.42-1.2), double-click/two-tap reset. Idle sway now moves around the player's own azimuth instead of snapping back to the base direction. Portrait screens get a wider fit distance so the island fits on phones. Idle sway pauses during placement and restarts on pointer movement, so clicks land on the previewed spot.
- **HUD (`styles.css`):** Study and Build buttons raised from bottom 22px to 92px on desktop, 88px at 900px wide or less and 84px on phones, with safe-area padding. Mobile resources sit above the buttons; short landscape screens use a compact 60px button row. Labels, test ids and flows are unchanged.
- **Clouds, islets and boat:** clouds raised to stay above the new sea; sky islets and floating rocks moved outward (radius about 24-26 m) and kept above the water so they no longer cover the beach; the pier follows the beach slope and then sits just above sea level; the sailboat floats on the sea.
- **Verified after this upgrade:** game typecheck exit 0, game build exit 0, unit tests 5 files / 65 pass, game browser check **103 of 103 PASS, console messages [], exit 0**. Touch camera check **7 of 7 PASS** (touch drag, full turn, pinch zoom, tilt limits, UI tap). Teacher platform tests 30/30 and build exit 0. Viewed final screenshots: 1440x900 default, clean, three rotated directions, close and wide-horizon views, and 390x844 / 844x390 mobile layouts.

### Teacher platform (`teacher-platform/`)

- Local-first React prototype with three tabs (no router): Dashboard, Question bank, Import / Export. The header badge says "Local prototype · no sign-in".
- **Dashboard:** total questions, ready, needs work, counts per topic and per difficulty, list of questions that still need an explanation.
- **Question bank:** list with search (text, id), filters for topic, difficulty and status (all / ready / needs work), clear filters, honest empty state, preview, edit, delete with a confirm step, add question.
- **Preview:** student-style view: choices, wrong answer shows the correct answer and the explanation, right answer shows "Correct!" and the explanation.
- **Editor:** topic, difficulty, type (multiple-choice, true-false), question text, choices, correct choice, explanation, source. Save runs the schema validation and lists problems in the form; nothing invalid is saved. A new question gets the next free id (`math-13`, ...).
- **Import / Export:** export downloads `study-island-questions.json` in the canonical format; import checks the whole file before it replaces the bank; reset returns to the starter bank from `shared/questions.json`.
- **Storage:** localStorage key `study-island-teacher-questions-v1` through `src/core/storage/questionStore.ts`. Broken saved data loads the starter bank with a warning.
- **Bridge to the game:** one canonical JSON file. The teacher exports it; the student imports it in Settings. There is no server and no sign-in.

### Shared schema

- `schema: "study-island-questions"`, `version: 1`, `updatedAt`, `questions[]` with `id`, `topic`, `type`, `difficulty`, `text`, `choices`, `answer`, `why`, optional `source`.
- Validation rules are the same in both apps (`src/core/questionBank.ts` in the game, `src/core/questions/schema.ts` in the teacher platform). `short-answer` is reserved in the type list and rejected by validation. `true-false` needs choices True / False. See `docs/QUESTION_DATA_FORMAT.md`.

## 3. What works in the student game (flows tested with real browser input)

The game browser check (`island-game/scripts/browser-check.mjs`) starts from clean browser storage and drives the real UI through Chrome DevTools Protocol mouse and keyboard events. Final result: **103 of 103 checks PASS, console messages: none, exit code 0.** About 9 minutes with the software WebGL renderer.

Tested flows, in order:

1. Fresh save: version 2 with learning, decorations, tutorial and settings; WebGL 2 boot; no fatal overlay; welcome guide step 1 of 4.
2. Welcome guide: Next x4 closes the guide and saves `tutorialStep = 4`; HUD shows Level 1, 45 coins, 6 wood, 2 stone, 0 gems.
3. Study subject picker: 6 categories with counts (Mixed 57, Math 12, Science 11, History 11, Geography 11, Language 12); choosing Science starts a Science round with 5 unseen questions first.
4. Perfect round through real clicks: full legacy rewards, feedback explanations, summary, round gems.
5. Round with a wrong answer: wrong answer gives nothing, breaks the streak, shows the right answer and why; summary and mistake review.
6. Practice round (anti-farm): seat a first round for Science, then play Science again; unseen questions come first; the first question gives the full reward, repeated ones show the practice note and pay practice coins/XP only (no wood, no stone); round gems need first-time correct answers; summary shows new correct answers.
7. Build panel: 13 buildings and 4 decorations with icons, cost chips, lock state; Workshop present; Decorations section present.
8. Building placement: ghost preview, landmark and overlap clicks rejected with no cost, Cancel button, Esc key; valid placement spends once; build/upgrade animations; info panel; upgrade to level 2; castle info and upgrade with no town bonus.
9. Decoration placement: enabled Place button, placement mode bar names "Flower Bed"; invalid landmark click spends nothing and keeps placement mode (text reason "landmark"); valid open spot shows "Spot is free."; click places the flower bed, spends 30 coins only, no wood, no XP; placement mode ends; decoration appears in the 3D scene.
10. Fill the island: all 12 other buildings (with Workshop) built on free spots, upgrades to level 3 (windmill, library, workshop, observatory, castle), tree, bench and lamp placed; HUD "All buildings and areas unlocked!"; full island screenshot.
11. Save/load: page reload restores the same state (deep compare); chosen subject (science) saved; placed positions and all 4 decorations rebuilt in the 3D scene; guide stays closed after reload.
12. Camera: drag rotates smoothly; wheel zooms; zoom clamps at 19 and 62; double-click on the sky resets the view.
13. Settings: gear opens Settings; built-in bank shows 57 questions; reduced motion saves and marks the page; **idle sway moves the view after 5 idle seconds**; with reduced motion on the camera does not sway (`idleSway: false`) even after more than 5 idle seconds; reduced motion can be turned off again and the sway comes back.
14. Guide replay and Esc: "Show guide" opens step 1 of 4; Esc closes the guide and marks it done.
15. Question file import: a broken file is rejected with a readable message and changes neither the bank nor progress; the real teacher export (58 questions, including `math-13` "What is 12 × 12?") is imported, shown in Settings, and the Study subject picker shows 58 questions for Mixed; progress stays the same; "Use built-in questions" brings back the 57-question bank.
16. Reset progress: confirm box appears; Cancel keeps everything; confirm deletes progress, starts a fresh version 2 island (level 1, 45 coins, 6 wood, 2 stone, 0 gems, no buildings, no decorations, no learning, guide step 0), clears the 3D decorations and frees a building site; the welcome guide shows again; Skip closes it for good; after a reload the fresh island and finished guide stay and the bank is still the built-in 57.

Visual review: I looked at the screenshots of the guide, start view, subject picker, practice feedback, practice summary, build panel, decoration preview/placed, full island, after reload, rotated and zoomed views, Settings, imported bank, reset confirm, after reset and fresh reload, and the teacher platform screens. Layout, readability and states matched the descriptions above. Not viewed: every one of the 48 images, or real-device rendering.

## 4. What works in the teacher platform (flows tested)

The teacher browser check (`teacher-platform/scripts/browser-check.mjs`): **37 of 37 checks PASS, console messages: none, exit code 0**, and it leaves the real export at `/tmp/study-island-teacher-export.json` (58 questions), which the game check imports.

Tested flows: starter bank loads from `shared/questions.json` (57); dashboard counts and per-topic/per-difficulty numbers; search; topic filter; difficulty filter; topic + difficulty filter (4 easy science questions); status filter with honest empty state; preview with wrong and right answers and explanations; add question opens the editor; saving an empty question is blocked with field messages; fill the form and save -> `math-13` added, bank 58; new question appears in the list; edit with invalid values rejected, valid edit saved; delete asks for confirmation, cancel keeps, confirm deletes; export downloads a valid file; import of a broken file rejected; import of the exported file accepted; reset to starter bank; reload restores the saved bank.

## 5. Active technology stack and why

| Part | Stack | Reason |
| --- | --- | --- |
| Student game | Three.js 0.188, TypeScript, Vite (WebGL 2) in `island-game/` | Unity Editor and .NET are not installed, so the real 3D game runs as a WebGL prototype with the existing island identity, HUD and rules |
| Teacher platform | React, TypeScript, Vite in `teacher-platform/` | Was the chosen stack since Phase 3; kept and completed as a local-first prototype |
| Shared question bank | JSON (`shared/questions.json`) | One format, no server needed; same validation in both apps |
| Persistence | Browser `localStorage` through small storage adapters | No backend chosen; easy to replace with a server adapter later |
| Unity game | `unity-game/` skeleton only | Blocked: Unity Editor and .NET SDK are not installed |

No new dependencies were added. No files were moved or deleted.

## 6. Files created, modified, moved, deleted

Baseline backup: `.backups/checkpoint-20261226-master-start.tar.gz` (made with `tar -czf` from the project root before edits; `.gitignore` now lists `.backups/`).

**Created (21 files, plus this report, and 38 screenshots):**

- `shared/questions.json`
- `island-game/src/core/questionBank.ts`, `src/core/bankStore.ts`
- `island-game/src/game/decorDefs.ts`, `src/game/models/decor.ts`
- `island-game/src/ui/tutorial.ts`, `src/ui/settingsPanel.ts`
- `island-game/tests/unit/phase7.test.ts`
- `teacher-platform/src/core/questions/schema.ts`, `baseline.ts`, `filter.ts`, `actions.ts`
- `teacher-platform/src/core/storage/questionStore.ts`
- `teacher-platform/src/app/components/Dashboard.tsx`, `BankView.tsx`, `QuestionEditor.tsx`, `QuestionPreview.tsx`
- `teacher-platform/scripts/browser-check.mjs`
- `teacher-platform/tests/unit/questions.test.ts`
- `docs/GAMEPLAY_RULES.md`, `docs/QUESTION_DATA_FORMAT.md`, `docs/MASTER_EXECUTION_REPORT.md`
- `docs/screenshots/teacher-01-dashboard.png` ... `teacher-08-after-reload.png` (8 files)
- `docs/screenshots/island-00-tutorial.png` ... `island-23-fresh-reload.png` (30 files)

**Modified:**

- Root: `README.md`, `.gitignore`
- Docs: `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT.md`, `docs/PROJECT_STATUS.md`
- Game core: `src/core/balance.ts`, `types.ts`, `rules.ts`, `storage.ts`, `questions.ts`
- Game: `src/game/buildingDefs.ts`, `models/buildingsC.ts`, `models/index.ts`, `placement.ts`, `placementView.ts`, `world.ts`, `camera.ts` (view() now also returns `idleTime` and `idleSway`), `controller.ts`, `src/main.ts`, `src/styles.css`
- Game visual redesign (later pass, same run day): `src/game/islandShape.ts`, `island.ts`, `clouds.ts`, `decorations.ts`, `models/fixed.ts`, `models/decor.ts`, plus `camera.ts` and `world.ts` (values and sky/lights only)
- Game environment upgrade (ocean, shoreline, terrain, camera, HUD): `src/game/islandShape.ts`, `island.ts`, `camera.ts`, `world.ts`, `clouds.ts`, `zones.ts`, `src/styles.css`; no changes to rules, storage, question bank, UI logic or teacher files
- Game UI: `src/ui/hud.ts`, `buildPanel.ts`, `quizPanel.ts`, `icons.ts`
- Game tests and config: `tests/unit/questions.test.ts`, `rules.test.ts`, `scripts/browser-check.mjs`, `tsconfig.json`, `vite.config.ts`
- Teacher platform: `index.html`, `src/app/App.tsx`, `src/styles/global.css`, `vite.config.ts`

**Moved:** none. **Deleted:** none. Legacy `index.html`, `style.css`, `game.js` are byte-identical to the backup (checked with `cmp`). `unity-game/` was not changed.

## 7. Dependencies added or removed

None. `island-game/package.json` and `teacher-platform/package.json` have the same `dependencies` and `devDependencies` as the backup.

## 8. Commands executed and results

Final checks (all run after the last source edit):

| Command | Folder | Result |
| --- | --- | --- |
| `npm run typecheck` | `island-game` | exit 0 |
| `npm test` | `island-game` | exit 0: 5 files, 65 tests passed |
| `npm run build` | `island-game` | exit 0: `dist/` built (Three.js chunk-size warning, not an error) |
| `npm run typecheck` | `teacher-platform` | exit 0 |
| `npm test` | `teacher-platform` | exit 0: 2 files, 30 tests passed |
| `npm run build` | `teacher-platform` | exit 0: `dist/` built |
| `node --check game.js` | root | exit 0 |
| `cmp` on legacy `game.js`, `style.css`, `index.html` against the backup | root | all unchanged |
| `npx vite --host 127.0.0.1 --port 5173 --strictPort` + headless Chrome on port 9222 + `node scripts/browser-check.mjs` | `teacher-platform` | exit 0: 37/37 PASS, `CONSOLE_MESSAGES []`, export file present |
| `npx vite --host 127.0.0.1 --port 5174 --strictPort` + headless Chrome (SwiftShader WebGL) on port 9222 + `node scripts/browser-check.mjs` | `island-game` | exit 0: 103/103 PASS, `CONSOLE_MESSAGES []` |

The teacher app source was not changed after its browser check. Only its unit test file changed after that check (date fix); teacher typecheck, tests and build were run again after the fix and pass.

Problems found during the run and fixed:

1. **Date-dependent teacher unit test:** `addQuestion` sets `updatedAt` to today and the test asserted it was not `'2026-12-26'`. On 2026-12-26 the test failed. Fixed the test to use a fixed old date (`'2000-01-01'`) and check the new date format; 30/30 pass again. The app logic was correct.
2. **Browser check, decoration click:** the first free flower-bed spot on the island sat under the bottom placement bar, so the real click hit the bar and not the scene. Not an app bug. The check now moves the pointer over open ground (skipping points under HUD elements) and clicks as soon as the bar says "Spot is free.".
3. **Browser check expectations:** the Workshop was upgraded once, not twice (now upgraded again so it reaches level 3); the saved subject is `science` (the last picked subject), not `mixed`.
4. **Browser check, camera sway timing:** the software WebGL renderer runs at a low frame rate and the game caps `dt` at 0.05 s per frame, so 8 s of wall time was less than 5 simulated seconds. `IslandCamera.view()` now also returns `idleTime` and `idleSway`; the check waits for more than 6 simulated idle seconds and tests sway on -> reduced motion on (no sway) -> reduced motion off (sway returns). All three checks pass.

## 9. Test results

| Test | Result |
| --- | --- |
| Game unit tests (`island-game/tests/unit/`, 5 files) | 65 passed: rules, storage, placement, questions, phase7 (anti-farm, versioned save, decor purchase, bank store, schema, guide/settings state) |
| Teacher unit tests (`teacher-platform/tests/unit/`, 2 files) | 30 passed: env (3), questions (27: schema, validation, filters, actions, bank store, seed bank) |
| Game browser check | 103 of 103 PASS, no console errors or warnings |
| Teacher browser check | 37 of 37 PASS, no console errors or warnings |
| Game typecheck / build | PASS |
| Teacher typecheck / build | PASS |
| Legacy syntax check | PASS (`node --check game.js`) |
| Unity / C# compile, EditMode tests | NOT RUN - Unity Editor and .NET are not installed |

## 10. Screenshot paths

All screenshots are in `docs/screenshots/`. Game screenshots come from the final 103-check run after the visual redesign; teacher screenshots from the 37-check run. Two extra clean 3D views from a separate visual review run: `docs/screenshots/island-24-visual-clean-full.png` (all buildings, no toasts) and `docs/screenshots/island-25-visual-clean-start.png` (fresh island, no toasts).

Student game:

| Screen | File |
| --- | --- |
| Welcome guide step 1 | `docs/screenshots/island-00-tutorial.png` |
| Start view, Level 1 HUD | `docs/screenshots/island-01-start.png` |
| Subject picker | `docs/screenshots/island-02-subjects.png` |
| Correct answer feedback | `docs/screenshots/island-03-feedback.png` |
| Round summary | `docs/screenshots/island-04-summary.png` |
| Mistake review | `docs/screenshots/island-05-mistake-review.png` |
| Practice question feedback | `docs/screenshots/island-05c-practice-feedback.png` |
| Practice round summary | `docs/screenshots/island-05d-practice-summary.png` |
| Build panel (buildings and decorations) | `docs/screenshots/island-06-build-panel.png` |
| Placement preview (building) | `docs/screenshots/island-07-placement-preview.png` |
| Placement rejected (landmark) | `docs/screenshots/island-08-placement-invalid.png` |
| Construction animation | `docs/screenshots/island-09-construction.png` |
| Building placed | `docs/screenshots/island-10-placed.png` |
| Building info panel | `docs/screenshots/island-11-info-panel.png` |
| Upgraded to level 2 | `docs/screenshots/island-12-upgraded.png` |
| Castle upgraded | `docs/screenshots/island-13-castle-upgraded.png` |
| Overlap rejected | `docs/screenshots/island-13b-overlap-invalid.png` |
| Decoration rejected (landmark) | `docs/screenshots/island-13c-decor-invalid.png` |
| Decoration preview, "Spot is free" bar | `docs/screenshots/island-13d-decor-preview.png` |
| Flower bed placed | `docs/screenshots/island-13e-decor-placed.png` |
| Full island, all buildings and decorations | `docs/screenshots/island-14-full-island.png` |
| After page reload (save/load) | `docs/screenshots/island-15-after-reload.png` |
| Rotated camera | `docs/screenshots/island-16-rotated.png` |
| Zoomed camera | `docs/screenshots/island-17-zoomed.png` |
| Reset view | `docs/screenshots/island-18-reset-view.png` |
| Settings panel | `docs/screenshots/island-19-settings.png` |
| Imported question bank (58 questions) | `docs/screenshots/island-20-imported-questions.png` |
| Reset progress confirm | `docs/screenshots/island-21-reset-confirm.png` |
| After reset (fresh island, guide again) | `docs/screenshots/island-22-after-reset.png` |
| Fresh island after reload | `docs/screenshots/island-23-fresh-reload.png` |
| Environment: default view with HUD (1440x900) | `docs/screenshots/island-26-env-default-hud.png` |
| Environment: default view, no HUD | `docs/screenshots/island-27-env-default.png` |
| Environment: rotated views (3 directions) | `docs/screenshots/island-28-env-rotated-a.png`, `island-29-env-rotated-b.png`, `island-30-env-rotated-c.png` |
| Environment: close view and rotated close view | `docs/screenshots/island-31-env-close.png`, `island-32-env-close-rotated.png` |
| Environment: wide low view with sea horizon | `docs/screenshots/island-33-env-wide-horizon.png` |
| Environment: mobile portrait and landscape | `docs/screenshots/island-34-env-mobile.png`, `island-35-env-mobile-landscape.png` |

Teacher platform:

| Screen | File |
| --- | --- |
| Dashboard | `docs/screenshots/teacher-01-dashboard.png` |
| Question bank with filters | `docs/screenshots/teacher-02-bank.png` |
| Student-style preview | `docs/screenshots/teacher-03-preview.png` |
| Question editor | `docs/screenshots/teacher-04-editor.png` |
| Bank after adding a question | `docs/screenshots/teacher-05-bank-with-new-question.png` |
| Import / Export tab | `docs/screenshots/teacher-06-transfer.png` |
| Bank after export + import round trip | `docs/screenshots/teacher-07-bank-roundtrip.png` |
| After reload (persistence) | `docs/screenshots/teacher-08-after-reload.png` |

Older Phase 5/6 screenshots (`island-3d-*.png`, `phase6-*.png`) stay in the folder as history.

## 11. Known bugs, missing features, limitations, blockers

**Blockers**

- Unity Editor and the .NET SDK are not installed. The C# game in `unity-game/` is not started and cannot be compiled or tested here. Fallback: the WebGL prototype in `island-game/` is the playable student game.
- No backend was chosen. There is no server, no database, no real sign-in and no class or student sync. Both apps are local to one browser. The teacher header badge says "Local prototype · no sign-in".

**Limitations**

- The teacher platform is a local prototype: one teacher, questions only; no classes, students, assignments or progress review.
- The game accepts only `multiple-choice` and `true-false` questions (`short-answer` is reserved and rejected).
- The question bank reaches the game as an exported JSON file through Settings; there is no live link.
- Checked only in headless Chrome with a software WebGL renderer (1440x900 plus mobile viewports 390x844 and 844x390). Touch rotate, pinch and tilt limits were checked with synthetic touch events, not on a real phone or tablet. Not checked on a real GPU or other browsers.
- Visual style: the scene keeps the stylized low-poly look of the game (procedural meshes, flat-shaded terrain and buildings) with a realistic shader ocean, textured sloping beach, layered rock headlands and hills. The ocean is a custom shader with analytic waves; it is not a physical fluid simulation, has no planar mirror reflection of the island itself and no shore wetness simulation beyond the damp band and foam bands. The reference video is a 2D-style 3D render; this WebGL game keeps its own gameplay markers, sky dome, river, waterfall, floating rocks and level upgrades, so it matches the style and mood but is not a pixel copy. Trees are procedural low-poly meshes, not sculpted assets.
- No audio. No accounts. Progress is local to one browser.
- The game bundle includes Three.js; Vite prints a chunk-size warning on build (not an error).
- On low frame rates the camera idle sway waits longer in real time because `dt` is capped at 0.05 s per frame.
- Not verified: long-term balance of the anti-farm economy, a class-sized bank (hundreds of questions) in the UI, concurrent tabs editing the same bank.

**Fixed during this run:** a date-dependent unit test, two browser-check expectations, the decoration click point and the sway timing described in section 8. Visual pass fixes: washed-out sea (now unlit vertex colors), clouds out of frame or covering the island (now placed behind the island and near the horizon), invisible wave sparkles (back-face culling fixed with double-sided material), too wide beach and cut-off framing (narrower beach, wider field of view). Environment upgrade fixes: GLSL reserved word `patch` renamed in the ocean shader; tilted camera and floating islets blocked the island view (vertical tilt limit set to 1.2 and islets/floating rocks moved outward); portrait cropping (portrait fit distance); placement preview drifted while idle sway was active (sway paused in placement mode and idle timer reset on pointer movement); cut-off castle top (wider field of view and higher look target). No open app bugs are known.

## 12. Commands to launch each app

Student game:

```bash
cd island-game
npm install
npm run dev        # http://127.0.0.1:5174
```

Teacher platform:

```bash
cd teacher-platform
npm install
npm run dev        # http://127.0.0.1:5173
```

Stop a dev server with Ctrl+C in its terminal. Both bind to `127.0.0.1` only. Checks and browser checks are listed in `README.md` and `docs/DEVELOPMENT.md`.

## 13. Create or edit questions, and how the game receives them

1. Start the teacher platform (`cd teacher-platform && npm run dev`, open http://127.0.0.1:5173).
2. **Question bank** tab: **Add question**, fill topic, difficulty, type, text, choices, correct choice, explanation and optional source, then **Save**. The form lists any problems and blocks saving until the question is valid. To change a question use **Edit**; to remove one use **Delete** and confirm.
3. **Import / Export** tab: **Export JSON file** downloads `study-island-questions.json`.
4. Start the game (`cd island-game && npm run dev`, open http://127.0.0.1:5174), press the gear button (**Settings**), then **Import question file** and choose the exported file. Settings shows "Current bank: imported file · N questions" and a message. The next Study round uses that bank; progress is not changed.
5. To go back to the built-in bank: Settings -> **Use built-in questions**, or in the teacher platform **Reset to starter bank** for the teacher side only.

Full format and rules: `docs/QUESTION_DATA_FORMAT.md`.

## 14. Save data and safe reset

| Data | Where | How to reset |
| --- | --- | --- |
| Student progress | `localStorage` key `study-island-3d-v1` (version 2) | In the game: Settings -> **Reset progress** -> **Yes, delete everything** (asks first). Or in the browser console: `localStorage.removeItem('study-island-3d-v1')` and reload |
| Imported question file in the game | `localStorage` key `study-island-questions-v1` | In the game: Settings -> **Use built-in questions**. Or `localStorage.removeItem('study-island-questions-v1')` and reload |
| Teacher question bank | `localStorage` key `study-island-teacher-questions-v1` | In the teacher platform: Import / Export -> **Reset to starter bank**. Or `localStorage.removeItem('study-island-teacher-questions-v1')` and reload |

Reset progress keeps the imported question bank. Nothing is stored outside the browser, and nothing is sent to a server.

## 15. Manual steps still required

1. Install Unity Editor (and .NET if needed) to start the C# port in `unity-game/`; the game rules and balance are already isolated in `island-game/src/core/` and documented in `docs/GAMEPLAY_RULES.md`.
2. Choose a backend and database. Replace the storage adapters (`island-game/src/core/bankStore.ts`, `island-game/src/core/storage.ts`, `teacher-platform/src/core/storage/questionStore.ts`) with API calls and add real accounts; update the "Local prototype · no sign-in" badge then.
3. Open both apps in a normal desktop browser on a real GPU and on a phone to check visuals, touch and pinch zoom (only headless Chrome 1440x900 was checked here).
4. Review whether the practice factors in `src/core/balance.ts` (`PRACTICE_COIN_FACTOR`, `PRACTICE_XP_FACTOR`) and decoration costs in `src/game/decorDefs.ts` fit the class.
5. Optional: initialize a Git repository and commit; the workspace is not a Git repository and nothing was pushed or published.
