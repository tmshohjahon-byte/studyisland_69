# Phase 6 Report - Polish and Complete the Study Island 3D Gameplay

Date: 2026-12-25 (evening session).
Scope: build placement system, study subjects, building info and upgrades, progression zones, camera and visual polish, UI improvements, local persistence, verification.

## 0. Environment fact (Unity)

Unity Editor and the .NET SDK are still not installed on this machine. Unity/C# code cannot be written, compiled or tested here. As in Phase 5, the playable 3D game lives in `island-game/` and uses **Three.js 0.188 + TypeScript 7 + Vite 8** with real WebGL 3D meshes, lights and shadows. The `unity-game/` C# skeleton is unchanged.

"Use modular C# scripts" is therefore met in the WebGL prototype with **modular TypeScript scripts** that follow the same split a C# port needs: pure rules (`src/core/`), scene and models (`src/game/`), UI (`src/ui/`). No game logic sits in the UI layer. The existing island style, camera angle, colors, layout and HUD identity are preserved. No island redesign was done.

No new npm dependencies were added.

## 1. Build system

New flow: **Build button -> building panel -> choose a building -> Place -> ghost preview on the island -> click a green spot -> build animation.** Resources are spent only when the spot is valid and the build succeeds.

- `src/ui/buildPanel.ts` rewritten: 12 placeable buildings, each row has an inline SVG picture (`src/ui/icons.ts` `buildingIconSvg`), name, level pips (1-3), description, cost chips (red when short), and state: locked note (`Unlocks at level N`), `Place` button (new), `Upgrade to N` + `Info` buttons (built), `Top level reached` + `Info` (level 3). Buttons are disabled when resources are short.
- `src/game/placement.ts` (new, pure logic): `spotIssue(x, z, def, state, blockers, ignoreId)` returns `null` or an issue: `outside`, `fixed`, `river`, `path`, `blocked`, `building`. `findFreeSpot()` picks the suggested site when it is free, otherwise the nearest valid spot. `spotOf()` returns the saved position or the suggested site.
- `src/game/placementView.ts` (new): ghost building model (semi-transparent tinted copy) with a footprint ring/disc that follows the pointer. Green = valid, red = invalid. It pulses and floats. Collision is checked against the island outline, the 4 landmarks (castle, fountain, old house, deck), the river, the stone path, every other placed building (radius sum + gap) and solid decorations (trees, rocks, bushes from `decorations.blockers`).
- `src/game/plots.ts` rewritten as `BuildingView`: one view per building with a movable position, saved rotation, suggested-site marker (hidden when the site is covered or the building is placed), hover ring, click target, and build/upgrade animations (grow with overshoot + dust + sparkle, upgrade pop, confetti at level 3).
- Placement mode UI: HUD placement bar (`Placing <name> — click a green spot on the island.` + `Cancel` button), `Esc` and right-click also cancel. While placing: green/red ghost at the pointer, cursor shows the state, invalid clicks show a reason toast and spend nothing.
- On a valid click the controller calls `purchaseBuilding(state, def, spot)` (pure function). This deducts the cost once, stores the level and the spot, adds +25 XP, saves, spawns the model with the construction animation (dust at start, sparkle when it finishes) and refreshes HUD/panel/markers.
- Saved positions: `GameState.positions[id] = { x, z, rotY }`. Old saves without positions (Phase 5 format) still load: missing positions are filled from the suggested site or the nearest free spot at startup (`reconcilePositions`) and saved.

## 2. Study system

- Study button (`src/game/controller.ts` `openQuizPicker`) opens the quiz panel in a new **subject picker** phase (`src/ui/quizPanel.ts`): 6 categories from `TOPICS` (Mixed, Math, Science, History, Geography, Language), each with its question count. The last chosen subject is highlighted and saved (`state.topic`).
- `src/core/questions.ts`: `pickRoundQuestions(count, random, topic)` now filters by topic; new `topicCount()` and `hasTopic()`. 57 questions unchanged.
- Round: 5 multiple-choice questions. Correct answer: coins (streak + town bonus), wood, stone every 2nd correct, +10 XP. Wrong answer: the chosen option turns red, the correct option turns green, the panel shows "The correct answer is: ..." and the explanation. The streak resets. Summary lists rewards and the review section for mistakes; new `Play again` returns to the subject picker.
- Rewards feed building costs directly: the first perfect round from a new game gives 189 coins / 11 wood / 4 stone / 2 gems / 50 XP (same as the legacy game); the full cost of the windmill (60 coins, 8 wood) matches that income.

