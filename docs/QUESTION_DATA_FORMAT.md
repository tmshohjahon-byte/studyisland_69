# Question Data Format

Both apps share one canonical question file format: the 3D game (`island-game/`) and the teacher
platform (`teacher-platform/`). The starter bank lives in `shared/questions.json` and is read by both
apps at build time.

## File shape

```json
{
  "schema": "study-island-questions",
  "version": 1,
  "updatedAt": "2026-12-26",
  "questions": [
    {
      "id": "math-01",
      "topic": "math",
      "type": "multiple-choice",
      "difficulty": "easy",
      "text": "What is 7 × 8?",
      "choices": ["54", "56", "63", "48"],
      "answer": 1,
      "why": "7 × 8 = 56. A nearby fact helps: 7 × 7 = 49, and 49 + 7 = 56.",
      "source": "Study Island legacy bank (game.js)"
    }
  ]
}
```

## Fields

| Field | Type | Rules |
| --- | --- | --- |
| `schema` | string | Must be `"study-island-questions"` |
| `version` | number | `1` (the format version) |
| `updatedAt` | string | Optional date, `YYYY-MM-DD` |
| `questions` | array | At least one question |

### One question

| Field | Type | Rules |
| --- | --- | --- |
| `id` | string | Required and unique. Letters, numbers, `-` and `_` only (stored lowercase). Example: `math-13` |
| `topic` | string | Required. Baseline topics: `math`, `science`, `history`, `geography`, `language`. Other topic ids are kept but only appear in Mixed rounds in the game |
| `type` | string | `multiple-choice` (2-6 choices) or `true-false` (choices must be `["True", "False"]`). `short-answer` is reserved in the schema but rejected by validation in this version |
| `difficulty` | string | `easy`, `medium`, `hard`. Missing value becomes `medium` |
| `text` | string | Question text, must not be empty |
| `choices` | string[] | 2-6 answers for multiple choice. No empty answers, no duplicate answers (compared without upper/lower case) |
| `answer` | number | 0-based index of the correct choice, must point to a choice |
| `why` | string | Explanation shown after an answer. May be empty (the teacher dashboard lists such questions under "Need an explanation") |
| `source` | string | Optional, for example "Unit 3 quiz" or the legacy bank |

Validation is implemented in:

- `island-game/src/core/questionBank.ts` (game)
- `teacher-platform/src/core/questions/schema.ts` (teacher platform)

Both validate the same rules. The game also imports the baseline file through the same validator at
startup, so a broken `shared/questions.json` stops the build with a readable message and the unit
tests catch it.

## Starter bank

`shared/questions.json` has 57 questions: Math 12, Science 11, History 11, Geography 11, Language 12.
The wording, choices, answers and explanations match the legacy bank in `game.js`. The baseline ids,
difficulty and `source` were added for this format:

- ids: `<topic>-01`, `<topic>-02`, ...
- difficulty: questions 1-4 of each topic `easy`, 5-8 `medium`, 9+ `hard`
- `source`: `"Study Island legacy bank (game.js)"`

Teachers can edit the starter bank in the teacher platform and export it again.

## Teacher platform workflow

Open `teacher-platform` (see [README](../README.md)):

1. **Dashboard**: totals, questions per topic and per difficulty, how many questions need an
   explanation.
2. **Question bank**: search (text, id, choices, explanation, source), filter by topic, difficulty and
   status ("Ready (has explanation)" / "Needs an explanation"). Each question has **Preview** (student
   style, reveals answer + explanation), **Edit** and **Delete** (inline confirmation).
3. **Add question**: topic, difficulty, type (multiple choice / true-false), question text, choices
   (add up to 6, remove down to 2, radio for the correct one), explanation and optional source. On save
   the question is validated: all problems are listed in the form and nothing is saved until they are
   fixed. New questions get the next free id for their topic (`math-13`, `science-12`, ...).
4. **Import / Export**:
   - **Export JSON file** downloads `study-island-questions.json` in the canonical format.
   - **Choose JSON file** validates the whole file first (schema, every question, duplicate ids). A
     broken file shows the problems and changes nothing. A valid file asks
     "Replace the current bank (X questions) with file.json (Y questions)?" before replacing.
   - **Reset to starter bank** reloads the 57 questions from `shared/questions.json` after a
     confirmation.

The question bank and import/export workspace stay local to this browser: the bank is saved in
`localStorage` under key `study-island-teacher-questions-v1` and is separate from the secure backend
English tests workspace. The Teacher Panel app requires teacher sign-in; authenticated teacher accounts,
classes synced for English tests, student logins and server-graded results are handled by the FastAPI
backend. If the saved question-bank data is broken, the app logs a warning, deletes the broken entry and
loads the starter bank with a message.

## Using a teacher file in the 3D game

1. In the teacher platform, press **Export JSON file** (`study-island-questions.json`).
2. In the game, press the gear button under the level card (Settings).
3. In **Question bank**, press **Import question file** and choose the exported file.
4. The game validates the file, then uses it for new study rounds. The Settings panel shows
   "Current bank: imported file · N questions". The Study subject picker shows the new counts.
5. **Use built-in questions** in Settings returns to the 57 starter questions.

Notes:

- The imported file is stored in the game browser under `study-island-questions-v1`, apart from
  player progress (`study-island-3d-v1`). Importing or resetting questions never changes the student's
  island, resources or learning progress, and **Reset progress** keeps the imported question file.
- If an imported file has no questions for a subject, that subject count is 0 in the subject picker
  and the student cannot start a round in it until a file with questions is imported. Mixed still
  works with every question in the file.
- The game's built-in bank is compiled from `shared/questions.json`. To change it for everyone, edit
  that file (or replace it with the exported file) and rebuild both apps. There is no server bridge:
  the JSON file is the only data exchange between the two apps.
