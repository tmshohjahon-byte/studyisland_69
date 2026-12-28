# Study Island Gameplay Rules

This file is the reference for the student game rules in `island-game/`. The numbers come from
`island-game/src/core/balance.ts` and the logic from `island-game/src/core/rules.ts`. Unit tests in
`island-game/tests/unit/` cover these rules. The legacy 2D game (`game.js`) keeps the original numbers.

## 1. Resources

| Resource | Icon | How the student earns it |
| --- | --- | --- |
| Coins | gold coin | Correct answers (with streak and town bonus), level up |
| Wood | log | First-time correct answers |
| Stone | rock | Every second correct answer in a round (first-time answers only) |
| Gems | gem | Good or perfect rounds (first-time answers only), level up |
| XP | lightning | Correct answers and building work |

A new student starts with 45 coins, 6 wood, 2 stone, 0 gems, level 1 and 0 XP.

## 2. Study rounds

- One round has 5 questions (`ROUND_SIZE = 5`).
- The student picks a subject before the round: Mixed, Math, Science, History, Geography or Language.
  The chosen subject is saved.
- **Unseen questions come first.** A question counts as unseen until the student has one correct answer
  for it (`state.learning[questionId].correct === 0` or no entry). Seen questions fill the round only
  when the unseen pool for the subject is smaller than 5.
- Each question shows its subject and difficulty (Easy, Medium, Hard).
- The student answers by click, or with keys 1-4 / A-D. Wrong answers show the correct answer and the
  explanation (`why`). Every answer, right or wrong, shows the explanation.

### Rewards for a correct answer

The base reward is the same as the legacy game:

| Item | Value |
| --- | --- |
| Coins | `round((15 + 5 × min(streak - 1, 3)) × townBonus)` |
| Town bonus | `+5%` per built structure (4 fixed structures from the start = `+20%`, each placeable building at level 1 or more adds `+5%`; the Sky Castle adds no bonus) |
| Wood | 1 |
| Stone | 1 on every 2nd and 4th correct answer of the round (`correctInRound % 2 === 0`) |
| XP | 10 |
| Streak | +1; a wrong answer sets the streak to 0. Best streak is saved. |

### Anti-farm: first-time reward and practice reward

The game remembers every question the student has answered: `learning[questionId] = { correct, wrong }`.

- **First correct answer for a question (new question)**: the full reward above, wood, stone on even
  correct answers, XP 10. The question counts as a *first-time correct* answer for round gems.
- **Question already answered correctly before (practice question)**:
  - coins = `round(full coins × PRACTICE_COIN_FACTOR)` (`PRACTICE_COIN_FACTOR = 0.5`)
  - XP = `round(10 × PRACTICE_XP_FACTOR)` (`PRACTICE_XP_FACTOR = 5`)
  - no wood and no stone
  - the streak still goes up and the answer still counts for `totalAnswered`, `totalCorrect` and
    `learning[questionId].correct`
  - the feedback panel says "Practice question"; the summary shows "New correct answers: X of 5"
- A wrong answer on a question does not make it "seen": if the student has only wrong answers on it, the
  next correct answer still pays the full first-time reward.

Both factors and all other numbers are constants in `island-game/src/core/balance.ts`.

### Round gems

| Round result (first-time correct answers) | Gems |
| --- | --- |
| 5 of 5 first-time correct | 2 (`PERFECT_ROUND_GEMS`) |
| 4 or more first-time correct | 1 (`GOOD_ROUND_GEMS`) |
| 3 or fewer first-time correct | 0 |

Because gems depend on first-time correct answers, repeating mastered questions gives practice rewards
but no round gems. With 11-12 questions per subject, the third Science round already contains repeats
(5 + 5 new, then the rest new + repeats).

## 3. Levels and XP

- XP needed to go from level `L` to `L + 1`: `60 + 35 × (L - 1)` (level 1 → 2 needs 60, 2 → 3 needs 95).
- Correct answer: +10 XP (practice: +5 XP). Building placed or upgraded: +25 XP.
- Level up: +40 coins, +1 gem. XP carries over.

### Unlocks

Building unlocks by student level:

| Level | Unlocks |
| --- | --- |
| 1 | Windmill, Flower Garden, Sunset House, Island Tree, Flower Bed |
| 2 | School, Farm, Workshop, Park Bench |
| 3 | Library, Path Lamp |
| 4 | Gold Mine, Laboratory |
| 5 | Watchtower |
| 6 | Academy |
| 8 | Observatory |

Island areas: Sunny Orchard (2), Crystal Grove (4), Floating Sky Islets (6), Festival Garden (8).

The level card shows the next unlock ("Next: ...").

## 4. Building and upgrade rules

- Placeable buildings: 13 (Windmill, Flower Garden, Sunset House, School, Farm, Lumber Yard, Library,
  Gold Mine, Laboratory, Workshop, Watchtower, Academy, Observatory). The Sky Castle is a fixed
  landmark: it can be upgraded (levels 1-3) but not moved and gives no town bonus.