## 3. Building interactions

- `src/game/world.ts` raycasts now hit building models and the castle (`pickRoots`), not only invisible cylinders. Hover shows a tip: `<Name> · Level N · click for info`, `<Name> · click to build`, or `<Name> · unlocks at level N`.
- Clicking a built building (or the castle) opens the new **info panel** (`src/ui/buildingPanel.ts`): picture, name, level pips, description, current level note, next level note, upgrade cost chips, status note when resources are short, `Upgrade to N` button, `Back to the island`. Upgrading re-renders the panel, swaps the 3D model with the upgrade animation and can reach level 3.
- Four new/interactive buildings:
  - **School** (new model, `src/game/models/buildingsC.ts`, unlock level 2): one-room school with teal roof, bell tower and flag; level 2 adds a side wing, clock and flower box; level 3 adds white columns, gold bell and banners.
  - **Laboratory** (new model, unlock level 4): round stone lab with glass dome, glowing core and bubbles; level 2 adds a green tank and blinking antenna; level 3 adds a glass tower, portico and spinning atom rings.
  - **Sunset House** (existing cottage model, renamed to include "House").
  - **Sky Castle** (fixed landmark, now clickable and upgradable, `src/game/models/fixed.ts`): starts at level 1; level 2 adds gold finials, gate torches, extra flags and gold trim; level 3 adds gold back-tower roofs, a crown ring, gold rings and a big gold star. The castle gives no town bonus (`NO_BONUS_IDS`), so the documented town bonus stays +5% per placeable building.
  - Library already existed and keeps its 3 visual levels. All 12 placeable buildings have 3 levels.

## 4. Island progression

