from __future__ import annotations

import io
import os
import sys
import unittest
import uuid
from contextlib import ExitStack
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

# Keep the shared test client from hitting registration limits across many tests.
os.environ.setdefault("STUDY_ISLAND_REGISTER_RATE_LIMIT_MAX", "1000")

from fastapi.testclient import TestClient  # noqa: E402

from app import config, db  # noqa: E402
from app.documents import DocumentError, extract_document  # noqa: E402
from app.main import app  # noqa: E402
from app.validation import grade_test, transition_error, validate_question, validate_test_payload  # noqa: E402

TOPICS = {"vocab-everyday", "grammar-present-simple"}
CLASSES = {"class-1"}


def make_question(**overrides):
    base = {
        "id": "q1",
        "type": "multiple-choice",
        "text": "What does Achieve mean?",
        "choices": ["Erishmoq", "Kitob", "Maktab", "Uy"],
        "answer": 0,
        "explanation": "Achieve means Erishmoq.",
        "difficulty": "easy",
        "topic_id": "vocab-everyday",
    }
    base.update(overrides)
    return base


def make_payload(**overrides):
    base = {
        "title": "Everyday Check",
        "description": "A short check.",
        "instructions": "Choose the best answer.",
        "topic_id": "vocab-everyday",
        "difficulty": "easy",
        "class_id": "class-1",
        "questions": [make_question()],
    }
    base.update(overrides)
    return base


def make_docx_bytes(text: str) -> bytes:
    import docx

    document = docx.Document()
    document.add_paragraph(text)
    table = document.add_table(rows=1, cols=2)
    table.cell(0, 0).text = "Achieve"
    table.cell(0, 1).text = "Erishmoq"
    buffer = io.BytesIO()
    document.save(buffer)
    return buffer.getvalue()


def make_pdf_bytes(text: str) -> bytes:
    import fitz

    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((72, 72), text, fontsize=14)
    data = doc.tobytes()
    doc.close()
    return data


def make_png_bytes(text: str) -> bytes:
    from PIL import Image, ImageDraw, ImageFont

    image = Image.new("RGB", (900, 180), "white")
    draw = ImageDraw.Draw(image)
    font = None
    for candidate in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ):
        if Path(candidate).exists():
            font = ImageFont.truetype(candidate, 48)
            break
    draw.text((30, 50), text, fill="black", font=font or ImageFont.load_default())
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue()


def make_pdf_bytes_with_password() -> bytes:
    import fitz

    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((72, 72), "secret")
    data = doc.tobytes(encryption=fitz.PDF_ENCRYPT_AES_256, owner_pw="owner", user_pw="user")
    doc.close()
    return data


class ValidationTests(unittest.TestCase):
    def test_valid_questions_of_each_type(self):
        self.assertEqual(validate_question(make_question(), 0)[1], [])
        tf = validate_question(make_question(type="true-false", choices=[], answer=1), 0)
        self.assertEqual(tf[1], [])
        self.assertEqual(tf[0]["choices"], ["True", "False"])
        fill = validate_question(make_question(type="fill-in-blank", text="She ___ to school.", choices=["goes", "go"], answer=0), 0)
        self.assertEqual(fill[1], [])
        match = validate_question(make_question(type="matching-words", text="Match the pair for Achieve"), 0)
        self.assertEqual(match[1], [])

    def test_question_errors(self):
        cases = [
            (make_question(text=""), "question text is required"),
            (make_question(explanation=""), "explanation is required"),
            (make_question(type="fill-in-blank", text="No blank here."), "must contain ___"),
            (make_question(choices=["go", "go", "going"]), "must be different"),
            (make_question(choices=["go", ""]), "must not be empty"),
            (make_question(choices=["only one"]), "needs 2 to 6"),
            (make_question(answer=9), "valid correct answer"),
            (make_question(answer=True), "valid correct answer"),
            (make_question(type="true-false", choices=["Yes", "No"]), "True"),
            (make_question(type="essay"), "not supported"),
            (make_question(difficulty="extreme"), "difficulty must be"),
            (make_question(id="Bad Id!"), "id may only use"),
        ]
        for raw, expected in cases:
            _cleaned, errors = validate_question(raw, 0)
            self.assertTrue(any(expected in error for error in errors), f"{expected} not in {errors}")

    def test_test_payload_errors(self):
        def errors_for(**overrides):
            cleaned, errors = validate_test_payload(make_payload(**overrides), TOPICS, CLASSES)
            self.assertIsNone(cleaned)
            return " ".join(errors)

        self.assertIn("Test title is required", errors_for(title="  "))
        self.assertIn("Choose a valid English topic", errors_for(topic_id="math-algebra"))
        self.assertIn("Choose an assigned class", errors_for(class_id=""))
        self.assertIn("does not exist for this teacher", errors_for(class_id="class-x"))
        self.assertIn("Add at least one question", errors_for(questions=[]))
        self.assertIn("already in the test", errors_for(questions=[make_question(), make_question(id="q2", text="  what does   achieve MEAN? ")]))
        self.assertIn("used more than once", errors_for(questions=[make_question(), make_question(text="Another question.")]))
        cleaned, errors = validate_test_payload(make_payload(), TOPICS, CLASSES)
        self.assertEqual(errors, [])
        self.assertEqual(cleaned["title"], "Everyday Check")

    def test_lifecycle_transitions(self):
        self.assertIsNone(transition_error("approve", "draft"))
        self.assertIsNone(transition_error("publish", "approved"))
        self.assertIn("Approve this test before publishing", transition_error("publish", "draft"))
        self.assertIn("already approved", transition_error("approve", "approved"))
        self.assertIn("Unpublish", transition_error("edit", "published"))
        self.assertIn("Unpublish", transition_error("delete", "published"))
        self.assertIn("not published", transition_error("unpublish", "draft"))
        self.assertIsNone(transition_error("unpublish", "published"))

    def test_grading_correct_incorrect_unanswered_and_rounding(self):
        questions = [
            make_question(id="q1", answer=0),
            make_question(id="q2", answer=1, choices=["A", "B"], type="true-false"),
            make_question(id="q3", answer=2),
        ]
        graded = grade_test(questions, {"q1": 0, "q2": "0"})
        self.assertEqual((graded["total"], graded["correct"], graded["incorrect"], graded["unanswered"]), (3, 1, 1, 1))
        self.assertEqual(graded["score_percentage"], 33)
        review = {item["question_id"]: item for item in graded["review"]}
        self.assertTrue(review["q1"]["correct"])
        self.assertEqual(review["q1"]["correct_answer"], "Erishmoq")
        self.assertFalse(review["q2"]["correct"])
        self.assertEqual(review["q2"]["selected_answer"], "A")
        self.assertEqual(review["q2"]["correct_answer"], "B")
        self.assertFalse(review["q3"]["answered"])
        self.assertIsNone(review["q3"]["selected_answer"])
        self.assertEqual(grade_test([], {})["score_percentage"], 0)


