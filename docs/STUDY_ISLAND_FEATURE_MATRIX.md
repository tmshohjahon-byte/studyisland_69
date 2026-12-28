# Study Island — Feature Matrix

| Item | Value |
| --- | --- |
| Companion document | [STUDY_ISLAND_MASTER_PRODUCT_SPEC.md](STUDY_ISLAND_MASTER_PRODUCT_SPEC.md) |
| Date | 2026-12-28 (English-only Learning System (No AI) phase note added; earlier notes kept) |
| Scope | Every planned feature, its current status, work type, dependencies, priority, and phase. |

> English-only phase note (2026-12-28): The Learning System is now English only: Vocabulary (4 topics), Grammar (8) and Reading (4) = 16 topics and 80 questions. Math, Physics and Computer Science were removed from the learning data and UI. The local quiz engine, mastery, progress, mistake review, local key `study-island-learning-v1`, and no-reward rule remain. The Teacher Panel has a ninth **English tests** workspace for manual questions of 4 types, deterministic generators, PDF/DOCX/image extraction with editable text, preview, draft/approve/publish/unpublish and confirmed delete. A local FastAPI + PostgreSQL 18 backend (`backend/`, port 8017) validates, stores, grades and serves published English tests; the game Learning panel has a **Tests** tab. No AI services, models or AI OCR are used. Phase 2 later replaced the typed identity (`X-Teacher-Id` / typed student names) with secure teacher and student accounts, Argon2id password hashing, HttpOnly cookie sessions, CSRF protection, RBAC/ownership checks and protected endpoints. Matching Words is a single prompt with choices; fill-in-the-blank is graded by choice index; OCR has layout limits. No cloud deployment, shared cloud progress for local saves, or AI features were added. Earlier Quest, HUD, movement, game save, local learning progress, and legacy Teacher Panel tabs remain.

> Earlier local prototype note: The 3D game has the local Game Phase 2 Learning System (originally four subjects, 12 topics; now updated to English-only as above) with lessons, a reusable multiple-choice and true/false quiz engine, four mastery states (Not Started, Learning, Practicing, Mastered at 80% or higher), progress, and mistake review. Progress uses the separate local key `study-island-learning-v1` (not cloud sync). Learning quizzes give no XP or coin rewards. The Teacher Panel keeps its local Classes, Students, Tests, Student tests, and Results tabs from Phases 3.1 to 3.6, in addition to the new English tests tab. The game and Teacher Panel do not share browser storage origins. The 3D game also has the local Game Phase 1 Quest System: four chained quests with interact, reach-location, and collect objectives, real world quest objects, a walking explorer avatar, a Quest panel, active tracker, brief notifications, and a separate local quest save (`study-island-quests-v1`, not cloud sync). This does not complete the future daily tasks, weekly missions, server quest claims, or other Phase 5 features. See [ROADMAP.md](ROADMAP.md) and [PROJECT_STATUS.md](PROJECT_STATUS.md) for the current implementation state.

## How to use this matrix

This matrix separates what exists from what is only planned. It is based on a read of the source code, tests, and project reports. No feature is marked Working unless the code exists and the recorded checks cover it.

### Current status

| Status | Meaning |
| --- | --- |
| **Working** | Exists in the current code and is covered by recorded tests or browser checks. |
| **Partial** | Some working or visible pieces exist, but the full feature is not complete. |
| **Missing** | No working implementation exists in the current 3D game or teacher platform. A legacy 2D version does not count. |
| **Missing (future)** | Not planned for the P0 to P8 roadmap. Listed so the scope boundary is clear. |

### Work type

| Work type | Meaning |
| --- | --- |
| **Preserve** | Keep working behavior. Only regression or baseline checks. |
| **Improve** | Extend or change an existing working item without replacing its core. |
| **New** | New system or screen. |
| **Future** | Optional later work, outside the current roadmap. |

### Priority

| Priority | Meaning |
| --- | --- |
| **Must** | Needed for the pilot, the educational core, or safe operation. |
| **Should** | Planned for the full product. Some parts can follow the pilot. |
| **Could** | Useful or optional. Can be dropped without breaking the learning loop. |
| **Future** | Outside P0 to P8. Needs a separate decision. |

### Phase

P0 is the decisions and baseline phase. P1 is the account, class, server, and cloud foundation. P2 to P8 follow the roadmap in Section 11 of the master specification. A phase entry means the main delivery phase, not the only phase that tests or touches the item.

### Dependency notation

IDs in the **Depends on** column point to other rows in this matrix. `—` means no feature dependency. Same-phase dependencies are allowed when items ship together. A dependency on a later phase or a Future item would be a planning error; none should exist in this file.

---

