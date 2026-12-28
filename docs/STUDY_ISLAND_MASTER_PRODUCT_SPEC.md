# Study Island — Master Product Specification

| Item | Value |
| --- | --- |
| Status | Planning draft. Wait for approval before implementation. |
| Date | 2026-12-26 |
| Scope | Student game, teacher platform, shared content, backend plan, operations. |
| Source of truth | This document and [STUDY_ISLAND_FEATURE_MATRIX.md](STUDY_ISLAND_FEATURE_MATRIX.md) |
| Code changes in this task | None. Only these two documentation files are added. |

This plan keeps the working 3D island game and the working question tools. It adds the missing learning, account, teacher, social, and economy systems around them. It does not treat a missing feature as present because a menu item could be designed for it.

## 0. How to read this plan

### 0.1 Evidence used

The audit comes from reading the source code, the tests, and the project reports. It covers:

- `island-game/src/` (Three.js + TypeScript, 41 files including the stylesheet).
- `teacher-platform/src/` (React + TypeScript, 14 files including the stylesheet; planned folders that are still empty hold only `.gitkeep`).
- `shared/questions.json` (57 questions).
- `island-game/tests/unit/` (5 files) and `teacher-platform/tests/unit/` (2 files).
- `docs/PROJECT_STATUS.md`, `docs/ARCHITECTURE.md`, `docs/GAMEPLAY_RULES.md`, `docs/QUESTION_DATA_FORMAT.md`, and `docs/DEVELOPMENT.md`.
- The design reference image attached to the planning request.

No source or test check was rerun for this planning task because no code changed. Test results in this document are the last recorded results in the project reports, not new results. Section 12 defines the checks to run during implementation.

### 0.2 Terms

| Term | Meaning in this document |
| --- | --- |
| Student app | The 3D browser game in `island-game/`. |
| Teacher app | The React web app in `teacher-platform/`. |
| Question bank | A set of questions with choices, correct answers, and explanations. |
| Lesson | A short guided learning unit with content and a knowledge check. |
| Study | Self-directed practice and quiz rounds built from the question bank. |
| Assignment | Work a teacher gives to a class, group, or student. |
| Mastery | A measure of how much of a topic a student has learned correctly. |
| Learning Score | The score used for weekly leagues. It only counts verified learning. |
| Island XP | The existing progress value that raises the student's island level. |
| First-time correct | The first correct answer for a question by a student. |
| Practice answer | A correct answer for a question the student has already answered correctly. |
| Ledger | An add-only list of resource changes. Balances are totals of ledger entries. |
| P0 to P8 | Development phases in Section 11. |

### 0.3 Planning assumptions

The plan assumes these points until the project owner decides otherwise:

1. The primary users are school students and their teachers. The first release is for one school or a small group of schools, not a public global network.
2. Students do not need personal email addresses. Teachers provide class access with a class code and student login cards.
3. Classes have a teacher-chosen timezone. Daily reset uses that timezone.
4. The Three.js/WebGL game stays the main student game. The Unity C# project is not started and gets no work in this plan.
5. English is the first interface language. The content language and the interface language are separate.
6. The game has no trading, gifting, real-money purchases, energy timers, loot boxes, or public chat.
7. The first pilot has fewer than 2,000 students. The design can grow beyond this without a rewrite.
8. A school or teacher decides whether optional social features are on. They are off by default.

### 0.4 Missing information

These facts are not in the project. The plan makes a safe choice where it can and marks the item for decision before the related phase starts.

| Missing fact | Why it matters | Needed before | Planning choice for now |
| --- | --- | --- | --- |
| Student age range and grade bands | Controls privacy, language, social defaults, and consent rules. | P0 | Default to a young-student-safe design: class-only social, no chat, no student email. |
| Country and school privacy policy | Decides consent, retention, export, and deletion duties. This plan is not legal advice. | P0 | Data minimization; school-controlled accounts; privacy review before pilot. |
| School identity provider | Decides teacher sign-in method. | P1 | Teacher SSO through OIDC (Google or Microsoft) with a backup sign-in path. |
| Student account method | Decides how students sign in without email. | P1 | Teacher-issued class code and seat PIN; school SSO later if available. |
| Curriculum, standards, and subject list | Decides course structure, content volume, and reporting. | P2 | Keep the five current subjects, add configurable subjects, and do not claim curriculum alignment. |
| Who writes and reviews lessons | Content quality is the biggest learning risk. | P2 | Teacher authors drafts. A second reviewer publishes shared content. |
| Device fleet and browser targets | Sets performance budgets and test devices. | P0 | Current laptop/Chromebook plus mid-range tablet and phone; Chrome, Safari, Firefox. |
| Pilot size, hosting budget, and support owner | Sets service level, backups, and cost. | P1 | Small pilot on one managed API service and one managed PostgreSQL database. |
| Social policy for leaderboards and friends | Some schools may not allow rankings for young students. | P6 | Teacher enables each feature. Students can opt out of public ranking. |
| Data retention period | Controls deletion jobs and audit data. | P1 | Keep active class data while the class is active; archive after a set school period. Exact period to decide. |
| Audio ownership | Music and sound effects need a clear license. | P8 | Use original or properly licensed assets only. |

---

## 1. Product vision

### 1.1 Mission

**Study Island is an educational 3D island-building game. Students learn real school material, earn resources, grow an island, and see their progress in a world they care about.**

The core loop is:

```text
Learn -> Earn -> Build -> Develop -> Compete -> Progress
```

Education is the reason for the loop. The island is the visible result of learning, not a separate game that can be played without it.

### 1.2 Product promise

For students:

- "I know what to learn next."
- "My work makes my island better."
- "I can see what I have learned and what I still need to practice."
- "I feel safe with other students in my class."

For teachers:

- "I can find, create, and assign the right learning work."
- "I can see who needs help and in which topic."
- "I do not have to manage a second copy of the question bank."
- "I stay in control of class social features and student data."

### 1.3 Design pillars

| Pillar | What it means in the product | What it forbids |
| --- | --- | --- |
| Learning first | Lesson completion, first-time correct answers, and mastery drive progress. | Rewarding clicks, time online, repeated easy questions, or logins. |
| Island as proof of progress | Buildings, zones, upgrades, resources, and badges show what the student learned. | A dashboard with a decorative 3D background that has no link to learning. |
| Calm progress | Short sessions, clear next steps, no losing progress, no wait timers. | Energy systems, login punishment, public shaming, or pressure to study for hours. |
| Safe by default | Social features are class-only, off until enabled, moderated, and free of private chat. | Global search, open friend requests, private messaging, or public ranks of young students by default. |
| One source of truth | One server holds published content, progress, rewards, and assignments. | Two question databases that drift apart, or rewards calculated only by the browser. |
| Useful on school devices | Clear controls, keyboard access, reduced motion, offline-tolerant study. | Heavy live 3D in every HUD icon, or a feature that only works on a high-end GPU. |

### 1.4 What Study Island is not

- It is not a full school management system or grade book. It records learning activity for teachers and exports results. It does not replace the school's official grade system.
- It is not an open social network. Students do not get private messages or public profiles outside their class or school.
- It is not a store with real money. All items cost earned in-game resources only.
- It is not a punishment tool. Public rankings, when enabled, use learning points and allow student opt-out.
- It is not a replacement for the teacher's judgment. The teacher sets assignments, sees results, and decides when to use social features.

### 1.5 Measures of success

The pilot should measure learning and safety, not only time in the game.

| Type | Measure | Target direction |
| --- | --- | --- |
| North star | Weekly active students who complete at least one lesson and at least one practice or quiz with a mastery gain. | Set a baseline in the first 4 weeks, then raise it. |
| Learning | Lesson completion rate; assignment completion rate; average mastery gain per topic. | Up. Teacher review must confirm the work is real. |
| Teacher value | Weekly active teachers; minutes to create and assign a quiz; classes that review progress at least once a week. | Up and fast. |
| Onboarding | New student reaches first correct answer within 5 minutes; first lesson completion within 7 days. | Up. |
| Safety | Student and teacher reports per 100 active users; feature disable rate; average time to review a report. | Low reports, fast review, no unreviewed reports older than 24 hours during school days. |
| Healthy use | Median active learning minutes per day; share of students above 45 minutes per day; opt-out rate. | Keep median at 10 to 20 minutes. Investigate sustained high use. |
| Economy | Share of resources from first-time learning versus bonus systems; gem balance distribution. | Most resources from core learning. No single bonus source dominates. |
| Quality | Crash-free sessions; API error rate; island frame rate. | 99%+ crash-free sessions; API errors under 1%; playable frame rate on supported devices. |

---

## 2. Existing project audit

### 2.1 Current system in one view

| Part | Where | Technology | What it does now | State |
| --- | --- | --- | --- | --- |
| Student 3D game | `island-game/` | Three.js 0.188, TypeScript, Vite | 3D island, camera, Study round, quiz feedback, placement, buildings, upgrades, decorations, zones, guide, settings, local save, question import. | Working local prototype. |
| Shared starter bank | `shared/questions.json` | JSON, format version 1 | 57 questions across 5 subjects. | Working. Read by the game and the teacher app at build time. |
| Teacher platform | `teacher-platform/` | React 19, TypeScript, Vite | Local question dashboard, search/filter, preview, add/edit/delete, validation, JSON import/export. | Working local prototype. |
| Student progress store | Browser `localStorage` | `study-island-3d-v1`, save version 2 | Saves resources, level, learning counts, buildings, positions, decorations, guide step, reduced motion. | Working on one browser. No account or server copy. |
| Teacher degree store | Browser `localStorage` | `study-island-teacher-questions-v1` | Saves the teacher's local question bank. | Working on one browser. No sharing. |
| Unity project | `unity-game/` | C# | Folders and `.gitkeep` files only. | Skeleton only. Unity Editor is not installed. |
| Legacy 2D game | Root `index.html`, `style.css`, `game.js` | HTML, CSS, JS | Older working game with lessons, quests, daily goal, and sample league. | Reference only. Do not change. |

### 2.2 Question bank facts

- 57 questions: Math 12, Science 11, History 11, Geography 11, Language 12.
- Difficulty: Easy 20, Medium 20, Hard 17.
- Every question is multiple choice, has four choices, and has an explanation.
- The question format has `id`, `topic`, `type`, `difficulty`, `text`, `choices`, `answer`, `why`, and optional `source`.
- The same validator rules exist in both apps as separate copies: `island-game/src/core/questionBank.ts` and `teacher-platform/src/core/questions/schema.ts`.
- `short-answer` is reserved in the schema but rejected by validation.
- There are no courses, units, lessons, skills, objectives, media, languages, or version history in the bank.

### 2.3 What already works

The following items are real and working. Keep them.

| Area | Working behavior | Evidence in code |
| --- | --- | --- |
| 3D island | Rolling grass terrain, sand beach, shared waterline, shader ocean with waves, foam, reflections, and horizon blend, rock headlands, river, waterfall, pier, boat, clouds, wildlife, floating islets. | `game/island.ts`, `islandShape.ts`, `clouds.ts`, `zones.ts`, `world.ts` |
| Camera | Full 360-degree orbit, drag with inertia, mouse wheel and pinch zoom, tilt limits, double-click or two-tap reset, portrait fit, idle sway paused during placement, reduced motion support. | `game/camera.ts`, `world.ts` |
| Buildings | 13 placeable buildings with 3 visual levels, 1 fixed Sky Castle with 3 levels, 4 fixed structures, 4 decoration types. Build and upgrade animations. | `game/buildingDefs.ts`, `decorDefs.ts`, `plots.ts`, `models/` |
| Placement | Ghost preview, footprint ring, valid and invalid spots, text reasons, suggested spots, free-spot search, resource spend only on success. | `game/placement.ts`, `placementView.ts`, `controller.ts` |
| Progression | XP curve, levels, town coin bonus, level unlocks, 4 zones unlocked at levels 2, 4, 6, and 8. | `core/rules.ts`, `game/controller.ts`, `zones.ts` |
| Study rounds | Subject picker (Mixed, Math, Science, History, Geography, Language), rounds of 5 questions, unseen questions first, honest choice of unseen when the pool is too small. | `core/questions.ts`, `controller.ts`, `ui/quizPanel.ts` |
| Answer feedback | Right and wrong states, correct answer, explanation, streak, per-round rewards, mistake review. | `core/rules.ts`, `ui/quizPanel.ts` |
| Anti-farm rule 1 | Full reward only for a question's first correct answer. Repeats give half coins and XP, and no wood, stone, or round gems. | `applyCorrectAnswer`, `PRACTICE_*` constants |
| Anti-farm rule 2 | Round gems only from first-time correct answers: 5 of 5 gives 2 gems; 4 or more gives 1 gem. | `roundGemReward` |
| Saving | Version 2 save, sanitization of bad fields, upgrade of old saves, imported questions stored apart from progress, reset with confirmation. | `core/storage.ts`, `core/bankStore.ts` |
| Guide and settings | 4-step welcome guide, replay, reduced motion, show bank source, import validated question file, return to built-in bank, reset progress. | `ui/tutorial.ts`, `ui/settingsPanel.ts`, `controller.ts` |
| Teacher question tools | Dashboard counts, topic and difficulty counts, missing explanation count, search, filters, preview, add/edit/delete, validation, whole-bank import/export, reset starter bank. | `teacher-platform/src/app/`, `core/questions/` |
| Tests | Recorded as passing: 65 game unit tests, 30 teacher unit tests, 103 game browser checks, 37 teacher browser checks, touch check 7 of 7. | `tests/unit/`, `scripts/browser-check.mjs`, `docs/PROJECT_STATUS.md` |

### 2.4 What is partial or only visual

No current 3D screen was found with a dead button or a fake feature. The gaps are simpler: some systems exist only in a basic form.

| Area | What exists | Limit or gap |
| --- | --- | --- |
| "Subjects" | Six picker buttons, five real subjects plus Mixed. | A subject is only the `topic` tag on a question. There are no courses, units, topics inside a subject, or skills. |
| "Difficulty" | Easy, Medium, Hard labels on questions and in the bank. | Difficulty does not change selection, rewards, or mastery. Hard questions pay the same as easy ones. |
| "Learning progress" | Per-question `correct` and `wrong` counts in local save. | No lesson records, attempts, quiz history, mastery score, weekly score, or teacher view. |
| "Build" panel | Works as a catalog for all buildings and four decorations. | No item categories, thumbnails from models, paths, bridges, water items, themes, search, rotation, or moving placed items. |
| "Shop" | Covered by the Build panel. | No shop structure separate from Build and no catalog version or ownership records on a server. |
| Resources | Four readable pills with SVG icons and a small bump on gain. | Not the requested 3D game-style holders. No gain or spend animation, no earned and spent summary. |
| Streak | Current correct-answer streak and best streak. | No visible learning streak summary, no daily or weekly continuity model, no teacher or student setting around it. |
| Settings | Reduced motion, guide replay, bank source and import, reset. | No sound, music, graphics quality, camera sensitivity, language, account, privacy, or accessibility size controls. |
| Teacher platform | Solid question bank tool with three tabs. | No sign-in, classes, roster, lessons, courses, assignments, student progress, results, analytics, moderation, or social settings. |
| Shared bank | One canonical JSON format. | Validation is copied in two code bases, not shared as one package. There is no server or version history. |
| Saving | One browser's local storage. | No account, cloud copy, teacher visibility, or multi-device sync. |
| Legacy features | The legacy 2D game has lessons, quests, a daily goal, and a sample Study League. | None of those systems exist in the current 3D game. They can be used as behavior references, not as proof that the 3D game has them. |

### 2.5 What is missing

These systems do not exist in the current student app or teacher app:

- Student accounts, teacher accounts, classes, rosters, roles, permissions, and sign-in.
- A server, database, API, cloud save, shared content store, and live link from game results to the teacher app.
- Courses, units, lessons, objectives, lesson content, and knowledge checks.
- Assignments, due dates, assignment results, student progress views, and class analytics.
- Mastery, weekly Learning Score, profile, learning history, and next-step guidance.
- Daily tasks, quests, achievements, certificates, and a daily reset.
- Leagues, leaderboards, clubs, friends, island visits, and friendly challenges.
- A full resource economy review, extended shop catalog, path, bridge, water, and theme items.
- Sound, music, graphics quality, camera sensitivity, language, privacy, and account settings.
- Server-side reward checks, rate limits, audit records, moderation, and data retention tools.
- A shared contract package to stop schema and rule copies from drifting.

### 2.6 What needs improvement

Keep the working systems and improve them in place:

1. **HUD layout and resources.** Add 3D-looking resource holders and new navigation without covering the island. Keep Study and Build easy to reach.
2. **Study hub.** Turn the subject picker into a hub that shows assignments, lessons, mastery, and practice. Keep a "Quick practice" path to a 5-question round.
3. **Build catalog.** Split the list into clear categories and add rotate and move controls. Do not replace the existing 3D models or placement checks.
4. **Reward rules.** Keep the anti-farm rule. Move reward calculation to a shared package and make the server the authority online.
5. **Save and sync.** Keep the version 2 local save as an offline cache. Add a one-time migration to the server account.
6. **Schema and tests.** Move duplicated question validation and game rules into shared packages with one test suite. Keep the old format importable.
7. **Teacher questions.** Keep the current editor and bank view. Add lessons, courses, versions, publishing, classes, and assignments around them.
8. **Question volume.** 57 questions are enough for a demo, not for a year of mastery. Expand the reviewed starter library before pilot.

### 2.7 What must be preserved

| Preserve | Reason |
| --- | --- |
| Three.js 3D island, ocean, beach, terrain, models, lighting, camera | This is the product's visual identity and a large working investment. |
| `island-game/src/core/rules.ts` behavior and current balance numbers | Existing saves, tests, and player expectations depend on them. Changes must be explicit and tested. |
| First-time correct rule, practice reward, round gems | This is the current anti-farm base. Extend it; do not replace it with a click reward. |
| Placement checks and "spend only on success" rule | Prevent lost resources and invalid islands. |
| Versioned save and imported-bank separation | Protect existing local players during migration. |
| Question JSON format and imports | Teachers and developers need a backup and transfer path. |
| Existing teacher search, filter, preview, edit, validation, and import/export | They are useful work and remain the base of the content tools. |
| Legacy 2D game files | Historical reference. Do not edit without a separate request. |
| Automated checks | They protect the working game. Extend them; do not delete them to pass a new feature. |

### 2.8 Baseline risks from the audit

- The WebGL game is checked only in headless Chrome with software rendering. Real low-end devices are not measured.
- The game stores all progress in one browser. A cleared browser loses progress; there is no recovery.
- Both apps have copies of the question validator. They agree today; they can drift later.
- The 57-question bank has no content hierarchy. Lessons cannot be built from it without a new model and more content.
- A client-side game cannot keep answer keys secret. Rewards and rankings need server checks and must accept this limit.
- The UI has no router or tab system for many new screens. New screens must not become one crowded overlay.

---

## 3. Complete feature specification

### 3.0 How the systems connect

```text
Teacher app                    Student app                       Server (single source of truth)
-----------                    -----------                       -------------------------------
Author questions  -----------> Question bank  ---------------->  Published question versions
Author lessons    -----------> Lesson reader  ---------------->  Lessons, sections, knowledge checks
Build assignment  -----------> To-do and Study  -------------->  Assignments, attempts, lesson progress
View class data   <----------- Profile / next step  <----------  Mastery, results, analytics

Student actions -> verified attempt or completion -> ledger entry -> resources, XP, quests, mastery
                -> Learning Score (online only) -> weekly leaderboard snapshot
                -> resources -> catalog purchase -> island layout -> saved island
```

Rules that apply to every system below:

1. The server decides rewards, mastery, quest progress, scores, and purchases when the student is online.
2. The student app shows the same rules for fast feedback and offline work. A shared package holds the rules and numbers.
3. A reward is paid once for the same event. Every write carries an idempotency key (a unique ID for that action) so a retry cannot pay twice.
4. No system pays resources for time in the app, login streaks, clicks without correct answers, or repeated mastered questions.
5. No building, level, or main quest requires a social action.

### 3.A Island

The island is the student's permanent home in the game. It shows learning progress through its level, buildings, zones, themes, and decorations.

#### A1. Island progression

- Student level uses the existing Island XP curve: `60 + 35 x (level - 1)` XP for the next level. The existing rewards stay: +10 XP for a first correct answer, +5 for practice, +25 for a build or upgrade.
- New sources are a one-time lesson completion (+25 XP) and a first assignment completion (+10 XP). Section 6 has the full table.
- The target is a maximum island level of 30. After level 30, the student earns an "Island Star" count for each full XP bar. Stars give badges only, not resources or power.
- Existing unlocks at levels 1 to 8 stay. New cosmetics fill some later levels. Table A1 shows the full target.
- XP carries over after a level up. A level up gives the current +40 coins and +1 gem, up to level 30.
- Level, XP, and unlocks are account data. They are not tied to one browser.

**Table A1. Island level unlocks (existing items are marked E, new items N).**

| Level | Unlocks |
| --- | --- |
| 1 | E: Windmill, Flower Garden, Sunset House, Island Tree, Flower Bed, Sky Castle upgrade path |
| 2 | E: School, Farm, Lumber Yard, Workshop, Park Bench, Sunny Orchard. N: Stone Path Tile |
| 3 | E: Library, Path Lamp. N: Stepping Stones |
| 4 | E: Gold Mine, Laboratory, Crystal Grove. N: Wooden Bridge |
| 5 | E: Watchtower. N: Picnic Table |
| 6 | E: Academy, Floating Sky Islets. N: Garden Arch |
| 7 | N: Small Pond Kit |
| 8 | E: Observatory, Festival Garden. N: Waterfall Rock |
| 9 | N: Book Stall |
| 10 | N: Star Lantern |
| 12 | N: Autumn Grove island theme |
| 16 | N: Blossom Cove island theme |
| 20 | N: Twilight Lagoon island theme |
| 30 | Maximum level; Island Stars and a final profile badge |

#### A2. Buildings, decorations, and themes

The catalog has four item types:

| Type | Ownership | Examples | Rules |
| --- | --- | --- | --- |
| Building | One per student per building ID. Three levels. | Existing 13 placeable buildings and the fixed Sky Castle. | New building: pay base cost and place on a free spot. Upgrade: pay the next-level cost; the building stays in place. |
| Decoration | Repeatable copies. | Existing tree, flower bed, bench, lamp; new picnic table, garden arch, book stall, star lantern. | Pay each time. No town bonus and no XP. Can be moved or stored free. |
| Path and bridge | Repeatable path pieces; one bridge per river anchor. | Stone path tile, stepping stones, wooden bridge. | Path tiles snap to a 0.75 m grid on grass. A bridge uses one of two fixed river crossing anchors. |
| Theme and water kit | One active theme; repeatable water kits. | Three island themes, small pond kit, waterfall rock. | A theme changes colors and lights only. It does not move terrain or buildings. Water kits sit in a base mesh; they do not cut the terrain. |

Terrain development in this plan means new zones, path tiles, bridges, water kits, and themes. Free height sculpting is not planned. Sculpting conflicts with the shared shoreline, existing building positions, and the saved layout. It can be considered later after a separate design and save-format review.

#### A3. Construction and upgrades

- Construction is immediate. A successful purchase changes the state in one transaction. The 0.85 s grow animation and dust are visual only. There are no wait timers and no speed-ups.
- Resources are spent only when the server accepts the purchase. A locked item, short balance, invalid spot, or stale layout spends nothing.
- The fixed Sky Castle keeps its three levels and gives no town bonus. Placeable buildings keep +5% town bonus at level 1 or higher. Decorations, paths, themes, and water kits give no town bonus.
- Upgrade costs keep the current rule: level 2 uses 60% of base, level 3 uses 95%, rounded up to 5 for coins, wood, and stone. Gems use the current rule in `costForLevel`.
- An upgrade keeps the building position and facing. The new model swaps with the existing pop animation, sparkles, and level 3 confetti.

#### A4. Placement, rotation, and moving

- Placement keeps the current raycast, ghost model, footprint ring, valid and invalid tint, and word state in the bottom bar. Color is never the only signal.
- Mouse: click a free spot to place. Right-click or Esc cancels.
- Touch: the first tap moves the preview; the green "Place here" button confirms. This prevents an accidental build while the student moves the camera. Existing mouse click behavior stays.
- Rotation: buttons in the placement bar turn the ghost 15 degrees. The `R` key turns it 15 degrees clockwise. Rotation is saved with the spot.
- Moving: a "Move" button in the item info panel enters placement mode for that existing item. Move is free and uses the same validity checks. The item stays at its old spot until the new spot is confirmed. Cancel keeps the old spot.
- Decoration and water kit "Store" removes the item from the island and keeps it in a stored list for free re-placement. Buildings cannot be stored. This prevents accidental loss of large purchases.
- The server checks item ownership, catalog version, island bounds, and layout revision. It does not run the full 3D mesh collision check. The client runs the full check and sends a valid spot. A rejected command returns the latest island state.

