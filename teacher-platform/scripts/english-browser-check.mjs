/**
 * English browser check for the Study Island Teacher platform.
 * Needs: Vite dev server on http://127.0.0.1:5173, backend on 127.0.0.1:8017,
 * headless Chrome with CDP on port 9222, and backend fixtures.
 * Drives the real UI: class creation, sync, manual questions of all 4 types,
 * vocabulary / grammar / fill-in-the-blank generators, DOCX upload + editable text,
 * preview, draft/approve/publish/unpublish flow, student visibility, delete confirmation,
 * and saves the published test details for the game student check.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const CDP_PORT = 9222;
const APP_URL = process.env.TEACHER_URL ?? 'http://127.0.0.1:5173/';
const OUT_DIR = process.env.SHOT_DIR ?? '/tmp';
const BACKEND = process.env.BACKEND_URL ?? 'http://127.0.0.1:8017';
const PLAN_PATH = process.env.ENGLISH_PLAN_PATH ?? '/tmp/study-island-english-published.json';
const DOCX_PATH = resolve(process.env.DOCX_FIXTURE ?? 'backend/tests/fixtures/vocabulary.docx');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(OUT_DIR, { recursive: true });

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok: Boolean(ok), detail });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' :: ' + detail : ''}`);
}

async function waitFor(fn, timeoutMs, label) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const value = await fn();
      if (value) return value;
    } catch {
      // keep waiting
    }
    await sleep(150);
  }
  throw new Error(`Timeout waiting for ${label}`);
}

await waitFor(async () => (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).ok, 20000, 'chrome');
const targetRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?${encodeURIComponent(APP_URL)}`, { method: 'PUT' });
const target = await targetRes.json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolvePromise, reject) => {
  ws.addEventListener('open', resolvePromise);
  ws.addEventListener('error', reject);
});
let id = 0;
const pending = new Map();
const consoleMessages = [];
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const entry = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) entry.reject(new Error(JSON.stringify(msg.error)));
    else entry.resolve(msg.result);
    return;
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    consoleMessages.push(`[exception] ${msg.params.exceptionDetails.text} ${msg.params.exceptionDetails.exception?.description ?? ''}`);
  }
});
function send(method, params = {}) {
  return new Promise((resolvePromise, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve: resolvePromise, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
}
async function evaluate(expression) {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error(`eval failed: ${JSON.stringify(res.exceptionDetails)}`);
  return res.result.value;
}
const exists = (s) => evaluate(`document.querySelector(${JSON.stringify(s)}) !== null`);
const textOf = (s) => evaluate(`document.querySelector(${JSON.stringify(s)})?.textContent ?? null`);
const valueOf = (s) => evaluate(`document.querySelector(${JSON.stringify(s)})?.value ?? null`);
async function shot(name) {
  const res = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${OUT_DIR}/${name}.png`, Buffer.from(res.data, 'base64'));
  console.log('SHOT', name);
}
async function clickDomWait(selector, settle = 320) {
  const box = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; el.scrollIntoView({ block: 'center', inline: 'center' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  if (!box) throw new Error(`No element for click: ${selector}`);
  await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({ block: 'center' })`);
  await sleep(120);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', buttons: 1, clickCount: 1 });
  await sleep(45);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(settle);
}
async function setInput(selector, value) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) throw new Error('No field: ' + ${JSON.stringify(selector)});
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event(el instanceof HTMLSelectElement ? 'change' : 'input', { bubbles: true }));
  })()`);
  await sleep(220);
}
async function setFileInput(selector, filePath) {
  await send('DOM.enable');
  const doc = await send('DOM.getDocument', { depth: 1 });
  const found = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector });
  if (!found.nodeId) throw new Error(`No file input: ${selector}`);
  await send('DOM.setFileInputFiles', { files: [filePath], nodeId: found.nodeId });
  await sleep(200);
}
async function apiFetch(path, method = 'GET', body = null) {
  return evaluate(`(async () => {
    const headers = {};
    const method = ${JSON.stringify(method)};
    const body = ${JSON.stringify(body)};
    if (method !== 'GET') {
      const me = await fetch('/api/auth/me', { credentials: 'include' });
      if (!me.ok) return { status: 0, data: { error: 'no session for API check' } };
      headers['X-CSRF-Token'] = (await me.json()).csrf_token;
      if (body !== null) headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(${JSON.stringify(path)}, { method, credentials: 'include', headers, body: body !== null ? JSON.stringify(body) : undefined });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    return { status: res.status, data };
  })()`);
}
async function loginStudentApi(login, password) {
  const res = await fetch(`${BACKEND}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Student login failed: ${res.status} ${JSON.stringify(data)}`);
  const rawCookies = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [res.headers.get('set-cookie')];
  const cookie = rawCookies.filter(Boolean).map((item) => item.split(';')[0]).join('; ');
  return { cookie, csrf: data.csrf_token, user: data.user };
}
async function studentFetch(session, path) {
  const res = await fetch(`${BACKEND}${path}`, { headers: { Cookie: session.cookie } });
  let data = null;
  try { data = await res.json(); } catch { /* empty */ }
  return { status: res.status, data };
}
const questionCount = () => evaluate(`document.querySelectorAll('[data-testid^="english-question-"]').length`);