## 1. Island (ISL)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ISL-01 | 3D island, terrain, ocean, beach, shoreline, sky, clouds, wildlife | Working | Real Three.js scene; shader ocean; shared waterline; hills; rock headlands; clouds; zones; recorded browser checks and screenshots. | Preserve | — | Must | P0 |
| ISL-02 | 360-degree camera: mouse and touch drag, inertia, wheel and pinch zoom, tilt limits, double-click/tap reset, idle sway | Working | `camera.ts`, touch check 7/7, browser camera checks. | Preserve | — | Must | P0 |
| ISL-03 | 13 placeable buildings, fixed Sky Castle, 3 visual levels, build and upgrade animations | Working | Procedural models and browser checks; existing balance tests. | Preserve | — | Must | P0 |
| ISL-04 | Placement preview, validity checks, suggested sites, word reasons, free-spot search, touch confirm | Working | Checks cover ghost, invalid spots, overlap, landmarks, and successful placement. Touch confirm is added in P5. Rotation and moving have their own rows. | Improve | — | Must | P5 |
| ISL-05 | Four existing decorations: Island Tree, Flower Bed, Park Bench, Path Lamp | Working | `decorDefs.ts`, placement and browser checks. No town bonus and no XP. | Preserve | — | Should | P0 |
| ISL-06 | Four zones unlocked by level: Sunny Orchard, Crystal Grove, Floating Sky Islets, Festival Garden | Working | `zones.ts`; level unlocks; recorded browser checks. | Preserve | — | Should | P0 |
| ISL-07 | Rotate a ghost or placed item in 15-degree steps during placement and move | Missing | Current placement keeps the suggested site facing; no rotation control. | New | ISL-04 | Should | P5 |
| ISL-08 | Move a placed building or decoration for free with preview and validity checks | Missing | Current items cannot be moved after placement. | New | ISL-04; ECO-07 | Should | P5 |
| ISL-09 | Store and re-place decorations without paying again | Missing | Current decoration cannot be removed or stored. | New | ISL-05; ISL-08 | Should | P5 |
| ISL-10 | Immediate build and upgrade; no wait timers or speed-ups | Working | Current build and upgrade apply at once with animation. Keep this rule. | Preserve | — | Must | P0 |
| ISL-11 | Local save and load: version 2, sanitizing, old-save upgrade, reset with confirm | Working | `core/storage.ts`; unit tests; browser reload and reset checks. | Preserve | — | Must | P0 |
| ISL-12 | Cloud island save, layout commands, layout revision, stale-conflict handling | Missing | Progress exists only in one browser; no account or server layout. | New | ECO-06; ARCH-04; ISL-11 | Must | P1 |
| ISL-13 | Level unlock table extended to level 30, with Island Stars after the cap | Partial | Levels and unlocks to level 8 work. No cap, stars, or later unlocks. | Improve | ECO-03; ISL-11 | Should | P5 |
| ISL-14 | Three island themes: Autumn Grove, Blossom Cove, Twilight Lagoon | Missing | No themes or palette swaps. No terrain changes in this feature. | New | ISL-13; ECO-11 | Could | P5 |
| ISL-15 | Island thumbnail and read-only snapshot for Profile and visits | Missing | No snapshot or thumbnail. Needed for P5 Profile and P7 visits. | New | ISL-12; ECO-07 | Should | P5 |
| ISL-16 | Free terrain sculpting or height editing | Missing (future) | Conflicts with shared shoreline, saved positions, and existing placement. | Future | — | Could | Future |