#### A5. Zones and visual progress

- Existing zones stay: Sunny Orchard (level 2), Crystal Grove (level 4), Floating Sky Islets (level 6), Festival Garden (level 8).
- A zone is an unlock and a visible place, not a new save screen. New items can be placed in any valid unlocked island spot unless the item says it needs a zone.
- The level card, town bonus, buildings, zone reveals, and themes show progress at a glance. The Profile screen shows a short list of what is built and unlocked.

Themes are unlocked by level in Table A1. The save key stays `study-island-3d-v1` with a version upgrade in P1.

### 3.B Study

Study is the self-directed learning engine. It covers quick practice, topic practice, lesson knowledge checks, and teacher quizzes. All of them use the same question bank and the same attempt records.

#### B1. Study hub

Study opens a hub, not only a subject pop-up. It has three views:

1. **For you.** Due and upcoming assignments, a "Continue" lesson card, one recommended review topic, and the "Quick practice" button.
2. **Subjects.** Configurable subjects with mastery bars, question counts, and topic lists. The current five subjects are Math, Science, History, Geography, and Language. More subjects, such as Physics, Chemistry, Biology, and English, can be added by teachers. They are empty until content is published.
3. **Assigned.** All open teacher assignments with due date, type, and status.

Quick practice keeps the current flow: choose a subject or Mixed, then start a 5-question round. The subject choice is saved. A student can also start practice from one topic or from a lesson.

#### B2. Question selection and difficulty

- The current rule stays: unseen questions come first. Seen questions fill the round only when the unseen pool is too small.
- A question counts as unseen until the student has one correct answer for it. Wrong answers do not mark it as seen.
- Selection avoids questions used in the last 10 answered questions when another eligible question exists.
- Difficulty is a real selection input, not only a label:
  - Learning: mostly Easy and Medium.
  - Practicing: mostly Medium.
  - Mastered: mostly Hard.
  - A teacher assignment can set a fixed difficulty or use the student's level.
- Adaptive selection does not change the base reward for a question. It changes which questions the student sees. Mastery and Learning Score use difficulty weights in Section 6.
- If no eligible question exists for a selected topic, the UI says so in words and offers another topic. It does not start an empty round.

#### B3. Practice rounds, quizzes, and feedback

- Practice round: 5 questions, self-chosen, repeatable. Rewards follow the current first-time and practice rules.
- Teacher quiz: a fixed list of questions chosen by the teacher, with a due date and optional time limit shown before start. It uses the same question view and feedback. A quiz can be attempted again if the teacher allows it.
- Lesson knowledge check: 3 to 5 questions tied to the lesson. It uses the same question view.
- Every answer gets immediate feedback: correct or not, the correct choice, and the explanation. Every answer shows the explanation, right or wrong.
- A correct answer on a question already answered correctly before shows the Practice note: half coins and XP, no wood, stone, or round gems.
- A wrong answer shows no shaming language. The summary lists mistakes with the correct answer and explanation.
- Keyboard: 1 to 4 or A to D answers; Enter or Space moves next; Esc closes a panel. Every choice has a visible focus ring.
- Leaving a round early keeps rewards already paid for answered questions. Unanswered questions pay nothing. A close action asks for confirmation before the round is closed.
- Round end: 5 first-time correct gives 2 gems; 4 or more first-time correct gives 1 gem. The summary shows total correct, first-time correct, practice count, rewards, mastery change, and a "Practice mistakes" action.
- "Practice mistakes" starts a short round from the missed questions. These answers follow practice rules if the question was answered correctly before.

#### B4. Learning streaks

The current in-session answer streak and best streak stay. They control the coin streak bonus up to +15 coins.

Add a visible "learning streak" as a count of days with at least one first correct answer or completed lesson. It is shown on the profile and summary. It gives a small one-time badge at 3, 7, and 14 days. It does not give daily resources, does not punish a missed day, and does not require a login. The count uses the class timezone.

#### B5. Mastery

Mastery is stored per skill. A topic is a group of skills. A subject groups topics. A question has one primary skill and may have extra skill tags.

- Each published question has a mastery weight: Easy = 1, Medium = 2, Hard = 3.
- A student earns the weight of a question only on the first correct answer for that question. A wrong answer earns nothing yet. A later first correct answer earns the full weight.
- `Mastery % = 100 x earned weight / total available weight` for the active published questions in the skill, rounded to the nearest whole number.
- States: **Not started** (no attempts), **Learning** (1% to 49%), **Practicing** (50% to 79%), **Mastered** (80% to 100%). These names also help screen readers and color-blind users.
- Practice answers do not raise mastery. They keep it fresh but do not add points.
- A question shown as "Review suggested" means the student got it wrong on a recent review attempt after first learning it. Review does not erase mastery. The teacher can see the flag.
- A topic score is the weighted total of its skills. A subject score is the weighted total of its topics.
- When a teacher edits a question, the stable question ID keeps its first-correct record. The new version updates the active weight. Mastery is recalculated from stored first-correct records. Editing does not pay a second first-correct reward.
- Offline attempts are provisional until sync. After sync, the server confirms mastery and pays any reward difference. Offline attempts do not add Learning Score.

#### B6. Progress tracking

The server stores study sessions, each answer attempt, lesson progress, quiz results, and mastery changes. The student sees a simple view on Profile and the Study hub. The teacher sees class and student views in Section 8. A single source of data feeds both.

### 3.C Build

Build is the island development system. In the UI it is titled **Build & Shop** and contains both the item catalog and upgrades. There is no second store screen.

#### C1. Catalog categories

| Category | Contents |
| --- | --- |
| Buildings | Existing 13 placeable buildings. The fixed Sky Castle appears in its info panel, not as a placeable row. |
| Decorations | Existing 4 decorations plus approved new decoration items. |
| Paths and bridges | Stone path tiles, stepping stones, wooden bridge. |
| Water features | Small pond kit, waterfall rock. |
| Landscaping | Island themes. One theme is active at a time. |

Each row shows a rendered item image, name, level pips, cost chips, and one action: Place, Upgrade, Info, or a level lock. Rows are grouped by category. A filter toggles "Show locked items" on or off; default is on so students can see what to aim for.

#### C2. Requirements and states

An item has these states:

1. **Level locked:** the required student level is not reached. The row says the level needed.
2. **Short of resources:** the cost chips for missing resources are marked in words and style. The button is disabled with a reason.
3. **Ready to place:** unlocked, affordable, and not owned (or repeatable).
4. **Placed:** a unique building is at level 1 or higher. The action is Upgrade, plus Info and Move.
5. **Top level:** building is at level 3. It shows a complete state.

Other rules:

- Standard items unlock by level only, as in Table A1. Special decoration variants may unlock by a one-time achievement or quest blueprint. No main building, path, or water feature needs a social action.
- A student can own one copy of each building ID. Repeatable items can be placed until a valid spot cannot be found. The UI says when no free spot is left.
- Every placement uses the existing blocker checks: island edge, fixed landmarks, river, path, trees and rocks, and other buildings and decorations.
- After purchase the placement animation plays, the HUD resource holders animate the spend, and the panel updates. If the server rejects the purchase, the old state returns and the reason is shown.

#### C3. Previews and catalog data

The server sends a versioned catalog: item ID, category, cost, unlock level, footprint radius, model key, and placement type. The student app renders the model from its existing code. Catalog changes need a new version so saved layouts can be checked.

For the build list and Profile, use offline rendered thumbnails of the real Three.js models (for example 160 px transparent WebP at 2x). Do not run a second live 3D scene for every row. If a model thumbnail is missing, show the current SVG icon as fallback.

#### C4. Shop rules

- Only earned in-game resources are accepted: coins, wood, stone, and gems. No card, bank, or app-store payment exists.
- Ownership is permanent for the account. No trading, sending, selling to other students, or gifting.
- Prices and unlock levels come from one catalog file on the server. The shared rules package calculates the cost. The UI never sends a price.
- Cosmetic themes and badges never change rewards, mastery, or leaderboard position.

### 3.D Resources

There are four spendable resources and one progress value, XP. Keep this small set. Do not add a second soft currency, energy, tickets, or loot boxes.

#### D1. What each resource is for

| Resource | Main sources | Main uses |
| --- | --- | --- |
| Coins | Correct answers, lesson and assignment bonuses, quests. | Most buildings, decorations, paths, water kits, themes need coins. |
| Wood | First-time correct answers (1 each), some quests and bonuses. | Buildings, some decorations, bridge, wood-themed items. |
| Stone | Every second first-time correct answer in a round, some quests and bonuses. | Buildings, some decorations, bridge, water kits. |
| Gems | Good and perfect first-time rounds, level up, some quests. | Higher building upgrades, special cosmetics and themes. |
| XP | Correct answers, builds and upgrades, lessons, assignments. | Island level and unlocks only. XP is not spent. |

#### D2. 3D game-style resource indicators

Replace the small oval pills with a **resource shelf**. Use four separate holders so each value is fast to read:

| Resource | Visual concept | Holder color |
| --- | --- | --- |
| Coins | A small golden open chest or tray with stacked gold coins and a raised coin. | Warm gold and deep brown. |
| Wood | Three stacked cut logs with visible rings and a small leaf. | Warm brown and amber. |
| Stone | A small cairn of three gray stones with a light highlight. | Slate gray and blue-gray. |
| Gems | A cluster of three glowing cyan and violet crystals. | Dark teal with cyan glow. |

The holder art is made offline as transparent rendered images of real 3D models. This gives a 3D game look without four extra live WebGL scenes in the HUD. Use 128 px and 2x assets; display about 52 to 64 px on desktop and 34 to 40 px on phones. Every holder has an icon, a short label for screen readers, and a large number. Numbers use tabular figures so they do not jump.

Layout:

- Desktop: top-right stacked vertical shelf, or a 2 x 2 grid if the viewport is low. It must not overlap the level card or sit over the main island buildings in the default view.
- Phone: one compact strip across the top, under the level card row. Values shorten only above 9,999 (for example `12.4k`), with the full number in the accessible label.

Animations:

- Gain: the matching icon flies from the reward chip to its holder, the number counts up in about 350 ms, and the holder bounces once.
- Spend: the holder shakes once, shows a short red edge, and the number counts down. A build purchase also shows the result on the island.
- Insufficient funds: a small nudge and the text "Need 12 more wood", not only a color change.
- Level up: XP bar fills, the level badge flips, and the castle celebrates.
- Reduced motion: no flying icons or counting; values change at once with a small fade.

#### D3. Limits and anti-exploit rules

- No energy, no resource cap that stops learning, no decay, and no conversion between resources.
- A wallet stores whole numbers from 0 to 999,999 per resource as a technical safety limit. Real play will not reach it.
- No trade, no gift, and no sending resources to friends or clubs. This removes the main use for alt accounts and scams.
- The server ledger is the only source of truth online. A client cannot send a reward amount. It sends an action such as "answered question X in session Y"; the server calculates and records the result.
- The ledger and duplicate protection are described in Section 9. Rewards have a unique source key, for example `first_correct:student:question`, so a retry cannot pay twice.
- First-time rewards are tied to the stable question ID, not the question version. Editing a question does not make it new again.
- A teacher can see reward totals and the last ledger entries for a student. This helps explain a support question.

### 3.E Friends

Friends are an optional class-scoped feature. The teacher enables it for a class. The default is off.

#### E1. Features

1. **Find classmates.** A student sees only classmates from an enabled class. There is no open search across the school or internet. The student can filter the class list by display name.
2. **Friend requests.** Send a request. The other student can accept or decline. Pending requests can be cancelled. A duplicate request is ignored.
3. **Friend list.** Shows accepted friends with display name, avatar, island level, and a short mastery summary if the friend allows it.
4. **Profiles.** A friend profile shows level, selected badges, island level, public mastery summary, and island preview. It never shows wrong answers, quiz history, class roster name, teacher notes, or private settings.
5. **Visit an island.** Open a read-only copy of the friend's saved island in the existing 3D scene. Orbit, zoom, and inspect labels only. No placement, Study, Build, buying, or resource changes. A banner says "Visiting [name]" and a Back button returns to the student's island.
6. **Friendly challenge.** A student can invite one accepted friend to the same published practice set or quiz from the teacher-approved list. Both play on their own. The result compares first-attempt accuracy and completion, not who was faster. There is no wager, no resource loss, and no public loser board. A challenge expires after 48 hours.
7. **Friendly leaderboard.** An opt-in view of the weekly Learning Score among accepted friends. A student who hides their score is left out.

#### E2. Safety rules

- No private messaging, no free-text comments, and no image uploads in friends. Use fixed positive actions only, such as "Cheer" or "Nice island" choice labels. No custom text.
- Teacher sees request and report counts for the class. The teacher can turn friends off for the class or for a student.
- A student can block a classmate. Blocking ends the friendship and removes both sides from visits, challenges, and friend rankings. The blocked student is not told by the system.
- Every report goes to the teacher moderation queue with a time stamp. No automatic public punishment.
- Avatar and display-name choices come from a school-approved list. A teacher can reset an unsuitable display name.
- Friendship ends when a student leaves the class or the class is archived. The student can withdraw consent for the feature in Settings, and the feature is then hidden for that student.

### 3.F Clubs

Clubs are class- or school-scoped learning teams. They help students learn together through a shared mission, not through chat.

#### F1. Rules

- A school or teacher enables clubs. A teacher can create a club, or a student can request one with a name and emblem. The teacher approves names and emblems before students see them.
- Club membership is 3 to 30 students from allowed classes. The teacher is the club owner and moderator. A student leader can be assigned by the teacher to manage the emblem and start the weekly mission. Other students are members.
- Only one class or school may contain a club with the same name. A club never appears to students outside the school or approved class group.
- A student can be in up to two clubs. Leaving a club does not remove earned badges. A teacher can dissolve a club or transfer the leader role.

#### F2. Identity and communication

- Identity: club name, one of a fixed set of emblems, a color, and an optional short motto chosen from teacher-approved text or entered with approval. No upload of images.
- No chat, no comments, no direct messages, and no voice. The club page shows system messages only: mission updates, member joins, and mission complete.
- The teacher can edit or remove a club name or emblem at any time and can see reports.

#### F3. Weekly mission and contribution

- One weekly mission per club, reset on Monday at 00:00 in the class timezone. Examples: earn 600 verified learning points together; complete 20 lessons; complete 5 assignments; improve three weak topics.
- Each member can add up to 60 points per week to the club mission, using the same verified first-time learning events as the Learning Score. This means one student cannot carry the whole club and inactive members do not block a fair share.
- Club mission progress uses points from verified online work only. Offline work counts for the student, not for the club score.
- A club with fewer than 3 active members in a week is not ranked. A member is active with at least 10 verified points in that week.

#### F4. Club leaderboard and rewards

- Club leaderboard: sum of each active member's weekly Learning Score, capped at 60 points per member. Only clubs inside the same school or teacher-approved group appear together. The board resets each week.
- Rewards on mission complete: one cosmetic club emblem tier, a club banner for the island, and a profile badge for members who contributed at least 10 points. No resources are paid from club funds. This keeps club creation from becoming a way to farm coins or gems.
- The club page shows each member's contribution as a number and progress bar. The teacher can see who joined and who contributed.

#### F5. Why clubs stay focused on learning

- One mission a week, no feed, and no chat limit the reasons to open the game.
- Mission progress can only come from learning. There are no club points for clicks, invitations, or time online.
- The teacher controls approval and the student leader has no private communication tools.

What is the club for? It gives students a small team, a shared weekly goal, and a visible group result that supports the teacher's class plan.

### 3.G Daily tasks

Daily tasks give a student a short, clear plan for the day. They are not a second job and not a reason to stay online.

#### G1. Generation

Each active student gets 3 daily tasks for the class day. A deterministic generator runs on the server at 00:00 in the class timezone. Rules:

1. **Teacher work first.** If an assignment is due today or tomorrow, one task points to it.
2. **Weak topic next.** Pick a topic that is started but not mastered, or a review-suggested skill. Use only published questions with enough unseen items.
3. **A lesson or quiz next.** Pick one unfinished lesson from the student's course, or a short teacher-approved quiz.
4. **No dead-end tasks.** If a topic has too few unseen questions, choose another eligible topic or a general task. Never generate a task the student cannot complete with the available content.
5. **No random rewards.** The template is fixed. Randomness only breaks ties between eligible topics.

#### G2. Task templates and rewards

Table G1 is the planned daily set. All rewards are on top of the normal per-answer rewards. The anti-farm rule still applies to those answers.

| Slot | Template | Completion rule | Reward |
| --- | --- | --- | --- |
| Warm-up | "Warm up with 5 new questions" | 5 first-time correct answers in the suggested topic or Mixed. | 30 coins |
| Focus | "Finish one lesson or assigned quiz" | A lesson first completion or a teacher quiz submitted with at least 80% first-time correct. | 35 coins + 1 wood |
| Stretch | "Get 4 of 5 Medium or Hard questions right" | 4 correct answers on unseen Medium or Hard questions in one practice or quiz set. | 40 coins + 1 stone |
| All three | "Complete all three tasks" | All 3 tasks complete on the same class day. | 1 gem |

A day gives at most 105 coins, 1 wood, 1 stone, and 1 gem in bonus rewards. That is less than a strong perfect round in the current game. It adds a small reason to start and guides the student to useful work.

#### G3. Progress, claims, and reset

- Progress updates from server events only. Repeated practice answers do not move a task. A teacher or student cannot mark a task complete by hand.
- A finished task shows a green Claim button and a badge on the Missions icon.
- Daily task progress resets at the next class-day boundary. A completed task that is not claimed stays claimable for 7 days. This avoids lost work when a student finishes at night and does not open the menu again.
- The all-three bonus is earned only when all three tasks finish on the same class day. Its claim has the same 7-day grace period.
- On a new day, the old list moves to a small "Earlier this week" list. There is no punishment for a missed day and no paid streak repair.

#### G4. Weekly missions

Weekly missions live in the Quests screen, not in the 3-task daily list. They reset on Monday at 00:00 in the class timezone. There are 3 active weekly missions for a student; the teacher can choose class-wide weekly missions. Examples: complete 2 assignments, earn 150 Learning Score, finish 3 lessons from the current unit.

#### G5. Anti-farming

- Only first-time correct answers count toward Warm-up and Stretch. Practice answers do not advance tasks.
- A first-time correct answer counts once for a task. Retrying the same question in another round does nothing for the task.
- A teacher quiz counts only when it is assigned to the student and submitted once. Retaking it for the same task does not add progress.
- Daily rewards are constrained by the three-task cap and the 7-day claim window. Duplicate claim calls return the first result.
- The server records the time zone and `task_day` used for each task. Changing a device clock cannot create extra days or claims.

### 3.H Quests

Quests are guided goals. Unlike daily tasks, they do not all reset every day. Each quest shows a description, requirement, progress bar, completion condition, reward, and Claim button.

#### H1. Quest types

| Type | Reset | Purpose | Example quests |
| --- | --- | --- | --- |
| Beginner | One time | Teach the loop and the new screens. | Answer 1 question correctly; finish 1 lesson; place 1 building; place 1 decoration; reach level 2. |
| Educational | One time | Build steady study habits. | Earn 80% mastery in 1 topic; finish 3 lessons in a unit; complete 5 first-time practice rounds with 4 or more correct. |
| Construction | One time | Connect learning to island growth. | Have 5 buildings; upgrade 3 buildings to level 2; reach island level 6; activate a new zone. |
| Weekly | Weekly | Support the current class plan. | Complete 2 assignments; earn 150 verified Learning Score; finish 3 lessons; review 10 questions from weak skills. |
| Exploration | One time | Introduce features at the right time. | Try a subject you have not practiced this week; visit a friend island (only after P7 and only if allowed); join one club mission (only if clubs are enabled); complete a club goal. |

No main quest requires a friend, club, or visit. Social quests are optional and never block a building or level.

#### H2. Quest lifecycle

1. A quest definition has a stable code, type, requirement rule, reward, start date, and optional end date.
2. The server updates progress from the same events that update learning: first correct answer, lesson completion, quiz result, purchase, level, visit, or club mission.
3. When progress reaches the target, the quest becomes complete. A one-time badge appears on the Missions icon.
4. The student presses Claim. One transaction writes the reward to the ledger and marks the quest claimed. A retry returns the same result.
5. One-time quests do not expire. A weekly quest stops accepting progress at week end, but a completed weekly quest stays claimable for 7 days.
6. A teacher can add a class quest from a template, but cannot create a custom reward amount. This keeps reward values in one balance file.

#### H3. Beginner chain

Table H1 gives the planned starting chain. It rewards the first useful actions, not time spent.

| Order | Quest | Requirement | Reward |
| --- | --- | --- | --- |
| 1 | First Steps | 1 correct answer on any new question. | 25 coins |
| 2 | Learn Something New | Complete 1 lesson and pass its knowledge check. | 30 coins + 2 wood |
| 3 | Build Your First Building | Place 1 placeable building. | 35 coins + 2 wood |
| 4 | Make It Yours | Place 1 decoration. | 30 coins + 1 stone |
| 5 | Rising Island | Reach island level 2. | 40 coins + 1 gem |

The chain uses a simple order but does not lock the Study or Build buttons. A student can play in any order; earlier quests still complete later.

#### H4. Claim and failure states

The claim call is safe to retry. If the reward cannot be saved, the UI says "Reward not claimed yet. Try again." and leaves the Claim button. If the network is offline, the button says "Connect to claim". The progress itself is never lost.

### 3.I Leagues and leaderboards

Leagues show weekly learning effort. They must reward real learning, not repeated easy questions or time online.

#### I1. Learning Score (new value)

Learning Score is separate from Island XP. It exists only for weekly leagues and club missions. It is never spent and never affects building costs.

**Table I1. Learning Score events (online and verified only).**

| Event | Points | Limit |
| --- | --- | --- |
| First-time correct answer, Easy | 2 | Once per question |
| First-time correct answer, Medium | 4 | Once per question |
| First-time correct answer, Hard | 6 | Once per question |
| Practice answer, any difficulty | 0 | Does not count |
| First lesson completion and knowledge check pass | 10 | Once per lesson |
| First completion of a teacher assignment | 5 | Once per assignment |
| Building, upgrade, decoration, or theme | 0 | Does not count |
| Offline attempt | 0 | Counts for island and mastery only after sync |
| Daily task and quest claims | 0 | Tasks require learning that already scored; no double count |

- Daily cap: 60 points per student per class day.
- Weekly cap: 240 points per student per week.
- If an event crosses the daily cap, later events still pay island rewards and mastery. Only Learning Score stops for that day.
- The formula uses first correct answers and stable question IDs. A teacher edit does not allow the same question to score again. A newly published question can score once.
- A teacher can see how a score was built from the list of scored events.

#### I2. League structure

- Four tiers: Bronze Bay, Silver Shore, Gold Grove, Diamond Summit.
- A league group is one class cohort, or a division inside a large class. There is no global league in the first release.
- Groups need at least 10 students with at least 20 Learning Score in the week. Smaller groups show a class board without promotion or demotion.
- Week runs from Monday 00:00 to Sunday 24:00 in the class timezone. Standings freeze when the week closes.
- **Promotion:** top 20% of a qualified group, up to 5 students, move up one tier. Ties use higher mastery gain in the week, then the earlier time the score was reached.
- **Demotion:** after the first 4 weeks of a league, the bottom 20%, up to 5 students, move down one tier, but only students with less than 20 points. A student cannot drop below Bronze Bay. A student with no activity is shown as "not ranked" and is not demoted for missing a week.
- A student who joins the class midweek takes part in the next full week. No missed points are backfilled.
- School holidays or a teacher pause stop the week and do not cause demotion.

#### I3. Leaderboard scopes

| Scope | Who sees it | Minimum group | Notes |
| --- | --- | --- | --- |
| Class | Class students and teacher | No minimum for a view; official ranks need 10 active students. | Default off until the teacher turns it on. |
| Subject | Class students and teacher | 5 students with 10+ points in that subject | Ranks use Learning Score from that subject only. |
| Friends | The student and accepted friends | No minimum | Opt-in only. A hidden score is left out. |
| Club | Club members and teacher | 3 active members | Sum of member weekly scores, capped at 60 per member. |

#### I4. Fairness and privacy