- Each placeable building has a base cost (level 1) and upgrade costs for level 2 and 3
  (`costForLevel`). Level 3 is the top level (`MAX_BUILDING_LEVEL = 3`).
- A new building needs a free spot. **Resources are spent only on success**: a locked building, a short
  balance or an invalid spot spends nothing.
- **Placement rules** (`spotIssue`):
  - `outside`: too close to the island edge (`outlineRadius`)
  - `fixed`: overlaps a landmark clearance (castle, fountain, old house, deck)
  - `river`: overlaps the river
  - `path`: overlaps the stone path
  - `blocked`: overlaps a tree, rock or bush blocker
  - `building`: too close to another building or a decoration (radius + `PLACEMENT_GAP = 0.05`)
- The ghost preview shows a ring and tint. The bottom bar also states the result in words: "Spot is
  free. Click to place." or "Cannot place here: <reason>. Click another spot or Cancel." So the state
  never depends on color alone.
- Cancel placement with Esc, right-click or the Cancel button. No resources are spent.
- The Workshop is a placeable building like the others (unlock level 2, cost 90 coins, 10 wood,
  6 stone, suggested site south of the fountain at `(0, -9.5)`, radius 1.45).

## 5. Decorations

Four placeable decorations are in the Build panel under "Decorations". They give **no town bonus**, no
XP and no level; they are for how the island looks.

| Decoration | Unlock | Cost | Radius |
| --- | --- | --- | --- |
| Island Tree | 1 | 35 coins, 2 wood | 0.8 |
| Flower Bed | 1 | 30 coins | 0.85 |
| Park Bench | 2 | 45 coins, 4 wood | 0.75 |
| Path Lamp | 3 | 40 coins, 2 wood | 0.65 |

- Decorations use the same placement rules as buildings (edge, landmarks, river, path, blockers,
  other buildings and other decorations).
- The same decoration can be placed many times; each copy sits next to a free spot.
- Every placed copy is saved with its spot. The Build panel shows "1 placed" / "N placed".

## 6. Saving

- The game saves automatically to `localStorage` under the key `study-island-3d-v1`.
- Saved data (version 2):
  - `version: 2`
  - `level`, `xp`, `totalXp`, `coins`, `wood`, `stone`, `gems`
  - `buildings: { [buildingId]: level }`
  - `positions: { [buildingId]: { x, z, rotY } }`
  - `decorations: { [decorId]: [{ x, z, rotY }, ...] }`
  - `topic` (chosen study subject, `'mixed'` default)
  - `learning: { [questionId]: { correct, wrong } }`
  - `tutorialStep` (0-4; 4 = guide finished)
  - `settings: { reducedMotion: boolean }`
  - `totalAnswered`, `totalCorrect`, `streak`, `bestStreak`
- Safe fallback (`sanitizeState`): every field is checked. Unknown buildings and decorations are
  dropped, positions without a built building are dropped, out-of-range spots are dropped, bad numbers
  get safe defaults, a bad topic becomes `'mixed'`, broken JSON gives a warning and a fresh island.
- Older saves (version 1, or saves from before the tutorial existed) load without loss. A save that
  already has progress (level above 1, answers or buildings) does not show the welcome guide again.
- The imported question file is saved **apart** from progress (key `study-island-questions-v1`), so
  resetting progress keeps the question file, and importing questions never changes progress.

## 7. Welcome guide, settings and reset

- On a fresh island a 4-step guide is shown (Welcome, Study, Build, Upgrade/grow). It blocks clicks on
  the HUD behind it. `Next` moves forward; `Skip guide` or Esc closes it. It is remembered
  (`tutorialStep = 4`). Settings → "Show guide" shows it again.
- Settings (gear button under the level card):
  - **Reduced motion**: turns off the slow idle camera sway and shortens UI animations and
    transitions. Saved in `settings.reducedMotion`; the CSS also respects the system
    `prefers-reduced-motion` setting.
  - **Welcome guide**: show the guide again.
  - **Question bank**: shows the active bank (built-in · 57 questions, or imported file · N questions),
    lets the student/teacher import a question JSON file (checked first; readable errors when invalid)
    and return to the built-in bank.
  - **Reset progress**: needs a second confirmation ("Yes, delete everything" / "Keep my island"). It
    deletes the island, resources, buildings, decorations, learning progress and settings, keeps the
    question file, and shows the welcome guide again.
- Esc closes the welcome guide, settings, info panel and Build panel, and cancels placement. Clicking
  the dark overlay outside a closeable panel closes it too. Overlays block clicks, so a click cannot
  pass through to the island or the HUD behind.
- Keys: 1-4 or A-D answer in a round, Enter/Space moves to the next question or finishes the summary.

## 8. Balance simulation (unit test)

`island-game/tests/unit/phase7.test.ts` and `tests/unit/rules.test.ts` check the deterministic reward
numbers: the legacy first-time values, practice halves, gem table, upgrade cost scaling, decor costs,
and that an 11-question subject gives new questions first (5 + 5 new, then 1 new + 4 practice for
Science).