class DocumentTests(unittest.TestCase):
    def test_docx_extraction_includes_paragraphs_and_tables(self):
        result = extract_document("lesson.docx", make_docx_bytes("English worksheet"))
        self.assertEqual(result["kind"], "docx")
        self.assertIn("English worksheet", result["text"])
        self.assertIn("Achieve | Erishmoq", result["text"])
        self.assertEqual(result["warnings"], [])

    def test_pdf_text_extraction(self):
        result = extract_document("worksheet.pdf", make_pdf_bytes("English worksheet: present simple"))
        self.assertEqual(result["kind"], "pdf")
        self.assertEqual(result["pages"], 1)
        self.assertIn("present simple", result["text"])

    def test_image_ocr_extracts_text_and_warns_about_layout(self):
        result = extract_document("scan.png", make_png_bytes("English test"))
        self.assertEqual(result["kind"], "image")
        self.assertTrue(result["text"].strip(), "OCR returned no text")
        self.assertIn("english", result["text"].lower())
        self.assertTrue(any("OCR" in warning for warning in result["warnings"]))

    def test_upload_validation(self):
        with self.assertRaises(DocumentError) as ctx:
            extract_document("notes.txt", b"hello")
        self.assertEqual(ctx.exception.status_code, 415)
        with self.assertRaises(DocumentError) as ctx:
            extract_document("empty.pdf", b"")
        self.assertEqual(ctx.exception.status_code, 400)
        with self.assertRaises(DocumentError) as ctx:
            extract_document("fake.pdf", b"this is not a pdf")
        self.assertEqual(ctx.exception.status_code, 400)
        with self.assertRaises(DocumentError) as ctx:
            extract_document("fake.png", b"\x89PNG\r\n\x1a\n" + b"x" * 100)
        self.assertEqual(ctx.exception.status_code, 422)
        with self.assertRaises(DocumentError) as ctx:
            extract_document("big.pdf", b"%PDF-" + b"0" * (10 * 1024 * 1024 + 10))
        self.assertEqual(ctx.exception.status_code, 413)
        with self.assertRaises(DocumentError) as ctx:
            extract_document("locked.pdf", make_pdf_bytes_with_password())
        self.assertEqual(ctx.exception.status_code, 422)