- A student can choose "Hide me from class and subject boards" in Settings. The student still sees their own score and progress, and can still earn tier rewards if the teacher allows private tiers. The student does not appear in public rows.
- Display uses the chosen display name and avatar. The class roster name is never shown on a peer board.
- A board shows the student's own row pinned at the bottom when it is outside the visible list.
- The teacher can disable class, subject, and league boards for the class. Friends and clubs are separate switches and default off.
- There are no real-time score pop-ups for other students and no chat on the board.
- A league result gives a profile trophy or badge for the tier reached. It does not give coins, gems, or exclusive buildings. This keeps competition from changing the game economy.

### 3.J Lessons

Lessons give students the teaching part that the question bank cannot give alone. Study alone tests and explains answers. A student who meets a new topic needs a short explanation before practice.

#### J1. Content hierarchy

```text
Subject (Math, Science, History, Geography, Language, and later others)
  Course (for example "Grade 6 Math" or "Fractions")
    Unit (a group of lessons, for example "Fractions")
      Topic and skills ("Add fractions", "Compare fractions")
        Lesson (one short guided session)
          Sections: text, image or diagram, example, short activity
          Knowledge check: 3 to 5 linked questions
```

- A subject is a top-level label. A course can be for a class, grade band, or school. Teachers can set a course order for a class.
- A lesson has a title, subject, unit, one or more skill IDs, learning objectives, estimated minutes, sections, and a knowledge check. Objectives say what the student should be able to do, not only what they read.
- A lesson links to questions by stable question ID. The same question can appear in several lessons, a quiz, and practice. First-correct rewards count once across all uses.
- A lesson does not have its own question bank. It uses the same published question versions.

#### J2. Relationship between Lessons and Study

| System | Main purpose | Student action | Reward |
| --- | --- | --- | --- |
| Lesson | Teach a short idea with an example and a check. | Read, try, answer 3 to 5 linked questions, finish. | Normal rewards for answers; one-time lesson completion bonus. |
| Study | Practice and self-test at any time. | Pick a subject or topic and answer a 5-question round. | Normal answer and round rewards. |
| Teacher quiz | Assess a fixed set of questions. | Complete a quiz assigned by the teacher. | Normal answer rewards; assignment completion bonus once. |

A lesson ends with a "Practice this lesson" button that opens extra questions for the same skills. The Study hub shows "Continue lesson" beside quick practice. This joins the two systems without two separate question libraries or two separate reward systems.

#### J3. Lesson completion

- A student marks the required sections as read by moving through them. Optional examples do not block completion.
- The knowledge check must be submitted and at least 80% of the linked questions answered correctly to count as passed. If the lesson has 4 questions, 4 correct is needed; for 3 questions, 3 correct. The teacher can set the pass mark between 60% and 100%.
- A failed first check can be tried again after the explanations. The best score is kept. The first completion bonus is paid only once, on the first pass.
- A record stores the lesson version, start time, completion time, check score, attempt count, and completion source (online, teacher assignment, or offline sync).
- A teacher can see completion rate for a lesson and for each student in the class.
- The first completion bonus: +25 XP, +20 coins, +1 wood. No gem. The lesson's questions also pay normal first-time answer rewards. Replays give no lesson bonus.

#### J4. Authoring and publication

- Teachers write lessons in a structured editor: title, objectives, sections, text, image, example, and knowledge-check questions. The editor uses safe text fields, not raw HTML.
- Images are uploaded to the school media area or selected from an approved library. Each image needs alt text or a "decorative" mark before publish.
- Drafts are private to the author and teachers with edit rights on the same course. A reviewer can publish shared content. A class teacher can publish for their own class after validation.
- Editing a published lesson creates a new version. Assignments keep the version they started with. Students who already completed the old version keep their record. New students see the new version.
- Validation blocks publish if a lesson has no objective, no section, no knowledge check, an unanswered question, or an image without alt text.

#### J5. Subject expansion

- The current five topics stay and are mapped to subjects with the same IDs. All 57 starter questions then belong to a "General" skill in each subject until teachers organize them.
- Physics, Chemistry, Biology, and English can be added as subjects. Science can host combined courses or be split into separate courses. No content is invented by the system.
- A lesson can be in one subject and link to skills in another only if the teacher has access to both. This is rare and is shown clearly.
- Interface language and content language are separate. A lesson has a language code. A student sees content in the class language where available.

### 3.K Progress and profile

The Profile screen answers three student questions: What have I learned? What should I do next? How is my island doing?

#### K1. Profile contents

| Section | Contents | Privacy |
| --- | --- | --- |
| Header | Avatar, display name, class name, island level, XP bar, weekly Learning Score (if enabled), selected badges. | Class peers see display name and public summary only if the teacher allows. |
| Learning overview | Subject mastery bars, topics that need review, current learning streak, first-time correct count. | Only the student and teacher see full detail. |
| Next step | One main action with a short reason, and up to two secondary actions. | Own view only. |
| Lessons and results | Completed lessons, in-progress lesson, recent quiz and practice summaries, "Practice mistakes" links. | Own view and teacher. Peers never see wrong answers or quiz history. |
| Achievements | Earned badges and locked badges with progress text. | Earned badges may be shown to peers if the student keeps them public. |
| Island summary | Building count, highest building levels, zones unlocked, active theme, small island thumbnail. | Friends and classmates can see the island preview only if social features and privacy allow. |
| Resource summary | Current balances and a simple "earned this week / spent this week" total for each resource. | Own view and teacher summary. |

No global ranking, real name, email address, or birth date appears on a public profile.

#### K2. Next-step rule

The next-step card uses a clear rule order and is explainable in one sentence:

1. An assignment due within 48 hours that is not finished: "Start [assignment]. It is due [day]."
2. An assignment already started: "Continue [assignment]. You finished [X] of [Y]."
3. An unfinished lesson in the current class course: "Continue [lesson] to finish [unit]."
4. A skill marked Review suggested: "Review [skill]. You missed [N] recent questions."
5. The lowest-mastery started topic below 80%: "Practice [topic] to raise mastery from [X]% to 80%."
6. No learning history: "Start with a short lesson or a 5-question practice round."

There is no hidden AI or random recommendation. The card shows its reason. A student can dismiss a recommendation for 24 hours; it comes back if it is still the best next step.

#### K3. Teacher view

A teacher sees a student detail screen from the class roster: profile summary, subject and skill mastery, lesson completions, quiz history with attempt details, assignment status, and recent reward ledger entries. Teacher notes are private to teachers of that class. Teachers cannot see other classes outside their school membership.

### 3.L Rewards and achievements

Rewards should recognize learning and care. They should not push students to stay online or compare themselves in harmful ways.

#### L1. Reward layers

| Layer | What it is | Repeats? | Reward |
| --- | --- | --- | --- |
| Learning rewards | First correct answers, practice attempts, lesson completion, assignment completion. | Practice repeats at reduced value; first-time bonuses once. | Coins, wood, stone, gems, XP. |
| Mission rewards | Daily tasks, quests, weekly missions. | Per day or week, capped. | Small resource bonuses. |
| Recognition | Streak badges, achievement badges, league tier trophy, certificates. | One-time or weekly cosmetic. | Badges, profile symbols, no gameplay power. |
| Milestone rewards | Level milestones, first completion of a major chain. | One-time. | Fixed decorations, themes, or profile frames. |

#### L2. Achievement badges

All badges are cosmetic. A badge never increases coins, mastery weight, or leaderboard score.

| Badge | Trigger | Notes |
| --- | --- | --- |
| First Steps | First correct answer on a new question. | Starter badge. |
| Lesson Explorer | Complete 5 lessons. | One time. |
| Quiz Whiz | Score 80% or more on 5 teacher quizzes. | Must be first attempts? No: each quiz counts once, best result. |
| Streak Star | Reach a 10-answer correct streak in one session. | One time; not a login-streak badge. |
| Island Builder | Place 5 placeable buildings. | One time. |
| Master Builder | Own 10 buildings at level 2 or higher. | One time. |
| Topic Master | Earn 80% mastery in any topic. | One badge per subject, capped at one general badge in the first release. |
| Trailblazer | Unlock all 4 zones. | One time. |
| Club Contributor | Add at least 10 points to a completed club mission. | Requires clubs; never blocks other badges. |
| Weekly Learner | Finish all daily tasks on 5 school days. | Counted in a rolling school week; no weekend requirement. |

Avoid badges for total time played, long daily logins, spending money, or being first to answer in class.

#### L3. Milestones and unlockable items

- Level milestones at 2, 5, 10, 20, and 30 grant a fixed cosmetic: a profile frame, a decoration variant, or an island flag. They do not pay gems or resources beyond the normal level-up reward.
- Special decoration variants can be unlocked by achievement and then bought with earned resources, or granted directly as a one-time milestone. The catalog marks them "Unlocked by badge" after the badge is earned. This does not replace normal level unlocks.
- The Sky Castle level 3 and the final zone place remain the main visible milestones.

#### L4. Certificates

- A certificate is a teacher-issued school record, not an automatic reward.
- A teacher opens a student or class, chooses a course and term, selects the skills and lessons completed, and presses "Issue certificate". The server creates a PDF with display name, class, teacher name, term, completed learning summary, issue date, and a verification code.
- The teacher downloads or prints it. A student or guardian can download the same PDF from Profile if the teacher releases it to the student.
- Certificates contain no quiz answers, rankings, or behavior notes. The teacher can revoke a certificate; the verification link then shows "revoked".
- No certificate is granted by points alone, so students cannot earn one by grinding.

### 3.M Shop

The shop is the catalog inside **Build & Shop**. It uses one list of item definitions on the server. A separate storefront page would show the same items twice and is not planned.

#### M1. Catalog rules

- Categories: Buildings, Decorations, Paths and bridges, Water features, and Landscaping (themes).
- Every item has an ID, name, description, category, unlock level, cost, footprint radius, placement rule, and model key. Building items also have three level notes and upgrade costs.
- **Unlock condition:** standard items use the student level in Table A1. Special decoration variants may require a badge as well as the level.
- **Purchase:** the server checks unlock, balance, ownership, and catalog version, then writes the spend and item in one transaction. The client sends only item ID and spot.
- **Ownership:** permanent. Unique buildings cannot be bought twice. Repeatable items create a new placed copy. Stored decorations are not charged again when re-placed.
- **Placement:** same validation as Section 3.A4. Purchases fail with words for lock, cost, no spot, or server conflict.
- **No real money:** there is no payment provider, no premium currency, and no advertising in the student app.

#### M2. Existing catalog to preserve

Table M1 records the current building catalog. These values stay in P1. Balance tests in P5 may propose changes, but no value changes without an explicit decision and a migration note.

| Building | Unlock | Base cost (coins / wood / stone / gems) |
| --- | --- | --- |
| Windmill | 1 | 60 / 8 / 0 / 0 |
| Flower Garden | 1 | 70 / 6 / 6 / 0 |
| Sunset House | 1 | 85 / 12 / 4 / 0 |
| School | 2 | 80 / 8 / 4 / 0 |
| Farm | 2 | 90 / 8 / 6 / 0 |
| Lumber Yard | 2 | 100 / 8 / 6 / 0 |
| Workshop | 2 | 90 / 10 / 6 / 0 |
| Library | 3 | 120 / 10 / 10 / 1 |
| Gold Mine | 4 | 130 / 14 / 8 / 0 |
| Laboratory | 4 | 140 / 12 / 12 / 1 |
| Watchtower | 5 | 150 / 12 / 14 / 1 |
| Academy | 6 | 160 / 12 / 14 / 1 |
| Observatory | 8 | 180 / 14 / 16 / 2 |
| Sky Castle (fixed) | 1 | 200 / 30 / 30 / 3 |

Current decorations stay: Island Tree (level 1, 35 coins + 2 wood), Flower Bed (level 1, 30 coins), Park Bench (level 2, 45 coins + 4 wood), Path Lamp (level 3, 40 coins + 2 wood). They give no town bonus and no XP.

#### M3. New item proposals

These are starting values for P5 testing, not promised final balance. They use the current four resources only.

| Category | Item | Unlock | Cost | Rule |
| --- | --- | --- | --- | --- |
| Paths | Stone Path Tile | Level 2 | 8 coins | Repeatable; snap to a 0.75 m grass grid; does not block a building footprint. |
| Decorations | Stepping Stones | Level 3 | 15 coins | Repeatable; small ground decoration. |
| Bridges | Wooden Bridge | Level 4 | 80 coins + 6 wood + 2 stone | One per fixed river crossing; connects both banks; max 2. |
| Decorations | Picnic Table | Level 5 | 55 coins + 5 wood | Repeatable; radius 0.9. |
| Decorations | Garden Arch | Level 6 | 70 coins + 6 wood | Repeatable; radius 1.0. |
| Water | Small Pond Kit | Level 7 | 140 coins + 8 stone + 1 gem | Repeatable; sits in a pre-made basin mesh; radius 1.2; needs a flat valid spot. |
| Water | Waterfall Rock | Level 8 | 160 coins + 10 stone + 1 gem | Repeatable; animated rock feature; radius 1.3. |
| Decorations | Book Stall | Level 9 | 90 coins + 8 wood + 2 stone | Repeatable; radius 0.9. |
| Decorations | Star Lantern | Level 10 | 60 coins + 1 gem | Repeatable; glowing night light; radius 0.6. |
| Theme | Autumn Grove | Level 12 | 2 gems | One active theme at a time; colors and lights only. |
| Theme | Blossom Cove | Level 16 | 3 gems | One active theme at a time; colors and lights only. |
| Theme | Twilight Lagoon | Level 20 | 4 gems | One active theme at a time; colors and lights only. |

Gems need clear uses. The existing library, laboratory, watchtower, academy, observatory, and castle upgrades use gems. New water kits and themes add optional cosmetic sinks. Gems never buy extra learning, higher scores, or a shortcut around mastery.

### 3.N Settings

Settings has one panel with sections. The existing reduced motion, guide replay, question import, and reset controls stay in it.

| Section | Controls | Default | Saved where |
| --- | --- | --- | --- |
| Account | Display name, avatar, class, sign out, teacher access help. | Class-provided name and avatar. | Server. |
| Sound | Master mute, effects volume. | Effects on at 50%; low, short sounds. | Device and server preference. |
| Music | Music on or off, music volume. | Off until turned on by the student. | Device and server preference. |
| Graphics | Auto, Low, Medium, High. | Auto. | Device. |
| Camera and controls | Drag sensitivity, wheel and pinch zoom sensitivity, invert vertical drag, reset view. | 1.0, normal, off. | Device. |
| Accessibility | Reduced motion, high contrast UI, larger UI text, keyboard hints. | Reduced motion follows the system setting until changed. | Server and device. |
| Language | Interface language. | English. | Server. |
| Privacy | Public profile summary, show me on class and subject boards, allow friend requests, allow island visits, allow friendly challenges. | Class-only views; boards off unless teacher enables; all social off unless enabled. | Server. |
| Offline and sync | Last sync time, pending items, "Sync now" button. | Automatic. | Device. |
| Question bank | Current bank source, import question file, use built-in bank. | Built-in starter bank in the local prototype; server content in P1. | Server after P1. |
| Reset progress | Delete island progress with a second confirmation. | No default action. | Server in P1; local in the prototype. |

Rules:

- Device controls save at once on the device. Privacy and account changes save on the server and show a clear saved state.
- A privacy control cannot widen access that the teacher disabled. For example, a student cannot turn on friend requests for a class where friends are off.
- Graphics Auto measures frame rate during play and moves between presets at safe moments. The user can fix a preset manually.
- Sound never starts without a click or tap. The first gesture unlocks audio.
- Reduced motion affects the 3D camera sway, particles, HUD motion, and panel transitions. Text and progress still update at once.
- Reset progress clears the student's island, resources, learning records, quests, and preferences, but not the class account or required school records. It needs a second confirmation. A teacher or guardian can request account deletion through the privacy process.
- The language list shows only languages with a complete interface file. English is first. More languages are added after review; partial machine translation is not shipped.
- A data export and delete request path is added in P8 with the school privacy process.

---

## 4. Screen-by-screen UI/UX specification

### 4.1 Visual direction

Study Island keeps its current low-poly 3D world: bright sky, blue sea, green hills, white stone castle, colorful roofs, thick white borders, rounded panels, and chunky buttons. The design reference shows a useful layout idea: level on the left, resource bars on the right, Study in the lower left, Build in the lower right, and small feature buttons on the side rails. We borrow that grouping, not the exact art.

| Token | Value | Use |
| --- | --- | --- |
| Main blue | `#3f7fe6` | Build, secondary panels, selected tabs. |
| Deep blue | `#1f4fa8` | Button bottom edge, headings on light backgrounds. |
| Action orange | `#ff7a2f` | Study button and main learning action. |
| Positive green | `#45c86a` | Claim, correct, valid placement, confirm. |
| Warning red | `#ef5a52` | Errors, wrong answers, invalid placement, destructive action. |
| Gold | `#ffd23f` | XP, level, coins, active badges. |
| Ink | `#22314f` | Text on light panels. |
| Sky | `#7fd4ff` | Page background while the 3D scene loads. |
| White border | 3 to 4 px | Main game buttons and cards. |

- Font: keep the current stack, `Fredoka`, `Baloo 2`, `Trebuchet MS`, then system sans-serif. Use a web font only if it is self-hosted and tested; do not block the first screen on a remote font.
- Corners: 22 to 26 px on main buttons and game cards, 14 to 18 px on rows inside panels.
- Depth: main buttons have a darker bottom edge and a soft shadow. Secondary rows use a thin border, not heavy depth.
- Primary actions: orange for Study, blue for Build, green for Claim, Next, and Confirm. One primary action per card.
- Icons: 3D rendered images for resources and catalog items; simple line or filled SVG icons for navigation. Do not mix icon styles inside one control.
- Text: short active sentences. Error and lock messages state the reason and the next step.
- Motion: 120 to 350 ms for UI transitions. The 3D scene runs behind panels and does not pause unless the panel covers it.
- Focus: every button, tab, choice, input, and link has a visible 3 px focus ring with offset. Focus returns to the control that opened a panel.
- Touch: all interactive targets are at least 44 x 44 px. Keep 8 px between adjacent small controls.

### 4.2 Main HUD layout

The island must stay visible. Do not move the Study and Build buttons back to the extreme bottom edge.

**Desktop (1100 px and wider)**

- Top left: level card with avatar, level, XP bar, town bonus, and one-line next unlock. Settings gear sits directly below it.
- Left rail under the level card: League trophy button; Profile button is the level card itself; optional Achievements badge.
- Top right: resource shelf (Section 3.D2).
- Right rail under resources: Daily, Clubs, Friends. Show a button only if its feature is on for the class. Use small icon-and-label buttons, not large empty cards.
- Lower left: Study, orange, about 200 x 88 px, 92 px above the bottom. Lower right: Build, blue, about 172 x 88 px, same bottom offset.
- Lower center: a compact task chip shows the nearest task or quest, for example "Daily: 2 of 3" with a small badge. It opens Missions. It must not cover the pier, beach, or default island center.
- Placement bar replaces the task chip at bottom center. Cancel and Place here are on its right.
- Toasts sit above the task chip and below the top rail; at most 3 show.

**Tablet (641 to 1099 px)**

- Same layout with a smaller level card and resource shelf. Side rail buttons become icon-first with labels below or beside them. The hint line hides after 8 seconds.

**Phone portrait (640 px and less)**

- Top: level card on the left and Settings gear on the right. Directly below is a full-width four-cell resource strip.
- Island: as much clear area as possible between the top strip and bottom dock.
- Bottom dock: Study (large orange, left), Missions (center, icon + badge), Build (large blue, right). A "More" button opens a sheet with League, Profile, Daily, Clubs, Friends, and Settings. Show only enabled items.
- Study and Build stay at least 84 px above the bottom safe area, or sit in the dock with safe-area padding. The island's beach must remain visible above the dock.
- Toasts show above the dock. Modals are full-screen sheets, not tiny centered boxes.

**Short landscape (height 560 px or less)**

- Use a compact single-row HUD: level chip and settings on the left, resources on the right, Study and Build as 60 px buttons at the bottom corners. Hide subtitles and the task chip; keep the Missions badge.

**Navigation rule:** League, Clubs, Friends, and Daily are shortcuts, not separate game modes. They open panels over the island. The "More" sheet on phones contains the same entries.

### 4.3 Student screens

Each screen below lists purpose (P), components (C), buttons and positions (B), interactions (I), empty state (E), loading state (L), error state (X), and mobile layout (M).

#### S1. Join or sign in

- **P:** Let a teacher or student enter the right account without collecting student email.
- **C:** Card with two role tabs (Student, Teacher); class code field; seat name list or code; PIN field with show/hide; help text "Ask your teacher for a class card"; school SSO button for teachers.
- **B:** Primary "Enter island" at the bottom of the card; role tabs at the top; help link under the fields; language selector at the top right.
- **I:** Code trims spaces and uses uppercase. After a valid class code, load the seat list. PIN is masked. Enter submits. A teacher selects SSO or backup sign-in.
- **E:** No code entered shows the help text, not an error.
- **L:** Button shows a spinner and "Checking class..."; seat list shows skeleton rows.
- **X:** Inline message under the field for unknown class, wrong PIN, locked account, or expired code. Five failed PINs lock the seat for 10 minutes and show "Ask your teacher to reset your PIN."
- **M:** One column card with 16 px side padding; keyboard opens without covering the primary button; background is a light static island image, not a live 3D scene.

#### S2. Island home HUD

- **P:** Main play screen and entry point to every system.
- **C:** Full-screen 3D island; top-left level card and settings; resource shelf; enabled side shortcuts; bottom Study, task chip, Build; assignment badge; placement bar; toasts; camera hint; offline banner.
- **B:** As in Section 4.2. A "To-do" chip appears near the level card when an assignment is due.
- **I:** Drag rotates; wheel or pinch zooms; double-click or double-tap resets; click a building for info; click a site marker for Build; select a shortcut to open its panel. Camera drag on empty scene never opens a panel.
- **E:** A new student sees the welcome guide. With no assignments, hide the To-do chip. With social features off, hide those buttons.
- **L:** First visit shows a sky-colored loading screen with the island logo and a progress line. Show the canvas when the first frame is ready. A slow load after 8 seconds shows "Still loading the island..." plus a quality suggestion.
- **X:** WebGL missing shows a readable message and a "Use the build list" text fallback for Study and Build. Offline shows an amber banner "Offline. Your island and practice still work." Sync failure shows "Could not sync. Your changes are saved on this device." with Retry.
- **M:** Phone dock and More sheet as in Section 4.2. Hide the desktop hint. Use larger resource values and 44 px controls.

#### S3. Study hub

- **P:** Choose an assignment, lesson, subject, topic, or quick practice.
- **C:** Header "Study"; segmented tabs For you, Subjects, Assigned; due assignment card; Continue lesson card; recommended topic card; Quick practice button; subject list with mastery bars and states; topic list; back/close button.
- **B:** Close at top right; tabs at the top; primary action at the bottom of each card; Back at top left when inside a subject; Quick practice pinned at the bottom of For you.
- **I:** Select a subject to see topics; select a topic to see Practice and Review actions; select a card to open a lesson, assignment, or quiz. Mastery bar shows a number and a state word.
- **E:** No subjects with content: "No learning content is ready yet. Ask your teacher." No assignments: hide the Assigned tab or show "Nothing assigned right now." No course: hide Continue lesson.
- **L:** Skeleton cards for subjects and assignments; Quick practice uses cached question count while server data loads.
- **X:** Content load failure shows "Study list could not load." with Retry and a link to Quick practice using the last cached bank. If the question set is empty, show "No questions in this topic yet" and a Choose another topic button.
- **M:** One column; tabs scroll horizontally if needed; cards full width; primary buttons 48 px high; close sheet full screen.

#### S4. Lesson

- **P:** Teach one short idea and check understanding.
- **C:** Top bar with back arrow, course and unit, lesson title, step dots, close; objective box; content sections with heading, short text, image or diagram with caption, example box, optional short activity; knowledge-check block; completion card.
- **B:** Back bottom left; Next or Check bottom right; close top right; "Practice this lesson" on the completion card; "Try check again" only after a failed check.
- **I:** Scroll or step through sections; required sections advance the step dots; check answers show immediate feedback and explanation; completion shows score, lesson bonus, and mastery change. Resume opens the last section.
- **E:** If a lesson is withdrawn or not published, show "This lesson is not available" and a Back to Study button.
- **L:** Skeleton title and text lines; images show a placeholder with alt text; the Check button is disabled until questions load.
- **X:** Media failure keeps the alt text and a small "Image could not load" note. Offline completion shows "Saved on this device. It will sync when you are online." An unsaved check shows Retry and keeps the chosen answers.
- **M:** One column, 16 px minimum body text, full-width images, sticky bottom bar with Back and Next; allow text selection and pinch zoom on text.