## 2. Study and learning (STU)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| STU-01 | Quick practice rounds of 5 questions | Working | Game quiz flow; browser checks; 65 unit tests. | Preserve | — | Must | P0 |
| STU-02 | Subject picker and saved subject: Mixed, Math, Science, History, Geography, Language | Working | Current picker and saved `topic`. | Preserve | — | Must | P0 |
| STU-03 | Unseen-first question selection; unseen pool only fills with seen questions when needed | Working | `pickRoundQuestions`; unit tests for Science 5 + 5 + 1 new. | Preserve | — | Must | P0 |
| STU-04 | Immediate answer feedback with correct answer and explanation for every answer | Working | `quizPanel.ts`; browser checks; explanation shown right or wrong. | Preserve | — | Must | P0 |
| STU-05 | Round summary with score, reward details, and mistake review | Working | Current summary and mistake list; browser checks. | Preserve | — | Must | P0 |
| STU-06 | Practice-mistakes round from missed questions | Missing | Game Phase 2 Mistake Review offers Retry, which restarts the full topic quiz. There is no round of only missed questions. | New | STU-05; STU-12 | Should | P3 |
| STU-07 | Correct-answer streak and best streak | Working | Saved `streak` and `bestStreak`; coin bonus caps at 3 steps. | Preserve | — | Must | P0 |
| STU-08 | Learning-day streak: days with a first correct answer or lesson; badges at 3, 7, 14 days | Missing | Only in-session answer streak exists. No day streak or badge. | New | STU-12; ACH-01 | Could | P4 |
| STU-09 | First-correct full reward and practice half reward with no materials or gems | Working | `applyCorrectAnswer`, `PRACTICE_*`; unit tests and browser practice checks. | Preserve | — | Must | P0 |
| STU-10 | Round gems for 4 or 5 first-time correct answers | Working | `roundGemReward`; unit tests and summary checks. | Preserve | — | Must | P0 |
| STU-11 | Local per-question correct and wrong counts | Working | `state.learning`; sanitize and save tests. Must migrate to account. | Preserve | — | Must | P0 |
| STU-12 | Server study sessions, attempts, stored question version, idempotency | Missing | Learning counts are local only. Phases 3.5 and 3.6 add local Teacher Panel test attempts (`study-island-student-attempts-v1`) and teacher results review, but there are no server sessions or attempt history. | New | ECO-06; ARCH-04 | Must | P1 |
| STU-13 | Difficulty labels Easy, Medium, Hard | Working | Tags shown in quiz meta and bank. Not used for selection. | Preserve | — | Must | P0 |
| STU-14 | Adaptive difficulty selection based on mastery state | Missing | Difficulty does not change selection now. | New | STU-12; STU-15 | Should | P3 |
| STU-15 | Mastery model: weighted first-correct coverage by skill, topic, subject, states and review flags | Partial | Game Phase 2 adds topic-level mastery states (Not Started, Learning, Practicing, Mastered at 80% or higher) from best quiz score, saved in `study-island-learning-v1` with unit and browser checks. No skill model, weighted first-correct coverage, subject rollup, or review flags. | New | STU-12; ARCH-03 | Must | P3 |
| STU-16 | Review-suggested flag for a recent miss on a known skill | Missing | No review flags. | New | STU-15; STU-12 | Should | P3 |
| STU-17 | Study hub with For you, Subjects, Assigned views, Continue lesson, Quick practice | Partial | Game Phase 2 adds a Learning panel with subject and topic selection, lessons, quizzes, progress, and mistake review. No For you view, Assignments, Continue lesson hub, or quick practice across topics. | Improve | STU-18; STU-21; TCH-12; PRF-03 | Must | P3 |
| STU-18 | Course, unit, topic, skill hierarchy with configurable subjects | Partial | Game Phase 2 adds four built-in subjects with three topics each (12 topics), unique IDs, and optional informational prerequisites. No course, unit, or skill hierarchy, no configurable subjects, and no teacher authoring. | New | ARCH-01; ARCH-02 | Must | P2 |
| STU-19 | Lessons with objectives, structured sections, and linked knowledge-check questions | Working | Game Phase 2 provides 12 built-in lessons, each with objectives, three structured sections, two examples, key concepts, and a linked five-question quiz (`src/learning/data/`). Unit tests and `learning-check.mjs` cover lesson rendering and linked quizzes. No teacher authoring, import, or image content. | New | STU-18 | Must | P2 |
| STU-20 | Lesson reader with progress, resume, images with alt text, knowledge check | Partial | Game Phase 2 has a lesson reader with lesson-started/completed state, Start Quiz, and saved topic progress. No reading-position resume, images or alt text, or inline knowledge check separate from the quiz. | New | STU-19; ARCH-08 | Must | P2 |
| STU-21 | Lesson completion records, pass mark (60 to 100%), first completion, best score | Partial | Game Phase 2 records lesson completion, quiz attempts, best and latest score, and a topic-complete state when the lesson is completed and at least one attempt exists. Mastered uses a fixed 80% threshold; there is no configurable 60–100% pass mark, first-completion timestamp, or full attempt history. | New | STU-20; ECO-08 | Must | P2 |
| STU-22 | Offline lesson and practice content packs with cache expiry and sync | Missing | Only local save and imported bank exist; no offline content packs or queue. | New | ARCH-07; ARCH-14; STU-12 | Must | P2 |
| STU-23 | Question schema v2 with skills and optional fields; keep v1 file import working | Partial | v1 format works in both apps with copied validators. No skills, versions, or v2 parser. | Improve | ARCH-02; STU-18 | Must | P2 |
| STU-24 | Reviewed starter content expansion beyond 57 questions | Partial | 57 questions across 5 subjects with explanations. No units or lesson-ready set. | Improve | STU-18; TCH-08 | Must | P2 |
| STU-25 | Teacher quiz play: fixed question set, optional time limit, attempts and closing rules | Partial | Phase 3.5 local Teacher Panel Student tests tab supports published tests with a fixed question set, optional time limit, one attempt per student/test, resume, submit confirmation, and read-only basic result. Phase 3.6 adds read-only teacher results review for submitted attempts. Missing secure accounts, game-side delivery, assignments, multiple attempts, and server enforcement. | New | STU-12; TCH-12; TCH-08 | Should | P3 |
| STU-26 | Next-step recommendation rule and reason text | Missing | No recommendation logic. | New | STU-15; STU-17; TCH-12 | Should | P3 |
| STU-27 | Short-answer questions with teacher review | Missing (future) | Reserved in schema and rejected by validation. | Future | STU-18 | Could | Future |

## 3. Profile and progress (PRF)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PRF-01 | Student profile header: avatar, display name, class, level, XP, selected badges | Missing | HUD level card exists; no Profile screen or avatar. | New | TCH-04; STU-15; ACH-01 | Should | P4 |
| PRF-02 | Mastery display by subject, topic, and skill with state words | Partial | Game Phase 2 Progress tab shows state words (Not Started, Learning, Practicing, Mastered) per topic with best score and attempts. No skill-level display, weighted mastery, or subject-level aggregate state. | New | STU-15 | Must | P3 |
| PRF-03 | Learning history: completed lessons, quiz results, recent summaries | Partial | Game Phase 2 Progress tab shows per-topic lesson completion, attempts, best and latest score, last attempt time, and mistake review counts. No full attempt history, recent summary list, or server history. | New | STU-12; STU-21 | Must | P3 |
| PRF-04 | Island summary, thumbnail, and earned/spent resource summary on Profile | Missing | No island snapshot, thumbnail, or earned/spent totals. | New | ISL-15; ECO-13 | Should | P5 |