await send('Runtime.enable');
await send('Page.enable');
await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });

await waitFor(() => evaluate(`!!document.querySelector('[data-testid="teacher-auth-screen"]') || !!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher boot');
await evaluate(`localStorage.clear()`);
await send('Network.clearBrowserCookies');
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="teacher-auth-screen"]')`), 20000, 'teacher sign-in gate');
const teacherEmail = `english-check-${Date.now()}@example.com`;
const teacherPassword = 'TeacherPass123';
await clickDomWait('[data-testid="teacher-auth-mode-register"]', 250);
await setInput('[data-testid="teacher-auth-name"]', 'English Check Teacher');
await setInput('[data-testid="teacher-auth-login"]', teacherEmail);
await setInput('[data-testid="teacher-auth-password"]', teacherPassword);
await clickDomWait('[data-testid="teacher-auth-submit"]', 900);
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 12000, 'dashboard after teacher registration');
check('teacher account registered and signed in through the Auth screen', String(await textOf('[data-testid="auth-badge"]')).includes('English Check Teacher'), String(await textOf('[data-testid="auth-badge"]')));
await sleep(500);

const className = `English 9A ${Date.now().toString(36).slice(-4)}`;
// Create a class through the existing Classes tab so the English workspace syncs it.
await clickDomWait('[data-testid="tab-classes"]', 350);
await waitFor(() => exists('[data-testid="classes-panel"]'), 8000, 'classes panel');
if (await exists('[data-testid="class-add"]')) await clickDomWait('[data-testid="class-add"]', 300);
else await clickDomWait('[data-testid="class-empty-add"]', 300);
await waitFor(() => exists('[data-testid="class-modal"]'), 5000, 'class modal');
await setInput('[data-testid="class-name-input"]', className);
const gradeValue = await evaluate(`document.querySelector('[data-testid="class-grade-input"]').options[1].value`);
await setInput('[data-testid="class-grade-input"]', gradeValue);
await setInput('[data-testid="class-subject-input"]', 'language');
await clickDomWait('[data-testid="class-save"]', 400);
await waitFor(() => evaluate(`!document.querySelector('[data-testid="class-modal"]')`), 5000, 'class saved');
check('teacher class created and saved in local storage', String(await textOf('[data-testid="global-notice"]')).includes('Created class'), String(await textOf('[data-testid="global-notice"]')));

// Open the English tests workspace.
await clickDomWait('[data-testid="tab-english-tests"]', 500);
await waitFor(() => exists('[data-testid="english-tests"]'), 8000, 'english workspace');
await waitFor(() => !String(textOf('[data-testid="english-workspace"]') ?? '').includes('Loading English tests'), 10000, 'english tests loaded');
await sleep(400);
check('English tests workspace opens as its own tab and keeps existing tabs', await exists('[data-testid="tab-tests"]') && await exists('[data-testid="tab-english-tests"]') && String(await textOf('[data-testid="english-tests"] .section-title')) === 'English tests');
check('workspace synced the local class to the backend', String(await textOf('[data-testid="english-status-counts"]')).includes('synced classes'), String(await textOf('[data-testid="english-status-counts"]')));