#### S5. Practice or quiz question and feedback

- **P:** Answer one question and learn from the result.
- **C:** Top bar with round title, subject tag, difficulty tag, progress "Question 2 of 5", close; question text; 2 to 6 answer choices; feedback panel after answer with correct answer and explanation; reward chips; Practice note; bottom next action.
- **B:** Close top right (confirm before leaving); answers fill the middle; Next question or See results at bottom right; keyboard hint below choices on desktop; feedback scrolls into view.
- **I:** Click or tap one choice, or press 1 to 4 / A to D. One answer per question. After answering, choices lock and show correct or wrong states with icons and words. Enter or Space moves next when focus is not on a button. The Next button has focus after feedback on desktop.
- **E:** If no questions are available, show "No questions ready for this round" and Back to Study. Do not open an empty question card.
- **L:** After submit, the selected choice shows a spinner and "Checking..." if the server is slow. Other choices lock. The round step does not change until the result arrives.
- **X:** If the server cannot be reached, save the answer locally and show "Saved offline. Feedback and rewards will finish when you connect." If the server rejects the session as expired, show "This quiz has closed" and return to the To-do or Study list.
- **M:** Full-screen sheet; stacked large choices with 44 px height or more; sticky bottom action; feedback expands under the choices; do not cover the Next button with the keyboard.

#### S6. Round summary

- **P:** Show the result, rewards, and next step.
- **C:** Score circle and headline; summary chips for correct, first-time correct, practice, and mastery change; reward row; optional gem explanation; mistake list with correct answer and explanation; primary and secondary actions.
- **B:** Primary Back to Study or Back to the island at bottom right; Play again at bottom left; Practice mistakes at bottom of mistake list; close top right.
- **I:** Expand or collapse each mistake; Practice mistakes starts a short round; Play again returns to the picker or same quiz if the teacher allows. Rewards are already saved; closing never removes them.
- **E:** No mistakes shows a compact "No mistakes in this round" note. A practice-only round shows "New correct answers: 0 of 5" and explains why no gems were paid.
- **L:** If the server is still calculating results, show the score area with a small "Saving..." note; actions other than Back wait until saving finishes.
- **X:** Sync pending shows "Saved on this device. Rewards may update after sync." A failed final submit shows Retry without asking the student to answer again.
- **M:** One column; score circle centered; actions stack full width, primary at the bottom; mistake text wraps instead of truncating.

#### S7. Build & Shop catalog

- **P:** Browse items, see costs and locks, buy or upgrade, and start placement.
- **C:** Full-screen panel with title; close button; category tabs Buildings, Decorations, Paths and bridges, Water features, Landscaping; item rows with rendered image, name, level pips, cost chips, and action; "Show locked items" filter; resource shelf summary in the header; small "Offline" tag when needed.
- **B:** Close top right; category tabs across the top; filter at the top right of the list; action buttons on the right of each row; scroll inside the list; resource summary top left under the title.
- **I:** Scroll the list; select a category; select Info on an owned building; select Place or Upgrade. On success, the panel closes for placement or stays open for an upgrade, then updates the row. The focused building from a 3D site opens the Buildings tab and scrolls to that row.
- **E:** A category with no available items shows "More items will appear here later." All items locked still show rows; the empty state only appears if the catalog has no items in that category.
- **L:** Use the cached catalog while the server version loads and show "Updating prices...". If no catalog is available, show a skeleton, not fake prices.
- **X:** Catalog load failure shows cached items with a banner "Prices may be out of date". Without a cache, show Retry. A rejected purchase shows the reason in a toast and returns the row to its old state.
- **M:** Full-screen sheet; category tabs scroll horizontally; each row uses two lines (image + name and pips, then cost + action); action buttons stay 44 px or larger; no side-by-side squeezed columns.

#### S8. Placement and move mode

- **P:** Put a new item, or move an existing item, on a valid island spot.
- **C:** Since the item is chosen: ghost model, footprint ring, placement bar with item name, word status, "Place here" button on touch, Rotate left, Rotate right, Cancel; "Move mode" label for an existing item. Hide other panels.
- **B:** Placement bar at the bottom center above the safe area; Cancel at the left or right edge of the bar; Place here on the right; rotate buttons next to it. Esc and right-click cancel on desktop; `R` rotates.
- **I:** Pointer movement updates the ghost. On mouse, click a valid spot to place. On touch, tap to move the preview and press Place here to confirm. Move mode starts from the item's old spot; Cancel keeps the old spot. A successful move saves the new spot and opens no other panel.
- **E:** If no free spot exists, close the bar and show "No free spot for [item] right now. Move or store something first."
- **L:** After Place here, show "Saving..." until the server confirms; keep the ghost visible and block a second confirm while saving.
- **X:** A server rejection shows the reason (for example "Too close to another building") and returns to placement or the old spot. If offline, save the command locally and say "Placed on this device. It will sync later."
- **M:** Same bar above the bottom safe area, with 48 px rotate, Cancel, and Place here buttons. The bar wraps to two lines when needed. Pinch zoom does not place an item.

#### S9. Item info, upgrade, and move

- **P:** Explain one owned item and let the student upgrade, move, or store it.
- **C:** Header with rendered item image, name, level pips, close button; description; current-level note and next-level preview; upgrade cost chips; status line; buttons; for decorations, placed count and Store button.
- **B:** Close top right; primary Upgrade at bottom right; secondary Move, and Store for decorations, at bottom left; Back to the island below.
- **I:** Upgrade spends resources and plays the existing pop animation; the panel stays open and shows the new level. Move opens S8 with the item's current spot. Store removes a decoration from the island and adds it to the stored list. Top-level buildings show a complete message and no Upgrade button.
- **E:** A decoration with no stored copies has no Store button. The castle has no Move button and no town bonus line.
- **L:** Upgrade shows a spinner and "Building..." and disables repeat clicks. The 3D scene keeps the old model until the server accepts.
- **X:** Cost shortage says "Need 12 more wood and 1 more gem." A server failure restores the row and shows Retry; nothing is spent.
- **M:** Bottom sheet up to 92% of screen height; scroll inside; buttons stack: Upgrade full width, then Move and Store; close remains at top right.

#### S10. Missions: Daily, Quests, Achievements

- **P:** Show what to do today, longer goals, and earned recognition. Give one clear claim path.
- **C:** Full-screen panel titled "Missions"; tabs Daily, Quests, Achievements; Daily shows 3 task cards, progress bars, rewards, Claim buttons, class-day countdown, and an "Earlier this week" list; Quests groups Beginner, Weekly, Educational, Construction, Exploration with progress cards and Claim; Achievements shows earned badges and locked badges with progress text.
- **B:** Close top right; tabs at the top; Claim buttons at the right of each finished card; "Go" or "Start" at the right of unfinished cards; Back/close stays fixed.
- **I:** Claim shows a short reward animation and updates the resource shelf. Start opens the linked lesson, quiz, or Build. A finished task shows Claimed and cannot be claimed again. Tab state is kept while the panel is open.
- **E:** After all daily tasks are claimed: "Today's plan is done. Come back tomorrow." A week with no weekly quests says "No weekly missions this week." No badges earned yet shows locked badges and "Your first badge is close."
- **L:** Skeleton task cards while data loads; Claim shows inline progress and blocks repeat clicks.
- **X:** A failed claim says "Reward not claimed yet. Try again." and keeps Claim. Offline claims are disabled with "Connect to claim." Progress remains visible from the local cache.
- **M:** Full screen; tabs are three equal buttons; cards stack; Claim/Start is 48 px high below the card content; countdown wraps under the title.

#### S11. Profile and progress

- **P:** Show the student what they learned, what to do next, and how the island has grown.
- **C:** Header with avatar, display name, class, level, XP bar, Learning Score if enabled, badges; Next step card; tabs Overview, Learning, Island, History; subject mastery list; completed lessons; island summary and thumbnail; recent activity history.
- **B:** Close/back top left on phone; tabs under the header; Next step primary button on the card; Edit avatar button near the header; Privacy shortcut near the footer; Load more at the bottom of History.
- **I:** Select a subject to open its mastery detail and Start practice; select a lesson to review it; select a friend-visible preview to open the island view; dismiss Next step for 24 hours; open Privacy in Settings.
- **E:** A new student sees "Your learning story starts here" with one primary Start learning button and a short list of what will appear. No history shows the same guide instead of an empty table.
- **L:** Skeleton for header and mastery bars; cached profile data shows with an "Updating..." tag.
- **X:** Offline shows the last cached profile with "Last updated [time]" and a Sync now button. A failed save of avatar or privacy returns the old value and shows Retry.
- **M:** Single column; tabs horizontally scrollable; mastery rows become stacked bars with the state word; island thumbnail full width; sticky Save not needed because changes save at once.

#### S12. League and leaderboards

- **P:** Show weekly learning standings in a fair, limited scope.
- **C:** Header with week range and countdown; tier badge and promotion or demotion zone; segmented tabs Class, Subject, Friends, Clubs (only enabled ones); table rows with rank, avatar, display name, score, mastery gain; own row pinned; rules link; teacher-off notice.
- **B:** Back/close top left or right; tabs across the top; rules link near the title; no claim buttons on this screen.
- **I:** Switch tabs; select a row only if that student allows profile view; open rules sheet explaining Learning Score and caps; a hidden student is absent from public rows and sees "You are hidden from public boards" in Settings.
- **E:** No activity: "No ranked learning yet this week. Complete a lesson or quiz to join." Too few active students: "Your class needs 10 active students for official ranks." Feature off: "Leaderboards are off for this class."
- **L:** Standings skeleton; last week's board is not shown as this week's result.
- **X:** A failed load shows the last cached board with "As of [time]" and Retry; never shows a fake score of zero for missing rows.
- **M:** One column list; tabs scroll horizontally; rank, avatar, name, and score fit on two lines; own row pinned at bottom; no wide table.

#### S13. Clubs

- **P:** Join a small learning team, see its weekly mission, and contribute.
- **C:** No-club state: explanation, Create a club and Join a club buttons. In-club state: banner and emblem, name, member count, role, weekly mission card with progress bar and time left, top contributor list, leaderboard rank, member list, teacher approval state.
- **B:** Primary Create or Join in the center of the empty state; Start mission or See ideas on the mission card; Leave club in a three-dot menu; teacher approval controls on the teacher side; close top right.
- **I:** Joining sends a request when approval is required; the card says "Waiting for teacher approval". A leader can choose an approved emblem and a name; changing needs approval again. Members see which activities add points. There are no text posts or comments.
- **E:** No clubs in the school: "Clubs are not open yet." No mission: "No club mission this week." Pending request: show status and Cancel request.
- **L:** Club card skeleton; Join button shows "Sending..." and cannot be pressed twice.
- **X:** Full club says "This club is full (30 members)." A rejected name shows the reason without blame. Network failure keeps the club page and shows Retry.
- **M:** Single column; banner full width; mission card first; member list below; primary buttons full width and 48 px high; no hover-only controls.

#### S14. Friends and island visits

- **P:** Connect with classmates and view a friend's island safely.
- **C:** Friends home: tabs Friends, Requests, Add classmates, Blocked; friend rows with avatar, name, level, Visit and Challenge buttons; request rows with Accept and Decline; add list filtered to enabled class. Visit mode: full-screen read-only 3D island, top-left name and level badge, "Visiting" banner, camera hint, Back to my island.
- **B:** Close top right; tabs at top; primary Add friend at top of Add classmates; Visit and Challenge on the right of each friend row; Back to my island top left in visit mode.
- **I:** Send or cancel a request. Accept or decline a request. Visit loads the friend's shared island snapshot and opens the 3D scene in visit mode: drag and zoom only. Challenge opens a picker of teacher-approved sets and shows status after sending. Block is in the row menu with confirmation.
- **E:** No friends: "Add a classmate to visit an island or share a challenge." Friends off: "Friends are off for this class." No requests: "No new requests." No approved sets: disable Challenge with "Your teacher has not shared a challenge set yet."
- **L:** Friend list skeleton; Visit shows a small island loading card and then the scene; if it takes over 8 seconds, show "Still loading the island..." with Back.
- **X:** Private or unavailable island: "This island is not available to visit." with Back. Offline: "Visits need a connection." Other friend actions show an inline error and stay on the list.
- **M:** Full-screen list; Visit opens the full-screen scene with a large Back button and no game HUD; request buttons 44 px; Challenge uses a bottom sheet.

#### S15. To-do and assignments

- **P:** Show teacher assignments and their status in one place.
- **C:** Sheet titled "To-do"; filter chips All, Due soon, Done; assignment cards with subject, type, title, teacher display name, due date in class timezone, status, score if done, and primary action Start, Continue, Review, or Retake if allowed.
- **B:** Close top right; filter chips under the title; primary button at the bottom of each card; assignment badge on the island HUD opens this sheet.
- **I:** Start opens a lesson, quiz, or practice set. Continue returns to the next unanswered question. Review opens the result and explanations. Done cards stay visible under Done until the teacher archives the assignment.
- **E:** No assignments: "No assignments right now. Use Study to practice." No due-soon items: hide the Due soon chip instead of showing an empty list.
- **L:** Two card skeletons; a started assignment shows "Opening..." while the session starts.
- **X:** Expired assignment says "This assignment closed on [date]." No late start is offered unless the teacher allowed late work. Offline shows cached assignments and "Connect to start a quiz." Lessons already cached may open offline.
- **M:** Full-screen sheet; stacked cards; due date wraps on a second line; primary action full width.

#### S16. Settings

- **P:** Control sound, pictures, controls, language, privacy, account, and progress.
- **C:** Sections from Table 3.N in the listed order; close and Done buttons; current values; help text under each control; saved indicator; offline status.
- **B:** Close top right; Done at bottom right; Sign out at bottom of Account with confirmation; Reset progress and Delete request at the bottom in a danger style; all controls full width in each row.
- **I:** A toggle or slider applies at once. Privacy changes show "Saved". Selecting a low graphics setting applies at once. Language change reloads text without losing island state. Reset needs a typed or two-step confirmation. Sign out asks for confirmation if a quiz is open.
- **E:** A feature controlled by the teacher appears disabled with "Your teacher has turned this off for your class." No hidden feature rows.
- **L:** Save shows a small "Saving..." note; privacy switches disable until saved. Graphics preview applies within one frame.
- **X:** Offline says "Saved on this device. It will sync later." A failed server save returns the old value and shows Retry. Sound failure shows "Sound could not start on this device."
- **M:** Full screen scroll; section headers sticky only if they do not cover the focused control; switches have 48 px row height; sliders use large thumbs; danger actions full width with confirmation.

### 4.4 Teacher screens

The teacher app keeps its current clear, light style: white cards, blue header, simple forms. The local prototype tabs Dashboard, Question bank, and Import / Export remain until P1 adds sign-in. After P1, the top navigation is Dashboard, Classes, Content, Assignments, and Settings. Import and Export move under Content.

#### T1. Teacher dashboard

- **P:** Show the most useful class status and the next action.
- **C:** Class switcher; greeting and date; cards for active students this week, assignment completion, students needing help, and open reports; class mastery bars by subject; list of upcoming assignments; list of students with a review-suggested skill; buttons for Create assignment and Open roster.
- **B:** Class switcher top left; profile and sign out top right; Create assignment in the header; each summary card opens its detail; reports card opens the safety queue.
- **I:** Switch class; open a student, assignment, or report; use teacher-time zone for all dates. Dashboard numbers explain their date range on hover or tap.
- **E:** No class: "Create your first class or join your school." Empty class: "Add students to see class progress." No assignments: show a Create assignment card with a sample.
- **L:** Card skeletons; cached class summary shows with a small Updating tag.
- **X:** Class load failure shows Retry; a permission error says "You do not have access to this class." No broken zero-value cards.
- **M:** Cards stack; wide bars become lists; header buttons wrap; tables never scroll sideways on the main dashboard.

#### T2. Class roster and student progress

- **P:** Manage the class roster and find students who need help.
- **C:** Roster table or cards: display name, seat label (teacher only), island level, weekly Learning Score (if enabled), average mastery, assignments done, last activity, review flag; search; group filter; buttons Add student, Import roster, Print login cards, Export CSV.
- **B:** Primary Add student at top right; Import roster next to it; row menu for Reset PIN, Move student, Remove; Print login cards in the toolbar; filters above the list.
- **I:** Search by name or seat; sort by columns; select a row to open T3. Reset PIN shows the new PIN once for the teacher to print or read. Remove asks for confirmation and archives records according to policy.
- **E:** Empty roster: "Import a class list or add students one by one." Search with no result: "No students match this search." Export hidden if there are no students.
- **L:** Table skeleton; Import shows a preview of rows and problems before saving.
- **X:** Duplicate seat name, invalid row, or missing class name shows a precise error. Permission errors are clear. PIN reset failure changes nothing.
- **M:** Cards instead of a table; search and filters stack; row menu uses a bottom sheet; Print and Export stay in the More menu.

#### T3. Student detail

- **P:** Help one teacher understand one student's learning and island progress.
- **C:** Header with display name, seat, class, level, last activity; tabs Overview, Mastery, Lessons, Quizzes, Assignments, Rewards, Notes; mastery bars by skill; recent attempts with question, chosen answer, correct answer, explanation; reward ledger summary; island summary and thumbnail; teacher-only private notes.
- **B:** Back to roster top left; tabs under the header; Assign practice or quiz top right; Reset PIN in the menu; Save note at the bottom of Notes.
- **I:** Open a quiz attempt to see full question history; open a skill to filter its attempts; add a private note; assign a follow-up directly. Teachers cannot edit the student's resources or building state by hand; any correction is an audited support action.
- **E:** New student: "No learning activity yet. Assign a lesson or share a practice topic." No notes: show the note box and a short privacy reminder.
- **L:** Tab content loads in place; previous tab remains visible and disabled while loading.
- **X:** Record unavailable: "This record could not be loaded." Do not display blank results as zero. A failed note save keeps the text.
- **M:** Stacked cards; mastery list first; attempt table becomes cards; tabs scroll horizontally.

#### T4. Content library

- **P:** Find, create, organize, preview, publish, and import questions and lessons.
- **C:** Tabs Questions, Lessons, Courses; search; filters for subject, unit, difficulty, status, author, language; list or card view; Preview, Edit, Duplicate, Archive, Publish actions; pagination; Import / Export JSON under a More menu; status labels Draft, In review, Published, Archived.
- **B:** Primary Add question and Add lesson at top right; Import / Export in the More menu; Publish on the item row when validation passes; filters above the list; bulk selection bar at the bottom when items are selected.
- **I:** Search and filter; open editor; preview as a student; publish or archive with confirmation; download the bank or a selected lesson set; upload a valid JSON question file. Imported files are validated and saved as drafts, never as live content directly.
- **E:** Empty library: "Add a question or import a question file." No filter result: show Clear filters. A course with no lessons: show Add lesson button.
- **L:** List skeleton; file import shows validation progress and a result summary.
- **X:** Invalid question file shows a list of exact problems and saves nothing. Publish errors list missing fields. A stale edit conflict offers Reload or Save as copy.
- **M:** Cards one per row; filters in a sheet; editor is usable on a tablet but shows a note that a larger screen is better for long lessons.

#### T5. Lesson and quiz editor

- **P:** Build structured lessons and quizzes from the shared question bank.
- **C:** Title, subject, unit, grade band, language, objectives, estimated minutes; section list with add, move up/down, delete; text, image or diagram, example, activity controls; knowledge-check or quiz question picker with search and filters; validation panel; student preview button.
- **B:** Save draft top right; Preview top right beside it; Publish top right only when the student preview has been opened once and all checks pass; Back top left; Add section and Add question at the bottom of their lists; Remove in each section menu.
- **I:** Reorder sections; add questions by ID; set the pass mark for a knowledge check; mark an image decorative or add alt text; preview updates in a side panel or new tab. Editing a published item creates a new version with a note.
- **E:** A blank lesson shows a guided template (title, one objective, one section, one check). A question search with no result offers Clear filters and Add question.
- **L:** Save shows Saving...; question search uses a short spinner; publish runs checks and shows progress.
- **X:** Errors stay next to the field and in the top list. Leaving with unsaved changes asks before discard. A failed save keeps all input.
- **M:** One column; section controls become a simple reorder menu instead of drag; long forms are usable but a tablet or laptop is recommended.

#### T6. Assignment composer

- **P:** Give the right learning work to a class, group, or student.
- **C:** Title, instructions (optional, limited length), class and target selector (whole class, group, individual), item picker for lessons, practice sets, and quizzes, due date and time in class timezone, optional available-from time, attempts allowed, late-work rule, shuffle question order, show answers after submit setting, student preview, summary.
- **B:** Back top left; Preview top right; Publish assignment bottom right; Save draft bottom left; Add item button in the item list; Remove item on each row.
- **I:** Pick a class first; target defaults to whole class. Add one or more items from published content or the teacher's own drafts. Required items use a check mark. Dates show the class timezone. A warning appears if the due date is in the past or if a draft lesson is selected (it must be published first).
- **E:** No classes: show Create a class first. No published items: show Go to Content library. An assignment with no items cannot be published.
- **L:** Publish shows "Assigning..." and a result count: "Assigned to 24 students." Do not send duplicate assignments if the button is pressed twice.
- **X:** Validation errors list the missing title, target, item, or due date. Partial failure shows which students failed and allows Retry without duplicating the rest.
- **M:** Single column; target selector as a sheet; sticky Publish bar at the bottom; due date uses native date and time controls.

#### T7. Assignment results and analytics

- **P:** See who finished, what they struggled with, and what to teach next.
- **C:** Assignment header with status, due date, target; summary cards for completion, average first-attempt accuracy, and students needing help; per-item breakdown; per-question accuracy with links to preview; student table with status, score, attempts, due flag; Export CSV; Remind in app option.
- **B:** Back to Assignments top left; Close or Reopen assignment in the menu; Export CSV top right; select a student row to open T3; Review item opens the lesson or question preview.
- **I:** Filter by not started, in progress, done, late; view by item or by student; export the visible class results without answer keys for students. Teacher can close an assignment and reopen it with confirmation.
- **E:** No assigned students: "This assignment has no students." No attempts yet: show completion status and a note that results appear after work begins.
- **L:** Result cards skeleton; Export shows a short generating state.
- **X:** A failed export says "Export failed. Try again." Permission errors do not expose rows. A deleted question version stays readable in results as an archived preview.
- **M:** Summary cards stack; per-question table becomes a list; student table becomes cards with status and score.

#### T8. Class settings, safety, and moderation

- **P:** Control class access, social features, time zone, and reports.
- **C:** Class name, grade band, time zone, school year; join code and Reset code; Add student; roster import; social switches Friends, Clubs, Class leaderboard, Subject leaderboards, allow student opt-out of boards; challenge question sets; default privacy; moderation queue for display names, club names and emblems; current reports; Archive class; Data and retention note.
- **B:** Save changes top right; switches grouped under Safety and Social; Reset code and Archive class in the danger section at the bottom with confirmation; report rows have Review and Resolve buttons.
- **I:** Turning a social feature off hides it from students and ends open friend relationships or club ranking visibility for that class, with a clear confirmation. Changing the class time zone changes the next reset only; it never grants an extra daily claim. Resolving a report records the action and a short note.
- **E:** No reports: "No open reports." No students: show the add-student action. No school-approved challenge sets: show a note under the challenge setting.
- **L:** Saves show Saving...; report resolve shows progress and stays open until saved.
- **X:** A failed save returns the old switch state. A time zone change that would overlap a daily reset is blocked with a clear message. A report action failure keeps the report open.
- **M:** Single column sections; dangerous actions at the bottom; switches 48 px high; dialogs become full-screen confirmation sheets.

---

## 5. User flows

Each flow lists the main path and the important transitions. All dates use the class time zone. "Saved locally" means the device keeps the action and syncs it later.

### Flow 1. New student registration

1. The teacher creates a class and adds students, or imports a roster. The server creates a seat with a login name and a one-time PIN. The teacher prints login cards.
2. The student opens the game and selects **Student**.
3. The student enters the class code, picks their seat, and enters the PIN.
4. First sign-in asks the student to choose an avatar and confirm a display name from approved options. No email, phone, or birth date is requested.
5. The server creates the student profile linked to the class and opens a session.
6. The welcome guide opens on the island. The student can skip it. The student now has level 1, 45 coins, 6 wood, 2 stone, 0 gems, and the four fixed structures.

Transitions: unknown class returns to the code step with help text. Wrong PIN stays on S1. An expired PIN is reset by the teacher. If the school needs guardian consent, the seat stays in `awaiting consent` and shows "Ask your teacher" instead of entering the island.