## 4. Build and shop (BLD)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BLD-01 | Existing 13-building catalog with costs, level unlocks, pictures, and info | Working | `buildingDefs.ts`, build panel, browser checks; 57 unit tests include costs. | Preserve | — | Must | P0 |
| BLD-02 | Building upgrade to level 2 and 3 with cost scaling, notes, models, animations | Working | `costForLevel`, `plots.ts`, `buildingPanel.ts`; browser and unit checks. | Preserve | — | Must | P0 |
| BLD-03 | Build & Shop panel with category tabs Buildings, Decorations, Paths and bridges, Water features, Landscaping | Partial | Build panel works as one list with sections; no full tabs or shop structure. | Improve | BLD-01; ISL-05 | Should | P5 |
| BLD-04 | Rendered thumbnails of real 3D models for catalog and profile | Missing | Current building and decoration icons are SVG. | New | BLD-01; ARCH-08 | Could | P5 |
| BLD-05 | New decoration items: Picnic Table, Garden Arch, Book Stall, Star Lantern | Missing | Only four decorations exist. | New | BLD-03; ECO-11 | Could | P5 |
| BLD-06 | Path tiles and stepping stones with 0.75 m snapping and placement rules | Missing | One fixed decorative path only; no placeable paths. | New | ISL-04; ECO-07 | Should | P5 |
| BLD-07 | Wooden bridge on two fixed river crossing anchors | Missing | No bridge or river crossing item. | New | ISL-04; ECO-07 | Should | P5 |
| BLD-08 | Water feature kits: Small Pond Kit and Waterfall Rock with base meshes | Missing | Static pond, river, and waterfall exist; no placeable water kits. | New | ISL-04; ECO-07 | Could | P5 |
| BLD-09 | Permanent ownership and no real-money purchase rule | Partial | Owned items and decorations are saved locally. No server ownership or catalog enforcement. | Improve | ECO-07; ISL-12 | Must | P1 |

## 5. Economy and resources (ECO)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ECO-01 | Four resources: coins, wood, stone, gems | Working | Saved and displayed; starting values 45 / 6 / 2 / 0. | Preserve | — | Must | P0 |
| ECO-02 | XP curve, town bonus, level-up +40 coins and +1 gem | Working | `rules.ts`, balance tests, browser level checks. | Preserve | — | Must | P0 |
| ECO-03 | Level 30 cap and Island Stars after the cap | Missing | Levels continue with no cap or stars. | New | ECO-02 | Should | P5 |
| ECO-04 | 3D game-style resource shelf with rendered holders, responsive strip, accessible values | Partial | Current SVG icon pills with value and bump animation exist. No rendered 3D holders. | Improve | ARCH-08 | Should | P5 |
| ECO-05 | Resource gain, spend, insufficient and level-up animations; reduced-motion versions | Partial | Pill bump and HUD updates exist. No flying icon, count, spend shake, or reduced-motion HUD set. | Improve | ECO-04; SET-01 | Should | P5 |
| ECO-06 | Server wallet, add-only resource ledger, idempotent reward and spend transactions | Missing | Wallet is a local JSON field; rewards recalculated only in browser. | New | ARCH-01; ARCH-03; ARCH-04 | Must | P1 |
| ECO-07 | Versioned server catalog: price authority, unlock checks, ownership, layout ownership | Missing | Prices live in client code; no catalog version or ownership records. | New | ARCH-01; ARCH-04 | Must | P1 |
| ECO-08 | First lesson completion bonus: +25 XP, +20 coins, +1 wood | Missing | Game Phase 2 lessons and quizzes give no XP, coin, or wood rewards. No completion bonus. | New | ARCH-03; STU-21 | Should | P2 |
| ECO-09 | First teacher assignment completion bonus: +10 XP, +15 coins | Missing | No assignments or completion bonus. | New | ARCH-03; STU-12; TCH-12 | Should | P3 |
| ECO-10 | Daily, weekly, and quest bonus caps and approved balance table | Missing | No daily or quest systems. Balance must be simulated. | New | ARCH-03; QST-03; ECO-06 | Should | P4 |
| ECO-11 | New prices, gem sinks, and theme/water costs | Missing | No new catalog items or theme sinks. | New | BLD-05; BLD-06; BLD-07; BLD-08; ECO-03 | Could | P5 |
| ECO-12 | 12-week economy simulation and automated balance checks | Missing | No economy simulation beyond unit rules. | New | ARCH-03; BLD-01; QST-01 | Must | P4 |
| ECO-13 | Earned and spent resource summary from the ledger | Missing | No earned/spent history in the HUD or Profile. | New | ECO-06; PRF-01 | Should | P5 |
| ECO-14 | Wallet constraints: no negative, 999,999 safety cap, no energy, no trade or gift | Partial | Local sanitize prevents negative values; no server constraints or trade guard. | Improve | ECO-06 | Must | P1 |
| ECO-15 | Offline provisional rewards with server reconciliation and no league points | Missing | Offline play is not supported beyond local save. | New | ARCH-07; STU-22; ECO-06 | Must | P2 |
| ECO-16 | Audited teacher support wallet correction | Missing | No wallet support action or audit log. | New | ARCH-06; ECO-06 | Could | P8 |

