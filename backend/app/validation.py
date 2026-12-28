from __future__ import annotations

import re
from typing import Any

DIFFICULTIES = ("easy", "medium", "hard")
QUESTION_TYPES = ("multiple-choice", "true-false", "fill-in-blank", "matching-words")
TEST_STATUSES = ("draft", "approved", "published")
QUESTION_ID_PATTERN = re.compile(r"^[a-z0-9][a-z0-9_-]{0,79}$")


def text_value(value: Any) -> str:
    return value.strip() if isinstance(value, str) else ""


def normalize_question_text(value: str) -> str:
    return re.sub(r"\s+", " ", value).strip().lower()


def validate_question(raw: Any, index: int) -> tuple[dict[str, Any] | None, list[str]]:
    prefix = f"Question {index + 1}"
    if not isinstance(raw, dict):
        return None, [f"{prefix} is not an object."]
    errors: list[str] = []

    qid = text_value(raw.get("id")).lower()
    if qid and not QUESTION_ID_PATTERN.match(qid):
        errors.append(f"{prefix}: id may only use letters, numbers, \"-\" and \"_\".")

    qtype = text_value(raw.get("type")) or "multiple-choice"
    if qtype not in QUESTION_TYPES:
        errors.append(f"{prefix}: type \"{qtype}\" is not supported.")
        qtype = "multiple-choice"

    text = re.sub(r"[ \t]+", " ", text_value(raw.get("text")))
    if text == "":
        errors.append(f"{prefix}: question text is required.")
    if qtype == "fill-in-blank" and "___" not in text:
        errors.append(f"{prefix}: fill-in-the-blank text must contain ___ for the missing word.")

    explanation = text_value(raw.get("explanation"))
    if explanation == "":
        errors.append(f"{prefix}: an explanation is required.")

    difficulty = text_value(raw.get("difficulty")).lower() or "medium"
    if difficulty not in DIFFICULTIES:
        errors.append(f"{prefix}: difficulty must be easy, medium or hard.")

    raw_choices = raw.get("choices")
    choices: list[str] = []
    if qtype == "true-false":
        if raw_choices is None or raw_choices == []:
            choices = ["True", "False"]
        elif isinstance(raw_choices, list) and [str(item).strip().lower() for item in raw_choices] == ["true", "false"]:
            choices = ["True", "False"]
        else:
            errors.append(f"{prefix}: true / false choices must be [\"True\", \"False\"].")
            choices = ["True", "False"]
    else:
        if not isinstance(raw_choices, list):
            errors.append(f"{prefix}: answer choices must be a list.")
        else:
            choices = [item.strip() if isinstance(item, str) else "" for item in raw_choices]
            if not 2 <= len(choices) <= 6:
                errors.append(f"{prefix}: needs 2 to 6 answer choices.")
            if any(choice == "" for choice in choices):
                errors.append(f"{prefix}: answer choices must not be empty.")
            if len({choice.lower() for choice in choices if choice}) != len([choice for choice in choices if choice]):
                errors.append(f"{prefix}: answer choices must be different.")

    raw_answer = raw.get("answer")
    answer: int | None
    if isinstance(raw_answer, bool):
        answer = None
    elif isinstance(raw_answer, int):
        answer = raw_answer
    elif isinstance(raw_answer, str) and raw_answer.strip().isdigit():
        answer = int(raw_answer.strip())
    else:
        answer = None
    if answer is None or answer < 0 or answer >= len(choices):
        errors.append(f"{prefix}: choose a valid correct answer.")
        answer = 0 if choices else 0

    topic_id = text_value(raw.get("topic_id")).lower()
    cleaned = {
        "id": qid,
        "type": qtype,
        "text": text,
        "choices": choices,
        "answer": answer,
        "explanation": explanation,
        "difficulty": difficulty,
        "topic_id": topic_id or None,
    }
    return cleaned, errors