### Flow 2. First island experience

1. The island fades in at the default camera. The guide shows 4 short steps: welcome, Study, Build, grow. New buttons are added to the guide without making it longer than 5 steps.
2. The guide points to the level card, resource shelf, Study, task chip, and Build. It blocks clicks behind it.
3. The student presses Next or Skip. The choice is saved on the account.
4. The level card says "Next: ..." for the first unlock. The task chip shows the beginner quest "First Steps".
5. A short camera hint explains drag, zoom, and reset. It hides after 12 seconds or on first drag.

Failure path: if the first screen is slow, the loading screen stays and explains progress. A lost connection does not block the tutorial or island movement.

### Flow 3. Completing the first lesson

1. The student opens a lesson from Study > For you, the To-do list, or a subject card.
2. The lesson opens at the first unfinished section with objectives at the top.
3. The student reads, looks at the image or example, and advances with Next. Progress is saved after each section.
4. The knowledge check loads 3 to 5 linked questions. Answers give immediate feedback and explanations.
5. On submit, the server checks the score. Below the pass mark, the student sees which topics to review and presses Try check again.
6. On a pass, the first completion bonus (+25 XP, +20 coins, +1 wood) is added once. Lesson progress is saved and any linked skill mastery is updated from the answers.
7. The completion card offers Practice this lesson and Back to Study. The teacher dashboard now shows one more lesson completion for that student.

Offline path: content cached earlier can be read and answered. The card says the result is saved locally. On reconnect, the server confirms mastery and pays any difference.

### Flow 4. Earning the first resources

1. The student presses Study > Quick practice > chooses Mixed or a subject.
2. The server creates a session and returns the first question without the answer key.
3. The student answers. Online, the server checks the answer and returns correctness, explanation, and the reward. Offline, local rules give provisional feedback and the answer is queued.
4. A first correct answer pays coins (with streak and town bonus), 1 wood, stone on the 2nd or 4th correct answer of the round, and 10 XP. A repeated correct answer pays half coins and XP, and no materials.
5. The reward animation moves each resource to its shelf holder. The number rises; no reward is paid twice on a retry.
6. After 5 questions, the summary adds round gems for 4 or 5 first-time correct answers. Gems appear as a separate reward, not during each answer.
7. The ledger records the reason, amount, and source. The student can see totals on Profile > Resource summary.

### Flow 5. Building the first structure

1. The student presses Build and sees the catalog. Items above the student's level show a lock; unaffordable items show missing resources.
2. The student selects Windmill and presses Place. The server confirms level and cost; nothing is spent yet.
3. The panel closes. A ghost Windmill and ring follow the pointer or touch preview. The bar says "Spot is free. Click to place."
4. If the spot is invalid, the bar says the reason in words, such as "The river is in the way." The student can rotate in 15-degree steps or cancel.
5. On confirm, the client sends item ID, spot, rotation, catalog version, and layout revision with an idempotency key.
6. The server checks the action in a transaction: still enough resources, unlocked, no existing building, valid bounds. It writes the spend, the building, and +25 XP to the ledger.
7. The island shows the existing grow animation, dust, and sparkle. The HUD shows the spend and new town bonus. A reload shows the same building and position. If the server rejects, nothing is spent and the student picks another spot.

### Flow 6. Completing daily tasks

1. The server generates 3 tasks at the class-day start, using a due assignment, a weak topic, and unfinished content first.
2. The student sees a badge on the Missions button and opens Daily.
3. The student presses Start on a task. The linked activity opens. Progress updates from server events, not from taps.
4. A finished task shows Claim. The student presses Claim. The reward enters the ledger, the resource holders animate, and the task shows Claimed.
5. Completing all three on the same day unlocks the all-three reward of 1 gem.
6. At the next class-day boundary, unfinished progress resets. Completed but unclaimed tasks move to "Earlier this week" and stay claimable for 7 days. New tasks appear.

If a task cannot be completed because the student finished all eligible questions, the generator uses another template on the next day. The UI never shows a dead-end task.

### Flow 7. Joining a club

1. The student opens Clubs from the HUD and sees school clubs that allow joining or a Join a club button.
2. The student picks a club and presses Request to join, or enters a teacher-provided club code. A teacher-created open club can accept at once. A student-created club needs teacher approval.
3. The request waits. The student sees "Waiting for teacher approval" and can cancel.
4. After approval, the club page shows the emblem, members, and the weekly mission. There is no chat or comment box.
5. The student presses Start mission. Learning events that are verified online add points until the member cap of 60 is reached.
6. When the club reaches the target, the server marks the mission complete and grants the cosmetic emblem tier and banner. Members with at least 10 points get the contributor badge.
7. On Monday, the mission resets. The club leaderboard recalculates from the week's active members.

If the teacher later turns clubs off for the class, membership is paused and the club page is hidden without deleting earned badges.

### Flow 8. Adding a friend

1. The teacher turns on Friends for the class. The student sees Friends on the HUD.
2. The student opens Friends > Add classmates and filters by display name. Only classmates appear.
3. The student presses Add friend. The other student gets a request count on the Friends button and opens Requests.
4. The other student presses Accept or Decline. On accept, both lists show each other.
5. The friend row shows level and public mastery summary. Visit and Challenge become available if the friend allows them.
6. If the friendship ends, leaves the class, or is blocked, both sides lose the Visit, Challenge, and friend ranking entry. The blocked student is not notified by the system.

Safety path: if a request or visit feels wrong, the student presses Block or Report. The teacher sees the report in the moderation queue.

### Flow 9. Visiting another island

1. The student opens Friends and presses Visit on an accepted friend.
2. The server checks that friends are on for both classes, the visit is allowed, and the friend has shared the island. It returns a read-only island snapshot: buildings, levels, positions, decorations, theme, and public profile summary.
3. The game opens in Visit mode with a "Visiting [name]" banner. There is no Study, Build, resource shelf, or placement bar.
4. The student drags, pinches, zooms, and selects a building to see its name and level. Nothing can be moved, bought, or changed.
5. Back to my island restores the student's own view and camera state. A private or missing island shows "This island is not available to visit."

No real-time presence, chat, or changes to the friend's island happen in Visit mode.

### Flow 10. Completing a quest

1. A quest appears in Missions > Quests when its start condition is true. Progress starts at zero or from already valid past events where the rule allows (for example a one-time beginner quest).
2. The student learns, builds, or joins an allowed activity. The same server event updates quest progress.
3. When progress reaches the target, the quest shows Complete and a Claim button. The HUD badge increases.
4. The student presses Claim. The server checks that the quest is complete and not claimed, pays the reward once, and marks it claimed.
5. The reward animates and the quest moves to the Completed group. For an achievement, the badge appears on Profile. For a weekly quest, unclaimed rewards remain for 7 days after the week closes.

If the claim request times out, the student presses Claim again. The idempotency key prevents a second reward.

### Flow 11. Advancing to a new level

1. The student earns XP from learning or building. The HUD XP bar fills smoothly.
2. When XP reaches the next-level requirement, the server applies the level up in the same transaction as the reward. XP carries over, and the level up gives +40 coins and +1 gem, up to level 30.
3. Confetti plays at the castle (unless reduced motion is on). A toast names the new level and reward.
4. The server checks the unlock table. New buildings, decorations, zones, and themes become available. The level card's "Next:" line updates.
5. The student can open Build to see the new items or Study to continue. Nothing is taken away and no island item moves.
6. At level 30 the bar switches to Island Stars. Further XP adds stars and badges only, with no more level-up resources.

### Flow 12. Teacher assigns an educational activity

1. The teacher signs in with the school account and opens the class.
2. For new content, the teacher opens Content, creates a lesson or quiz, previews it, and publishes it. Validation must pass. For existing content, the teacher can assign it directly.
3. The teacher opens Assignments > Create. They choose the class and target (whole class, group, or one student), add a lesson or quiz, set the due date in class timezone, and choose attempts and late-work rules.
4. The teacher presses Preview to see the student view, then Publish.
5. The server creates the assignment and links the chosen published versions. Students get an in-app To-do badge on their next screen load or focus. No external notification is sent in P1.
6. The assignment appears in the teacher's result view with all targeted students marked Not started.

Error path: a draft item cannot be assigned. The composer says "Publish this lesson first" with a direct link. Publishing twice is blocked by an idempotency key.

### Flow 13. Student completes an assigned activity

1. The student opens To-do from the HUD badge, sees the assignment with subject, type, due time, and teacher name, and presses Start.
2. The server creates a study session pinned to the assignment version. If a previous session is open, Continue resumes the next unanswered question.
3. The student completes the lesson or quiz. Each answer is submitted to the server, scored there, and saved with the assignment and question version. Feedback and explanations show at once.
4. At the end, the summary shows score, first-time and practice counts, rewards, and mastery change. The first completion bonus (+10 XP, +15 coins) is paid once if the assignment is finished for the first time.
5. The To-do card changes to Done. The teacher's result view updates from the same records: completion, score, time, and per-question results. The teacher can open the student detail to see what needs teaching next.
6. If the due date passes, the assignment closes or stays open for late work according to the teacher's rule. Late work is marked Late.
7. If the connection drops, answers are saved locally and upload on reconnect with the same keys. Offline work counts for mastery and island rewards after sync but adds no Learning Score. The teacher sees the Offline synced label.

---

## 6. Game economy and reward model

### 6.1 Economy goals

1. Learning pays more than any bonus system. Daily tasks, quests, clubs, and leagues are support, not the main income.
2. A student who repeats mastered questions cannot farm wood, stone, gems, or league points.
3. A student who misses a day loses no saved progress and cannot buy a streak.
4. Resources have clear uses at every stage. No resource becomes useless after the first week.
5. Rewards cannot be bought with real money and cannot be sent between students.
6. A wrong answer gives useful feedback, not a fine. It pays nothing, and the explanation is always free.

### 6.2 Existing rules to keep

| Action | Current rule | Change in this plan |
| --- | --- | --- |
| New student start | Level 1, 0 XP, 45 coins, 6 wood, 2 stone, 0 gems. | Keep. |
| First correct answer, new question | Coins `round((15 + 5 x min(streak - 1, 3)) x (1 + town bonus / 100))`; 1 wood; 1 stone on the 2nd and 4th correct answer of a round; 10 XP. | Keep. The server applies it. |
| Correct answer on a question already answered correctly | Half coins (rounded), 5 XP, no wood, no stone, no round gems. | Keep. Call it a practice answer everywhere. |
| Wrong answer | Streak resets to 0. No resource reward. Correct answer and explanation are shown. | Keep. Save the mistake for review. |
| Round gems | 5 first-time correct gives 2 gems; 4 or more first-time correct gives 1 gem. | Keep. Based on stable question ID and first correct record. |
| Town bonus | +20% from 4 fixed structures; +5% for each placeable building at level 1 or higher; maximum +85%. Sky Castle adds none. Upgrades add none. Decorations add none. | Keep. |
| Build or upgrade | +25 XP. New building adds +5% town bonus. | Keep; construct immediately. |
| Level up | +40 coins and +1 gem; XP carries over. | Keep until level 30. After 30, stars only. |
| XP curve | Next level needs `60 + 35 x (level - 1)`. | Keep. Levels 1 to 30 need 15,950 total XP. |
| Building costs | Base cost at level 1; level 2 = 60% of base; level 3 = 95%; coins, wood, stone rounded up to 5. Gems follow current rule. | Keep current catalog values. Tune only with a written decision. |

### 6.3 New reward sources and limits

| Source | Trigger | XP | Coins | Wood | Stone | Gem | Cap or repeat rule |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Lesson first completion | All required sections and knowledge check pass. | +25 | +20 | +1 | 0 | 0 | Once per lesson ID and student. Replays give no bonus. |
| Teacher assignment first completion | Submit all required items the first time. | +10 | +15 | 0 | 0 | 0 | Once per assignment and student; late work still counts unless the teacher disallows it. |
| Daily Warm-up | 5 first-time correct answers in the suggested topic or Mixed. | 0 | +30 | 0 | 0 | 0 | Daily; once per task. |
| Daily Focus | Finish one lesson or assigned quiz with 80% first-time correct. | 0 | +35 | +1 | 0 | 0 | Daily; once per task. |
| Daily Stretch | 4 of 5 Medium or Hard unseen questions correct in one set. | 0 | +40 | 0 | +1 | 0 | Daily; once per task. |
| Daily all three | All 3 daily tasks complete on the same class day. | 0 | 0 | 0 | 0 | +1 | Daily; once. |
| Weekly missions | 3 active weekly missions (for example 2 assignments, 3 lessons, 150 score). | 0 | up to 180 total | up to 3 total | up to 3 total | up to 1 total | Weekly; 3 missions; claim within 7 days after week end. |
| Quest chain | Fixed one-time quests in Section H. | 0 | per quest table | per quest table | per quest table | per quest table | Once per quest. Beginner chain total: 160 coins, 4 wood, 1 stone, 1 gem across many sessions. |
| Achievement | Badge trigger. | 0 | 0 | 0 | 0 | 0 | Cosmetic badge only. |
| Level milestone | Level 2, 5, 10, 20, 30. | 0 | 0 | 0 | 0 | 0 | Fixed cosmetic frame, flag, or decoration variant once. |
| League week | Final tier. | 0 | 0 | 0 | 0 | 0 | Profile trophy/badge only. |

No row pays for login, time online, a wrong answer, a club invitation, a friend request, or a profile visit.

### 6.4 XP and level schedule

The curve is unchanged. Table 6A shows the early levels and the level 30 target.

| Level start | XP needed for next level | Total XP to reach the next level |
| --- | --- | --- |
| 1 | 60 | 60 |
| 2 | 95 | 155 |
| 3 | 130 | 285 |
| 4 | 165 | 450 |
| 5 | 200 | 650 |
| 8 | 305 | 1,460 |
| 10 | 375 | 2,175 |
| 15 | 550 | 4,575 |
| 20 | 725 | 7,850 |
| 25 | 900 | 12,000 |
| 29 to 30 | 1,040 | 15,950 |

At 10 XP per first correct answer, the early levels come quickly. Later levels need lessons, assignments, and building work as well as answers. A student can reach the main unlocks (level 8) without social features and without daily tasks.

### 6.5 Resource balance and sinks

| Resource | Faucets (earned) | Sinks (spent) | Balance check |
| --- | --- | --- | --- |
| Coins | Every first correct answer and half for practice; lessons, assignments, daily tasks, quests, level up. | Buildings, most decorations, paths, water kits, themes need coins. | A new student can afford the first Windmill (60 coins, 8 wood) in at most 2 good first-time rounds. Coin income stays useful for late cosmetics. |
| Wood | 1 per first-time correct answer; lesson, daily, quest bonuses. | Buildings, decorations, bridge, water kits. | First 2 rounds give at least 10 wood from new answers, enough to start the first building. |
| Stone | 1 on the 2nd and 4th correct answers of a round; daily and quest bonuses. | Buildings, bridge, water kits, decorations. | Stone is slower than wood by design. Building costs use it at Medium and Hard levels; no core unlock is blocked by zero stone. |
| Gems | 1 or 2 for 4 or 5 first-time correct in a round; level up; daily all-three; some quests. | Special building upgrades and premium cosmetics/themes. | A student who never finishes a 4-correct round still gets level-up gems. Core buildings never require more gems than available from normal first-time play by that level. |

Balance test rules for P4 and P5 (automated simulation, not guessing):

1. Simulate 4 profiles for 12 school weeks: 10 minutes/day, 20 minutes/day, 40 minutes/day, and a repeat-only farmer. Use the real reward functions and catalog.
2. The repeat-only farmer must earn 0 wood, 0 stone, 0 gems, and 0 Learning Score after all questions in a topic are mastered. Coin practice income must stay below a new-question player at the same time.
3. Bonus rewards (daily, quests, weekly) must be at most 35% of total coins for the 20-minute profile over the 12 weeks. If they pass that share, lower bonus amounts before adding more sinks.
4. Every normal level unlock must be affordable within one to two school weeks after reaching the level for the 10 to 20 minute profiles. A learning-only player must reach level 8 within 8 to 10 weeks of regular use.
5. Gem income must cover at least one level-3 special building upgrade by week 8, and gem sinks must remain available after week 12 through themes and cosmetics.
6. No wallet may go negative. No reward transaction may repeat after a retry or page refresh.
7. All numbers must be tested with the shared balance file, not copied into test scripts.

### 6.6 Weekly bonus ceiling

For one student in one week, the planned bonus ceiling is:

- Daily tasks: 105 coins x 7 = 735 coins, 7 wood, 7 stone, 7 gems (if all 3 tasks are finished and claimed every day).
- Weekly missions: 180 coins, 3 wood, 3 stone, 1 gem.
- Quests: one-time only, not repeatable weekly.

If tests show that a perfect daily player gets too many coins or gems from bonus systems, lower the daily amounts. Do not remove the daily cap or add a resource that only bonuses can buy.

### 6.7 Anti-exploit rules

| Risk | Rule |
| --- | --- |
| Repeated easy questions | First-correct material and gem rewards happen once per stable question ID. Practice pays half coins and XP, no materials, no gems. Mastery and Learning Score ignore repeats. |
| Editing a question to farm it | Edits create a new version under the same question ID. First-correct status stays. |
| Duplicate requests or double click | Every write has an idempotency key and a unique database constraint on the reward source. The server returns the first result. |
| Client sends a fake reward | The server calculates rewards. The client sends an action and an ID, never a coin or gem amount. |
| Fake purchases or bad prices | The server reads the catalog price and checks unlock, balance, ownership, and spot. The client never sends price. |
| Clock or time zone change | Daily and weekly keys come from the server and the class time zone. A device time change does nothing. |
| Offline cheating for league points | Offline answers never add Learning Score or club points. After sync they pay normal island rewards if first correct. |
| Answer key reading in the browser | Online questions do not send the answer key with the first question payload. A determined user can still inspect cached offline content; that is why offline work has no league points and social features have no stakes. |
| Multiple accounts or sharing | Accounts are class seats. Shared PIN use is handled by the teacher (reset PIN, review flags), not automatic bans. No trading means little gain from extra accounts. |
| Teacher creates a reward via content | Teachers can make questions and lessons, but rewards use fixed templates in the balance file. They cannot set coin or gem amounts. |

### 6.8 What resources are not

- They are not a grade, a behavior score, or a measure of intelligence.
- They are not transferable, sellable, or redeemable for real goods.
- They do not unlock a required educational activity. A student can always study and complete assignments, whatever their balance.

---

## 7. Student progression system

### 7.1 Four progress tracks

| Track | What it shows | How it moves | Reset |
| --- | --- | --- | --- |
| Island level and XP | Personal game progress and unlocks. | First-correct answers, practice at half XP, lessons, assignments, building work. | Never resets; level 30 cap, then stars. |
| Mastery | What the student actually knows by skill, topic, and subject. | First correct answers weighted by difficulty; review flags. | Recovers and improves with review; does not fall from repeated answers. |
| Learning Score and league | Weekly learning effort and recognition. | Verified online first-correct answers, lesson completions, assignment completions; daily and weekly caps. | Every Monday at 00:00 class time. |
| Rewards and badges | Recognition, quests, cosmetics, certificates. | Learning events and chosen goals. | One-time mostly; weekly missions reset. |

These tracks have different jobs. A student can have high Island XP from building and still need topic review. The Profile shows both without hiding one behind the other.

### 7.2 Island level band

| Level band | Main unlock experience | Student-facing label |
| --- | --- | --- |
| 1 to 2 | First buildings, first lesson, first decoration, Sunny Orchard. | New Builder |
| 3 to 5 | Library, Gold Mine, Laboratory, Watchtower, Crystal Grove, first paths and water. | Island Maker |
| 6 to 9 | Academy, Observatory, Floating Sky Islets, Festival Garden, bridges, pond, lanterns. | Town Planner |
| 10 to 19 | All core systems; star lantern, themes, more cosmetics and mastered topics. | Island Architect |
| 20 to 29 | Theme unlocks, mastery badges, league tiers. | Island Master |
| 30+ | All levels reached; Island Stars for each full XP bar. | Island Legend |

Labels are cosmetic text; they do not change permissions or rewards.

### 7.3 Mastery states and what comes next

| State | Score | Meaning | Typical next action |
| --- | --- | --- | --- |
| Not started | No attempts | No evidence yet. | Start with a lesson or easy practice. |
| Learning | 1 to 49% | First ideas are forming. | Short lesson and practice mistakes. |
| Practicing | 50 to 79% | Many questions are correct; some still need work. | Mixed practice at current difficulty. |
| Mastered | 80 to 100% | Most of the published skill is known. | Hard review and a different topic. |
| Review suggested | Any state with a recent review miss | A known question was missed recently. | One short review set for that skill. |

Mastery is not a grade. It is a private map for choosing what to study. The teacher sees it to plan teaching; classmates do not see wrong answers or low scores.

### 7.4 Progression rhythm

A normal 10 to 20 minute session:

1. Open the island and see the task chip and any assignment.
2. Start one suggested lesson or practice round.
3. Answer 5 questions with explanations. See resources and mastery change.
4. Claim a finished task or quest.
5. Spend a little on a building, upgrade, or decoration, or leave it for later.

A normal week:

1. Complete 2 to 3 assignments or lessons.
2. Finish 2 to 3 quick rounds.
3. Complete several daily tasks; daily use is optional.
4. Join one club mission or optional friend challenge if the class has it on.
5. Earn a Learning Score under the daily and weekly caps.

A normal term:

1. Master several topics and complete courses.
2. Unlock all zones and build all 13 buildings.
3. Reach level 10 to 20 through regular work.
4. Earn badges and optional league tiers.
5. Receive a teacher-issued learning certificate if the school chooses.

### 7.5 Student understanding and agency

- Every screen shows progress in whole numbers and words (for example "Practicing 62%") next to color bars.
- The Profile says what changed since last week: lessons completed, mastery gained, badges earned.
- The student can choose any available subject for practice. Assignments and next steps guide but do not lock the Study screen.
- A teacher can see how progress relates to the class plan. A student can see why a next step is recommended.
- If a teacher wants to reset a student's island, that is an audited teacher support action with confirmation. It is not done silently.

---

## 8. Teacher platform integration

### 8.1 Current state and target

The current teacher app is a local question bank tool. It has no server, sign-in, class, or student data. The game has its own local save and imports a JSON file exported by the teacher app.

The target keeps both apps and adds a shared server. The teacher app becomes the planning and authoring workspace. The student app becomes the learning and island workspace. Both read and write the same server records.

```text
Before P1 (now)                         After P1 and P2
teacher browser bank (JSON)             Teacher app -> API -> PostgreSQL (canonical content, classes, results)
game browser save (JSON)                Student app -> API -> PostgreSQL (learning, economy, island)
JSON file is the only bridge            Both apps read the same question and lesson versions.
```

### 8.2 Roles and permissions

| Role | Can do | Cannot do |
| --- | --- | --- |
| Student | Study, take assigned work, earn rewards, build own island, manage own profile and privacy, use class social features when on. | See other students' private results, edit catalog, see answer keys before answering, join another class without a code, change rewards. |
| Teacher | Manage own classes, roster, assignments, class settings, and moderation; view learning results for students in own classes; author and publish own content. | See classes outside their school membership, read private notes of other teachers, change a student's wallet directly without an audited support action. |
| Content reviewer (optional, later) | Review and publish shared school content. | View student records unless also a class teacher. |
| School administrator (optional, later) | Manage school settings, teacher accounts, classes, retention, and audits. | See student answers without a school policy reason. |

The server checks permission on every request. Database row-level security is a second guard. The UI hiding a button is not a permission check.

### 8.3 Single source of truth for content

1. Teachers write questions, lessons, and courses as drafts in the teacher app. Drafts have an owner, scope (class or school), and edit rights.
2. Publishing creates an immutable **version**. A published version stores the complete question text, choices, answer, explanation, skill links, difficulty, and language. A lesson version stores its sections, objectives, media references, and linked question versions.
3. An assignment pins the published version IDs it uses. A later edit creates a new version and does not change a running assignment or old results.
4. The student app loads only published content for its class, plus the exact pinned versions in its assignments. It never maintains a second editable bank.
5. Attempts store the question version ID, chosen answer, correctness, and the reward rule version. The teacher view reads the same attempt rows as the student Profile.
6. The existing JSON file becomes an import/export and backup format. Teacher import creates drafts and runs the same validation. Export creates a file from published or selected drafts. It is not a second live database.
7. The shared starter bank `shared/questions.json` is loaded once as the school's starter library in P1. New edits happen in the database.

**Why one source matters:** today a teacher can export a file, a student imports it, and later the teacher changes the bank again. The two copies can drift. With one server store, a teacher can see that a student finished an assignment against a known version, and every report refers to that same version.