## 6. Daily tasks and quests (QST)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| QST-01 | Three daily task templates + deterministic generator with assignment and weak-topic priority | Missing | Legacy 2D has a simple daily goal; the 3D game has none. | New | STU-12; TCH-12 | Should | P4 |
| QST-02 | Daily progress, Claim, 7-day claim grace, class-timezone reset, HUD task chip | Missing | No daily task UI, claim, reset, or task chip. | New | QST-01; ECO-06; ARCH-09 | Should | P4 |
| QST-03 | Quest definitions and event-driven progress engine | Partial | Student game Game Phase 1 adds a local event-driven quest core (`src/game/quests/`), typed model, validation, lifecycle, and `study-island-quests-v1` save. Missing server-side quest events, claims, daily/weekly integration, and cross-device sync. | New | STU-12; ECO-06; ARCH-09 | Should | P4 |
| QST-04 | Beginner, educational, construction, and exploration quest chains | Partial | Student game Game Phase 1 adds four local starter quests: Welcome to Study Island, Explore the Island, Discover Knowledge, and Island Explorer (interact, reach-location, and collect objectives with real world positions). Missing broader chains, rewards, daily tasks, weekly missions, construction and educational quest content. | New | QST-03; ISL-03 | Should | P4 |
| QST-05 | Weekly missions with Monday reset and 3 active goals | Missing | No weekly missions. | New | QST-03; ARCH-09 | Should | P4 |
| QST-06 | Claim idempotency and anti-farm progress rules | Missing | No server claims or mission progress. | New | ECO-06; QST-03 | Must | P4 |
| QST-07 | Teacher class weekly mission template choice | Missing | No teacher class mission settings. | New | QST-05; TCH-06 | Could | P4 |

## 7. Achievements and certificates (ACH)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACH-01 | Achievement badge catalog: First Steps, Lesson Explorer, Quiz Whiz, Streak Star, builders, Topic Master, Trailblazer, Club Contributor, Weekly Learner | Missing | No badge system or achievement storage. | New | STU-12; QST-03 | Should | P4 |
| ACH-02 | Badge progress tracking and once-only award | Missing | No event projection or achievement records. | New | ACH-01; QST-03 | Should | P4 |
| ACH-03 | Level milestone cosmetics at levels 2, 5, 10, 20, 30 | Missing | No milestone rewards or cosmetic frames/flags. | New | ECO-03; PRF-01 | Could | P5 |
| ACH-04 | Teacher-issued learning certificate with PDF, verification code, revoke | Missing | No certificates or teacher class tools. | New | TCH-06; ARCH-09; TCH-11 | Should | P4 |
| ACH-05 | Student certificate download when released by the teacher | Missing | No certificate view or download. | New | ACH-04 | Could | P4 |

## 8. Leagues and leaderboards (LGE)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LGE-01 | Learning Score events: weights Easy 2 / Medium 4 / Hard 6, lesson +10, assignment +5; daily cap 60, weekly cap 240 | Missing | Only Island XP exists. No weekly score ledger or caps. | New | STU-12; ARCH-03 | Should | P6 |
| LGE-02 | Class and subject leaderboards with minimum active group rules | Missing | Legacy 2D has only sample league data; 3D game has no leaderboard. | New | LGE-01; TCH-14 | Should | P6 |
| LGE-03 | League groups, four tiers, weekly promotion and limited demotion | Missing | No league groups, tiers, or weekly results. | New | LGE-02; ARCH-09 | Could | P6 |
| LGE-04 | Student opt-out and hidden score rows | Missing | No privacy or opt-out controls. | New | LGE-02; SET-05 | Should | P6 |
| LGE-05 | Weekly freeze, tie rules, and leaderboard snapshots | Missing | No snapshot worker or tie handling. | New | LGE-01; ARCH-09 | Should | P6 |
| LGE-06 | School-wide or global league | Missing (future) | First release is class-scoped only. | Future | LGE-03 | Could | Future |
| LGE-07 | Friends leaderboard (opt-in, hidden scores left out) | Missing | Depends on friend system in P7. | New | FRD-01; LGE-01 | Could | P7 |
| LGE-08 | Weekly tier trophy or profile badge (no resources) | Missing | No league badge display. | New | LGE-03; PRF-01 | Could | P6 |

