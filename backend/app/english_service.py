from __future__ import annotations

from typing import Any

import psycopg
from psycopg.types.json import Jsonb

from . import auth_service
from .errors import api_error
from .security import clean_login, hash_password, password_error
from .utils import clean_name, iso, new_id, utcnow
from .validation import grade_test, transition_error, validate_test_payload


# ---------------------------------------------------------------------------
# Shared query helpers


def topic_ids(conn: psycopg.Connection) -> set[str]:
    return {row["id"] for row in conn.execute("SELECT id FROM english_topics").fetchall()}


def class_rows_for_teacher(conn: psycopg.Connection, teacher_id: str) -> list[dict[str, Any]]:
    rows = conn.execute(
        "SELECT id, name, grade FROM classes WHERE teacher_id = %s ORDER BY name", (teacher_id,)
    ).fetchall()
    return [{"id": row["id"], "name": row["name"], "grade": row["grade"]} for row in rows]


def owned_class_row(conn: psycopg.Connection, class_id: str, teacher_id: str) -> dict[str, Any]:
    row = conn.execute(
        "SELECT id, name, grade, teacher_id FROM classes WHERE id = %s AND teacher_id = %s",
        (class_id, teacher_id),
    ).fetchone()
    if not row:
        api_error(404, "Class not found.")
    return row


def question_rows(conn: psycopg.Connection, test_id: str) -> list[dict[str, Any]]:
    return conn.execute(
        """
        SELECT id, type, text, choices, answer, explanation, difficulty, topic_id
        FROM test_questions WHERE test_id = %s ORDER BY position
        """,
        (test_id,),
    ).fetchall()


def question_payload(row: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": row["id"],
        "type": row["type"],
        "text": row["text"],
        "choices": list(row["choices"]),
        "answer": row["answer"],
        "explanation": row["explanation"],
        "difficulty": row["difficulty"],
        "topic_id": row["topic_id"],
    }


def fetch_teacher_test(conn: psycopg.Connection, test_id: str, teacher_id: str) -> dict[str, Any] | None:
    row = conn.execute(
        """
        SELECT t.*, c.id AS class_id, c.name AS class_name, tp.title AS topic_title, tp.category_id
        FROM tests t
        LEFT JOIN test_assignments a ON a.test_id = t.id
        LEFT JOIN classes c ON c.id = a.class_id
        LEFT JOIN english_topics tp ON tp.id = t.topic_id
        WHERE t.id = %s AND t.teacher_id = %s
        """,
        (test_id, teacher_id),
    ).fetchone()
    if not row:
        return None
    return serialize_teacher_test(conn, row)


def serialize_teacher_test(conn: psycopg.Connection, row: dict[str, Any]) -> dict[str, Any]:
    questions = [question_payload(q) for q in question_rows(conn, row["id"])]
    return {
        "id": row["id"],
        "teacher_id": row["teacher_id"],
        "title": row["title"],
        "description": row["description"],
        "instructions": row["instructions"],
        "topic_id": row["topic_id"],
        "topic_title": row.get("topic_title"),
        "category_id": row.get("category_id"),
        "difficulty": row["difficulty"],
        "class_id": row.get("class_id"),
        "class_name": row.get("class_name"),
        "status": row["status"],
        "created_at": iso(row["created_at"]),
        "updated_at": iso(row["updated_at"]),
        "approved_at": iso(row["approved_at"]),
        "published_at": iso(row["published_at"]),
        "questions": questions,
    }


def validate_for_teacher(conn: psycopg.Connection, teacher_id: str, payload: Any) -> dict[str, Any]:
    class_ids = {row["id"] for row in class_rows_for_teacher(conn, teacher_id)}
    cleaned, errors = validate_test_payload(payload, topic_ids(conn), class_ids)
    if errors or cleaned is None:
        api_error(400, errors)
    return cleaned  # type: ignore[return-value]