### 8.4 Question and lesson lifecycle

| Status | Student can see it? | Can edit? | Can assign? |
| --- | --- | --- | --- |
| Draft | No | Yes, author and editors. | No. |
| In review | No | Reviewer can comment or approve. | No. |
| Published | Yes, when in a published lesson, assigned, or in an allowed subject pool. | Not directly. Edit creates a new draft version. | Yes. |
| Archived | In old results only. | No, except restore to draft. | No new assignments. |

Publishing checks:

- Question: unique ID, subject, skill, difficulty, type, text, 2 to 6 different choices, valid answer index, explanation present, and supported type.
- Lesson: title, subject, unit, at least one objective, at least one required section, at least one knowledge-check question, valid pass mark, and alt text on every non-decorative image.
- Quiz: at least one question, all questions published or owned by the author, and an optional time limit in minutes.

A teacher can unpublish an item. Existing assignments keep the pinned version, and the teacher can choose to close them. New students cannot start old unpublished content unless they already have an open pinned assignment.

### 8.5 Assignments

- An assignment belongs to one class and one teacher, and targets the whole class, a group, or selected students.
- Items can be a lesson, a quiz (ordered or shuffled), or a practice set for a skill. At least one item is required.
- Settings: title, optional short instructions, due date and time in class timezone, optional available-from time, attempts allowed (1 to 3 or unlimited), late-work rule (allow, mark late, or close), question order, and "show answers after submit" toggle. Showing answers is on by default because feedback is part of learning.
- Publishing an assignment creates student assignment records. Re-publishing edits creates a new revision only if no student has started; after any attempt starts, changes require a new assignment. This protects fairness.
- The student sees only their own assignment status. The teacher sees all targeted students.
- In-app reminder: the To-do badge and an "Assignments due" card appear when the student opens the app. P1 has no email or push notification to students. A later phase may add guardian or school-approved notices.

### 8.6 Results and class analytics

The teacher gets these views from the same database records:

| View | Data | Source records |
| --- | --- | --- |
| Class overview | Assignments completed, average first-attempt accuracy, mastery distribution, students needing help, open reports. | Assignments, sessions, attempts, mastery, moderation reports. |
| Assignment result | Completion by student, first-attempt accuracy, attempts, late flag, per-question accuracy. | Assignment targets, study sessions, attempts. |
| Student detail | Lesson completion, quiz history, skill mastery, review flags, reward ledger summary, private teacher notes. | Lesson progress, attempts, mastery, ledger. |
| Content quality | Questions with low first-attempt accuracy, unanswered items, questions that need explanation. | Attempts joined to question versions. |
| Export | CSV of a selected class or assignment with student display name, seat label, status, score, and dates. No answer keys for students. | Result views. |
| Privacy and audit | Who viewed or changed a record, teacher support actions. | Audit log. |

Analytics rules:

- Show sample size. A question with fewer than 5 attempts is marked "too few attempts to judge".
- Do not label a student with a permanent ability level. Use "needs practice now" and link to the skill.
- Time on task is shown only as a simple activity duration for a session and is never used as a reward, grade, or ranking.
- A teacher can see the reason for a reward or score without reading source code.

### 8.7 Teacher workflows

1. **Set up a class:** sign in with school SSO -> create a class -> add or import students -> print login cards -> choose social switches (all off by default) -> choose class time zone.
2. **Prepare content:** open Content -> add a question, lesson, or quiz -> preview -> fix validation -> publish -> optionally share with the school library.
3. **Assign:** open the class -> Create assignment -> choose items and targets -> set due date -> preview -> publish.
4. **Monitor:** dashboard shows not-started and low-accuracy students -> open assignment results -> assign a follow-up practice set to a group.
5. **Support:** open a student -> review mastery and attempts -> reset PIN or add a private note -> use an audited support action only when needed.
6. **Safe social:** enable only the social features the class is ready for -> review club names and requests -> review reports within the school policy time.

### 8.8 Migration from the local prototype

- **Teacher bank:** after the first teacher sign-in, the app offers "Import the question bank from this browser". The saved local bank is validated and saved as the teacher's draft library. A teacher can import from a file too. Nothing is published or shared without confirmation.
- **Student progress:** after the first student sign-in, the app offers to move the existing local island save to the account. Buildings, positions, decorations, learning counts, first-correct records, and settings move. If the account already has progress, the student chooses which copy to keep; there is no silent merge.
- **Question bank used by a student:** the imported file `study-island-questions-v1` stays on the device until a teacher publishes server content. The student is told which bank is active. In P1, if the class has no server content, the class teacher can adopt the file into the class library.
- The old local keys stay readable for one school term so no progress is lost. A clear banner says when the account is the source of truth.

---

## 9. Technical architecture

### 9.1 Recommendation in one page

Keep the working apps. Add one TypeScript API and one PostgreSQL database.

| Decision | Recommendation | Reason |
| --- | --- | --- |
| Student client | Keep Three.js + TypeScript + Vite. | Working 3D game and tests. A Unity rewrite would add years of work without a learning gain. |
| Teacher client | Keep React + TypeScript + Vite; add a router when the app has more than one page. | Existing question tools work and are tested. |
| Server | One modular TypeScript API using Fastify and Node.js 22. | Small team, same language as both apps, clear modules, easy deployment. |
| Database | PostgreSQL 16 or newer, SQL migrations, Drizzle ORM. | Strong transactions, constraints, and relational records for ledger, learning, and classes. |
| Shared rules | New pure TypeScript packages: `learning-core` and `contracts`. | One copy of reward rules, balance values, validation, and API types. |
| Student offline data | IndexedDB cache and a sync queue. Existing localStorage save is migrated. | Study and island work on weak school networks. |
| Media and static files | Object storage plus HTTPS CDN for images and built apps. | Keeps the API small and makes lesson images fast. |
| Background work | A worker process from the same code base using PostgreSQL jobs. | Daily tasks, weekly snapshots, retention, and cleanup without a second system. |
| Real-time | No WebSocket service in the first release. Refresh on action, on focus, and every 30 to 60 seconds on social boards. | Simpler and enough for class-sized use. |
| Deployment | One managed API container plus managed PostgreSQL, with daily backups. | Small pilot needs low operations cost. Add replicas later. |
| Unity port | Freeze in planning. Keep `unity-game/` as an empty reference. | Unity is not installed, the web game is ahead, and a second client doubles every feature. |

### 9.2 Target components

```text
Student app (WebGL)                 Teacher app (React)                School admin (later)
- 3D island and camera              - Dashboard / classes               - school settings
- HUD and panels                    - Roster / student detail           - audits, retention
- learning-core UI adapter          - Content editor / library
- offline cache + sync queue        - Assignments / results
        |                                   |
        +-------------- HTTPS / JSON -------+
                            |
                  API (Fastify, TypeScript)
        +-------------------+--------------------+
        | Auth | Classes | Content | Learning | Economy | Island | Social | Assignments | Moderation
        |              one transaction boundary per command                 |
        +----------------------------------------+
                            |
                      PostgreSQL 16
        +-------------------+--------------------+
        | canonical content versions, users, attempts, ledger, island, social records |
        +----------------------------------------+
                            |
             Worker: daily tasks, weekly snapshot, cleanup, certificates
                            |
                  Object storage / CDN (images, PDFs, static apps)
```

#### Module ownership

| Module | Owns | Main dependencies |
| --- | --- | --- |
| Identity and access | Accounts, sessions, class membership, roles, PIN reset. | PostgreSQL. |
| Classes | Classes, enrollment, class settings, time zone, join codes. | Identity. |
| Content | Questions, courses, units, lessons, versions, publication, media links. | Classes for scope; object storage for images. |
| Learning | Study sessions, attempts, lesson progress, mastery, recommendations. | Content, classes, learning-core. |
| Economy | Wallets, ledger, quests, daily tasks, achievements. | Learning, island catalog, learning-core. |
| Island | Catalog versions, owned items, layout commands, themes, snapshots for visits. | Economy, content catalog. |
| Assignments | Assignment definitions, targets, due rules, result views. | Content, learning, classes. |
| Social | Friends, blocks, reports, clubs, missions, leaderboards. | Learning, classes, moderation. |
| Moderation | Name checks, reports, club approval, teacher actions. | Classes, social. |

Each module exposes plain service functions. A command that changes learning and rewards runs in one PostgreSQL transaction. For example, `submitAnswer` writes the attempt, first-correct record, ledger entry, wallet update, mastery update, quest progress, and score event together.

### 9.3 Technology choices and changes

| Area | Current | Target | Why |
| --- | --- | --- | --- |
| Package layout | Two separate apps, copied validators. | Keep both app folders; add an npm workspace root with `packages/contracts` and `packages/learning-core`; add `server/` and `worker/` (or one `server` package with two entry points). | One rule set, one balance file, and shared tests. |
| Validation | Hand-written checks in two apps. | Zod schemas in `contracts`; question file format v1 remains accepted by a parser; v2 adds skills and optional fields. | No drift; clear errors. |
| Student save | localStorage version 2. | Server account plus IndexedDB cache; localStorage is only a small device-preference store. Import the v2 save once. | Multi-device and recovery. |
| API client | None. | Typed client generated from the OpenAPI document or shared contract. Only `services/api/` calls `fetch`. | Prevents UI code from inventing request shapes. |
| Teacher routing | One page, three tabs. | React Router with real pages: Dashboard, Classes, Content, Assignments, Settings. Keep the import/export tools under Content. | Support links, refresh, and browser Back. |
| Student UI screens | Panels in one page. | Keep the island as one page. Add panels and a small state store written in TypeScript (no framework needed yet). If panel state becomes hard to follow in P4, move to a small component layer after a design review. | Do not rewrite the game UI before it is needed. |
| PWA and offline | None. | Service worker for app shell and cached lesson assets in P2; IndexedDB queue in P1. | Weak school networks. |
| API framework | None. | Fastify, Zod request validation, OpenAPI document, structured logs, request ID. | Boring, fast, well understood. |
| Tests | Vitest + custom CDP scripts. | Vitest for units, API integration tests with a real test database, Playwright for browser checks in P2. Keep existing CDP checks until Playwright covers them. | Reliable cross-browser checks. |
| Hosting | Local Vite servers. | Static app hosting behind HTTPS, API container, managed PostgreSQL with backups, object storage/CDN. Local Docker Compose for development. | A small team can run it. |

Do not add a microservice for each feature, a graph database, a message broker, or Redis in the first release. PostgreSQL transactions, indexes, and a job table cover the pilot. Add Redis only for rate limiting or session caching when measured load needs it.

### 9.4 Source of truth and data flow

#### Content flow

1. Teacher saves draft content through the Content module.
2. Publish validates and writes an immutable version row plus a mutable head pointer.
3. Assignment pins version IDs.
4. Student session fetches only needed published content, without answer keys.
5. Attempt rows store the question version and the reward rule version.
6. Teacher reports read the attempt and mastery tables, not a copied report table. Weekly leaderboards are the only derived tables.

#### Online answer command

```text
Student selects choice
  -> POST /v1/sessions/:id/attempts { questionId, chosen, clientAttemptId, idempotencyKey }
  -> API checks membership, session open, assignment window, and duplicate key
  -> server loads question version, checks answer
  -> one transaction:
       insert attempt
       upsert first-correct state (only first correct earns materials)
       call learning-core.calculateReward
       insert ledger rows + update wallet
       apply XP, level, unlocks
       update mastery and score event (capped)
       update quest and daily progress
       update assignment status (after last item)
       mark idempotency key complete
  -> response: correct, correct answer, explanation, reward, practice flag, level, progress
```

The browser never receives the answer or explanation before it submits an answer for that question. Lesson text and cached offline assets are the only content stored before a session.

#### Offline flow

1. Device stores a content package signed with the class and content version: draft-free published lessons, cached images, and practice questions. The package includes answer keys only inside the local cache.
2. Offline, the student answers locally. The client saves attempts with `clientAttemptId` and shows provisional practice-level feedback. Local rewards are treated as pending.
3. On reconnect, the client sends all pending attempts in order with idempotency keys. The server scores them from the stored question versions and replies with final results.
4. The server pays the normal first-time or practice reward difference, updates mastery, and marks the attempts `offline_synced`. It adds no Learning Score, club points, or league points.
5. If content was unpublished or an assignment closed while offline, attempts stay as learning history where allowed. The screen explains which items cannot count. Answers are never thrown away silently.

#### Island layout flow

- Each student has one island state row with a `revision` number.
- Place, upgrade, and move commands send the current revision and an idempotency key.
- The server checks catalog version and ownership and applies the command in a transaction. The revision increases by one.
- A stale revision returns HTTP 409 with the latest layout. The client shows "Your island changed on another device" and reloads the island. Local queued commands are not replayed blindly.
- Only the item ID, position, rotation, and level are stored. The 3D meshes and shaders stay in client code.

### 9.5 Shared packages and repository changes

```text
packages/
  contracts/       Zod schemas, API types, question-bank v1/v2 parser, error codes
  learning-core/   balanced reward functions, mastery, Learning Score, checks, daily rules
server/
  src/             API modules, database schema and migrations, auth, routes
  worker/          job entry point: daily tasks, weekly snapshot, cleanup
  tests/           unit and integration tests
island-game/       existing student app, updated to use contracts + API + offline cache
teacher-platform/  existing teacher app, updated to use contracts + API + router
shared/            questions.json starter file (kept as seed/export input)
unity-game/        frozen skeleton, no active work
```

Rules:

- Move balance values from `island-game/src/core/balance.ts` to `learning-core`. The old import path can re-export during migration so existing tests keep working until moved.
- `contracts` is the only place for the question-bank schema. Both apps and the server import it. The v1 format remains valid input.
- Pure rules still have no DOM, no database, and no network imports. They are covered by Vitest.
- Package versions and the OpenAPI document are checked in CI. A breaking contract change needs a new `/v2` route or a documented migration.

### 9.6 API outline

All routes use JSON over HTTPS and return a stable error shape: `{ code, message, field?, retryable }`.

| Area | Routes | Notes |
| --- | --- | --- |
| Auth | `POST /v1/auth/teacher/start`, `/callback`, `POST /v1/auth/student/join`, `POST /v1/auth/logout`, `GET /v1/me` | Session cookie; student join uses class code, seat, PIN. |
| Profile and settings | `GET/PATCH /v1/me/profile`, `GET/PATCH /v1/me/settings` | Privacy fields validated against class policy. |
| Classes | `GET/POST /v1/classes`, `GET/PATCH /v1/classes/:id`, `GET/POST /v1/classes/:id/students`, roster import, PIN reset, login cards | Teacher only, class-scoped. |
| Content | `GET/POST /v1/content/questions`, `GET/PATCH /v1/content/questions/:id`, publish/archive; lesson and course routes; `POST /v1/content/import` | Draft and published version rules. |
| Assignments | `GET/POST /v1/assignments`, `GET/PATCH /v1/assignments/:id`, `GET /v1/assignments/:id/results`, `GET /v1/me/assignments` | Student sees own targets only. |
| Study | `POST /v1/sessions`, `GET /v1/sessions/:id`, `POST /v1/sessions/:id/attempts`, `POST /v1/sessions/:id/submit`, `GET /v1/me/history` | Session creation returns questions without keys. |
| Lessons | `GET /v1/lessons/:id`, `POST /v1/lesson-progress/:id`, submit knowledge check | Cacheable content package. |
| Island | `GET /v1/me/island`, `POST /v1/me/island/commands`, `GET /v1/catalog`, `GET /v1/islands/:studentId/visit` | Layout commands, read-only visit. |
| Rewards and missions | `GET /v1/me/wallet`, `GET /v1/me/ledger`, `GET /v1/me/missions`, `POST /v1/me/missions/:id/claim` | Idempotent claims. |
| Social | Friends, blocks, reports, clubs, club missions, leaderboard routes | All scoped to class or school. |
| Teacher analytics | Class overview, student detail, export CSV, certificate issue | Class-scoped; audited. |

Responses use keyset pagination for long lists (history, ledger, banks). Lists default to 25 rows and allow 100. Every POST that can change state accepts an `Idempotency-Key` header or request field and stores the completed response for at least 24 hours.

### 9.7 Authentication, permissions, and security

#### Accounts

- **Teachers:** school SSO through OIDC (Google Workspace or Microsoft Entra ID) is the main path. A school without SSO can use an email sign-in link. Passwords are not stored by Study Island in either case. Teacher sessions expire after 12 hours or 8 hours idle.
- **Students:** the teacher creates a seat with a seat label, login name, and one-time PIN. A student signs in with the class code, seat, and PIN. No student email, phone number, or birth date is collected. A teacher can reset a PIN. PINs are hashed with Argon2id. Join codes and PINs are rate-limited by seat and source address.
- School SSO for students can be added later through the same OIDC path if a school wants it.
- No public account creation. Only a teacher or school creates a class and seats.

#### Sessions and requests

- Sessions use a random opaque token in an `HttpOnly`, `Secure`, `SameSite=Lax` cookie. Only a hash of the token is stored on the server.
- State-changing requests need a same-origin check and an anti-CSRF token or custom header. CORS allows only the two known app origins.
- Every request runs role and class permission checks in the service layer. PostgreSQL row-level security repeats the class scope as a second guard.
- A student can read only their own records, their class's public content, allowed peer summaries, and enabled social data. A teacher can read only assigned classes and their school's content allowed by scope.
- Teacher support actions such as wallet correction, PIN reset, progress reset, or student removal require an explicit reason and go into the audit log. Routine teachers cannot edit wallets.
- Access-control tests cover every role and route, including changing an ID in a URL (IDOR tests).

#### Application security

- HTTPS only with HSTS. Strong Content Security Policy; no third-party scripts or trackers in the student app. Static files and API use separate origins or a clear same-site setup.
- Lesson text is stored as structured fields, not raw HTML. Sanitize any allowed markup on render. Images are checked for type and size, stored outside the app origin, and served from CDN with safe headers.
- Limit request body size, roster import size, and file size. Rate-limit sign-in, PIN attempts, answer submits, claims, reports, and friend requests. Default: five failed PINs lock a seat for 10 minutes; teacher unlock can clear it.
- No student free text in social surfaces. Fixed actions only. Club names and emblems require teacher approval.
- Logs do not contain PINs, session tokens, or full answers. Error reports contain request ID, code, and a safe message, not personal content.
- Dependency lockfiles, secret manager or environment secrets, database backups with encryption, least-privilege database users. Run an access-control review and a security test before the pilot.

#### Privacy and compliance

- Collect the minimum: teacher name and school sign-in ID; student display name, seat label, avatar, class, learning records, island records, and settings. No student email or birth date.
- The school or teacher decides the legal basis and consent process for their region. The plan does not claim legal compliance until a privacy review confirms it.
- The student app shows no third-party analytics. Product metrics use privacy-safe counts on the server or a self-hosted analytics tool after review.
- The student data deletion and export path is tested before the pilot. Audit records needed by the school are kept according to the retention policy.
- Teacher notes and moderation records have access controls and a retention date.

### 9.8 Offline play and synchronization

| Data | Cached offline? | Can change offline? | Sync rule |
| --- | --- | --- | --- |
| Island scene and catalog | Yes, last catalog version. | Layout commands up to 50 pending. | Send pending commands with layout revision; server applies in order or returns conflict. |
| Published lessons and images for assigned or chosen courses | Yes, up to a 25 MB limit per device by default. | Section progress and knowledge checks. | Attempts sync; server confirms mastery and reward difference. |
| Practice questions | Only questions in cached packs. | Answers. | First-correct rewards confirmed on sync; no Learning Score. |
| Teacher quizzes | No, unless the teacher chose "allow offline" in P2. | Not in P1. | P1 shows "Connect to start a quiz." |
| Missions, wallet, profile | Last snapshot, read-only except queued island work. | No claim offline. | Refresh on reconnect. |
| Friends, clubs, visits, leaderboards | Last snapshot read-only. | No. | Require connection. |

Sync behavior:

- An amber banner says "Offline". Pending counts show in Settings > Offline and sync.
- The queue is ordered. On reconnect, the app retries with the same idempotency key. A 4xx rejection moves the item to a visible "Needs attention" list; a 5xx or timeout retries with backoff.
- Conflict rule: server wins for wallet, mastery, and missions. For the island, the client applies its own queued commands to the last known layout; if the server revision differs, it reloads and asks the student to repeat only the conflicting move. It never spends twice.
- Offline state is not a second account. If the device is lost, unsynced work is lost. The UI says "Saved on this device only" until sync completes.
- A cached pack is signed and expires after 14 days. Expired content still opens as a static read-only lesson until refreshed.

### 9.9 Performance, capacity, and operations

#### Pilot targets (measure before optimizing)

| Area | Target | Check |
| --- | --- | --- |
| API read | p95 under 300 ms; writes under 500 ms at 50 requests per second. | Load test with 200 concurrent users and a 1,000-student seed class. |
| Availability | 99.5% during school hours for the pilot; planned maintenance outside class hours. | Monthly measure; status and incident notes. |
| First island load | First frame under 5 seconds on a supported mid-range device with warm cache; show progress at once. | Real device stopwatch plus browser trace. |
| Frame rate | 30 fps or more on Low preset, 60 fps target on desktop High; no long frame spikes over 50 ms during placement. | In-app frame counter and test device capture. |
| Client errors | Under 1% of sessions; no unhandled promise rejection. | Error reporting and play test. |
| Backups | Daily full backup and point-in-time recovery if the provider offers it; restore tested each phase before pilot. | Restore drill with a sample date. |

The current game already caps device pixel ratio at 2, uses software-friendly shader choices, and keeps HUD icons as SVG. Keep those gains. Do not assume a frame rate target is met until measured on a real low-end Chromebook, Android tablet, and iPad.

#### Graphics presets (P8)

| Preset | Pixel ratio cap | Shadows | Scene extras |
| --- | --- | --- | --- |
| Low | 1.0 | Off or one small shadow map | Fewer particles, no wildlife if needed, simpler ocean segments. |
| Medium | 1.5 | 1024 shadow map | Normal particles and clouds. |
| High | 2.0 | 2048 shadow map | Full clouds, wildlife, ocean, and effects. |
| Auto | 1.0 to 2.0 | Chosen by measured frame time | Moves down one level on slow frames; never flickers. |

#### Capacity and growth

- Start with one API process and one worker. The API is stateless, so add replicas behind the load balancer when CPU passes 65% at peak. Use a connection pool in front of PostgreSQL.
- Add indexes for: student + time on attempts, student + skill on mastery, student + class + status on assignments, class + status on roster, student + source on ledger, week + scope on leaderboards.
- Weekly leaderboard rows are computed once in the worker and stored as snapshots. Do not scan every attempt on each page view.
- If a school grows past a few thousand active students, consider read replicas for reports and monthly partitions for attempts and ledger. Do not start there.
- Monitor: request rate, p95 latency, error codes, database connections, slow queries, worker lag, login failures, sync queue sizes, and backup status. Alerts go to the on-call owner named for the pilot.
- Deploy only outside class hours where possible. Keep migrations backward compatible for one release. Feature flags turn on social features per class and allow fast shutdown.

---

## 10. Data model

### 10.1 Conventions

- IDs are UUIDs by default. Question IDs keep the current readable stable text ID (`math-01`) because they appear in imports, rewards, and URLs. Lesson and course IDs use UUIDs with a readable slug for display.
- All time stamps are stored in UTC (`timestamptz`). A class day uses the class `timezone` (IANA name such as `Europe/London`) and a `class_day` date plus `week_key`. The server sets these keys; the client cannot set a day.
- Money-like values are whole integers. Resource columns use `bigint` or `integer` with `CHECK (value >= 0)`.
- Published content versions are immutable. Mutable rows are drafts, classes, profiles, and live state with an updated time and revision.
- Removing content or a student uses archive or soft delete where historical results must remain. Hard delete is a scheduled retention job.
- JSONB is used for versioned content bodies, requirement rules, and snapshots where shape is validated by the contracts package. Core relationships and query fields use normal columns.

### 10.2 Identity, school, and class tables