## 9. Clubs (CLB)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CLB-01 | Club create or join request; teacher approval; 3 to 30 members; class or school scope | Missing | No clubs. | New | TCH-05; TCH-14 | Should | P6 |
| CLB-02 | Club roles (leader, member), two-club limit, leave, teacher owner | Missing | No membership or roles. | New | CLB-01 | Should | P6 |
| CLB-03 | Club identity: approved name, emblem, color, motto; system messages only; no chat | Missing | No club identity or safe communication rules. | New | CLB-01; TCH-14 | Should | P6 |
| CLB-04 | One weekly club mission; collective progress; 60-point cap per member | Missing | No missions or contributions. | New | CLB-02; LGE-01; QST-03 | Should | P6 |
| CLB-05 | Club leaderboard with active-member minimum and capped contributions | Missing | No club ranking. | New | CLB-04; ARCH-09 | Could | P6 |
| CLB-06 | Club cosmetic rewards: emblem tier, island banner, contributor badge | Missing | No club rewards. | New | CLB-04; ACH-01 | Could | P6 |
| CLB-07 | Teacher club pause, dissolve, leader transfer, and moderation | Missing | No teacher club controls. | New | CLB-02; TCH-14 | Should | P6 |

## 10. Friends, visits, and challenges (FRD)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FRD-01 | Class-only friend discovery, requests, accept, decline, cancel, friend list | Missing | No social features or class-scoped search. | New | TCH-05; TCH-14 | Should | P7 |
| FRD-02 | Public friend or classmate summary with privacy limits | Missing | No public profile summary. | New | FRD-01; SET-05 | Should | P7 |
| FRD-03 | Read-only island visit mode with orbit and building labels, no edits or game HUD | Missing | No visits or read-only world mode. | New | FRD-01; ISL-15 | Should | P7 |
| FRD-04 | Friendly challenge from teacher-approved sets, 48-hour window, accuracy comparison, no stakes | Missing | No challenges or approved challenge sets. | New | FRD-01; TCH-08; STU-12 | Could | P7 |
| FRD-05 | Block and report, teacher moderation workflow, audit | Missing | No blocks, reports, or moderation queue. | New | FRD-01; TCH-14 | Must | P7 |

## 11. Settings (SET)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SET-01 | Reduced motion: stops idle sway, shortens UI motion, respects system setting | Working | Settings panel, CSS, camera tests. | Preserve | — | Must | P0 |
| SET-02 | Welcome guide extended to point to new HUD, Study hub, and task chip | Partial | 4-step guide works. No Study hub or task chip yet. | Improve | UI-01; STU-17 | Must | P5 |
| SET-03 | Existing Settings: guide replay, question bank source/import/built-in, reset progress | Working | Settings panel and browser checks. | Preserve | — | Must | P0 |
| SET-04 | Account section: display name, avatar, class, sign out | Missing | No account or sign-out. | New | TCH-04; TCH-05 | Must | P1 |
| SET-05 | Privacy controls: profile summary, board opt-out, friend requests, visits, challenges | Missing | No privacy settings beyond reduced motion. | New | TCH-14 | Should | P6 |
| SET-06 | Offline and sync status, pending count, last sync, Retry/Sync now | Missing | No sync or offline state. | New | ARCH-07 | Must | P1 |
| SET-07 | Sound effects with master mute and volume; starts after a user gesture | Missing | No audio in the 3D game. | New | — | Should | P8 |
| SET-08 | Optional music with on/off and volume; off by default | Missing | No music. | New | SET-07 | Could | P8 |
| SET-09 | Graphics quality Auto, Low, Medium, High | Missing | Only fixed renderer settings and pixel ratio cap 2 exist. | New | ISL-01 | Should | P8 |
| SET-10 | Camera sensitivity, zoom sensitivity, invert vertical drag, reset view | Missing | Fixed camera settings; double-click reset only. | New | ISL-02 | Should | P5 |
| SET-11 | Larger UI text and high-contrast UI mode | Missing | Reduced motion and system preference only. | New | UI-04 | Should | P8 |
| SET-12 | Interface language selector and localization framework (English first) | Missing | Hard-coded English strings. | New | UI-04 | Could | P8 |
| SET-13 | Privacy data export and delete request path | Missing | Reset progress only; no export or delete request. | New | ARCH-12 | Must | P8 |
| SET-14 | Keyboard hints, screen-reader labels, focus order, focus return | Partial | Keyboard answers, Esc, reduced motion, and text placement states exist. No full audit. | Improve | UI-04 | Must | P8 |
| SET-15 | Consent state and access hold for students who need approval | Missing | Student accounts do not exist. | New | TCH-05 | Must | P1 |