class ApiTestCase(unittest.TestCase):
    """Base class with isolated HTTP clients and cleanup of test accounts."""

    def setUp(self):
        self.stack = ExitStack()
        self.stack.__enter__()
        self.clients: list[TestClient] = []
        self.cleanup_users: list[tuple[str, str]] = []

    def tearDown(self):
        with db.connect() as conn:
            for role, user_id in self.cleanup_users:
                conn.execute(
                    "DELETE FROM auth_sessions WHERE user_type = %s AND user_id = %s", (role, user_id)
                )
                conn.execute(
                    "DELETE FROM user_credentials WHERE user_type = %s AND user_id = %s", (role, user_id)
                )
                if role == "student":
                    conn.execute("DELETE FROM students WHERE id = %s", (user_id,))
                else:
                    conn.execute("DELETE FROM teachers WHERE id = %s", (user_id,))
            conn.commit()
        self.stack.close()
        super().tearDown()

    def client(self) -> TestClient:
        client = self.stack.enter_context(TestClient(app))
        self.clients.append(client)
        return client

    def register_teacher(self, name: str = "Teacher Test") -> dict:
        client = self.client()
        email = f"teacher-{uuid.uuid4().hex[:10]}@example.com"
        response = client.post(
            "/api/auth/teacher/register",
            json={"display_name": name, "email": email, "password": "StrongPass123"},
        )
        self.assertEqual(response.status_code, 201, response.text)
        body = response.json()
        self.cleanup_users.append(("teacher", body["user"]["id"]))
        return {
            "client": client,
            "user": body["user"],
            "csrf": body["csrf_token"],
            "headers": {"X-CSRF-Token": body["csrf_token"]},
            "email": email,
            "password": "StrongPass123",
        }

    def login(self, login: str, password: str, role: str | None = None) -> dict:
        client = self.client()
        response = client.post("/api/auth/login", json={"login": login, "password": password})
        self.assertEqual(response.status_code, 200, response.text)
        body = response.json()
        if role:
            self.assertEqual(body["user"]["role"], role)
        if not any(uid == body["user"]["id"] for _r, uid in self.cleanup_users):
            self.cleanup_users.append((body["user"]["role"], body["user"]["id"]))
        return {
            "client": client,
            "user": body["user"],
            "csrf": body["csrf_token"],
            "headers": {"X-CSRF-Token": body["csrf_token"]},
            "login": login,
            "password": password,
        }

    def sync_class(self, teacher: dict, name: str = "English 9A", grade: str = "9") -> str:
        response = teacher["client"].post(
            "/api/english/teacher/classes/sync",
            headers=teacher["headers"],
            json={"classes": [{"name": name, "grade": grade}]},
        )
        self.assertEqual(response.status_code, 200, response.text)
        return response.json()["classes"][0]["id"]

    def create_student(self, teacher: dict, class_id: str, name: str = "Student A") -> dict:
        username = f"student_{uuid.uuid4().hex[:8]}"
        password = "StudentPass123"
        response = teacher["client"].post(
            "/api/english/teacher/students",
            headers=teacher["headers"],
            json={"class_id": class_id, "display_name": name, "username": username, "password": password},
        )
        self.assertEqual(response.status_code, 201, response.text)
        self.cleanup_users.append(("student", response.json()["id"]))
        return {"student": response.json(), "username": username, "password": password}

    def create_test(self, teacher: dict, class_id: str, title: str = "Everyday Check") -> dict:
        payload = make_payload(class_id=class_id, title=title)
        payload["questions"] = [
            make_question(id="q1", answer=0),
            make_question(
                id="q2",
                type="true-false",
                text="An appointment is a planned meeting.",
                choices=["True", "False"],
                answer=0,
                explanation="It is a planned meeting time.",
            ),
        ]
        response = teacher["client"].post("/api/english/teacher/tests", headers=teacher["headers"], json=payload)
        self.assertEqual(response.status_code, 201, response.text)
        return {"test": response.json(), "payload": payload}

    def publish_test(self, teacher: dict, test_id: str) -> dict:
        self.assertEqual(
            teacher["client"].post(f"/api/english/teacher/tests/{test_id}/approve", headers=teacher["headers"]).status_code,
            200,
        )
        response = teacher["client"].post(f"/api/english/teacher/tests/{test_id}/publish", headers=teacher["headers"])
        self.assertEqual(response.status_code, 200, response.text)
        return response.json()