| Table | Key fields | Relationships and rules |
| --- | --- | --- |
| `users` | `id`, `role` (`student`, `teacher`, `admin`), `display_name`, `avatar_key`, `locale`, `status`, `created_at` | One row per person. A student row has no email. Display name is separate from the class roster label. |
| `user_identities` | `id`, `user_id`, `provider`, `subject_id` | Teacher SSO links. Unique `(provider, subject_id)`. |
| `student_credentials` | `student_id`, `login_name`, `pin_hash`, `failed_attempts`, `locked_until` | One per student. PIN hash never leaves the server. |
| `student_profiles` | `student_id`, `privacy_json`, `created_at`, `updated_at` | One per student. Privacy bits cannot exceed class policy. |
| `schools` | `id`, `name`, `timezone_default`, `status` | Optional for a single-school pilot; kept so classes and content can be scoped. |
| `classrooms` | `id`, `school_id`, `name`, `grade_band`, `timezone`, `join_code_hash`, `social_json`, `leaderboard_mode`, `archived_at`, `created_by` | One active join code hash; settings validated by class policy. |
| `class_teachers` | `classroom_id`, `teacher_id`, `role` (`owner`, `co_teacher`) | Primary key `(classroom_id, teacher_id)`. Teachers see only classes they belong to. |
| `class_students` | `classroom_id`, `student_id`, `seat_label`, `status`, `joined_at`, `left_at` | Unique active seat label per class. Links a student to one class in the pilot; a student may have multiple class memberships later. |
| `groups` and `group_members` | `id`, `classroom_id`, `name`; `group_id`, `student_id` | Optional small teaching groups for targeted assignments. |
| `sessions` | `id`, `user_id`, `token_hash`, `created_at`, `expires_at`, `revoked_at` | Opaque session token hash. Server-side expiry. |

### 10.3 Content tables

| Table | Key fields | Relationships and rules |
| --- | --- | --- |
| `subjects` | `id`, `name`, `status`, `sort` | Current IDs: `math`, `science`, `history`, `geography`, `language`; more can be added. |
| `skills` | `id`, `subject_id`, `parent_id`, `name`, `status` | A topic is a top-level skill group. Questions link to a primary skill. |
| `courses` | `id`, `subject_id`, `title`, `owner_scope`, `owner_class_id`, `owner_user_id`, `grade_band`, `language`, `status` | A course belongs to a subject and a scope (class or school library). |
| `units` | `id`, `course_id`, `title`, `position` | Ordered inside a course. |
| `questions` | `id` (text stable ID), `owner_scope`, `owner_class_id`, `created_by`, `current_version_id`, `status` | Stable identity for rewards. Deleting sets archive; old versions remain readable for results. |
| `question_versions` | `id`, `question_id`, `version_no`, `type`, `difficulty`, `text`, `choices_json`, `answer_index`, `why`, `skill_ids`, `language`, `source`, `published_at`, `created_by` | Immutable after publish. Unique `(question_id, version_no)`. The answer and explanation stay server-side until submit. |
| `lessons` | `id`, `course_id`, `unit_id`, `created_by`, `current_version_id`, `status` | A lesson belongs to a unit. |
| `lesson_versions` | `id`, `lesson_id`, `version_no`, `title`, `objectives_json`, `pass_mark`, `estimated_minutes`, `language`, `sections_json`, `published_at` | Immutable. Sections include required flags and media references. |
| `lesson_questions` | `lesson_version_id`, `question_version_id`, `position` | Primary key includes position. Knowledge check uses these questions. |
| `quizzes` and `quiz_questions` | `quiz_id`, `quiz_version`, `title`, `owner`, `question_version_id`, `position` | A reusable fixed set. An assignment can pin a quiz version. |
| `media_assets` | `id`, `owner_user_id`, `storage_key`, `alt_text`, `is_decorative`, `content_type`, `size`, `status` | Alt text or decorative mark is required before publish. |

### 10.4 Assignment and learning tables

| Table | Key fields | Relationships and rules |
| --- | --- | --- |
| `assignments` | `id`, `classroom_id`, `created_by`, `title`, `instructions`, `due_at`, `available_from`, `attempts_allowed`, `late_policy`, `show_answers`, `status`, `published_at` | One class per assignment. Status draft, published, closed, archived. |
| `assignment_items` | `id`, `assignment_id`, `kind` (`lesson`, `quiz`, `practice_set`), `lesson_version_id`, `quiz_version`, `skill_id`, `position`, `config_json` | All pinned versions. At least one item; required only after publish. |
| `student_assignments` | `assignment_id`, `student_id`, `status`, `first_started_at`, `first_completed_at`, `best_score`, `late` | Unique `(assignment_id, student_id)`. Written at publish; status updates from sessions. |
| `study_sessions` | `id`, `student_id`, `mode` (`practice`, `quiz`, `lesson_check`, `assignment`), `assignment_id`, `lesson_version_id`, `status`, `started_at`, `submitted_at`, `score`, `total_items`, `correct_count`, `first_correct_count`, `offline_synced` | Session pins the content version at start. One open session per assignment item and student unless a retry is allowed. |
| `session_items` | `id`, `session_id`, `question_version_id`, `position`, `answered_at` | Keeps the exact question list and order. |
| `attempts` | `id`, `session_id`, `student_id`, `question_id`, `question_version_id`, `assignment_id`, `chosen_index`, `correct`, `scored_difficulty`, `client_attempt_id`, `offline_synced`, `answered_at` | Unique `(student_id, client_attempt_id)` for offline idempotency. One answer per session item. Stores the version used for scoring. |
| `student_question_state` | `student_id`, `question_id`, `correct_count`, `wrong_count`, `first_correct_at`, `first_correct_version_id`, `last_attempt_at`, `review_suggested` | Primary key `(student_id, question_id)`. Unique first-correct marker drives material and gem eligibility. |
| `lesson_progress` | `student_id`, `lesson_id`, `lesson_version_id`, `status`, `sections_done_json`, `started_at`, `completed_at`, `first_completed_at`, `best_check_score`, `attempt_count`, `completion_source` | Primary key `(student_id, lesson_id, lesson_version_id)`. Each version keeps its own record. The active version is chosen by the lesson version pinned to the class or assignment. The first-completion reward is keyed to the stable lesson ID and paid once across versions. |
| `mastery` | `student_id`, `skill_id`, `earned_weight`, `total_weight`, `score`, `state`, `review_suggested`, `updated_at` | Primary key `(student_id, skill_id)`. Recalculated from first-correct state and active published questions. |

### 10.5 Economy, island, and mission tables

| Table | Key fields | Relationships and rules |
| --- | --- | --- |
| `wallets` | `student_id`, `coins`, `wood`, `stone`, `gems`, `updated_at` | One per student. All values `CHECK >= 0` and at most 999,999. |
| `resource_transactions` | `id`, `student_id`, `coins_delta`, `wood_delta`, `stone_delta`, `gems_delta`, `source_type`, `source_id`, `rule_version`, `idempotency_key`, `created_at` | Add-only ledger. Unique `(student_id, idempotency_key)` and unique source key for once-only rewards. Wallet is updated in the same transaction as the ledger row. |
| `player_progress` | `student_id`, `level`, `xp`, `total_xp`, `island_stars`, `active_theme_id`, `selected_subject`, `tutorial_step`, `island_revision`, `updated_at` | One per student. Level and XP change in the same transaction as the reward. |
| `catalog_versions` | `id`, `version`, `body_json`, `published_at` | Immutable catalog. Items have a stable `catalog_item_id` across versions. |
| `island_items` | `id`, `student_id`, `catalog_item_id`, `kind`, `level`, `x`, `z`, `rot_y`, `state` (`placed`, `stored`), `created_at`, `updated_at` | Partial unique index on `(student_id, catalog_item_id)` for unique buildings. Repeatable items have no such limit. Layout bounds checked by the server. |
| `quest_defs` | `code`, `type`, `title`, `description`, `requirement_json`, `reward_json`, `starts_at`, `ends_at`, `active` | Requirements use a fixed rule vocabulary; reward amounts come from the balance file. |
| `quest_progress` | `student_id`, `quest_id`, `period_key`, `progress`, `completed_at`, `claimed_at` | Unique `(student_id, quest_id, period_key)`. Period is empty for one-time quests. Claim uses one transaction. |
| `daily_task_instances` | `id`, `student_id`, `task_day`, `class_timezone`, `slot`, `template_code`, `target`, `progress`, `completed_at`, `claim_expires_at`, `claimed_at`, `meta_json` | Unique `(student_id, task_day, slot)`. One row per task. `claim_expires_at` gives the 7-day grace period. |
| `achievements` and `student_achievements` | `code`, `title`, `trigger_json`, `icon`; `student_id`, `achievement_id`, `earned_at` | Badges are once per student. Cosmetic only. |
| `certificates` | `id`, `student_id`, `course_id`, `issued_by`, `term`, `body_json`, `verification_code`, `status`, `issued_at` | PDF generated by the worker; revoking changes status. |

### 10.6 Social, league, moderation, and audit tables

| Table | Key fields | Relationships and rules |
| --- | --- | --- |
| `friendships` | `id`, `requester_id`, `addressee_id`, `status`, `created_at`, `responded_at` | Status pending, accepted, declined, cancelled. Unique unordered pair using `LEAST` and `GREATEST`. No row is shown across classes where friends are off. |
| `blocks` | `blocker_id`, `blocked_id`, `created_at` | Primary key pair. Ends the friendship and hides both sides from visits, challenges, and friend boards. |
| `moderation_reports` | `id`, `reporter_id`, `subject_user_id`, `entity_type`, `entity_id`, `reason_code`, `note_limited`, `status`, `resolved_by`, `resolved_at` | Note is short and optional, for the teacher only. Queue scoped to class/school. |
| `clubs` | `id`, `school_id`, `classroom_scope_id`, `name`, `emblem`, `color`, `motto`, `owner_teacher_id`, `leader_student_id`, `status` | Status pending approval, active, paused, archived. Unique active normalized name within school. |
| `club_members` | `club_id`, `student_id`, `role`, `status`, `joined_at` | Primary key `(club_id, student_id)`. Roles leader and member. Status active, pending, left, removed. |
| `club_missions` | `id`, `club_id`, `week_key`, `template_code`, `target`, `progress`, `completed_at` | Unique `(club_id, week_key)`. One active mission per club per week. |
| `club_contributions` | `club_mission_id`, `student_id`, `points` | Unique pair. Max 60 points per member per week. Only verified online events. |
| `learning_score_events` | `id`, `student_id`, `source_type`, `source_id`, `subject_id`, `points`, `class_day`, `week_key`, `created_at` | Unique `(student_id, source_type, source_id)`. No events for practice, building, or offline work. |
| `league_groups` | `id`, `classroom_id`, `week_key`, `tier`, `name` | A class cohort or division. No global league in the first release. |
| `league_placements` | `student_id`, `week_key`, `group_id`, `tier`, `rank`, `score`, `mastery_gain`, `promoted`, `demoted`, `result` | Primary key `(student_id, week_key)`. Rows close at week end. A student can be absent (private) from public rows but keep a private result. |
| `leaderboard_snapshots` | `id`, `week_key`, `scope_type`, `scope_id`, `subject_id`, `rows_json`, `closed_at` | Derived table. Unique `(week_key, scope_type, scope_id, subject_id)`. |
| `teacher_notes` | `id`, `student_id`, `author_id`, `classroom_id`, `body`, `created_at`, `updated_at` | Visible only to teachers of that class. Not visible to students. |
| `audit_log` | `id`, `actor_id`, `actor_role`, `action`, `entity_type`, `entity_id`, `reason`, `metadata_json`, `created_at` | Append-only. Used for privacy, support actions, moderation, and admin changes. No secrets or full answers. |
| `job_queue` | `id`, `kind`, `run_at`, `payload_json`, `state`, `attempts`, `locked_at`, `done_at` | PostgreSQL-backed worker jobs: daily generation, weekly snapshots, cleanup, certificates. |

### 10.7 Main relationships

```text
School 1---* Classroom 1---* ClassStudent *---1 Student (User)
Classroom 1---* Assignment 1---* AssignmentItem *---1 LessonVersion/QuizVersion
Student 1---* StudySession 1---* Attempt *---1 QuestionVersion *---1 Question
Student 1---1 Wallet 1---* ResourceTransaction
Student 1---* IslandItem *---1 CatalogItem
Student 1---* QuestProgress *---1 QuestDef
Student 1---* LessonProgress 1---1 Lesson (latest version)
Student 1---* Mastery *---1 Skill
Classroom 1---* LeagueGroup 1---* LeaguePlacement *---1 Student
Student *---* Student (Friendship, Block)
Club 1---* ClubMember *---1 Student
Club 1---* ClubMission 1---* ClubContribution
```

### 10.8 Critical constraints and why they exist

| Rule | Database constraint or transaction rule |
| --- | --- |
| No negative wallet | `CHECK` on each resource column; spend and ledger row in one transaction. |
| No double reward | Unique `idempotency_key` per student on transactions; unique source key for once-only rewards. |
| First correct pays once | `student_question_state.first_correct_at` is set once; a partial unique reward source for the question's first-correct reward prevents a second payout. |
| No duplicate answer | `session_items.answered_at` is set once in the attempt transaction; unique `(session_id, question_version_id)` on attempts; unique client attempt ID for offline retry. |
| One building copy | Partial unique index on `(student_id, catalog_item_id)` for unique building kinds. |
| One daily task slot | Unique `(student_id, task_day, slot)` and server-set day. |
| One mission claim | Claim checks `claimed_at IS NULL` in the same transaction as the ledger insert; retries return the old result. |
| Frozen assignment versions | `assignment_items` stores version IDs; edits create new versions. |
| Results survive edits | Attempts point to immutable question and lesson versions; archive does not delete them. |
| Class privacy | Every class query joins membership; row-level security repeats the check. |
| Safe social scope | Friend, report, club, and leaderboard queries require an enabled class policy and shared class or school scope. |
| Time zone safety | `class_day` and `week_key` are generated on the server from the class time zone; changing time zone blocks an overlapping day and never opens a second claim. |

### 10.9 Data retention and export

- Active class records stay while the class is active. At archive, student records become read-only, and social features stop.
- Student data export produces a JSON file and a readable summary: profile, learning records, island summary, wallet ledger, missions, and social records owned by the student. It excludes other students' private data.
- Deletion removes personal fields and social links. Learning counts and reward ledger may be kept without the name where the school needs aggregate records, or deleted with the class based on the retention decision. No deletion is claimed complete until backups expire; the privacy notice says this clearly.
- Screenshots, support attachments, and teacher notes follow the same retention schedule.
- Audit rows keep entity IDs and actor IDs needed for school accountability, then lose identifiable fields or are deleted per policy.

---

## 11. Development roadmap

### 11.1 Planning basis

- Order: foundation and educational value first, then motivation, customization, and only then optional social systems.
- Effort figures are rough engineer-weeks for one full-stack engineer, with part-time design, art, and shared QA. Add separate time for teacher-written content, school privacy review, and a real-device test pass. Ranges include tests and documentation, not content production. Expect ±30% uncertainty until P1 estimates are measured.
- Every phase ends with a working demo, passing checks, updated docs, and a written go/no-go note. Do not start the next phase with a broken prior phase.
- Existing work, improvements, new work, and future options are separated. Table 11A gives the summary.

**Table 11A. Work type by phase.**

| Phase | Existing work that must keep working | Improvements to existing work | New work | Future or optional work not in this phase |
| --- | --- | --- | --- | --- |
| P0 | All current tests and demos. | Baseline measurement. | Decisions, wireframes, privacy review plan. | - |
| P1 | Game, Study, Build, local import/export, teacher question tools. | Cloud save, server question bank, HUD settings for account and offline. | Accounts, roles, classes, roster, ledger, API, shared packages, sync. | School SSO for students, admin roles. |
| P2 | Study rounds, quiz UI, teacher editor. | Study hub, question schema v2, teacher app navigation. | Courses, units, lessons, lesson reader, authoring, publishing, media, offline lesson packs. | Rich embeds, video hosting, AI authoring. |
| P3 | All P1/P2 flows. | Subject picker becomes Study hub; quiz summary adds mastery. | Mastery, adaptive selection, assignments, To-do, teacher results, student Profile, next step. | Parent portal, grade-book sync. |
| P4 | Reward anti-farm, levels, existing save. | Level cap, XP sources, badge display. | Daily tasks, quests, achievements, learning streak badge, certificates. | School-wide events, seasonal live ops. |
| P5 | Buildings, placement, camera, decor, local balance. | Build panel becomes Build & Shop; resource shelf; move and rotate; new level unlocks. | Paths, bridge, water kits, themes, thumbnails, layout commands, catalog versioning, level 30. | Terrain sculpting, new building models beyond the planned list. |
| P6 | Class accounts, learning events, profiles. | Class settings; privacy switches. | Learning Score, leaderboards, leagues, clubs, moderation queue. | Friends, visits, school-wide or global leagues. |
| P7 | Classes, moderation, island snapshots. | Friends buttons in HUD; profile summary. | Friends, blocks, reports, visits, friendly challenges, friends leaderboard. | Real-time multiplayer, chat, gifts, trading. |
| P8 | All prior phases. | Performance, accessibility, loading states, error handling, settings. | Audio, graphics presets, localization framework, export/delete, telemetry, pilot hardening. | Extra languages and subjects after review; Unity port. |

### 11.2 Phase 0: Decisions, baseline, and guardrails

**Estimate:** 1 to 2 engineer-weeks.

- **Features:** None user-facing. Confirm target age, privacy rules, hosting budget, pilot schools, device list, time zone rules, and whether Unity is frozen. Define success measures and event names. Write wireframes for S1, S2, S3, S7, and S11 to test the HUD plan with a few teachers and students.
- **Dependencies:** Approval of this specification; access to a privacy/legal owner and a pilot teacher.
- **Technical work:** Record baseline bundle size, first-frame time, frame rate, current browser check result, and test run times. Confirm SSO availability and database provider. Set up development, staging, and production secrets policy. Decide the Retention Table. Write the initial threat model and permission matrix.
- **UI/UX:** Paper or static wireframes for the main HUD and Study hub. Test readability of resource holders and the phone dock. Do not build production screens.
- **Testing:** Rerun and record all existing checks (typecheck, unit tests, build, existing browser checks) on the unchanged code. Record device and network conditions. Add baseline accessibility checks.
- **Acceptance criteria:** Missing-information items needed for P1 are answered; decisions are written; baseline results are in the project docs; a privacy and security review plan is signed off; no production code is changed except approved planning documents.
- **Risks:** Unclear privacy rules block P1; unclear ownership of hosting and support; overdesign before user feedback. Mitigation: a named decision owner and a short deadline.

### 11.3 Phase 1: Account, class, server, and cloud foundation

**Estimate:** 4 to 6 engineer-weeks.

- **Features:** Teacher SSO sign-in; class creation; roster add/import; student seat cards, class code, PIN; class join and profile; student and teacher cloud save; one server question bank with existing editor; server wallets and reward ledger for the current rules; audit log; offline cache base; offline/account sections in Settings; one-time local save migration; teacher class roster with seat labels and PIN reset.
- **Dependencies:** P0 decisions; database and hosting available; SSO credentials; privacy review for data fields.
- **Technical work:** Scaffold npm workspace, `contracts`, `learning-core`, API, worker, migrations; move balance/rules into `learning-core` with parity tests; create core tables for users, classes, roles, questions, wallets, ledger, sessions, idempotency, audit; add auth, CSRF, rate limits, RLS; serve existing question CRUD through API; add local v2 save migration and IndexedDB cache; add health endpoint and structured logs; set up CI with test database.
- **UI/UX:** Screen S1; account and offline parts of S16; teacher sign-in and roster T2; keep all existing island and quiz panels. Add sync and conflict messages.
- **Testing:** Shared rule tests match all old numbers; integration tests for every reward transaction, duplicate submit, retry, permission and IDOR; migration tests from local save version 1 and 2; browser E2E for join, Study, Build, reload, second device; break-glass test for storage quota; backup and restore drill.
- **Acceptance criteria:** A teacher can create a class and a student can join and play the existing game; a reload and a second browser show the same state; existing reward values are unchanged; local save migrates without loss and with a clear choice when both copies exist; all existing 65 game tests and 30 teacher tests pass in their new locations or through compatibility exports; old browser checks pass or are replaced by equivalent Playwright checks; no client can set its own reward.
- **Risks:** Local save migration loses data; SSO setup is slow; shared package refactor breaks imports; offline and server rules differ. Mitigation: migration dry runs on saved samples, an SSO fallback, parity tests, and one shared rule source.

### 11.4 Phase 2: Courses, lessons, and the content library

**Estimate:** 4 to 6 engineer-weeks plus content writing time.

- **Features:** Subject and skill list; courses, units, lessons; teacher lesson and quiz authoring; draft, review, publish, archive, version history; image upload with alt text; lesson reader with sections and knowledge checks; Study hub with lessons and assigned work placeholder; question schema v2 with skills while keeping v1 import; starter content organized under General skills; service worker and offline lesson packs.
- **Dependencies:** P1 content tables and auth; approved subject/skill structure; content editor owner.
- **Technical work:** Add content version tables and routes; build the shared question-bank v1/v2 parser; add media storage and signed upload; add lesson validation and publish; build sanitized lesson renderer; add offline content package format and cache rules; use React Router in the teacher app and put existing question tools under Content.
- **UI/UX:** S3 Study hub (subject view), S4 lesson, S5/S6 update for passed knowledge check; T4 content library, T5 editor; keep current question editor fields and validation messages.
- **Testing:** v1 import compatibility; duplicate IDs; version pinning; publish validation; lesson pass mark; accessibility of lesson reader; service worker cache and expiry; offline lesson answer sync; E2E teacher creates a lesson, publishes, student completes it.
- **Acceptance criteria:** A teacher can create a 5-minute lesson with an image and 3 questions in under 15 minutes, preview it, publish it, and see it in a student account; a student completes it and gets one completion bonus; old question files import without edits; offline cached lesson opens and syncs; there is one active question store and no second editable copy.
- **Risks:** Content volume is underestimated; authoring UX is slow; image storage misuse; schema change breaks old imports. Mitigation: a 3-lesson pilot content set before broad authoring, one reviewer for shared content, strict upload limits, and compatibility tests.

### 11.5 Phase 3: Mastery, assignments, results, and student profile

**Estimate:** 5 to 7 engineer-weeks.

- **Features:** Server-side sessions and attempt records; mastery by skill, topic, and subject; adaptive question selection; review-suggested flags; student To-do; teacher assignment composer; teacher class dashboard, roster progress, student detail, assignment results, CSV export; Profile with learning history, subject mastery, island summary, resource summary, next step; assignment first-completion and lesson bonus.
- **Dependencies:** P2 content versions; P1 identities and ledger; approved mastery formula and reward values.
- **Technical work:** Session creation with no answer keys; transactional answer submit; mastery recalculation; assignment pinning and late rules; result queries and indexes; private teacher notes; next-step rule service; export job; client Study hub For you and Assigned tabs; teacher router pages.
- **UI/UX:** S3 For you/Assigned, S6 mastery delta, S11 Profile, S15 To-do; T1 dashboard, T2 roster, T3 student detail, T6 composer, T7 results. Copy must explain when a student needs practice without labels such as "weak student".
- **Testing:** Answer authority and retries; first-correct across lesson, practice, and assignment; mastery math and active content edits; assignment states, due dates, late work, retry rules; teacher permissions; result consistency; time zone edge cases; keyboard and screen reader on To-do and Profile; E2E for flows 12 and 13.
- **Acceptance criteria:** Two pilot classes complete a teacher-created lesson and quiz; the teacher sees completion and per-question results from the same records as the student; profile gives a correct next step for five test scenarios; no double rewards; CSV matches the screen; p95 read target is met on a seeded 1,000-student class.
- **Risks:** Teacher screens become crowded; date or time-zone bugs; mastery feels unfair; query performance on attempts. Mitigation: user test with teachers before build, store server day keys, explain the formula in plain words, add indexes and load test.

### 11.6 Phase 4: Daily tasks, quests, achievements, and certificates

**Estimate:** 3 to 5 engineer-weeks.

- **Features:** Daily task generator with 3 tasks and all-three bonus; 7-day claim grace; weekly missions; one-time beginner, educational, construction, and exploration quests; achievement badges; level milestone cosmetics; learning streak badge; certificate layout and verification; teacher issue certificate from student or class view; server event handlers for progress; reward balance simulation and adjustment.
- **Dependencies:** P3 events and mastery; P1 ledger; worker and job table; approved reward tables.
- **Technical work:** deterministic generator with class time zone; quest definition rules; event projection into quest/daily progress; idempotent claim transaction; worker for day rollover; PDF certificate generation and verification page; 12-week economy simulation script using the shared balance file.
- **UI/UX:** S10 Missions with three tabs; HUD badge and task chip; Profile badges; certificate preview, student download, teacher print button; claim and failure states; reduced-motion reward feedback.
- **Testing:** generator never creates an impossible task; daily and weekly reset across daylight-saving changes; claim idempotency; cap enforcement; achievement once-only; certificate permission and revoke; accessibility of progress and claim controls; simulation thresholds in Section 6.5.
- **Acceptance criteria:** Daily tasks generate and reset by class time zone; only valid work moves progress; claims pay once; the 12-week simulation meets the balance rules; a teacher issues and revokes a certificate; a student can download a released certificate; no badge gives resources or score.
- **Risks:** Reward inflation; notification and task pressure; time-zone claims mistakes; PDF contains personal data. Mitigation: simulation before release, caps, no push notifications, no login punishment, minimal certificate fields, careful access checks.