## 12. Teacher platform (TCH)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TCH-01 | Question bank list, search, and filters by topic, type, difficulty, status | Working | `BankView.tsx`, `QuestionFilters.tsx`, `QuestionCard.tsx`, `QuestionDeleteDialog.tsx`, filter/transfer helpers, question/transfer unit tests, teacher browser checks (245 checks total in Phase 2). | Preserve | — | Must | P0 |
| TCH-02 | Question preview, add, edit, delete, validation, confirmation | Working | Editor, actions, schema validation, preview, browser checks. | Preserve | — | Must | P0 |
| TCH-03 | Whole-bank JSON export and import with validation; reset to starter bank | Working | `serializeQuestionBank`, `parseQuestionBank`, transfer UI, checks. | Preserve | — | Must | P0 |
| TCH-04 | Teacher SSO sign-in, roles, sessions | Partial | Phase 2 adds teacher self-registration/sign-in, Argon2id passwords, HttpOnly session cookies, CSRF, role/ownership checks, protected dashboard, sign-out and auth rate limits. No SSO/OAuth, teacher password-reset email or admin role UI yet. | Improve | ARCH-01; ARCH-05 | Must | P1 |
| TCH-05 | Class create, roster add/import, seat names, PIN cards, PIN reset | Partial | Local class create/edit/delete/details and student roster records exist in browser storage, with responsive checks. No bulk import, seat names, PIN cards/reset, teacher accounts, or server roster. | New | TCH-04; ARCH-01 | Must | P1 |
| TCH-06 | Class settings: name, grade band, time zone, join code reset, archive | Partial | Local class name, grade, subject, and description can be edited. No time zone, join code, archive, or server settings. | New | TCH-05 | Must | P1 |
| TCH-07 | Content library with Questions, Lessons, Courses tabs, publish states, version list | Partial | Signed-in Teacher Panel has nine tabs (Dashboard, Students, Classes, Tests, Student tests, Results, Question bank, Import / Export, English tests). Earlier tabs are local-first (question bank, tests Draft/Published, local student test-taking, results review); English tests uses the authenticated backend with draft/approved/published lifecycle, student accounts and attempt review. No lessons, courses, versions, routes, or server-backed migration of the earlier tabs. | Improve | TCH-01; TCH-02; STU-18 | Must | P2 |
| TCH-08 | Lesson and quiz authoring, student preview, publish validation, image alt text, versions, quiz builder | Partial | Question editor and local test builder exist (select Question Bank IDs, order, validate, configure class/time limit, read-only teacher preview, save drafts, publish/unpublish with validation, student test-taking in the local Student tests tab, basic automatic grading). No lessons, media/alt text, versions, server authoring, or game-side student preview. | New | TCH-07; STU-19; ARCH-08 | Must | P2 |
| TCH-09 | Class dashboard: assignment completion, mastery distribution, students needing help, upcoming work | Missing | Current dashboard shows question bank counts and a minimal submitted-attempts count only. No class assignment completion, mastery distribution, students needing help, or upcoming work. | New | TCH-05; TCH-12; STU-15 | Should | P3 |
| TCH-10 | Roster progress view with mastery, score, assignments done, and review flags | Missing | No roster or progress view. | New | TCH-05; STU-15; TCH-12 | Should | P3 |
| TCH-11 | Student detail, private teacher notes, audited support actions | Missing | No student detail. | New | TCH-10; STU-12; ARCH-06 | Must | P3 |
| TCH-12 | Assignment composer: target class/group/student, lessons/quizzes, due time, attempts, late rule, preview | Missing | No assignments. | New | TCH-08; TCH-05; STU-12 | Must | P3 |
| TCH-13 | Assignment results and analytics per student/item/question; CSV export; close and reopen | Partial | Phase 3.6 adds basic local teacher results review: a submitted-attempt table, search, Class/Subject/Test/Score filters, Clear filters, read-only summary detail, and a minimal submitted-attempts dashboard count. Still missing assignments, per-question/item analytics, charts, CSV export, close/reopen rules, and server results. | New | TCH-12; STU-12 | Should | P3 |
| TCH-14 | Class safety settings: friends, clubs, boards, student opt-out; moderation queue and report review | Missing | No social settings or moderation queue. | New | TCH-06; TCH-05 | Must | P6 |
| TCH-15 | School content library and reviewer workflow | Missing (future) | Content is local to one browser now. | Future | TCH-07; TCH-08 | Could | Future |
| TCH-16 | Keep local-only prototype commands and dev checks | Working | Separate Vite apps, `npm test`, CDP browser checks, dev hook. | Preserve | — | Could | P0 |

## 13. UI and experience (UI)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UI-01 | Responsive HUD: desktop, tablet, phone dock, short landscape; Study/Build raised; task chip; island stays visible | Partial | Current HUD works at tested phone and desktop sizes with raised buttons. No new navigation, dock, or task chip. | Improve | ECO-04; QST-02 | Must | P5 |
| UI-02 | HUD side shortcuts for Daily, League, Clubs, Profile, and phone More sheet | Missing | No shortcuts or More sheet. The Friends entry is enabled when FRD-01 ships in P7. | New | LGE-02; CLB-01; QST-02; TCH-14 | Should | P6 |
| UI-03 | Consistent empty, loading, and error states across new screens and panels | Missing | Current panels have some states; no standard across future screens. | New | — | Should | P8 |
| UI-04 | Design tokens, typography scale, focus rings, 44 px touch targets, high-contrast checks | Partial | Current styles have clear colors and buttons; no shared token audit or full focus/touch audit. | Improve | — | Should | P8 |
| UI-05 | Performance budgets and real-device checks for frame rate, memory, load time | Missing | Checked only in headless Chrome with software WebGL. No frame budget or device matrix. | New | SET-09; ISL-01 | Should | P8 |
| UI-06 | Motion consistency and reduced-motion coverage for new panels, claims, and rewards | Partial | Reduced motion works for idle sway and CSS transitions. New animations do not exist yet. | Improve | SET-01; ECO-05 | Should | P8 |

## 14. Architecture and platform (ARCH)