class AuthSecurityTests(ApiTestCase):
    def test_health_topics_unauthenticated_and_old_header_rejected(self):
        client = self.client()
        health = client.get("/api/health")
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json()["topics"], 16)
        self.assertEqual(len(client.get("/api/english/topics").json()["topics"]), 16)

        # Protected endpoints reject unauthenticated requests.
        self.assertEqual(client.get("/api/english/teacher/tests").status_code, 401)
        self.assertEqual(client.post("/api/english/teacher/tests", json={}).status_code, 401)
        self.assertEqual(client.post("/api/english/teacher/classes/sync", json={"classes": []}).status_code, 401)
        self.assertEqual(client.get("/api/english/teacher/students").status_code, 401)
        self.assertEqual(client.get("/api/english/teacher/attempts").status_code, 401)
        self.assertEqual(client.get("/api/english/student/classes").status_code, 401)
        self.assertEqual(client.get("/api/english/student/tests", params={"class_id": "x"}).status_code, 401)
        self.assertEqual(client.post("/api/english/extract", files={"file": ("a.pdf", b"x")}).status_code, 401)
        self.assertEqual(client.get("/api/auth/me").status_code, 401)
        # The old trust header does not grant access.
        self.assertEqual(
            client.get("/api/english/teacher/tests", headers={"X-Teacher-Id": "local-teacher"}).status_code, 401
        )
        # Old unauthenticated published endpoint no longer exists.
        self.assertEqual(client.get("/api/english/published/classes").status_code, 404)

    def test_teacher_registration_login_cookie_logout_and_no_password_leak(self):
        client = self.client()
        bad_email = client.post(
            "/api/auth/teacher/register",
            json={"display_name": "A", "email": "not-an-email", "password": "StrongPass123"},
        )
        self.assertEqual(bad_email.status_code, 400)
        weak = client.post(
            "/api/auth/teacher/register",
            json={"display_name": "A", "email": f"weak-{uuid.uuid4().hex[:5]}@example.com", "password": "short"},
        )
        self.assertEqual(weak.status_code, 400)

        email = f"owner-{uuid.uuid4().hex[:8]}@example.com"
        registered = client.post(
            "/api/auth/teacher/register",
            json={"display_name": "  Maya   Teacher ", "email": email.upper(), "password": "StrongPass123"},
        )
        self.assertEqual(registered.status_code, 201, registered.text)
        body = registered.json()
        self.assertEqual(body["user"]["role"], "teacher")
        self.assertEqual(body["user"]["display_name"], "Maya Teacher")
        self.assertEqual(body["user"]["login"], email.lower())
        self.assertNotIn("password", registered.text.lower())
        self.assertNotIn("hash", registered.text.lower())
        self.assertNotIn("argon2", registered.text.lower())
        self.assertNotIn("csrf_token", registered.json().get("user", {}))
        self.cleanup_users.append(("teacher", body["user"]["id"]))

        set_cookie = registered.headers.get("set-cookie", "").lower()
        self.assertIn(config.SESSION_COOKIE_NAME, set_cookie)
        self.assertIn("httponly", set_cookie)
        self.assertIn("samesite=lax", set_cookie)

        with db.connect() as conn:
            credential = conn.execute(
                "SELECT login, password_hash FROM user_credentials WHERE user_type = 'teacher' AND user_id = %s",
                (body["user"]["id"],),
            ).fetchone()
        self.assertTrue(credential["password_hash"].startswith("$argon2id$"))
        self.assertNotEqual(credential["password_hash"], "StrongPass123")

        duplicate = self.client().post(
            "/api/auth/teacher/register",
            json={"display_name": "Other", "email": email, "password": "StrongPass123"},
        )
        self.assertEqual(duplicate.status_code, 409)

        me = client.get("/api/auth/me")
        self.assertEqual(me.status_code, 200)
        self.assertEqual(me.json()["user"], body["user"])
        self.assertEqual(me.json()["csrf_token"], body["csrf_token"])

        # Logout needs CSRF and ends the session.
        self.assertEqual(client.post("/api/auth/logout").status_code, 403)
        logged_out = client.post("/api/auth/logout", headers={"X-CSRF-Token": body["csrf_token"]})
        self.assertEqual(logged_out.status_code, 200)
        self.assertEqual(client.get("/api/auth/me").status_code, 401)

        wrong = self.login_client(client, email, "WrongPass123")
        self.assertEqual(wrong.status_code, 401)
        self.assertNotIn("does not exist", wrong.text.lower())
        good = self.login_client(client, email, "StrongPass123")
        self.assertEqual(good.status_code, 200)
        self.assertEqual(good.json()["user"]["role"], "teacher")

    def login_client(self, client: TestClient, login: str, password: str):
        return client.post("/api/auth/login", json={"login": login, "password": password})

    def test_csrf_is_required_for_writes_and_tampered_cookie_is_rejected(self):
        teacher = self.register_teacher()
        client = teacher["client"]
        self.assertEqual(
            client.post("/api/english/teacher/classes/sync", json={"classes": []}).status_code, 403
        )
        self.assertEqual(
            client.post(
                "/api/english/teacher/classes/sync",
                headers={"X-CSRF-Token": "wrong-token"},
                json={"classes": []},
            ).status_code,
            403,
        )
        ok = client.post(
            "/api/english/teacher/classes/sync", headers=teacher["headers"], json={"classes": []}
        )
        self.assertEqual(ok.status_code, 200)

        client.cookies.set(config.SESSION_COOKIE_NAME, "tampered-session-token")
        self.assertEqual(client.get("/api/auth/me").status_code, 401)
        self.assertEqual(client.get("/api/english/teacher/tests").status_code, 401)

    def test_expired_session_is_rejected(self):
        teacher = self.register_teacher()
        with db.connect() as conn:
            conn.execute(
                "UPDATE auth_sessions SET expires_at = now() - interval '1 minute' WHERE user_id = %s",
                (teacher["user"]["id"],),
            )
            conn.commit()
        self.assertEqual(teacher["client"].get("/api/auth/me").status_code, 401)
        self.assertEqual(teacher["client"].get("/api/english/teacher/tests").status_code, 401)
        # Expired session cannot be used for writes, even with the old CSRF token.
        self.assertEqual(
            teacher["client"].post("/api/english/teacher/classes/sync", headers=teacher["headers"], json={"classes": []}).status_code,
            401,
        )

    def test_login_rate_limit_returns_429(self):
        login = f"ratelimit-{uuid.uuid4().hex[:10]}@example.com"
        client = self.client()
        for _ in range(config.AUTH_RATE_LIMIT_MAX):
            response = client.post("/api/auth/login", json={"login": login, "password": "WrongPass123"})
            self.assertEqual(response.status_code, 401)
        blocked = client.post("/api/auth/login", json={"login": login, "password": "WrongPass123"})
        self.assertEqual(blocked.status_code, 429)
        self.assertIn("Retry-After", blocked.headers)
        self.assertIn("Too many attempts", blocked.text)

    def test_register_rate_limit_returns_429(self):
        previous = config.AUTH_REGISTER_RATE_LIMIT_MAX
        config.AUTH_REGISTER_RATE_LIMIT_MAX = 2
        client = self.client()
        try:
            with db.connect() as conn:
                conn.execute(
                    "DELETE FROM auth_failures WHERE action = 'register' AND rate_key = 'testclient'"
                )
                conn.commit()
            for _ in range(2):
                response = client.post(
                    "/api/auth/teacher/register",
                    json={
                        "display_name": "Limit Teacher",
                        "email": f"registerlimit-{uuid.uuid4().hex[:10]}@example.com",
                        "password": "StrongPass123",
                    },
                )
                self.assertEqual(response.status_code, 201, response.text)
                self.cleanup_users.append(("teacher", response.json()["user"]["id"]))
            blocked = client.post(
                "/api/auth/teacher/register",
                json={
                    "display_name": "Limit Teacher",
                    "email": f"registerlimit-{uuid.uuid4().hex[:10]}@example.com",
                    "password": "StrongPass123",
                },
            )
            self.assertEqual(blocked.status_code, 429)
            self.assertIn("Retry-After", blocked.headers)
            self.assertIn("Too many attempts", blocked.text)
        finally:
            config.AUTH_REGISTER_RATE_LIMIT_MAX = previous
            with db.connect() as conn:
                conn.execute(
                    "DELETE FROM auth_failures WHERE action = 'register' AND rate_key = 'testclient'"
                )
                conn.commit()