// New test form.
await clickDomWait('[data-testid="english-new-test"]', 350);
await waitFor(() => exists('[data-testid="english-editor"]'), 5000, 'english editor');
const classOptionValue = await evaluate(`(() => { const el = document.querySelector('[data-testid="english-class"]'); const opt = [...el.options].find((o) => o.textContent.includes(${JSON.stringify(className)})); return opt ? opt.value : ''; })()`);
check('editor offers the synced class', Boolean(classOptionValue), String(classOptionValue));
await setInput('[data-testid="english-title"]', 'Everyday English Check 1');
await setInput('[data-testid="english-description"]', 'Vocabulary and grammar check for Unit 1.');
await setInput('[data-testid="english-instructions"]', 'Read each question and choose the best answer.');
await setInput('[data-testid="english-topic"]', 'vocab-everyday');
await setInput('[data-testid="english-difficulty"]', 'easy');
await setInput('[data-testid="english-class"]', classOptionValue);

// Manual multiple choice question.
await setInput('[data-testid="english-q-text"]', 'What is the opposite of "early"?');
for (const [i, choice] of ['Late', 'Fast', 'Quiet', 'Warm'].entries()) await setInput(`[data-testid="english-q-choice-${i}"]`, choice);
await clickDomWait('[data-testid="english-q-answer-0"]', 150);
await setInput('[data-testid="english-q-explanation"]', 'Early means before the usual time, so its opposite is late.');
await clickDomWait('[data-testid="english-add-question"]', 300);
await waitFor(() => questionCount().then((n) => n === 1), 4000, 'manual multiple choice added');
check('manual multiple choice question is added', String(await textOf('[data-testid="english-question-0"]')).includes('Late'));

// Manual True / False question.
await setInput('[data-testid="english-q-type"]', 'true-false');
check('True / False type locks choices to True and False', (await valueOf('[data-testid="english-q-choice-0"]')) === 'True' && (await valueOf('[data-testid="english-q-choice-1"]')) === 'False');
await setInput('[data-testid="english-q-text"]', 'An appointment is a planned time to meet someone.');
await setInput('[data-testid="english-q-explanation"]', 'An appointment is a planned meeting time.');
await clickDomWait('[data-testid="english-add-question"]', 300);
await waitFor(() => questionCount().then((n) => n === 2), 4000, 'manual true/false added');

// Manual fill in the blank question with validation first.
await setInput('[data-testid="english-q-type"]', 'fill-in-blank');
await setInput('[data-testid="english-q-text"]', 'She goes to school by bus.');
for (const [i, choice] of ['goes', 'go', 'going', 'gone'].entries()) await setInput(`[data-testid="english-q-choice-${i}"]`, choice);
await setInput('[data-testid="english-q-explanation"]', 'With she and a daily routine, add -es: she goes.');
await clickDomWait('[data-testid="english-add-question"]', 250);
const fillError = String(await textOf('[data-testid="english-builder-errors"]') ?? '');
check('fill-in-the-blank without ___ is rejected in the editor', fillError.includes('must contain ___') && (await questionCount()) === 2, fillError);
await setInput('[data-testid="english-q-text"]', 'She ___ to school by bus.');
await clickDomWait('[data-testid="english-add-question"]', 300);
await waitFor(() => questionCount().then((n) => n === 3), 4000, 'manual fill-in-blank added');

// Manual matching words question.
await setInput('[data-testid="english-q-type"]', 'matching-words');
await setInput('[data-testid="english-q-text"]', 'Match the word "achieve" with its meaning.');
for (const [i, choice] of ['Erishmoq', 'Kitob', 'Maktab', 'Uy'].entries()) await setInput(`[data-testid="english-q-choice-${i}"]`, choice);
await setInput('[data-testid="english-q-explanation"]', 'Achieve means Erishmoq in Uzbek.');
await clickDomWait('[data-testid="english-add-question"]', 300);
await waitFor(() => questionCount().then((n) => n === 4), 4000, 'manual matching-words added');
check('all four question types can be added manually', (await questionCount()) === 4);

// Preview.
await clickDomWait('[data-testid="english-preview"]', 350);
await waitFor(() => exists('[data-testid="english-preview-modal"]'), 4000, 'preview modal');
check('preview modal shows all four questions, correct answers and explanations', (await evaluate(`document.querySelectorAll('[data-testid^="english-preview-question-"]').length`)) === 4 && String(await textOf('[data-testid="english-preview-modal"]')).includes('Correct') && String(await textOf('[data-testid="english-preview-modal"]')).includes('Explanation:'));
await shot('teacher-english-02-preview');
await clickDomWait('[data-testid="english-preview-close"]', 250);