| ID | Feature | Current status | Evidence / gap | Work type | Depends on | Priority | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ARCH-01 | Modular TypeScript API (Fastify) and PostgreSQL with SQL migrations | Missing | No server or database. | New | — | Must | P1 |
| ARCH-02 | Shared `contracts` package: Zod schemas, API types, OpenAPI, question parser | Partial | Validation and formats exist as copies in both apps; no shared package or API types. | Improve | — | Must | P1 |
| ARCH-03 | Shared `learning-core` package: rules, balance, mastery, score, catalog cost | Partial | Working rules live in `island-game/src/core` with tests; not shared with any server. | Improve | — | Must | P1 |
| ARCH-04 | Transaction boundaries and idempotency keys for all state changes | Missing | Local logic has no transaction, idempotency, or retry protection. | New | ARCH-01 | Must | P1 |
| ARCH-05 | Session auth, CSRF protection, rate limits, role checks, row-level security | Missing | No accounts or server permissions. | New | ARCH-01 | Must | P1 |
| ARCH-06 | Append-only audit log and teacher support action records | Missing | Only console warnings and local storage. | New | ARCH-01 | Must | P1 |
| ARCH-07 | IndexedDB offline cache, sync queue, and one-time local v1/v2 save migration | Missing | Local storage save only; no queue or migration to an account. | New | ARCH-01; ISL-11 | Must | P1 |
| ARCH-08 | Object storage and CDN for lesson images, thumbnails, and certificate PDFs | Missing | No media upload or shared storage. | New | ARCH-01 | Should | P2 |
| ARCH-09 | PostgreSQL-backed worker: daily generation, weekly snapshots, cleanup, certificates | Missing | No background jobs. | New | ARCH-01 | Should | P4 |
| ARCH-10 | Backups, restore drill, structured logs, monitoring, and alert owner | Missing | Local Vite servers only. | New | ARCH-01 | Must | P1 |
| ARCH-11 | CI gates: typecheck, unit, integration, browser E2E, accessibility, load | Partial | Unit tests and manual CDP browser checks exist; no CI shown. | Improve | — | Must | P1 |
| ARCH-12 | Retention jobs, data export, and delete request workflow | Missing | Reset progress only. | New | ARCH-01; ARCH-06 | Must | P8 |
| ARCH-13 | Privacy-safe telemetry and product metrics | Missing | No analytics or error reporting. | New | ARCH-01 | Could | P8 |
| ARCH-14 | PWA service worker and app-shell caching for offline content | Missing | No service worker or offline shell. | New | ARCH-07 | Must | P2 |
| ARCH-15 | Real-time push or WebSocket updates for boards and clubs | Missing (future) | Polling and refresh are enough for the first release. | Future | LGE-02 | Could | Future |
| ARCH-16 | School administrator role and school management settings | Missing (future) | No admin role. | Future | TCH-04 | Could | Future |
| ARCH-17 | Parent or guardian portal | Missing (future) | No parent access; school consent is handled through policy and teacher records. | Future | TCH-04 | Could | Future |
| ARCH-18 | Unity C# game client | Missing (future) | `unity-game/` has only empty folders and `.gitkeep`; Unity Editor is not installed; no code. | Future | — | Could | Future |
| ARCH-19 | Keep the legacy 2D game unchanged as a reference | Working | `index.html`, `style.css`, `game.js`; syntax check recorded. | Preserve | — | Must | P0 |

---

## 15. Coverage check

This table is filled by the planning check script and manual review. It counts every row in Sections 1 to 14.

| Check | Result |
| --- | --- |
| Feature rows | 160 |
| Duplicate feature IDs | 0 |
| Phase values | P0: 28, P1: 21, P2: 13, P3: 15, P4: 16, P5: 23, P6: 16, P7: 6, P8: 14, Future: 8 |
| Current status | Working: 30, Partial: 31, Missing: 91, Missing (future): 8 |
| Work type | Preserve: 28, Improve: 19, New: 105, Future: 8 |
| Priority | Must: 73, Should: 59, Could: 28, Future: 0 |
| Dependency check | 0 unknown dependency IDs and 0 dependencies on a later phase or a Future item. Checked with a script on 2026-12-26. |
| Working claims | Each Working row maps to existing code and a recorded test or check. |
| Legacy-only features | Daily goal and sample league exist in the legacy 2D game only and are marked Missing for the 3D game. The 3D game now has local lessons and quizzes from Game Phase 2, and quests from Game Phase 1; teacher lesson authoring and assignments still do not exist. |

## 16. Non-goals for the first release

These items are not features in the roadmap. They are listed to stop scope creep:

- Real-money purchases, premium currency, advertising, loot boxes, and battle passes.
- Trading, gifting, selling items or resources, and resource wagering.
- Unrestricted private messaging, public chat, free-text comments, or image uploads by students.
- Open search for students outside their class or school.
- Global leaderboards, public student ranks, or demotion for missing a week.
- Energy systems, wait timers for construction, login punishment, or rewards for time online.
- Free terrain sculpting, real-time multiplayer island editing, or a Unity rewrite in P0 to P8.

New requests for these items need a separate product decision, privacy review, and a new phase. They are not part of this plan.