class AuthorizationWorkflowTests(ApiTestCase):
    def test_full_teacher_student_workflow_and_cross_user_protection(self):
        teacher_a = self.register_teacher("Teacher A")
        teacher_b = self.register_teacher("Teacher B")
        class_a = self.sync_class(teacher_a, "Class 9A")
        class_b = self.sync_class(teacher_b, "Class 9B")
        account_a = self.create_student(teacher_a, class_a, "Student A")
        account_b = self.create_student(teacher_b, class_b, "Student B")
        student_a = self.login(account_a["username"], account_a["password"], role="student")
        student_b = self.login(account_b["username"], account_b["password"], role="student")

        # Student account response never exposes the password or hash.
        student_json = str(account_a["student"]).lower()
        self.assertNotIn("password", student_json)
        self.assertNotIn("hash", student_json)
        self.assertNotIn("argon2", student_json)
        self.assertEqual(account_a["student"]["username"], account_a["username"])

        # Student sees only their own assigned class.
        classes_a = student_a["client"].get("/api/english/student/classes").json()["classes"]
        self.assertEqual([item["id"] for item in classes_a], [class_a])
        self.assertEqual(student_b["client"].get("/api/english/student/classes").json()["classes"][0]["id"], class_b)

        # Students cannot use teacher endpoints, even with their own CSRF token.
        self.assertEqual(student_a["client"].get("/api/english/teacher/tests").status_code, 403)
        self.assertEqual(student_a["client"].get("/api/english/teacher/students").status_code, 403)
        self.assertEqual(
            student_a["client"].post(
                "/api/english/teacher/classes/sync",
                headers=student_a["headers"],
                json={"classes": [{"name": "Hacked", "grade": "9"}]},
            ).status_code,
            403,
        )
        self.assertEqual(
            student_a["client"].post(
                "/api/english/extract",
                headers=student_a["headers"],
                files={"file": ("lesson.docx", b"x", "application/octet-stream")},
            ).status_code,
            403,
        )

        created = self.create_test(teacher_a, class_a)
        test_id = created["test"]["id"]
        payload = created["payload"]

        # Teacher B cannot read, edit, approve, publish or delete Teacher A's test.
        self.assertEqual(teacher_b["client"].get(f"/api/english/teacher/tests/{test_id}").status_code, 404)
        self.assertEqual(
            teacher_b["client"].put(
                f"/api/english/teacher/tests/{test_id}", headers=teacher_b["headers"], json=payload
            ).status_code,
            404,
        )
        self.assertEqual(
            teacher_b["client"].post(
                f"/api/english/teacher/tests/{test_id}/approve", headers=teacher_b["headers"]
            ).status_code,
            404,
        )
        self.assertEqual(
            teacher_b["client"].post(
                f"/api/english/teacher/tests/{test_id}/publish", headers=teacher_b["headers"]
            ).status_code,
            404,
        )
        self.assertEqual(
            teacher_b["client"].delete(
                f"/api/english/teacher/tests/{test_id}", headers=teacher_b["headers"]
            ).status_code,
            404,
        )

        # Teacher B cannot use Teacher A's class for a test, a student, or a listing.
        bad_assignment = teacher_b["client"].post(
            "/api/english/teacher/tests",
            headers=teacher_b["headers"],
            json=make_payload(class_id=class_a),
        )
        self.assertEqual(bad_assignment.status_code, 400)
        self.assertIn("does not exist for this teacher", bad_assignment.text)
        self.assertEqual(
            teacher_b["client"].post(
                "/api/english/teacher/students",
                headers=teacher_b["headers"],
                json={
                    "class_id": class_a,
                    "display_name": "Intruder",
                    "username": f"intruder_{uuid.uuid4().hex[:5]}",
                    "password": "StudentPass123",
                },
            ).status_code,
            404,
        )
        self.assertEqual(
            teacher_b["client"].get("/api/english/teacher/students", params={"class_id": class_a}).status_code,
            404,
        )
        self.assertEqual(
            teacher_b["client"].get("/api/english/teacher/attempts", params={"class_id": class_a}).status_code,
            404,
        )

        # Draft is invisible to students and cannot be started.
        listed_draft = student_a["client"].get("/api/english/student/tests", params={"class_id": class_a})
        self.assertEqual(listed_draft.status_code, 200)
        self.assertNotIn(test_id, [item["id"] for item in listed_draft.json()["tests"]])
        self.assertEqual(
            student_a["client"].post(
                f"/api/english/student/tests/{test_id}/start", headers=student_a["headers"], json={"class_id": class_a}
            ).status_code,
            404,
        )
        # Student cannot list or start tests for another class.
        self.assertEqual(
            student_a["client"].get("/api/english/student/tests", params={"class_id": class_b}).status_code, 404
        )
        self.assertEqual(
            student_a["client"].post(
                f"/api/english/student/tests/{test_id}/start", headers=student_a["headers"], json={"class_id": class_b}
            ).status_code,
            403,
        )

        # Publish requires approval. Approval then edit resets to draft.
        self.assertEqual(
            teacher_a["client"].post(f"/api/english/teacher/tests/{test_id}/publish", headers=teacher_a["headers"]).status_code,
            409,
        )
        approved = teacher_a["client"].post(f"/api/english/teacher/tests/{test_id}/approve", headers=teacher_a["headers"])
        self.assertEqual(approved.status_code, 200)
        self.assertEqual(approved.json()["status"], "approved")
        edited_payload = dict(payload)
        edited_payload["title"] = "Everyday Check (edited)"
        edited = teacher_a["client"].put(
            f"/api/english/teacher/tests/{test_id}", headers=teacher_a["headers"], json=edited_payload
        )
        self.assertEqual(edited.status_code, 200)
        self.assertEqual(edited.json()["status"], "draft")
        self.assertIsNone(edited.json()["approved_at"])
        self.assertEqual(
            teacher_a["client"].post(f"/api/english/teacher/tests/{test_id}/publish", headers=teacher_a["headers"]).status_code,
            409,
        )
        self.publish_test(teacher_a, test_id)
        self.assertEqual(
            teacher_a["client"].put(
                f"/api/english/teacher/tests/{test_id}", headers=teacher_a["headers"], json=edited_payload
            ).status_code,
            409,
        )
        self.assertEqual(
            teacher_a["client"].delete(f"/api/english/teacher/tests/{test_id}", headers=teacher_a["headers"]).status_code,
            409,
        )

        # Students see only published tests for their class, with no answers or explanations.
        published = student_a["client"].get("/api/english/student/tests", params={"class_id": class_a}).json()
        item = next(entry for entry in published["tests"] if entry["id"] == test_id)
        self.assertEqual(item["question_count"], 2)
        self.assertNotIn("answer", item)
        self.assertNotIn("explanation", item)

        # Start returns sanitized questions only.
        started = student_a["client"].post(
            f"/api/english/student/tests/{test_id}/start", headers=student_a["headers"], json={"class_id": class_a}
        )
        self.assertEqual(started.status_code, 200, started.text)
        attempt = started.json()
        self.assertFalse(attempt["submitted"])
        self.assertEqual(len(attempt["questions"]), 2)
        for question in attempt["questions"]:
            self.assertEqual(set(question.keys()), {"id", "type", "text", "choices", "difficulty"})
            self.assertNotIn("answer", question)
            self.assertNotIn("explanation", question)
        again = student_a["client"].post(
            f"/api/english/student/tests/{test_id}/start", headers=student_a["headers"], json={"class_id": class_a}
        ).json()
        self.assertEqual(again["attempt_id"], attempt["attempt_id"])
        attempt_id = attempt["attempt_id"]

        # Another student cannot read, submit or review this attempt.
        self.assertEqual(
            student_b["client"].get(f"/api/english/student/attempts/{attempt_id}/result").status_code, 404
        )
        self.assertEqual(
            student_b["client"].post(
                f"/api/english/student/attempts/{attempt_id}/submit",
                headers=student_b["headers"],
                json={"answers": {}},
            ).status_code,
            404,
        )
        self.assertEqual(
            student_b["client"].post(
                f"/api/english/student/attempts/{attempt_id}/review",
                headers=student_b["headers"],
                json={"question_id": "q1", "reviewed": True},
            ).status_code,
            404,
        )
        self.assertEqual(
            teacher_b["client"].get(f"/api/english/teacher/attempts/{attempt_id}").status_code, 404
        )

        # Submission and review need CSRF.
        self.assertEqual(
            student_a["client"].post(
                f"/api/english/student/attempts/{attempt_id}/submit", json={"answers": {"q1": 2, "q2": 0}}
            ).status_code,
            403,
        )
        submitted = student_a["client"].post(
            f"/api/english/student/attempts/{attempt_id}/submit",
            headers=student_a["headers"],
            json={"answers": {"q1": 2, "q2": 0}},
        )
        self.assertEqual(submitted.status_code, 200, submitted.text)
        result = submitted.json()
        self.assertEqual(result["score_percentage"], 50)
        self.assertEqual((result["correct_count"], result["incorrect_count"], result["unanswered_count"]), (1, 1, 0))
        review = {question["question_id"]: question for question in result["questions"]}
        self.assertFalse(review["q1"]["correct"])
        self.assertEqual(review["q1"]["correct_answer"], "Erishmoq")
        self.assertEqual(review["q1"]["selected_answer"], "Maktab")
        self.assertTrue(review["q2"]["correct"])
        self.assertEqual(review["q2"]["explanation"], "It is a planned meeting time.")
        self.assertEqual(
            student_a["client"].post(
                f"/api/english/student/attempts/{attempt_id}/submit",
                headers=student_a["headers"],
                json={"answers": {}},
            ).status_code,
            409,
        )
        self.assertEqual(
            student_a["client"].get(f"/api/english/student/attempts/{attempt_id}/result").json()["score_percentage"],
            50,
        )
        marked = student_a["client"].post(
            f"/api/english/student/attempts/{attempt_id}/review",
            headers=student_a["headers"],
            json={"question_id": "q1", "reviewed": True},
        )
        self.assertEqual(marked.status_code, 200)
        self.assertTrue(next(q for q in marked.json()["questions"] if q["question_id"] == "q1")["reviewed"])
        self.assertEqual(
            student_a["client"].post(
                f"/api/english/student/attempts/{attempt_id}/review",
                headers=student_a["headers"],
                json={"question_id": "q2", "reviewed": True},
            ).status_code,
            404,
        )

        # Reopening after submit reports submitted and returns the same attempt.
        repeat = student_a["client"].post(
            f"/api/english/student/tests/{test_id}/start", headers=student_a["headers"], json={"class_id": class_a}
        ).json()
        self.assertTrue(repeat["submitted"])
        self.assertEqual(repeat["attempt_id"], attempt_id)

        # Teacher A can review the attempt; Teacher B cannot.
        attempts = teacher_a["client"].get("/api/english/teacher/attempts", params={"class_id": class_a}).json()[
            "attempts"
        ]
        self.assertEqual([item["id"] for item in attempts], [attempt_id])
        self.assertEqual(attempts[0]["student_name"], "Student A")
        detail = teacher_a["client"].get(f"/api/english/teacher/attempts/{attempt_id}")
        self.assertEqual(detail.status_code, 200)
        self.assertEqual(detail.json()["score_percentage"], 50)
        self.assertTrue(detail.json()["questions"][0]["correct_answer"])
        self.assertEqual(
            teacher_b["client"].get("/api/english/teacher/attempts", params={"class_id": class_b}).json()["attempts"],
            [],
        )
        # Teacher B cannot see Teacher A's students.
        own_students = teacher_b["client"].get("/api/english/teacher/students").json()["students"]
        self.assertEqual([item["id"] for item in own_students], [account_b["student"]["id"]])

        # Unpublished tests disappear from students and a draft test can then be deleted.
        self.assertEqual(
            teacher_a["client"].post(
                f"/api/english/teacher/tests/{test_id}/unpublish", headers=teacher_a["headers"]
            ).status_code,
            200,
        )
        self.assertEqual(
            student_a["client"].get("/api/english/student/tests", params={"class_id": class_a}).json()["tests"],
            [],
        )
        self.assertEqual(
            student_a["client"].post(
                f"/api/english/student/tests/{test_id}/start", headers=student_a["headers"], json={"class_id": class_a}
            ).status_code,
            404,
        )
        self.assertEqual(
            teacher_a["client"].delete(f"/api/english/teacher/tests/{test_id}", headers=teacher_a["headers"]).status_code,
            204,
        )

    def test_student_account_update_delete_password_reset_and_teacher_extract(self):
        teacher = self.register_teacher()
        other = self.register_teacher("Other")
        class_id = self.sync_class(teacher, "Account Class")
        other_class = self.sync_class(other, "Other Class")
        account = self.create_student(teacher, class_id, "Reset Student")
        student = self.login(account["username"], account["password"], role="student")
        student_id = account["student"]["id"]

        # Duplicate username is rejected across accounts.
        duplicate = teacher["client"].post(
            "/api/english/teacher/students",
            headers=teacher["headers"],
            json={
                "class_id": class_id,
                "display_name": "Second Student",
                "username": account["username"],
                "password": "StudentPass123",
            },
        )
        self.assertEqual(duplicate.status_code, 409)
        # Another teacher cannot update or delete this student.
        self.assertEqual(
            other["client"].put(
                f"/api/english/teacher/students/{student_id}",
                headers=other["headers"],
                json={"display_name": "Changed"},
            ).status_code,
            404,
        )
        self.assertEqual(
            other["client"].delete(
                f"/api/english/teacher/students/{student_id}", headers=other["headers"]
            ).status_code,
            404,
        )
        # Move to another class owned by another teacher is rejected.
        self.assertEqual(
            teacher["client"].put(
                f"/api/english/teacher/students/{student_id}",
                headers=teacher["headers"],
                json={"class_id": other_class},
            ).status_code,
            404,
        )
        # Password reset revokes existing student sessions.
        new_password = "NewStudentPass456"
        updated = teacher["client"].put(
            f"/api/english/teacher/students/{student_id}",
            headers=teacher["headers"],
            json={"password": new_password},
        )
        self.assertEqual(updated.status_code, 200, updated.text)
        self.assertEqual(student["client"].get("/api/auth/me").status_code, 401)
        self.assertEqual(
            self.login_client_raw(account["username"], account["password"]).status_code, 401
        )
        new_login = self.login(account["username"], new_password, role="student")
        self.assertEqual(new_login["client"].get("/api/auth/me").status_code, 200)

        # Teacher document extraction needs a valid teacher session and CSRF header.
        docx_response = teacher["client"].post(
            "/api/english/extract",
            headers=teacher["headers"],
            files={
                "file": (
                    "lesson.docx",
                    make_docx_bytes("Vocabulary list"),
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                )
            },
        )
        self.assertEqual(docx_response.status_code, 200, docx_response.text)
        self.assertEqual(docx_response.json()["kind"], "docx")
        self.assertIn("Vocabulary list", docx_response.json()["text"])
        image = teacher["client"].post(
            "/api/english/extract",
            headers=teacher["headers"],
            files={"file": ("scan.png", make_png_bytes("English test"), "image/png")},
        )
        self.assertEqual(image.status_code, 200, image.text)
        self.assertTrue(image.json()["text"].strip())
        bad = teacher["client"].post(
            "/api/english/extract",
            headers=teacher["headers"],
            files={"file": ("notes.txt", b"plain text", "text/plain")},
        )
        self.assertEqual(bad.status_code, 415)

        # Delete removes the student and their sessions.
        deleted = teacher["client"].delete(
            f"/api/english/teacher/students/{student_id}", headers=teacher["headers"]
        )
        self.assertEqual(deleted.status_code, 204)
        self.assertEqual(new_login["client"].get("/api/auth/me").status_code, 401)
        self.assertEqual(
            self.login_client_raw(account["username"], new_password).status_code, 401
        )

    def login_client_raw(self, login: str, password: str):
        return self.client().post("/api/auth/login", json={"login": login, "password": password})

    def test_migrations_applied_and_existing_content_kept(self):
        versions = db.applied_migrations()
        self.assertIn("001_initial_schema", versions)
        self.assertIn("002_auth_sessions", versions)
        with db.connect() as conn:
            topics = conn.execute("SELECT count(*) AS n FROM english_topics").fetchone()["n"]
        self.assertEqual(topics, 16)


if __name__ == "__main__":
    unittest.main(verbosity=2)