### 11.7 Phase 5: Island economy, catalog, customization, and resource HUD

**Estimate:** 4 to 6 engineer-weeks plus art time.

- **Features:** Resource shelf with rendered 3D-style icons and motion; Build & Shop tabs; catalog additions (path tiles, stepping stones, bridge, picnic table, garden arch, pond, waterfall rock, book stall, star lantern, three themes); rotate in placement; move and store; level 30 and revised unlocks; island thumbnail rendering; level-up and spend feedback; camera sensitivity; earned and spent summary; catalog migration for old saves.
- **Dependencies:** P1 ledger and catalog tables; P4 mission/profile placement for badges; approved new art; updated save/version plan.
- **Technical work:** Catalog versioning and server purchase validation; island layout commands with revision and conflict handling; grid snapping for path tiles; river anchors for bridges; theme palette support; offline rendered thumbnails and resource sprites; quality-aware icon use; client accessibility labels for holders.
- **UI/UX:** S2 HUD update; resource shelf; S7 catalog; S8 placement and move; S9 item info; S11 island summary; camera sensitivity controls. Check the island stays visible at 1440 x 900, 1024 x 768, 390 x 844, 844 x 390, and a 360 px wide phone.
- **Testing:** Economy simulation with new catalog; save migration from version 2; layout command retry and stale revision; move/cancel/store; bridge anchors; theme snapshot; visual checks of resource shelf and HUD; FPS and memory before and after; reduced motion; color contrast.
- **Acceptance criteria:** All existing items and saved layouts render as before; new items place only on valid spots; move and rotation persist after reload; resource shelf is readable and does not cover the default island; new catalog and unlock tests pass; economy simulation still meets Section 6.5; no negative wallet or double charge.
- **Risks:** HUD clutter on phones; art not ready; offline layout conflicts; new prices make old progress feel worse. Mitigation: use a phone-first HUD test, produce icons early, reconcile by island revision, keep existing prices and run a migration note for any change.

### 11.8 Phase 6: Learning Score, leagues, clubs, and safety controls

**Estimate:** 5 to 7 engineer-weeks.

- **Features:** Learning Score events with daily and weekly caps; class and subject leaderboards; league groups and tiers with promotion and limited demotion; student opt-out; club create or join with teacher approval; club roles; club identity; weekly club mission; contribution cap; club leaderboard; cosmetic club rewards; teacher class safety switches; moderation queue for names, emblems, and reports; audit records.
- **Dependencies:** P3 attempts, lessons, and assignments; P4 quest/mission engine and worker; P1 classes and roles; approved fairness and privacy design.
- **Technical work:** score event table and caps; weekly snapshot worker; league placement calculation; club mission and contribution constraints; row-level policies for class/school scope; moderation workflow; kill switch per class; notification-free board refresh; indexes and load test.
- **UI/UX:** S12 league and leaderboards; S13 clubs; HUD side or More shortcuts; T8 class settings and moderation queue; Profile tier badge; rules sheet written in simple words.
- **Testing:** cap and tie rules; offline exclusion; promotion and demotion with small and large groups; hidden student absent from public rows; class switch; co-teacher permissions; club cap, approval, and leave; moderation actions; load test with 100 clubs and 2,000 students; fairness test with repeated easy answers.
- **Acceptance criteria:** All social features are off by default; a teacher can turn on a class board, clubs, or both and turn them off at once; board totals match the score ledger; a hidden student is not shown; clubs cannot exceed member cap or contribution cap; no chat exists; reports reach the class teacher; no league reward pays resources.
- **Risks:** Public comparison harms some students; moderation workload; school rules vary; leaderboard queries are slow. Mitigation: opt-in, class scope, easy opt-out, no demotion for missing a week, teacher approval, no chat, snapshots, pilot with one willing class.

### 11.9 Phase 7: Friends, visits, and friendly challenges

**Estimate:** 4 to 6 engineer-weeks.

- **Features:** Class-only friend discovery, request, accept, decline, cancel; friend list; public summary; block and report; read-only island visit in the 3D scene; friendly challenge from approved sets; friends leaderboard; privacy switches for profile, visits, and challenges; teacher moderation of friend reports.
- **Dependencies:** P5 island snapshot and HUD; P6 policies, moderation, and leaderboards; P1 identities.
- **Technical work:** friendship and block constraints; class-scope checks on both sides; snapshot endpoint with cache and size limit; a visit mode in the world that disables picking, placement, and edits; challenge records and result compare; reports; rate limits; audit.
- **UI/UX:** S14 friends and visit mode; HUD Friends shortcut; settings switches; teacher moderation queue; empty, loading, private, and offline states. Visit mode must have no Study, Build, wallet, or placement controls.
- **Testing:** two accounts in one class, two classes, and one class with friends off; request privacy; block effect both sides; report flow; visit snapshot read-only test (no writes accepted); private island error; challenge expiry and tie; offline disable; WebGL visit mode at phone size; snapshot size and load time.
- **Acceptance criteria:** Students in an enabled class can become friends and visit a read-only island; a visitor cannot change anything; blocking removes both sides; private or disabled states never show a snapshot; reports reach the teacher; no free-text messaging exists; friend leaderboard respects hidden scores.
- **Risks:** Cross-class data leak; unsafe peer contact; visit scene performance; challenge pressure. Mitigation: both-class policy checks, no chat, fixed actions, teacher moderation, snapshot cache, no stakes.

### 11.10 Phase 8: Accessibility, audio, language, performance, and pilot readiness

**Estimate:** 4 to 6 engineer-weeks.

- **Features:** Sound effects and optional music; graphics Auto/Low/Medium/High; interface language framework with English strings extracted; larger text and high contrast UI; full keyboard and screen-reader pass; privacy data export and deletion request; privacy-safe error and usage metrics; backup, restore, and incident runbook; pilot training notes for teachers; final test pass on real devices.
- **Dependencies:** All feature phases; licensed audio; translations only after review; privacy owner for export and delete.
- **Technical work:** audio manager with first-gesture unlock and mute; renderer quality presets; localization files and text/layout tests; service worker finalization; export job; deletion workflow; monitoring and alert routing; load, backup restore, access-control, and security review; release checklist and feature flags.
- **UI/UX:** S16 complete; every screen's empty, loading, and error state reviewed; contrast and focus audit; consistent button and tab positions; responsive check on phone, tablet, and landscape.
- **Testing:** Lighthouse or equivalent on the app shell; frame rate and memory on real low-end devices; keyboard-only walkthrough; screen-reader walkthrough; automated axe checks; contrast checks; language pseudo-locale overflow; load test; backup restore; data export and delete; access-control test; final regression of all earlier flows.
- **Acceptance criteria:** UI meets WCAG 2.2 AA checks for the tested screens (with documented limits for the 3D canvas); Low preset meets the frame target on a named low-end device; no autoplay audio; all public UI strings come from language files; data export and delete complete; restore drill passes; two pilot classes finish a four-week trial without a critical privacy or data-loss defect.
- **Risks:** Real devices reveal performance issues; legal sign-off comes late; scope expands again; translation quality. Mitigation: start device testing in P5, involve privacy owner from P0, freeze new features at P8 start, review every non-English language with a native speaker.

### 11.11 Total and sequencing

| Phase | Engineer-weeks (rough) | Main result |
| --- | --- | --- |
| P0 | 1 to 2 | Decisions and measured baseline. |
| P1 | 4 to 6 | Accounts, classes, cloud save, server ledger. |
| P2 | 4 to 6 | Lessons, authoring, publishing, offline content. |
| P3 | 5 to 7 | Mastery, assignments, teacher results, Profile. |
| P4 | 3 to 5 | Daily tasks, quests, achievements, certificates. |
| P5 | 4 to 6 | Resource HUD, catalog, move and rotate, themes. |
| P6 | 5 to 7 | Leagues, clubs, moderation. |
| P7 | 4 to 6 | Friends, visits, challenges. |
| P8 | 4 to 6 | Accessibility, audio, language, pilot readiness. |
| **Total** | **34 to 51 engineer-weeks** | Plus content writing, art, privacy review, and school pilot time. |

A team of two engineers can overlap some work after P1 (for example teacher screens with game panels, or art with economy work), but do not start leagues, clubs, or friends before the learning records in P3 are reliable.

---

## 12. Testing strategy

### 12.1 Principles

1. Keep the working game safe. Every change keeps the existing student and teacher checks green, or replaces a check with an equivalent named test before deleting it.
2. Test pure rules once in `learning-core` and `contracts`. API, game, and teacher app tests use those shared packages; do not copy expected reward numbers into three places.
3. Test permissions with two classes and two schools, not only with one happy account.
4. Test failure paths that can lose work: retry, duplicate click, offline, stale layout, timeout, closed assignment, expired PIN.
5. A test must use a real database for transactions and constraints. Mocks do not prove that an idempotency key or row-level policy works.
6. Report only checks that ran. Record the command, date, build, browser, device, and result.

### 12.2 Test layers

| Layer | Tool | What it proves | Runs |
| --- | --- | --- | --- |
| Unit rules | Vitest | XP, level, mastery, reward, daily rules, score caps, validation, catalog cost, layout rules. | Every change and CI. |
| Contract | Vitest + Zod/OpenAPI check | Question v1/v2 files, API request and response shapes, error shape, backwards compatibility. | Every change and CI. |
| API integration | Vitest against a real PostgreSQL test database | Transactions, ledger, first-correct uniqueness, idempotency, permissions, class scope, assignment pinning, weekly snapshots. | Every change and CI. |
| Browser E2E | Existing CDP checks during P1, then Playwright from P2 | Real UI clicks, keyboard, panels, placement, Study, Build, save and reload, two browser contexts for teacher and student. | Pull request smoke; nightly full. |
| Visual review | Screenshot set and human review | HUD does not cover the island; text fits; mobile and landscape layouts; resource holders; new panels. | Each phase and UI pull request. |
| Accessibility | axe or equivalent + keyboard + screen reader | Labels, focus order, focus return, contrast, reduced motion, 44 px targets, no color-only status. | Each UI phase; full audit in P8. |
| Performance and load | Browser trace, frame counter, API load script | Frame rate, first load, p95 latency, no leak after repeated panel open and close, leaderboard load. | P0 baseline; P5 and P8; before pilot. |
| Security and privacy | Permission test suite, dependency audit, access-control review, penetration test | No IDOR, no answer key leak, no cross-class data, safe uploads, rate limits, audit, backup restore, export and delete. | Each phase for new surfaces; full before pilot. |
| Migration | Vitest and browser tests with saved fixtures | v1 and v2 local island saves, local teacher bank, old question files, catalog version changes, layout moves. | P1, P2, P5 and every save-format change. |
| Manual device check | Named physical devices | Real WebGL, touch, pinch, safe areas, audio, battery, weak Wi-Fi. | P5 and P8; before each pilot term. |
| Pilot | Teacher and student trial with feedback form | Learning value, confusion, safety, teacher workload, balance. | Two classes for four weeks before wider release. |

### 12.3 Existing regression baseline to protect

These results are recorded in the project reports. They must be rerun before P1 starts and after each moved module.

| Check | Recorded result | Test focus to keep |
| --- | --- | --- |
| Game unit tests | 65 tests in 5 files pass. | Rules, placement, question picker, storage, phase 7 anti-farm. |
| Game typecheck and build | Pass. | Strict TypeScript and Vite production build. |
| Game browser check | 103 of 103 checks pass, console messages empty. | Welcome guide, Study, first-time and practice rewards, summary, Build catalog, placement, invalid spots, decoration, upgrade, castle, full island, reload, camera drag, zoom, clamp, reset, Settings, reduced motion, guide replay, broken and valid question import, built-in bank, reset, fresh reload. |
| Touch check | 7 of 7 checks pass. | Touch drag, 360-degree turn, pinch, tilt limits, Study tap, UI tap does not rotate. |
| Teacher unit tests | 30 tests in 2 files pass. | Schema, add/edit/delete, filters, stats, storage fallback, env config. |
| Teacher browser check | 37 of 37 checks pass. | Dashboard, filters, preview, editor validation, CRUD, export download, bad and valid import, reset, persistence. |
| Legacy game | `node --check game.js` passes. | Files stay unchanged. |

Add these regression checks:

- Existing reward numbers from the 65 game tests also run against the server through API integration tests.
- The 57 starter questions validate and load from the server on a fresh environment.
- A saved v2 game state with all buildings, decorations, positions, learning counts, settings, and a custom bank migrates and renders the same island.
- The current four resource values, level curve, town bonus, and build costs produce the same results before and after the shared-package move.

### 12.4 High-risk test cases by feature

| Area | Must-test cases |
| --- | --- |
| Attempts and rewards | First correct pays full once; second correct pays practice; wrong answer resets streak and pays nothing; 2nd and 4th correct in a round pay stone; 4/5 and 5/5 first-time correct pay gems; parallel duplicate submit pays once; retry after timeout returns the same result; answer key absent from pre-answer response. |
| Mastery | Easy/Medium/Hard weights 1/2/3; wrong answers earn nothing; later correct earns full; practice adds no weight; mastery across topics and subjects; review flag; editing a question keeps first-correct and recalculates with the active weight; unpublished questions leave the active pool. |
| Assignments | Whole class, group, and individual targets; draft cannot be assigned; published version pinned; due date in class time zone; close and late rules; attempts allowed; show answers off; unpublish behavior; duplicate publish; student sees only own assignment; co-teacher access. |
| Offline and sync | Offline answer saved once; reconnect sends in order; reward difference paid once; no Learning Score; conflict on layout reloads; 4xx item needs attention; cache expiry; second device sees same state. |
| Economy and catalog | No negative wallet; old prices unchanged; cost chips correct; server ignores fake price; new item unlock; move does not charge; store and re-place does not charge; offline purchase on stale catalog rejected and explained; first-correct ID not reset by edit. |
| Daily, quests, achievements | Three tasks per day; impossible task avoided; first-time only; class-day reset; DST safe; 7-day claim grace; duplicate claim; all-three bonus same day only; one-time quests never re-award; badge has no resource value. |
| Leagues and clubs | Easy/Medium/Hard points 2/4/6; daily cap 60 and weekly cap 240; practice, building, and offline earn 0; hidden student absent; private result kept; small group has no official rank; promotion and demotion rules including no demotion below Bronze and after a missed week; club member cap 60 and 30 members; inactive club not ranked; only approved names show. |
| Friends and visits | Both classes must allow friends; request only within class; decline and cancel; block removes both sides and ends visits; report reaches teacher; visit read-only returns 403 on any write; private island unavailable; challenge expires at 48 hours; no free-text field exists. |
| Privacy and access | Student cannot read another student's attempts, wallet, privacy, or notes; teacher cannot read another class; hidden metadata not leaked in roster; export contains only own data; delete flow removes or anonymizes; audit log records support actions; session revocation works. |
| Saves and migrations | Version 1 and version 2 saves; broken fields; unknown buildings and decor; duplicate spots; catalog change; title and theme unknown; imported questions kept apart from progress; teacher bank import; account already has progress. |
| 3D and UI | Camera 360-degree drag and touch; zoom clamps; reset; placement ghost follows; idle sway paused in placement; new resource shelf does not cover default view; modal focus trap and return; Esc closes one layer only; reduced motion; phone landscape HUD. |

### 12.5 Test data and environments

- **Local:** Docker Compose with PostgreSQL and seeded test data. Use a fixed seed for repeatable tests. Never point tests at production.
- **CI:** Fresh database per run, migrations applied from zero, then seed; parallel test files use separate schemas or transaction rollback.
- **Staging:** Synthetic school with 3 classes (about 60 students), 2 teachers, sample content, one class with social off, one with social on, one archived class. No real student data.
- **Test accounts:** teacher1@test.invalid, teacher2, student seats with known PINs for tests only. Personal-looking names are fake.
- **Fixtures:** Saved local game versions 1 and 2; a 57-question v1 bank; a v2 bank with skills; a bank with bad rows; a large class with 1,000 students for load tests; a class with 50 clubs for leaderboard load.
- **Cleanup:** Every test run removes its database and uploaded test files. Do not use production backups to debug a normal bug.

### 12.6 Browser and device matrix

| Device or browser | Why | Minimum check |
| --- | --- | --- |
| Chrome or Edge on Windows laptop | Common school computer. | Full E2E, keyboard, mouse, 1440 x 900. |
| ChromeOS mid-range Chromebook | Likely school device. | First load, Low preset, Study, placement, Build, 1366 x 768, touch or trackpad. |
| iPad with Safari and a tablet with Chrome | Tablet use and touch. | Touch drag, pinch, placement confirm, panels, safe areas, 1024 x 768 and portrait. |
| Android phone, mid-range | Small screen and limited GPU. | Portrait and landscape HUD, resource strip, dock, Study, placement, performance. |
| iPhone with Safari (or newest available test device) | Safari differences. | Touch, audio unlock, safe areas, WebGL. |
| Firefox desktop | Third browser engine. | Core Study, Build, camera, Settings, teacher app. |
| Reduced-motion system setting | Accessibility. | No idle sway, no particles/flying icons, panels instant. |
| Keyboard only and screen reader (NVDA or VoiceOver) | Accessibility. | S1 to S16 and teacher forms: focus order, labels, error reading, dialogs. |

If a listed device is not available, record that as a gap. Do not mark it as tested.

### 12.7 Exit criteria and release gates

A phase is done only when:

1. All required checks pass with the recorded command and result.
2. New rules have unit tests; new state changes have transaction/idempotency tests; new screens have empty, loading, error, keyboard, and mobile checks.
3. Existing regression checks pass or have an approved replacement.
4. A backup restore works in staging.
5. Docs match behavior: gameplay rules, question format, API/architecture notes, and project status.
6. No open critical or high security or privacy defect.
7. A short demo with a teacher or student confirms the flow is understandable.

Before a pilot term, add a go/no-go review with the school privacy owner, an incident contact, a feature-flag list, and a rollback plan.

### 12.8 Not covered by automation

- Correctness and age fit of educational content need teacher review. Tests can check form, not whether a lesson teaches well.
- Legal compliance needs a qualified person for the school's region.
- Real GPU behavior on every device cannot be proven by headless software rendering.
- Student safety and classroom climate need teacher observation and pilot feedback.

---

## 13. Risks and recommendations

### 13.1 Risk register

| ID | Risk | Impact | Likelihood | Mitigation | Phase |
| --- | --- | --- | --- | --- | --- |
| R1 | Student privacy or consent rules are missed. | High: legal, trust, school loss. | Medium | Minimum data; no student email; teacher accounts; privacy review in P0; export/delete; class-scoped access; no third-party trackers; pilot approval. | P0, P1, P8 |
| R2 | Social features cause exclusion, bullying, or unhealthy comparison. | High | Medium | Off by default; class-only; no chat; fixed actions; teacher approval; hidden scores; no demotion for absence; reports; kill switch. | P6, P7 |
| R3 | Economy inflates or rewards farming. | Medium: unlocks stop meaning something. | Medium | Keep first-correct rules; caps; shared ledger; 12-week simulation; no trade; monitor resource totals. | P1, P4, P5 |
| R4 | Offline and online copies drift or lose work. | High: lost trust and resources. | Medium | One rule package; idempotency keys; server final say; visible sync state; conflicts reload; migration dry runs; no silent merge. | P1 |
| R5 | Content volume and quality are not enough for a full course. | High: the game becomes a quiz demo. | High | Authoring in P2; content owner and reviewer; starter content target per unit; do not market full curriculum coverage until reviewed; teachers can author. | P2 and ongoing |
| R6 | Teachers find the tools slow or confusing and do not assign work. | High: no learning loop. | Medium | Test T1 to T8 with real teachers; keep current question editor strength; templates; import; 5-minute assignment flow; training notes. | P1 to P3, P8 |
| R7 | Scope grows: too many systems at once. | High: delay and half-built features. | High | Phase gates; freeze social until P6; no extra currencies; no real-time chat; no Unity work; future list kept out of roadmap. | All |
| R8 | Performance is poor on school devices. | Medium: students cannot play; accessibility issues. | Medium | Measure in P0; real-device tests in P5; graphics presets; image sprites not live 3D HUD; lazy load; chunk budget; monitor frame time. | P0, P5, P8 |
| R9 | Answer keys are exposed in browser or offline cache. | Medium: league fairness. | Medium | Do not send answer before submit online; offline no league scores; server scoring; no stakes in social; teacher sees offline flags; no real-money or trade. | P1, P3, P6 |
| R10 | Data model or API changes break existing local progress. | High | Medium | Compatibility tests for v1/v2 saves and old banks; one-time migration; keep old keys for a term; no silent overwrite; versioned catalog and content. | P1, P2, P5 |
| R11 | Database or API outage during class. | Medium | Medium | Offline lessons and island; backups and restore drill; health checks; status message; retry/backoff; deploy outside class hours; pilot SLA. | P1, P8 |
| R12 | Time-zone and daily-reset bugs allow extra claims or unfair resets. | Medium | Medium | Server-set class day and week key; IANA time zone; DST tests; block overlapping time-zone change; never trust device clock. | P4 |
| R13 | Accessibility gaps in a mostly 3D UI. | Medium: some students excluded. | Medium | Keyboard and screen-reader path; text alternatives for buildings; 44 px targets; contrast; reduced motion; no color-only states; audit in P8. | P5, P8 |
| R14 | Moderation workload is higher than expected. | Medium | Medium | No chat; no image upload by students; fixed display names; club approval; clear report SLA; teacher control; start with one pilot class. | P6, P7 |
| R15 | Cost or vendor lock-in grows. | Medium | Low to Medium | Simple stack; PostgreSQL; standard OIDC; S3-compatible storage; no proprietary game server; cost alerts; export path. | P1, P8 |
| R16 | Unity requirement comes back late. | Medium: duplicated roadmap. | Low to Medium | Record decision now; keep pure rules in shared TypeScript only; revisit after web game is stable; no new Unity work without a funded separate phase. | P0 |
| R17 | Certificates or reports expose more personal data than needed. | Medium | Low | Teacher issue only; minimal fields; verification code; revoke; privacy review; no answers or ranks on certificates. | P4 |

### 13.2 Recommendations to approve before P1

1. **Keep Three.js/WebGL as the main game.** Freeze the Unity port until a separate funded case exists.
2. **Use one TypeScript API and PostgreSQL as the single source of truth.** Move question validation and balance rules into shared packages.
3. **Use teacher-created class seats and PINs for students.** Do not collect student email or birth date in the first release.
4. **Make all social features opt-in per class and off by default.** Keep them class-scoped, with no chat or free text. Start them only after learning records are reliable.
5. **Keep the current anti-farm economy.** First correct pays full; practice pays half with no materials; bonuses have caps; leagues use verified Learning Score only.
6. **Deliver lessons and assignments before clubs, friends, and leagues.** The educational core is the reason students return and the reason teachers adopt the product.
7. **Do not add terrain sculpting, trading, real money, chat, or real-time multiplayer.** Each adds risk and does not improve the first-year learning loop.
8. **Plan content writing as real work.** A developer cannot finish Phase 2 alone. Assign a teacher content owner and reviewer before authoring starts.
9. **Keep the working 3D scene and placement rules.** Improve the HUD and catalog around them; do not rewrite a working environment as part of feature work.
10. **Set the pilot gates before building social features.** Privacy review, restore drill, teacher usability test, and a 12-week economy simulation must pass first.

### 13.3 What to decide now

The project can approve the overall direction in one step, but these items need an owner and date in P0:

- Student age range and the privacy/consent process for the first pilot.
- Whether the first pilot uses Google, Microsoft, or email-link teacher sign-in.
- The first school's time zone, term dates, class naming, and roster import format.
- The subject and course list for the first three lessons.
- The pilot device list and minimum frame target for Low quality.
- Hosting budget and the named support owner for the pilot.
- The data retention period and who handles export and delete requests.
- The teacher workflow for approving clubs and reviewing reports within the school day.

### 13.4 Approval gate

This is a planning deliverable only. No source, database, or deployment change has been made. Implementation starts with Phase 0 after approval of this specification and [the feature matrix](STUDY_ISLAND_FEATURE_MATRIX.md).

Suggested approval statement:

> "Approve the Study Island product specification and the Phase 0 to Phase 8 roadmap. Start with Phase 0 only, and return with decisions on the missing information and a measured baseline before Phase 1."