def validate_test_payload(
    raw: Any,
    topic_ids: set[str],
    class_ids: set[str],
) -> tuple[dict[str, Any] | None, list[str]]:
    if not isinstance(raw, dict):
        return None, ["The test data is not an object."]
    errors: list[str] = []

    title = re.sub(r"\s+", " ", text_value(raw.get("title")))
    if title == "":
        errors.append("Test title is required.")
    elif len(title) > 200:
        errors.append("Test title must be 200 characters or fewer.")

    description = text_value(raw.get("description"))
    instructions = text_value(raw.get("instructions"))
    if len(description) > 2000:
        errors.append("Description must be 2000 characters or fewer.")
    if len(instructions) > 2000:
        errors.append("Instructions must be 2000 characters or fewer.")

    topic_id = text_value(raw.get("topic_id")).lower()
    if topic_id not in topic_ids:
        errors.append("Choose a valid English topic.")

    difficulty = text_value(raw.get("difficulty")).lower() or "medium"
    if difficulty not in DIFFICULTIES:
        errors.append("Difficulty must be easy, medium or hard.")

    class_id = text_value(raw.get("class_id"))
    if class_id == "":
        errors.append("Choose an assigned class.")
    elif class_id not in class_ids:
        errors.append("The selected class does not exist for this teacher.")

    raw_questions = raw.get("questions")
    questions: list[dict[str, Any]] = []
    if not isinstance(raw_questions, list) or len(raw_questions) == 0:
        errors.append("Add at least one question.")
    elif len(raw_questions) > 50:
        errors.append("A test can have at most 50 questions.")
    else:
        seen_ids: set[str] = set()
        seen_texts: set[str] = set()
        for index, item in enumerate(raw_questions):
            cleaned, q_errors = validate_question(item, index)
            errors.extend(q_errors)
            if not cleaned:
                continue
            qid = cleaned["id"]
            if qid:
                if qid in seen_ids:
                    errors.append(f"Question {index + 1}: id \"{qid}\" is used more than once.")
                seen_ids.add(qid)
            norm_text = normalize_question_text(cleaned["text"])
            if norm_text in seen_texts:
                errors.append(f"Question {index + 1}: this question text is already in the test.")
            seen_texts.add(norm_text)
            questions.append(cleaned)

    if errors:
        return None, errors
    return {
        "title": title,
        "description": description,
        "instructions": instructions,
        "topic_id": topic_id,
        "difficulty": difficulty,
        "class_id": class_id,
        "questions": questions,
    }, []


def transition_error(action: str, status: str) -> str | None:
    """Returns a plain error for an invalid lifecycle action, or None when allowed."""
    if action == "edit":
        return "Unpublish this test before editing it." if status == "published" else None
    if action == "delete":
        return "Unpublish this test before deleting it." if status == "published" else None
    if action == "approve":
        if status == "draft":
            return None
        if status == "approved":
            return "This test is already approved."
        return "Published tests cannot be approved again. Unpublish first."
    if action == "publish":
        if status == "approved":
            return None
        if status == "published":
            return "This test is already published."
        return "Approve this test before publishing it."
    if action == "unpublish":
        return None if status == "published" else "This test is not published."
    return f"Unknown action \"{action}\"."


def parse_answer(value: Any, choice_count: int) -> int | None:
    if isinstance(value, bool):
        return None
    if isinstance(value, int):
        index = value
    elif isinstance(value, str) and value.strip().isdigit():
        index = int(value.strip())
    else:
        return None
    return index if 0 <= index < max(choice_count, 0) else None


def grade_test(questions: list[dict[str, Any]], answers: Any) -> dict[str, Any]:
    """Deterministically grades a student's submitted answers on the server."""
    if not isinstance(answers, dict):
        answers = {}
    correct = 0
    incorrect = 0
    unanswered = 0
    review: list[dict[str, Any]] = []
    for question in questions:
        qid = str(question["id"])
        choices = list(question["choices"])
        correct_index = int(question["answer"])
        selected_index = parse_answer(answers.get(qid), len(choices))
        if selected_index is None:
            unanswered += 1
            review.append(
                {
                    "question_id": qid,
                    "type": question["type"],
                    "text": question["text"],
                    "choices": choices,
                    "selected_index": None,
                    "selected_answer": None,
                    "correct_index": correct_index,
                    "correct_answer": choices[correct_index],
                    "correct": False,
                    "answered": False,
                    "explanation": question["explanation"],
                }
            )
            continue
        is_correct = selected_index == correct_index
        if is_correct:
            correct += 1
        else:
            incorrect += 1
        review.append(
            {
                "question_id": qid,
                "type": question["type"],
                "text": question["text"],
                "choices": choices,
                "selected_index": selected_index,
                "selected_answer": choices[selected_index],
                "correct_index": correct_index,
                "correct_answer": choices[correct_index],
                "correct": is_correct,
                "answered": True,
                "explanation": question["explanation"],
            }
        )
    total = len(questions)
    score = 0 if total == 0 else round((correct / total) * 100)
    return {
        "total": total,
        "correct": correct,
        "incorrect": incorrect,
        "unanswered": unanswered,
        "score_percentage": score,
        "review": review,
    }