// Vocabulary generator: too few pairs is rejected.
await setInput('[data-testid="english-vocab-input"]', 'One — Bir\nTwo — Ikki\nThree — Uch');
await clickDomWait('[data-testid="english-generate-vocab"]', 350);
check('vocabulary generator rejects fewer than 4 pairs', String(await textOf('[data-testid="english-generator-message"]') ?? '').includes('Add at least 4 word pairs') && (await questionCount()) === 4, String(await textOf('[data-testid="english-generator-message"]')));

// Vocabulary generator: 5 pairs make 10 questions (both directions).
await setInput('[data-testid="english-vocab-input"]', 'Achieve — Erishmoq\nImprove — Yaxshilamoq\nKnowledge — Bilim\nConfident — Ishonchli\nHomework — Uyga vazifa');
await setInput('[data-testid="english-vocab-topic"]', 'vocab-everyday');
await clickDomWait('[data-testid="english-generate-vocab"]', 350);
await waitFor(() => questionCount().then((n) => n === 14), 5000, 'vocab questions generated');
const draftTextAfterVocab = String(await textOf('[data-testid="english-editor"]'));
check('vocabulary generator adds 10 English→Uzbek and Uzbek→English questions', (await questionCount()) === 14 && draftTextAfterVocab.includes('What does "Achieve" mean in Uzbek?') && draftTextAfterVocab.includes('Which English word means "Erishmoq"?') && String(await textOf('[data-testid="english-generator-message"]')).includes('added 10 question(s)'));
await shot('teacher-english-03-vocab-generated');

// Grammar and fill-in-the-blank templates.
await setInput('[data-testid="english-grammar-topic"]', 'grammar-present-simple');
await clickDomWait('[data-testid="english-generate-grammar"]', 350);
await waitFor(() => questionCount().then((n) => n === 18), 5000, 'grammar questions generated');
check('grammar generator adds 4 template questions and shows the separate rule', (await questionCount()) === 18 && String(await textOf('[data-testid="english-template-panel"]')).includes('Add -s or -es'));
await setInput('[data-testid="english-fill-topic"]', 'grammar-past-simple');
await clickDomWait('[data-testid="english-generate-fill"]', 350);
await waitFor(() => questionCount().then((n) => n === 19), 5000, 'fill template generated');
check('fill-in-the-blank generator adds a template question', (await questionCount()) === 19 && String(await textOf('[data-testid="english-generator-message"]')).includes('added 1 question(s)'));

// Upload DOCX and edit extracted text.
check('DOCX fixture exists', existsSync(DOCX_PATH), DOCX_PATH);
await setFileInput('[data-testid="english-upload-input"]', DOCX_PATH);
await clickDomWait('[data-testid="english-extract"]', 300);
await waitFor(() => exists('[data-testid="english-extracted-text"]'), 15000, 'DOCX extracted');
const extracted = String(await valueOf('[data-testid="english-extracted-text"]') ?? '');
check('DOCX upload extracts editable text with the worksheet and table', extracted.includes('English vocabulary worksheet') && extracted.includes('Achieve | Erishmoq'), extracted.slice(0, 120));
check('extraction info shows DOCX and the file name', String(await textOf('[data-testid="english-extraction-info"]')).includes('vocabulary.docx') && String(await textOf('[data-testid="english-extraction-info"]')).includes('DOCX'));
await setInput('[data-testid="english-extracted-text"]', extracted + '\nExtra teacher note');
check('extracted text can be edited by the teacher', String(await valueOf('[data-testid="english-extracted-text"]')).includes('Extra teacher note'));
await clickDomWait('[data-testid="english-use-extracted"]', 250);
check('teacher can copy extracted text into the word-pairs box by hand', String(await valueOf('[data-testid="english-vocab-input"]')).includes('Extra teacher note'));
check('upload text did not create questions automatically', (await questionCount()) === 19);
await shot('teacher-english-04-upload');
await clickDomWait('[data-testid="english-use-extracted"]', 200);