- XP curve and levels unchanged (`xpForLevel`: 60, 95, 130...; +40 coins and +1 gem per level up).
- Buildings unlock by level: Windmill/Flower Garden/Sunset House 1, **School**/Farm/Lumber Yard 2, Library 3, Gold Mine/**Laboratory** 4, Watchtower 5, Academy 6, Observatory 8. The build list shows locked rows with the unlock level.
- Decorations still unlock at levels 2 (flowers, mushrooms), 3 (lanterns, more flowers), 5 (banners), 7 (sky lanterns).
- **Progressive island zones** (`src/game/zones.ts`, new): four areas that appear with a grow animation plus a toast when the level is reached:
  - Level 2 **Sunny Orchard**: 3 apple trees, picnic bench, flowers.
  - Level 4 **Crystal Grove**: glowing crystal clusters near the waterfall, glowing orb on a stone circle.
  - Level 6 **Floating Sky Islets**: 4 small floating islands with mini trees, a lantern and a crystal.
  - Level 8 **Festival Garden**: balloons, gift boxes, golden star.
- The Level HUD card now has a small **`Next: ...`** line that always shows the next unlock (building or zone), for example `Next: Library at level 3`, and `All buildings and areas unlocked!` at the end. Level up shows confetti at the castle and zone toasts.

## 5. Camera and visual polish

- Isometric camera view preserved. `src/game/camera.ts`: drag rotate (smooth), wheel zoom (smooth), pinch zoom, clamps (radius 19-62, polar 0.5-1.15, azimuth -0.85..1.9), idle sway after 5 s. Double-tap / double-click reset now also works through pointer tap detection (not only the native `dblclick` event), so it works on touch and with pointer capture. New `view()` reports the camera state for checks.
- Water: pond ripples, lily pads with flowers, flowing foam on the river, scrolling waterfall texture, mist puffs, shared emissive shimmer on pond and river.
- Ambient animation: drifting clouds and cloud sea, waving flags, spinning windmill sails, saw, telescope, fountain water and ripples, chimney smoke, floating lanterns, bobbing floating rocks, **birds** circling the island with flapping wings and **butterflies** near gardens (`src/game/wildlife.ts`, new), zone animations.
- Lighting and shadows: sun shadow map kept at 2048 with a tighter shadow box (±19), adjusted bias, slightly lower fill light and exposure 1.1; bright low-poly palette unchanged.
- Placement ghost and zone reveal animations use the same ease-out-back curve as building construction.

## 6. UI

- Existing HUD kept: level card (badge, title, XP bar, XP label, town bonus), resource pills with icons, big Study and Build buttons, hint line, tips, toasts. Additions inside the same style: `Next:` line in the level card, placement bar at the bottom, info panel, subject picker, building pictures in the build list.
- All new elements use the existing panel header, rounded white panels, blue/green/orange gradients and the Fredoka font.
- Responsive rules extended (<= 900 px and <= 640 px): smaller resource pills and buttons, one-column subject picker and quiz choices, compact build rows with smaller icons, wrapping placement bar.

## 7. Technical and persistence

- Logic stays out of UI: `src/core/` pure rules; `src/game/placement.ts` pure geometry rules; `src/game/controller.ts` is the only place that changes state; UI modules only render and send events.
- Save key unchanged: `study-island-3d-v1`. State now also stores `positions` and `topic`. `sanitizeState` validates both, drops bad positions, unknown topics and positions of unbuilt buildings, and fills defaults for old saves. The game saves after every answer, round gem, placement, upgrade and topic choice.
- Errors: no empty catch blocks; storage and raycast problems log a warning; invalid placement, missing funds, locked or maxed buildings always show a reason.

## 8. Verification results

Commands (in `island-game/`):

| Check | Result |
| --- | --- |
| `npm run typecheck` | PASS (exit 0) |
| `npm test` | PASS: 4 files, 40 tests (rules 19, storage 7, placement 7, questions 7) |
| `npm run build` | PASS (exit 0); `dist/index.html` 0.82 kB, CSS 14.49 kB (gzip 3.81 kB), JS 700.53 kB (gzip 183.93 kB, includes Three.js); only the Vite chunk-size warning |
| `node scripts/browser-check.mjs` with headless Chrome (WebGL 2 software renderer, 1440x900) | PASS: **53 of 53 checks**, console **no errors and no warnings**, 19 screenshots |
| Legacy `game.js` | Not changed; `node --check game.js` passes |
| Teacher platform | Not changed |
| Unity C# compile | Not run: Unity/.NET not installed |

Browser check details (real UI clicks and real mouse input unless noted):

- Start: WebGL 2.0 active, no fatal box, new game values level 1 / 45 coins / 6 wood / 2 stone / 0 gems.
- Study button opens the subject picker with 6 categories (mixed, math, science, history, geography, language).
- Choosing Science starts a Science round (tag "Science"). 5 correct answers: summary 5/5, state coins 189, wood 11, stone 4, gems 2, XP 50, level 1; topic saved as `science`.
- Study again: `science` highlighted as last subject. Mixed round with one wrong answer: panel shows "The correct answer is: Mercury" plus the explanation (that question), the correct choice is marked, no coins/wood/XP given and streak becomes 0. After 4 correct answers: level 2, xp 30, gems 4, total correct 9 of 10. Summary lists 1 mistake. HUD shows "Level 2" and "Next: Library at level 3".
- Build button opens the panel with 12 rows. The list includes School, Library, Laboratory and Sunset House; every row has an SVG icon, cost chips and lock state. The windmill row has an enabled `Place` button.
- Place enters placement mode (panel closed, placement bar shown) with a valid preview on the windmill site.
- Preview on the fountain turns red with issue `fixed`. Clicking there: no resources spent, placement stays active.
- Preview on the free spot turns green. Click: windmill built at the clicked spot, coins 337 -> 277 (-60), wood 15 -> 7 (-8), placement ends, construction animation screenshot taken.
- Hover tip on the built windmill: "Windmill · Level 1 · click for info". Click opens the info panel (Windmill, Level 1, cost chips, upgrade button). Upgrade: level 2, coins 277 -> 237 (-40), wood 7 -> 2 (-5), total XP 115 -> 140 (+25); panel updates to "Level 2".
- Castle: tip "Sky Castle · Level 1 · click for info"; click opens the panel; upgrade sets castle to level 2; town bonus stays "+25%" (only the windmill counts).
- Overlap: placing a School next to the windmill shows red preview with issue `building`; the click is rejected and nothing is spent (coins stay 6157, no school in state). Cancel button and `Esc` both leave placement mode without spending.
- Every remaining building can be placed on a free spot (`garden, cottage, school, farm, lumberyard, library, mine, lab, watchtower, academy, observatory` all `ok`). With upgrades: 12 placed buildings, windmill/library/observatory at level 3, castle at level 3, student level 11. HUD shows "All buildings and areas unlocked!" and "Level 11".
- Save/load: page reload restores the full state exactly (coins 23982, level 11, 12 buildings and positions, same totals). The windmill's 3D position after reload equals its saved position.
- Camera: drag changes azimuth 0.520 -> 1.718 while the target moves to 1.893 (smooth lag); wheel zoom changes radius 45.0 -> 40.08; zoom clamps at 19 and 62; double-click on empty sky resets the target to azimuth 0.52 and radius 45.
- Console messages after the full run: `[]`.

Screenshots from the check (in `/tmp` during the run; copies kept in `docs/screenshots/`):
`island-01-start`, `02-subjects`, `03-feedback`, `04-summary`, `05-mistake-review`, `06-build-panel`, `07-placement-preview`, `08-placement-invalid`, `09-construction`, `10-placed`, `11-info-panel`, `12-upgraded`, `13-castle-upgraded`, `13b-overlap-invalid`, `14-full-island`, `15-after-reload`, `16-rotated`, `17-zoomed`, `18-reset-view`.
Kept copies: `docs/screenshots/phase6-subjects.png`, `phase6-build-panel.png`, `phase6-placement-preview.png`, `phase6-info-panel.png`, `phase6-full-island.png`, `phase6-after-reload.png`.

I looked at these screenshots: subject picker, build panel with icons, placement preview (green ghost at the windmill site), invalid preview (red ghost on the fountain), construction frame (windmill growing, toasts), info panel, upgraded castle, full island (school, laboratory, golden observatory, level-3 castle, orchard, crystal grove, balloons, sky islets, birds), after-reload island and the reset view.

## 9. Errors found and fixed during Phase 6

1. TypeScript: unused `trunkMat`, missing `ball` import and a 6-argument `crystal()` call in `zones.ts`; `mat` import missing in `fixed.ts`. Fixed.
2. Placement test ignored the wrong building id (`ignoreId` equals the tested building); test rewritten against a different building. Game rule itself was correct.
3. A new-building purchase without a spot now fails with reason `spot` and spends nothing; tests updated, plus tests for off-island spots and legacy saves.
4. Subject tag text is "Science" (CSS only makes it uppercase); test expectation corrected.
5. Native `dblclick` did not fire after pointer capture in the headless check. The camera now also detects two quick taps in `pointerup`, which makes double-tap reset work everywhere including touch.
6. Browser check called the info-upgrade check too early and compared JSON with key order; script fixed (deep canonical compare).
7. First placement ghost looked too washed out; tunable tint lowered so the building colors stay visible.

## 10. Known limits and remaining tasks

- Checked only in headless Chrome with a software WebGL renderer at 1440x900. Not checked on a real GPU, a phone or other browsers. Responsive CSS was written for small screens but not viewed on a real device.
- Unity C# port still pending (blocked by missing Unity Editor): port `core/` rules and placement checks to C# EditMode tests, then port the scene, models, panels and save.
- No audio. No accounts. No cloud sync. The teacher platform is still a shell (Phase 7) and the backend is not chosen (Phase 8).
- Building rotation is fixed to the suggested angle; a rotate control before placement could be added later.
- Decorations are generated at startup; a freely placed building cannot overlap trees/rocks (blocked), but later decoration tiers (flowers, lanterns) are placed by their own reserved-area rules and may sit close to a custom spot.