def replace_questions(conn: psycopg.Connection, test_id: str, questions: list[dict[str, Any]], default_topic: str) -> None:
    conn.execute("DELETE FROM test_questions WHERE test_id = %s", (test_id,))
    used: set[str] = set()
    for position, question in enumerate(questions):
        qid = question.get("id") or ""
        if not qid or qid in used:
            qid = new_id("q")
        while qid in used:
            qid = new_id("q")
        used.add(qid)
        conn.execute(
            """
            INSERT INTO test_questions
              (test_id, id, position, type, text, choices, answer, explanation, difficulty, topic_id)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                test_id,
                qid,
                position,
                question["type"],
                question["text"],
                Jsonb(question["choices"]),
                question["answer"],
                question["explanation"],
                question["difficulty"],
                question.get("topic_id") or default_topic,
            ),
        )


def replace_assignment(conn: psycopg.Connection, test_id: str, class_id: str) -> None:
    conn.execute("DELETE FROM test_assignments WHERE test_id = %s", (test_id,))
    conn.execute(
        "INSERT INTO test_assignments (id, test_id, class_id) VALUES (%s, %s, %s)",
        (new_id("assign"), test_id, class_id),
    )


def validated_stored_payload(conn: psycopg.Connection, row: dict[str, Any]) -> dict[str, Any]:
    questions = [question_payload(q) for q in question_rows(conn, row["id"])]
    payload = {
        "title": row["title"],
        "description": row["description"],
        "instructions": row["instructions"],
        "topic_id": row["topic_id"],
        "difficulty": row["difficulty"],
        "class_id": row["class_id"] or "",
        "questions": questions,
    }
    return validate_for_teacher(conn, row["teacher_id"], payload)


def fetch_owner_test_row(conn: psycopg.Connection, test_id: str, teacher_id: str) -> dict[str, Any]:
    row = conn.execute(
        """
        SELECT t.*, c.id AS class_id FROM tests t
        LEFT JOIN test_assignments a ON a.test_id = t.id
        LEFT JOIN classes c ON c.id = a.class_id
        WHERE t.id = %s AND t.teacher_id = %s
        """,
        (test_id, teacher_id),
    ).fetchone()
    if not row:
        api_error(404, "Test not found.")
    return row


# ---------------------------------------------------------------------------
# Teacher classes and tests


def sync_teacher_classes(conn: psycopg.Connection, teacher_id: str, payload: Any) -> list[dict[str, Any]]:
    if not isinstance(payload, dict):
        api_error(400, "The classes list is required.")
    raw_classes = payload.get("classes")
    if not isinstance(raw_classes, list):
        api_error(400, "The classes list is required.")
    if len(raw_classes) > 100:
        api_error(400, "Too many classes to sync.")
    cleaned: list[tuple[str, str]] = []
    for item in raw_classes:
        if not isinstance(item, dict):
            api_error(400, "Each class must be an object.")
        name = clean_name(item.get("name"), "Class name", 100)
        grade = item.get("grade") if isinstance(item.get("grade"), str) else ""
        cleaned.append((name, grade.strip()[:50]))
    for name, grade in cleaned:
        conn.execute(
            """
            INSERT INTO classes (id, teacher_id, name, grade)
            VALUES (%s, %s, %s, %s)
            ON CONFLICT (teacher_id, name) DO UPDATE SET grade = EXCLUDED.grade
            """,
            (new_id("class"), teacher_id, name, grade),
        )
    return class_rows_for_teacher(conn, teacher_id)


def list_teacher_tests(conn: psycopg.Connection, teacher_id: str) -> dict[str, Any]:
    rows = conn.execute(
        """
        SELECT t.*, c.id AS class_id, c.name AS class_name, tp.title AS topic_title, tp.category_id
        FROM tests t
        LEFT JOIN test_assignments a ON a.test_id = t.id
        LEFT JOIN classes c ON c.id = a.class_id
        LEFT JOIN english_topics tp ON tp.id = t.topic_id
        WHERE t.teacher_id = %s
        ORDER BY t.updated_at DESC, t.id DESC
        """,
        (teacher_id,),
    ).fetchall()
    return {
        "tests": [serialize_teacher_test(conn, row) for row in rows],
        "classes": class_rows_for_teacher(conn, teacher_id),
    }


def create_teacher_test(conn: psycopg.Connection, teacher_id: str, payload: Any) -> dict[str, Any]:
    cleaned = validate_for_teacher(conn, teacher_id, payload)
    test_id = new_id("test")
    now = utcnow()
    conn.execute(
        """
        INSERT INTO tests (id, teacher_id, title, description, instructions, topic_id, difficulty, status, created_at, updated_at)
        VALUES (%s, %s, %s, %s, %s, %s, %s, 'draft', %s, %s)
        """,
        (
            test_id,
            teacher_id,
            cleaned["title"],
            cleaned["description"],
            cleaned["instructions"],
            cleaned["topic_id"],
            cleaned["difficulty"],
            now,
            now,
        ),
    )
    replace_questions(conn, test_id, cleaned["questions"], cleaned["topic_id"])
    replace_assignment(conn, test_id, cleaned["class_id"])
    conn.commit()
    return fetch_teacher_test(conn, test_id, teacher_id)  # type: ignore[return-value]


def update_teacher_test(conn: psycopg.Connection, teacher_id: str, test_id: str, payload: Any) -> dict[str, Any]:
    existing = fetch_owner_test_row(conn, test_id, teacher_id)
    error = transition_error("edit", existing["status"])
    if error:
        api_error(409, error)
    cleaned = validate_for_teacher(conn, teacher_id, payload)
    conn.execute(
        """
        UPDATE tests SET title = %s, description = %s, instructions = %s, topic_id = %s,
          difficulty = %s, status = 'draft', approved_at = NULL, published_at = NULL, updated_at = %s
        WHERE id = %s AND teacher_id = %s
        """,
        (
            cleaned["title"],
            cleaned["description"],
            cleaned["instructions"],
            cleaned["topic_id"],
            cleaned["difficulty"],
            utcnow(),
            test_id,
            teacher_id,
        ),
    )
    replace_questions(conn, test_id, cleaned["questions"], cleaned["topic_id"])
    replace_assignment(conn, test_id, cleaned["class_id"])
    conn.commit()
    return fetch_teacher_test(conn, test_id, teacher_id)  # type: ignore[return-value]


def approve_teacher_test(conn: psycopg.Connection, teacher_id: str, test_id: str) -> dict[str, Any]:
    row = fetch_owner_test_row(conn, test_id, teacher_id)
    error = transition_error("approve", row["status"])
    if error:
        api_error(409, error)
    validated_stored_payload(conn, row)
    now = utcnow()
    conn.execute(
        "UPDATE tests SET status = 'approved', approved_at = %s, updated_at = %s WHERE id = %s AND teacher_id = %s",
        (now, now, test_id, teacher_id),
    )
    conn.commit()
    return fetch_teacher_test(conn, test_id, teacher_id)  # type: ignore[return-value]


def publish_teacher_test(conn: psycopg.Connection, teacher_id: str, test_id: str) -> dict[str, Any]:
    row = fetch_owner_test_row(conn, test_id, teacher_id)
    error = transition_error("publish", row["status"])
    if error:
        api_error(409, error)
    cleaned = validated_stored_payload(conn, row)
    replace_assignment(conn, test_id, cleaned["class_id"])
    now = utcnow()
    conn.execute(
        "UPDATE tests SET status = 'published', published_at = %s, updated_at = %s WHERE id = %s AND teacher_id = %s",
        (now, now, test_id, teacher_id),
    )
    conn.commit()
    return fetch_teacher_test(conn, test_id, teacher_id)  # type: ignore[return-value]


def unpublish_teacher_test(conn: psycopg.Connection, teacher_id: str, test_id: str) -> dict[str, Any]:
    row = fetch_owner_test_row(conn, test_id, teacher_id)
    error = transition_error("unpublish", row["status"])
    if error:
        api_error(409, error)
    conn.execute(
        "UPDATE tests SET status = 'draft', published_at = NULL, updated_at = %s WHERE id = %s AND teacher_id = %s",
        (utcnow(), test_id, teacher_id),
    )
    conn.commit()
    return fetch_teacher_test(conn, test_id, teacher_id)  # type: ignore[return-value]


def delete_teacher_test(conn: psycopg.Connection, teacher_id: str, test_id: str) -> None:
    row = fetch_owner_test_row(conn, test_id, teacher_id)
    error = transition_error("delete", row["status"])
    if error:
        api_error(409, error)
    conn.execute("DELETE FROM tests WHERE id = %s AND teacher_id = %s", (test_id, teacher_id))
    conn.commit()


# ---------------------------------------------------------------------------
# Teacher-managed student accounts


def _student_payload(row: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": row["id"],
        "class_id": row["class_id"],
        "class_name": row.get("class_name"),
        "display_name": row["display_name"],
        "username": row.get("username"),
        "created_at": iso(row["created_at"]),
    }


def list_students(conn: psycopg.Connection, teacher_id: str, class_id: str | None = None) -> list[dict[str, Any]]:
    params: list[Any] = [teacher_id]
    filter_sql = ""
    if class_id:
        owned_class_row(conn, class_id, teacher_id)
        filter_sql = " AND s.class_id = %s"
        params.append(class_id)
    rows = conn.execute(
        f"""
        SELECT s.id, s.class_id, s.display_name, s.created_at, c.name AS class_name, uc.login AS username
        FROM students s
        JOIN classes c ON c.id = s.class_id
        LEFT JOIN user_credentials uc ON uc.user_type = 'student' AND uc.user_id = s.id
        WHERE c.teacher_id = %s{filter_sql}
        ORDER BY c.name, s.display_name
        """,
        tuple(params),
    ).fetchall()
    return [_student_payload(row) for row in rows]


def create_student_for_teacher(
    conn: psycopg.Connection, teacher_id: str, class_id: str, display_name: Any, username: Any, password: Any
) -> dict[str, Any]:
    school_class = owned_class_row(conn, str(class_id or "").strip(), teacher_id)
    name = clean_name(display_name, "Student name", 120)
    login, login_error = clean_login(username, "student")
    if login_error:
        api_error(400, login_error)
    pwd_error = password_error(password)
    if pwd_error:
        api_error(400, pwd_error)
    existing_login = conn.execute(
        "SELECT 1 FROM user_credentials WHERE lower(login) = lower(%s)", (login,)
    ).fetchone()
    if existing_login:
        api_error(409, "This username is already in use.")
    existing_name = conn.execute(
        "SELECT 1 FROM students WHERE class_id = %s AND lower(display_name) = lower(%s)",
        (school_class["id"], name),
    ).fetchone()
    if existing_name:
        api_error(409, "This student name already exists in the class.")
    student_id = new_id("student")
    conn.execute(
        "INSERT INTO students (id, teacher_id, class_id, display_name) VALUES (%s, %s, %s, %s)",
        (student_id, teacher_id, school_class["id"], name),
    )
    conn.execute(
        """
        INSERT INTO user_credentials (user_type, user_id, login, password_hash)
        VALUES ('student', %s, %s, %s)
        """,
        (student_id, login, hash_password(password)),
    )
    conn.commit()
    row = conn.execute(
        """
        SELECT s.id, s.class_id, s.display_name, s.created_at, c.name AS class_name, uc.login AS username
        FROM students s JOIN classes c ON c.id = s.class_id
        LEFT JOIN user_credentials uc ON uc.user_type = 'student' AND uc.user_id = s.id
        WHERE s.id = %s
        """,
        (student_id,),
    ).fetchone()
    return _student_payload(row)


def _owned_student_row(conn: psycopg.Connection, teacher_id: str, student_id: str) -> dict[str, Any]:
    row = conn.execute(
        """
        SELECT s.id, s.class_id, s.display_name, s.created_at, c.name AS class_name, uc.login AS username
        FROM students s
        JOIN classes c ON c.id = s.class_id
        LEFT JOIN user_credentials uc ON uc.user_type = 'student' AND uc.user_id = s.id
        WHERE s.id = %s AND c.teacher_id = %s
        """,
        (student_id, teacher_id),
    ).fetchone()
    if not row:
        api_error(404, "Student not found.")
    return row


def update_student_for_teacher(
    conn: psycopg.Connection, teacher_id: str, student_id: str, payload: dict[str, Any]
) -> dict[str, Any]:
    row = _owned_student_row(conn, teacher_id, student_id)
    class_id = row["class_id"]
    if payload.get("class_id") is not None:
        new_class = owned_class_row(conn, str(payload["class_id"]).strip(), teacher_id)
        class_id = new_class["id"]
    display_name = row["display_name"]
    if payload.get("display_name") is not None:
        display_name = clean_name(payload.get("display_name"), "Student name", 120)
    duplicate_name = conn.execute(
        "SELECT 1 FROM students WHERE class_id = %s AND lower(display_name) = lower(%s) AND id <> %s",
        (class_id, display_name, student_id),
    ).fetchone()
    if duplicate_name:
        api_error(409, "This student name already exists in the class.")

    login = row["username"]
    password_changed = False
    if payload.get("username") is not None:
        login, login_error = clean_login(payload.get("username"), "student")
        if login_error:
            api_error(400, login_error)
        duplicate_login = conn.execute(
            "SELECT 1 FROM user_credentials WHERE lower(login) = lower(%s) AND NOT (user_type = 'student' AND user_id = %s)",
            (login, student_id),
        ).fetchone()
        if duplicate_login:
            api_error(409, "This username is already in use.")
    if payload.get("password") not in (None, ""):
        pwd_error = password_error(payload.get("password"))
        if pwd_error:
            api_error(400, pwd_error)
        password_changed = True

    conn.execute(
        "UPDATE students SET class_id = %s, display_name = %s WHERE id = %s", (class_id, display_name, student_id)
    )
    if login:
        if row["username"] is None and "username" not in payload and "password" in payload:
            api_error(400, "Username is required.")
        existing_cred = conn.execute(
            "SELECT 1 FROM user_credentials WHERE user_type = 'student' AND user_id = %s", (student_id,)
        ).fetchone()
        if existing_cred:
            if payload.get("username") is not None:
                conn.execute(
                    "UPDATE user_credentials SET login = %s, updated_at = now() WHERE user_type = 'student' AND user_id = %s",
                    (login, student_id),
                )
            if password_changed:
                conn.execute(
                    "UPDATE user_credentials SET password_hash = %s, updated_at = now() WHERE user_type = 'student' AND user_id = %s",
                    (hash_password(payload["password"]), student_id),
                )
        elif password_changed:
            conn.execute(
                """
                INSERT INTO user_credentials (user_type, user_id, login, password_hash)
                VALUES ('student', %s, %s, %s)
                """,
                (student_id, login, hash_password(payload["password"])),
            )
    if password_changed:
        auth_service.revoke_user_sessions(conn, "student", student_id)
    conn.commit()
    return _student_payload(_owned_student_row(conn, teacher_id, student_id))


def delete_student_for_teacher(conn: psycopg.Connection, teacher_id: str, student_id: str) -> None:
    _owned_student_row(conn, teacher_id, student_id)
    conn.execute("DELETE FROM students WHERE id = %s", (student_id,))
    conn.execute(
        "DELETE FROM user_credentials WHERE user_type = 'student' AND user_id = %s", (student_id,)
    )
    auth_service.revoke_user_sessions(conn, "student", student_id)
    conn.commit()


def list_teacher_attempts(
    conn: psycopg.Connection, teacher_id: str, class_id: str | None = None, test_id: str | None = None
) -> list[dict[str, Any]]:
    params: list[Any] = [teacher_id, teacher_id]
    filters = ""
    if class_id:
        owned_class_row(conn, class_id, teacher_id)
        filters += " AND s.class_id = %s"
        params.append(class_id)
    if test_id:
        filters += " AND a.test_id = %s"
        params.append(test_id)
    rows = conn.execute(
        f"""
        SELECT a.id, a.test_id, t.title AS test_title, a.student_id, s.display_name AS student_name,
          s.class_id, c.name AS class_name, a.status, a.score_percentage, a.correct_count,
          a.incorrect_count, a.unanswered_count, a.started_at, a.submitted_at
        FROM student_attempts a
        JOIN tests t ON t.id = a.test_id
        JOIN students s ON s.id = a.student_id
        JOIN classes c ON c.id = s.class_id
        WHERE t.teacher_id = %s AND c.teacher_id = %s{filters}
        ORDER BY a.submitted_at DESC NULLS LAST, a.started_at DESC
        """,
        tuple(params),
    ).fetchall()
    return [
        {
            "id": row["id"],
            "test_id": row["test_id"],
            "test_title": row["test_title"],
            "student_id": row["student_id"],
            "student_name": row["student_name"],
            "class_id": row["class_id"],
            "class_name": row["class_name"],
            "status": row["status"],
            "score_percentage": row["score_percentage"],
            "correct_count": row["correct_count"],
            "incorrect_count": row["incorrect_count"],
            "unanswered_count": row["unanswered_count"],
            "started_at": iso(row["started_at"]),
            "submitted_at": iso(row["submitted_at"]),
        }
        for row in rows
    ]


def _owned_attempt_for_teacher(conn: psycopg.Connection, teacher_id: str, attempt_id: str) -> dict[str, Any]:
    row = conn.execute(
        """
        SELECT a.id, a.status FROM student_attempts a
        JOIN tests t ON t.id = a.test_id
        JOIN students s ON s.id = a.student_id
        JOIN classes c ON c.id = s.class_id
        WHERE a.id = %s AND t.teacher_id = %s AND c.teacher_id = %s
        """,
        (attempt_id, teacher_id, teacher_id),
    ).fetchone()
    if not row:
        api_error(404, "Attempt not found.")
    return row


def get_teacher_attempt_result(conn: psycopg.Connection, teacher_id: str, attempt_id: str) -> dict[str, Any]:
    _owned_attempt_for_teacher(conn, teacher_id, attempt_id)
    return fetch_attempt_result(conn, attempt_id)


# ---------------------------------------------------------------------------
# Student classes, tests, attempts


def _student_row(conn: psycopg.Connection, student_id: str) -> dict[str, Any]:
    row = conn.execute(
        "SELECT id, display_name, class_id, teacher_id FROM students WHERE id = %s", (student_id,)
    ).fetchone()
    if not row:
        api_error(401, "Student account not found.")
    return row


def student_classes(conn: psycopg.Connection, student_id: str) -> list[dict[str, Any]]:
    student = _student_row(conn, student_id)
    rows = conn.execute(
        """
        SELECT c.id, c.name, c.grade, t.display_name AS teacher_name
        FROM classes c JOIN teachers t ON t.id = c.teacher_id
        WHERE c.id = %s AND c.teacher_id = %s
        """,
        (student["class_id"], student["teacher_id"]),
    ).fetchall()
    return [dict(row) for row in rows]


def student_published_tests(conn: psycopg.Connection, student_id: str, class_id: str) -> dict[str, Any]:
    student = _student_row(conn, student_id)
    if student["class_id"] != class_id:
        api_error(404, "Class not found.")
    school_class = conn.execute(
        "SELECT id, name, grade FROM classes WHERE id = %s", (class_id,)
    ).fetchone()
    rows = conn.execute(
        """
        SELECT t.id, t.title, t.description, t.instructions, t.difficulty, t.topic_id,
          tp.title AS topic_title, tp.category_id, c.id AS class_id, c.name AS class_name,
          (SELECT count(*) FROM test_questions q WHERE q.test_id = t.id) AS question_count
        FROM tests t
        JOIN test_assignments a ON a.test_id = t.id
        JOIN classes c ON c.id = a.class_id
        JOIN english_topics tp ON tp.id = t.topic_id
        WHERE t.status = 'published' AND a.class_id = %s
        ORDER BY t.published_at DESC NULLS LAST, t.id DESC
        """,
        (class_id,),
    ).fetchall()
    tests = []
    for row in rows:
        attempt = conn.execute(
            "SELECT id, status, score_percentage FROM student_attempts WHERE test_id = %s AND student_id = %s",
            (row["id"], student_id),
        ).fetchone()
        attempt_info = None
        if attempt:
            attempt_info = {
                "attempt_id": attempt["id"],
                "status": attempt["status"],
                "score_percentage": attempt["score_percentage"],
            }
        tests.append(
            {
                "id": row["id"],
                "title": row["title"],
                "description": row["description"],
                "instructions": row["instructions"],
                "difficulty": row["difficulty"],
                "topic_id": row["topic_id"],
                "topic_title": row["topic_title"],
                "category_id": row["category_id"],
                "class_id": row["class_id"],
                "class_name": row["class_name"],
                "question_count": row["question_count"],
                "attempt": attempt_info,
            }
        )
    return {"class": dict(school_class), "student_name": student["display_name"], "tests": tests}


def start_published_test(conn: psycopg.Connection, student_id: str, test_id: str, class_id: str) -> dict[str, Any]:
    student = _student_row(conn, student_id)
    if student["class_id"] != class_id:
        api_error(403, "You are not in this class.")
    row = conn.execute(
        """
        SELECT t.*, a.class_id FROM tests t
        JOIN test_assignments a ON a.test_id = t.id
        WHERE t.id = %s AND t.status = 'published' AND a.class_id = %s
        """,
        (test_id, class_id),
    ).fetchone()
    if not row:
        api_error(404, "This test is not published for your class.")
    school_class = conn.execute("SELECT id, name FROM classes WHERE id = %s", (class_id,)).fetchone()
    existing = conn.execute(
        "SELECT * FROM student_attempts WHERE test_id = %s AND student_id = %s",
        (test_id, student_id),
    ).fetchone()
    if existing and existing["status"] == "submitted":
        conn.commit()
        return {"attempt_id": existing["id"], "submitted": True}
    if existing:
        attempt_id = existing["id"]
    else:
        attempt_id = new_id("attempt")
        conn.execute(
            """
            INSERT INTO student_attempts (id, test_id, student_id, status, started_at)
            VALUES (%s, %s, %s, 'in-progress', %s)
            """,
            (attempt_id, test_id, student_id, utcnow()),
        )
    conn.commit()
    questions = question_rows(conn, test_id)
    topic = conn.execute("SELECT title, category_id FROM english_topics WHERE id = %s", (row["topic_id"],)).fetchone()
    return {
        "attempt_id": attempt_id,
        "submitted": False,
        "student": {"id": student["id"], "display_name": student["display_name"]},
        "test": {
            "id": row["id"],
            "title": row["title"],
            "description": row["description"],
            "instructions": row["instructions"],
            "difficulty": row["difficulty"],
            "topic_id": row["topic_id"],
            "topic_title": topic["title"] if topic else row["topic_id"],
            "category_id": topic["category_id"] if topic else "",
            "class_id": class_id,
            "class_name": school_class["name"],
        },
        "questions": [
            {
                "id": q["id"],
                "type": q["type"],
                "text": q["text"],
                "choices": list(q["choices"]),
                "difficulty": q["difficulty"],
            }
            for q in questions
        ],
    }


def _owned_attempt_row(conn: psycopg.Connection, student_id: str, attempt_id: str) -> dict[str, Any]:
    attempt = conn.execute(
        """
        SELECT a.*, t.status AS test_status
        FROM student_attempts a JOIN tests t ON t.id = a.test_id
        WHERE a.id = %s AND a.student_id = %s
        """,
        (attempt_id, student_id),
    ).fetchone()
    if not attempt:
        api_error(404, "Attempt not found.")
    return attempt


def submit_published_attempt(
    conn: psycopg.Connection, student_id: str, attempt_id: str, answers: Any
) -> dict[str, Any]:
    attempt = _owned_attempt_row(conn, student_id, attempt_id)
    if attempt["status"] == "submitted":
        api_error(409, "This test was already submitted.")
    if attempt["test_status"] != "published":
        api_error(409, "This test is not published.")
    questions = question_rows(conn, attempt["test_id"])
    graded = grade_test([question_payload(q) for q in questions], answers)
    now = utcnow()
    conn.execute(
        """
        UPDATE student_attempts SET status = 'submitted', score_percentage = %s, correct_count = %s,
          incorrect_count = %s, unanswered_count = %s, submitted_at = %s
        WHERE id = %s AND student_id = %s
        """,
        (
            graded["score_percentage"],
            graded["correct"],
            graded["incorrect"],
            graded["unanswered"],
            now,
            attempt_id,
            student_id,
        ),
    )
    conn.execute("DELETE FROM student_answers WHERE attempt_id = %s", (attempt_id,))
    for item in graded["review"]:
        conn.execute(
            """
            INSERT INTO student_answers
              (attempt_id, question_id, selected_answer, correct, answered, reviewed, explanation, created_at)
            VALUES (%s, %s, %s, %s, %s, FALSE, %s, %s)
            """,
            (
                attempt_id,
                item["question_id"],
                item["selected_answer"],
                item["correct"],
                item["answered"],
                item["explanation"],
                now,
            ),
        )
    conn.commit()
    return fetch_attempt_result(conn, attempt_id)


def get_student_attempt_result(conn: psycopg.Connection, student_id: str, attempt_id: str) -> dict[str, Any]:
    attempt = _owned_attempt_row(conn, student_id, attempt_id)
    if attempt["status"] != "submitted":
        api_error(409, "This test has not been submitted.")
    return fetch_attempt_result(conn, attempt_id)


def review_student_mistake(
    conn: psycopg.Connection, student_id: str, attempt_id: str, question_id: Any, reviewed: Any
) -> dict[str, Any]:
    qid = str(question_id or "").strip()
    if not qid or not isinstance(reviewed, bool):
        api_error(400, "question_id and reviewed are required.")
    attempt = _owned_attempt_row(conn, student_id, attempt_id)
    if attempt["status"] != "submitted":
        api_error(409, "This test has not been submitted.")
    result = conn.execute(
        """
        UPDATE student_answers SET reviewed = %s
        WHERE attempt_id = %s AND question_id = %s AND correct = FALSE
        """,
        (reviewed, attempt_id, qid),
    )
    if result.rowcount == 0:
        api_error(404, "Mistake not found.")
    conn.commit()
    return fetch_attempt_result(conn, attempt_id)


def fetch_attempt_result(conn: psycopg.Connection, attempt_id: str) -> dict[str, Any]:
    attempt = conn.execute(
        """
        SELECT a.*, t.title, t.description, t.topic_id, t.difficulty, s.display_name, c.name AS class_name,
          tp.title AS topic_title, tp.category_id
        FROM student_attempts a
        JOIN tests t ON t.id = a.test_id
        JOIN students s ON s.id = a.student_id
        JOIN classes c ON c.id = s.class_id
        LEFT JOIN english_topics tp ON tp.id = t.topic_id
        WHERE a.id = %s
        """,
        (attempt_id,),
    ).fetchone()
    if not attempt:
        api_error(404, "Attempt not found.")
    if attempt["status"] != "submitted":
        api_error(409, "This test has not been submitted.")
    answer_rows = conn.execute(
        """
        SELECT q.id AS question_id, q.type, q.text, q.choices, q.answer, q.position,
          a.selected_answer, a.correct, a.answered, a.reviewed, q.explanation
        FROM student_answers a
        JOIN test_questions q ON q.test_id = %s AND q.id = a.question_id
        WHERE a.attempt_id = %s
        ORDER BY q.position
        """,
        (attempt["test_id"], attempt_id),
    ).fetchall()
    questions = []
    for row in answer_rows:
        choices = list(row["choices"])
        selected_index = None
        if row["answered"] and row["selected_answer"] is not None:
            try:
                selected_index = choices.index(row["selected_answer"])
            except ValueError:
                selected_index = None
        questions.append(
            {
                "question_id": row["question_id"],
                "type": row["type"],
                "text": row["text"],
                "choices": choices,
                "selected_index": selected_index,
                "selected_answer": row["selected_answer"],
                "correct_index": row["answer"],
                "correct_answer": choices[row["answer"]],
                "correct": row["correct"],
                "answered": row["answered"],
                "explanation": row["explanation"],
                "reviewed": row["reviewed"],
            }
        )
    return {
        "attempt_id": attempt_id,
        "status": "submitted",
        "test": {
            "id": attempt["test_id"],
            "title": attempt["title"],
            "description": attempt["description"],
            "topic_id": attempt["topic_id"],
            "topic_title": attempt["topic_title"],
            "category_id": attempt["category_id"],
            "difficulty": attempt["difficulty"],
        },
        "student": {"id": attempt["student_id"], "display_name": attempt["display_name"]},
        "class_name": attempt["class_name"],
        "score_percentage": attempt["score_percentage"],
        "correct_count": attempt["correct_count"],
        "incorrect_count": attempt["incorrect_count"],
        "unanswered_count": attempt["unanswered_count"],
        "submitted_at": iso(attempt["submitted_at"]),
        "questions": questions,
    }