// Save the draft.
await clickDomWait('[data-testid="english-save"]', 500);
await waitFor(() => evaluate(`!document.querySelector('[data-testid="english-editor"]') && !!document.querySelector('[data-testid^="english-test-card-"]')`), 8000, 'draft saved');
let testId = await evaluate(`(() => { const c = document.querySelector('[data-testid^="english-test-card-"]'); return c ? c.dataset.testid.replace('english-test-card-', '') : ''; })()`);
check('saving returns to the list with a Draft test card', String(await textOf(`[data-testid="english-test-status-${testId}"]`)).startsWith('Draft'), String(await textOf(`[data-testid="english-test-status-${testId}"]`)));
const savedResponse = await apiFetch(`/api/english/teacher/tests/${testId}`);
const savedTest = savedResponse.data;
check('authenticated teacher API returns the saved draft', savedResponse.status === 200 && savedTest?.id === testId, String(savedResponse.status));
check('backend saved 19 questions for the draft', savedTest.questions?.length === 19, String(savedTest.questions?.length));
check('saved draft contains the four manually created question types', ['multiple-choice', 'true-false', 'fill-in-blank', 'matching-words'].every((type) => savedTest.questions.some((q) => q.type === type)));
check('every saved question has a valid answer index and explanation', savedTest.questions.every((q) => q.answer >= 0 && q.answer < q.choices.length && q.explanation.length > 10 && new Set(q.choices.map((c) => c.toLowerCase())).size === q.choices.length));
const classId = savedTest.class_id;

// Create a student account through the English workspace UI.
const studentName = 'Ali Valiyev';
const studentUsername = `ali_${Date.now().toString(36).slice(-5)}`;
const studentPassword = 'StudentPass123';
await waitFor(() => exists('[data-testid="english-students-panel"]'), 8000, 'student accounts panel');
await waitFor(() => evaluate(`document.querySelector('[data-testid="english-students-class"]')?.value === ${JSON.stringify(classId)}`), 8000, 'student panel class selected');
await setInput('[data-testid="english-student-name"]', studentName);
await setInput('[data-testid="english-student-username"]', studentUsername);
await setInput('[data-testid="english-student-password"]', studentPassword);
await clickDomWait('[data-testid="english-student-create"]', 800);
await waitFor(async () => String(await textOf('[data-testid="english-students-message"]') ?? '').includes('Student account created'), 6000, 'student account created');
check('teacher can create a student login for their own class', String(await textOf('[data-testid="english-students-list"]') ?? '').includes(studentUsername), String(await textOf('[data-testid="english-students-message"]') ?? ''));
const studentSession = await loginStudentApi(studentUsername, studentPassword);
check('new student can sign in with the created username and password', studentSession.user?.role === 'student' && studentSession.user?.display_name === studentName, JSON.stringify(studentSession.user));

const beforePublish = await studentFetch(studentSession, `/api/english/student/tests?class_id=${classId}`);
check('draft test is not visible to signed-in students before publishing', beforePublish.status === 200 && !beforePublish.data.tests.some((t) => t.id === testId), `${beforePublish.status} ${(beforePublish.data.tests ?? []).length} tests`);
await shot('teacher-english-01-list-draft');

// Approve, publish, then verify the student view.
await clickDomWait(`[data-testid="english-approve-${testId}"]`, 500);
await waitFor(async () => String(await textOf(`[data-testid="english-test-status-${testId}"]`)).includes('Approved'), 6000, 'approved status');
check('Approve moves the test to Approved', String(await textOf(`[data-testid="english-test-status-${testId}"]`)).includes('Approved'));
const notYetPublished = await studentFetch(studentSession, `/api/english/student/tests?class_id=${classId}`);
check('approved but not published test stays hidden from students', notYetPublished.status === 200 && !notYetPublished.data.tests.some((t) => t.id === testId));
await clickDomWait(`[data-testid="english-publish-${testId}"]`, 500);
await waitFor(async () => String(await textOf(`[data-testid="english-test-status-${testId}"]`)).includes('Published'), 6000, 'published status');
const published = await studentFetch(studentSession, `/api/english/student/tests?class_id=${classId}`);
const publishedItem = published.data.tests.find((t) => t.id === testId);
check('Publish shows the test to students for the assigned class', published.status === 200 && Boolean(publishedItem) && publishedItem.question_count === 19);
check('student published payload contains no answer keys or explanations', Boolean(publishedItem) && !JSON.stringify(publishedItem).includes('"answer"') && !JSON.stringify(publishedItem).includes('"explanation"') && !JSON.stringify(publishedItem).includes('"correct"'));
check('published test cannot be edited or deleted until unpublished', await evaluate(`document.querySelector('[data-testid="english-edit-${testId}"]').disabled && document.querySelector('[data-testid="english-delete-${testId}"]').disabled`));
await shot('teacher-english-05-published');

// Unpublish, then re-publish for the game check.
await clickDomWait(`[data-testid="english-unpublish-${testId}"]`, 500);
await waitFor(async () => String(await textOf(`[data-testid="english-test-status-${testId}"]`)).includes('Draft'), 6000, 'unpublished');
const hiddenAgain = await studentFetch(studentSession, `/api/english/student/tests?class_id=${classId}`);
check('Unpublish hides the test from students again', hiddenAgain.status === 200 && !hiddenAgain.data.tests.some((t) => t.id === testId));
check('Edit button is enabled after unpublishing', !(await evaluate(`document.querySelector('[data-testid="english-edit-${testId}"]').disabled`)));
await clickDomWait(`[data-testid="english-approve-${testId}"]`, 450);
await waitFor(async () => String(await textOf(`[data-testid="english-test-status-${testId}"]`)).includes('Approved'), 6000, 're-approved');
await clickDomWait(`[data-testid="english-publish-${testId}"]`, 500);
await waitFor(async () => String(await textOf(`[data-testid="english-test-status-${testId}"]`)).includes('Published'), 6000, 're-published');

// Delete confirmation with a small temporary test.
await clickDomWait('[data-testid="english-new-test"]', 350);
await waitFor(() => exists('[data-testid="english-editor"]'), 5000, 'temporary editor');
await setInput('[data-testid="english-title"]', 'Temporary delete check');
await setInput('[data-testid="english-class"]', classId);
await setInput('[data-testid="english-q-type"]', 'true-false');
await setInput('[data-testid="english-q-text"]', 'This test will be deleted.');
await setInput('[data-testid="english-q-explanation"]', 'It is only for checking the delete dialog.');
await clickDomWait('[data-testid="english-add-question"]', 300);
await clickDomWait('[data-testid="english-save"]', 500);
await waitFor(() => evaluate(`!document.querySelector('[data-testid="english-editor"]')`), 6000, 'temp saved');
const tempId = await evaluate(`(() => { const card = [...document.querySelectorAll('[data-testid^="english-test-card-"]')].find((c) => c.textContent.includes('Temporary delete check')); return card ? card.dataset.testid.replace('english-test-card-', '') : ''; })()`);
check('temporary test draft card appears', Boolean(tempId), tempId);
await clickDomWait(`[data-testid="english-delete-${tempId}"]`, 300);
await waitFor(() => exists('[data-testid="english-delete-modal"]'), 4000, 'delete modal');
check('Delete asks for confirmation and names the test', String(await textOf('[data-testid="english-delete-modal"]')).includes('Temporary delete check'));
await clickDomWait('[data-testid="english-delete-cancel"]', 250);
check('Cancel keeps the test', await exists(`[data-testid="english-test-card-${tempId}"]`));
await clickDomWait(`[data-testid="english-delete-${tempId}"]`, 300);
await clickDomWait('[data-testid="english-delete-confirm"]', 500);
await waitFor(async () => !(await exists(`[data-testid="english-test-card-${tempId}"]`)), 5000, 'temp deleted');
check('Confirm deletes only the temporary test', !(await exists(`[data-testid="english-test-card-${tempId}"]`)) && await exists(`[data-testid="english-test-card-${testId}"]`));

await shot('teacher-english-06-final-list');
const plan = {
  classId,
  className,
  testId,
  testTitle: savedTest.title,
  studentName,
  studentUsername,
  studentPassword,
  questions: savedTest.questions.map((q) => ({ id: q.id, type: q.type, text: q.text, choices: q.choices, answer: q.answer })),
};
writeFileSync(PLAN_PATH, JSON.stringify(plan, null, 2));
console.log('PLAN', PLAN_PATH, plan.testId, plan.questions.length);

await sleep(300);
const failed = results.filter((r) => !r.ok);
if (consoleMessages.length > 0) console.log('CONSOLE', consoleMessages.slice(0, 10));
console.log(`SUMMARY ${results.length - failed.length}/${results.length} checks passed`);
ws.close();
process.exit(failed.length > 0 ? 1 : 0);
