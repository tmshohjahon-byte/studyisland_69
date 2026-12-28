/**
 * Browser check for the Study Island Teacher platform.
 * Needs: Vite dev server on http://127.0.0.1:5173 and headless Chrome with CDP on port 9222.
 * It drives the real UI (dashboard, filters, preview, editor validation, add/edit/delete,
 * export download, import of bad and valid files, reset to starter bank, persistence,
 * class create/validate/duplicate/edit/details/delete/reload, student create/validate/duplicate,
 * search/filter, edit/class assignment/reassignment/removal, profile, class roster links,
 * delete, class deletion unassignment and reload) and
 * copies the exported question file to EXPORT_PATH (/tmp/study-island-teacher-export.json)
 * so the game check can import that real export.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const CDP_PORT = 9222;
const APP_URL = process.env.TEACHER_URL ?? 'http://127.0.0.1:5173/';
const OUT_DIR = process.env.SHOT_DIR ?? '/tmp';
const EXPORT_PATH = process.env.EXPORT_PATH ?? '/tmp/study-island-teacher-export.json';
const DOWNLOAD_DIR = '/tmp/teacher-downloads';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

rmSync(DOWNLOAD_DIR, { recursive: true, force: true });
mkdirSync(DOWNLOAD_DIR, { recursive: true });
rmSync(EXPORT_PATH, { force: true });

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
    await sleep(200);
  }
  throw new Error(`Timeout waiting for ${label}`);
}

await waitFor(async () => (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).ok, 20000, 'chrome');
const targetRes = await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?${encodeURIComponent(APP_URL)}`, { method: 'PUT' });
const target = await targetRes.json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve);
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
  if (msg.method === 'Runtime.consoleAPICalled') {
    const type = msg.params.type;
    if (type === 'error' || type === 'warning') {
      const text = msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ');
      consoleMessages.push(`[console.${type}] ${text}`);
    }
  } else if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails;
    consoleMessages.push(`[exception] ${d.text} ${d.exception?.description ?? ''}`);
  } else if (msg.method === 'Log.entryAdded') {
    const e = msg.params.entry;
    if (e.level === 'error' || e.level === 'warning') consoleMessages.push(`[log.${e.level}] ${e.text}`);
  }
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
}

async function evaluate(expression) {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (res.exceptionDetails) throw new Error(`eval failed: ${JSON.stringify(res.exceptionDetails)}`);
  return res.result.value;
}

const exists = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}) !== null`);
const textOf = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent ?? null`);
const countOf = (selector) => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`);

async function shot(name) {
  const res = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${OUT_DIR}/${name}.png`, Buffer.from(res.data, 'base64'));
  console.log('SHOT', name);
}

async function mouseMove(p) {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y });
}

async function clickAt(p, settle = 300) {
  await mouseMove(p);
  await sleep(120);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
  await sleep(50);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(settle);
}

async function clickDomWait(selector, settle = 300) {
  const box = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; el.scrollIntoView({ block: 'center', inline: 'center' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  if (!box) throw new Error(`No element for click: ${selector}`);
  await sleep(100);
  await clickAt(box, settle);
}

async function setInput(selector, value) {
  await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) throw new Error('No field: ${selector}');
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
  if (!found.nodeId) throw new Error(`No file input for: ${selector}`);
  await send('DOM.setFileInputFiles', { files: [filePath], nodeId: found.nodeId });
}

async function dismissNotice() {
  if (await exists('.notice-close')) {
    await clickDomWait('.notice-close', 200);
  }
}

await send('Runtime.enable');
await send('Page.enable');
await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
try {
  await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DOWNLOAD_DIR, eventsEnabled: false });
} catch {
  await send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: DOWNLOAD_DIR });
}

await send('Network.enable');
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="teacher-auth-screen"]') || !!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app boot');
await sleep(300);
// Start every run from a clean browser storage and cookies so the check is repeatable.
await evaluate(`localStorage.clear()`);
await send('Network.clearBrowserCookies');
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="teacher-auth-screen"]')`), 20000, 'teacher sign-in gate');
await sleep(300);
check('unauthenticated visit shows the sign-in gate and hides the protected dashboard', await exists('[data-testid="teacher-auth-screen"]') && !(await exists('[data-testid="tab-dashboard"]')) && await exists('[data-testid="teacher-auth-login"]'));
const teacherEmail = `teacher-${Date.now()}@example.com`;
const teacherPassword = 'TeacherPass123';
await clickDomWait('[data-testid="teacher-auth-mode-register"]', 250);
await setInput('[data-testid="teacher-auth-name"]', 'Browser Check Teacher');
await setInput('[data-testid="teacher-auth-login"]', teacherEmail);
await setInput('[data-testid="teacher-auth-password"]', teacherPassword);
await clickDomWait('[data-testid="teacher-auth-submit"]', 900);
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 12000, 'dashboard after registration');
check('teacher registration signs in and opens the protected dashboard', await exists('[data-testid="auth-badge"]') && String(await textOf('[data-testid="auth-badge"]')).includes('Browser Check Teacher') && await exists('[data-testid="teacher-signout"]'), String(await textOf('[data-testid="auth-badge"]')));
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 12000, 'session restored after reload');
check('teacher session persists after a page reload', await exists('[data-testid="tab-dashboard"]') && !(await exists('[data-testid="teacher-auth-screen"]')));
await sleep(400);

// ================= 1. DASHBOARD =================
check('signed-in dashboard shows the teacher badge', String(await textOf('[data-testid="auth-badge"]')).includes('Teacher · Browser Check Teacher'), String(await textOf('[data-testid="auth-badge"]')));
check(
  'dashboard shows the starter bank stats (57 questions, 5 topics, 57 ready, 0 need work)',
  (await textOf('[data-testid="stat-total"]')) === '57' &&
    (await textOf('[data-testid="stat-topics"]')) === '5 of 5' &&
    (await textOf('[data-testid="stat-ready"]')) === '57' &&
    (await textOf('[data-testid="stat-needs-work"]')) === '0',
  JSON.stringify({ total: await textOf('[data-testid="stat-total"]'), topics: await textOf('[data-testid="stat-topics"]'), ready: await textOf('[data-testid="stat-ready"]'), needs: await textOf('[data-testid="stat-needs-work"]') }),
);
const mathRowText = String(await textOf('[data-testid="topic-row-math"]'));
check('dashboard topic list shows Math with 12 questions', mathRowText.includes('Math') && mathRowText.includes('12'), mathRowText);
await shot('teacher-01-dashboard');
await clickDomWait('[data-testid="dashboard-open-bank"]', 350);
check('dashboard button opens the question bank', (await exists('[data-testid="bank-panel"]')) && (await textOf('[data-testid="bank-count"]')) === '57 of 57 questions shown', String(await textOf('[data-testid="bank-count"]')));

// ================= 2. SEARCH AND FILTERS =================
await setInput('[data-testid="bank-search"]', '7 × 8');
check('search finds one question by its text', (await textOf('[data-testid="bank-count"]')) === '1 of 57 questions shown' && (await exists('[data-testid="question-row-math-01"]')), String(await textOf('[data-testid="bank-count"]')));
await clickDomWait('[data-testid="filters-clear"]', 300);
check('clear filters shows all 57 questions again', (await textOf('[data-testid="bank-count"]')) === '57 of 57 questions shown');
await setInput('[data-testid="filter-topic"]', 'science');
check('topic filter shows the 11 science questions', (await textOf('[data-testid="bank-count"]')) === '11 of 57 questions shown', String(await textOf('[data-testid="bank-count"]')));
await setInput('[data-testid="filter-difficulty"]', 'easy');
check('topic + difficulty filter shows 4 easy science questions', (await textOf('[data-testid="bank-count"]')) === '4 of 57 questions shown', String(await textOf('[data-testid="bank-count"]')));
await clickDomWait('[data-testid="filters-clear"]', 300);
await setInput('[data-testid="filter-status"]', 'needs-review');
check('status filter for missing explanations shows an honest empty state', (await textOf('[data-testid="bank-count"]')) === '0 of 57 questions shown' && (await exists('[data-testid="bank-empty"]')), String(await textOf('[data-testid="bank-count"]')));
await clickDomWait('[data-testid="filters-clear"]', 300);
await shot('teacher-02-bank');

// ================= 3. PREVIEW =================
await clickDomWait('[data-testid="q-preview-math-01"]', 400);
check('Preview opens the student-style question', (await exists('[data-testid="preview-modal"]')) && String(await textOf('.preview-question')).includes('7 × 8'), String(await textOf('.preview-question')));
await clickDomWait('[data-testid="preview-choice-0"]', 350);
const previewBad = String(await textOf('[data-testid="preview-feedback"]'));
check('wrong preview answer shows the correct answer and the explanation', previewBad.includes('The correct answer is: 56') && previewBad.includes('7 × 8 = 56'), previewBad.slice(0, 80));
await shot('teacher-03-preview');
await clickDomWait('[data-testid="preview-close"]', 300);
await clickDomWait('[data-testid="q-preview-math-01"]', 400);
await clickDomWait('[data-testid="preview-choice-1"]', 350);
check('right preview answer shows Correct! and the explanation', String(await textOf('[data-testid="preview-feedback"]')).includes('Correct!'));
await clickDomWait('[data-testid="preview-close"]', 300);

// ================= 4. ADD + VALIDATION =================
await clickDomWait('[data-testid="add-question"]', 400);
check('Add question opens the editor', (await exists('[data-testid="editor-modal"]')) && (await textOf('[data-testid="editor-title"]')) === 'Add question', String(await textOf('[data-testid="editor-title"]')));
await clickDomWait('[data-testid="editor-save"]', 350);
const editorErrors = String(await textOf('[data-testid="editor-errors"]'));
check('saving an empty question is blocked with field messages', editorErrors.includes('Question text is missing.') && editorErrors.includes('Answer choices must not be empty.') && (await exists('[data-testid="editor-modal"]')), editorErrors.replace(/\s+/g, ' ').slice(0, 120));

await setInput('[data-testid="editor-topic"]', 'math');
await setInput('[data-testid="editor-difficulty"]', 'medium');
await setInput('[data-testid="editor-text"]', 'What is 10 × 10?');
for (const [i, value] of ['100', '90', '110', '120'].entries()) await setInput(`[data-testid="editor-choice-${i}"]`, value);
await clickDomWait('[data-testid="editor-answer-0"]', 200);
await setInput('[data-testid="editor-why"]', '10 × 10 = 100.');
await setInput('[data-testid="editor-source"]', 'Teacher browser check');
await shot('teacher-04-editor');
await clickDomWait('[data-testid="editor-save"]', 500);
check('a valid new question is saved with an automatic id (math-13)', (await exists('[data-testid="editor-modal"]')) === false && String(await textOf('[data-testid="global-notice"]')).includes('Added math-13 to the bank.') && (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown', String(await textOf('[data-testid="global-notice"]')));
const newRowText = String(await textOf('[data-testid="question-row-math-13"]'));
check('the new question row shows its text, topic, difficulty and correct answer', newRowText.includes('What is 10 × 10?') && newRowText.includes('Math') && newRowText.includes('Medium') && newRowText.includes('100') && newRowText.includes('correct'), newRowText.replace(/\s+/g, ' ').slice(0, 140));

// ================= 5. EDIT =================
await clickDomWait('[data-testid="q-edit-math-13"]', 400);
check('Edit opens the editor with that question', (await textOf('[data-testid="editor-title"]')) === 'Edit math-13' && (await evaluate(`document.querySelector('[data-testid="editor-text"]')?.value`)) === 'What is 10 × 10?', String(await textOf('[data-testid="editor-title"]')));
await setInput('[data-testid="editor-text"]', 'What is 10 times 10?');
await clickDomWait('[data-testid="editor-save"]', 500);
check('edited text is saved', String(await textOf('[data-testid="global-notice"]')).includes('Saved math-13.') && String(await textOf('[data-testid="question-row-math-13"]')).includes('What is 10 times 10?'), String(await textOf('[data-testid="global-notice"]')));

// ================= 6. DELETE WITH CONFIRMATION =================
await clickDomWait('[data-testid="q-delete-math-13"]', 300);
check('Delete asks for confirmation inline', (await exists('[data-testid="delete-confirm-math-13"]')) && (await textOf('[data-testid="delete-confirm-math-13"]')).includes('Delete math-13?'), String(await textOf('[data-testid="delete-confirm-math-13"]')));
await clickDomWait('[data-testid="q-delete-no-math-13"]', 300);
check('Cancel keeps the question', (await exists('[data-testid="question-row-math-13"]')) && (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown');
await clickDomWait('[data-testid="q-delete-math-13"]', 300);
await clickDomWait('[data-testid="q-delete-yes-math-13"]', 450);
check('confirmed delete removes the question', (await exists('[data-testid="question-row-math-13"]')) === false && (await textOf('[data-testid="bank-count"]')) === '57 of 57 questions shown' && String(await textOf('[data-testid="global-notice"]')).includes('Deleted math-13'), String(await textOf('[data-testid="global-notice"]')));

// Add one question again (math-13) so the export file has 58 questions for the game check.
await clickDomWait('[data-testid="add-question"]', 400);
await setInput('[data-testid="editor-topic"]', 'math');
await setInput('[data-testid="editor-difficulty"]', 'easy');
await setInput('[data-testid="editor-text"]', 'What is 12 × 12?');
for (const [i, value] of ['124', '144', '154', '164'].entries()) await setInput(`[data-testid="editor-choice-${i}"]`, value);
await clickDomWait('[data-testid="editor-answer-1"]', 200);
await setInput('[data-testid="editor-why"]', '12 × 12 = 144.');
await setInput('[data-testid="editor-source"]', 'Teacher browser check');
await clickDomWait('[data-testid="editor-save"]', 500);
check('a second add reuses the free id math-13 (58 questions)', String(await textOf('[data-testid="global-notice"]')).includes('Added math-13') && (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown' && String(await textOf('[data-testid="question-row-math-13"]')).includes('What is 12 × 12?'), String(await textOf('[data-testid="global-notice"]')));
await setInput('[data-testid="bank-search"]', 'What is 12 × 12?');
check('search finds the new question by its text', (await textOf('[data-testid="bank-count"]')) === '1 of 58 questions shown' && (await exists('[data-testid="question-row-math-13"]')), String(await textOf('[data-testid="bank-count"]')));
await clickDomWait('[data-testid="filters-clear"]', 300);
await shot('teacher-05-bank-with-new-question');

// ================= 7. EXPORT FILE =================
await clickDomWait('[data-testid="tab-transfer"]', 400);
check('Import / Export tab opens with the local-first bridge note', (await exists('[data-testid="transfer-panel"]')) && String(await textOf('[data-testid="bridge-note"]')).includes('no server'), String(await textOf('[data-testid="bridge-note"]')).slice(0, 80));
await shot('teacher-06-transfer');
await clickDomWait('[data-testid="transfer-export"]', 500);
const downloaded = `${DOWNLOAD_DIR}/study-island-questions.json`;
await waitFor(() => existsSync(downloaded) && readFileSync(downloaded, 'utf8').trim().endsWith('}'), 10000, 'export download');
copyFileSync(downloaded, EXPORT_PATH);
const exported = JSON.parse(readFileSync(EXPORT_PATH, 'utf8'));
check(
  'Export downloads a valid canonical JSON file with all 58 questions',
  exported.schema === 'study-island-questions' && exported.version === 1 && Array.isArray(exported.questions) && exported.questions.length === 58 && exported.questions.some((q) => q.id === 'math-13' && q.text === 'What is 12 × 12?' && q.answer === 1 && q.why === '12 × 12 = 144.'),
  JSON.stringify({ schema: exported.schema, count: exported.questions?.length, hasNew: exported.questions?.some((q) => q.id === 'math-13') }),
);
check('export shows a confirmation message', String(await textOf('[data-testid="global-notice"]')).includes('Exported 58 questions to study-island-questions.json.'), String(await textOf('[data-testid="global-notice"]')));
await dismissNotice();

// ================= 8. IMPORT: BAD FILE, CANCEL, REPLACE, RESET, ROUNDTRIP =================
const badPath = '/tmp/teacher-bad-bank.json';
writeFileSync(badPath, JSON.stringify({ schema: 'study-island-questions', version: 1, questions: [{ id: 'bad-1', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'Broken?', choices: ['a', 'b'], answer: 9, why: '' }] }, null, 2));
await setFileInput('[data-testid="transfer-import-file"]', badPath);
await sleep(600);
const importErrors = String(await textOf('[data-testid="transfer-import-errors"]'));
check('a broken file shows validation errors and is not imported', importErrors.includes('Question 1') && importErrors.includes('Choose the correct answer') && (await exists('[data-testid="transfer-import-box"]')) === false && String(await textOf('[data-testid="global-notice"]')).startsWith('The file was not imported'), importErrors.replace(/\s+/g, ' ').slice(0, 120));
check('the bank is still 58 questions after the bad file', await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`) === '58', String(await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)));
await dismissNotice();

const onePath = '/tmp/teacher-one-bank.json';
writeFileSync(onePath, JSON.stringify({ schema: 'study-island-questions', version: 1, questions: [{ id: 'math-201', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'What is 2 + 3?', choices: ['4', '5', '6', '7'], answer: 1, why: '2 + 3 = 5.' }] }, null, 2));
await setFileInput('[data-testid="transfer-import-file"]', onePath);
await sleep(600);
check('a valid file asks before replacing the whole bank', (await exists('[data-testid="transfer-import-box"]')) && String(await textOf('[data-testid="transfer-import-box"]')).includes('Replace the current bank (58 questions)') && String(await textOf('[data-testid="transfer-import-box"]')).includes('teacher-one-bank.json (1 questions)'), String(await textOf('[data-testid="transfer-import-box"]')).replace(/\s+/g, ' ').slice(0, 150));
await clickDomWait('[data-testid="transfer-import-cancel"]', 350);
check('Cancel keeps the bank at 58 questions', (await exists('[data-testid="transfer-import-box"]')) === false && (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '58');
await setFileInput('[data-testid="transfer-import-file"]', onePath);
await sleep(600);
await clickDomWait('[data-testid="transfer-import-confirm"]', 500);
check('confirming the import replaces the bank', String(await textOf('[data-testid="global-notice"]')).includes('Imported 1 questions from teacher-one-bank.json.') && (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '1', String(await textOf('[data-testid="global-notice"]')));
await clickDomWait('[data-testid="tab-bank"]', 350);
check('bank tab shows the single imported question', (await textOf('[data-testid="bank-count"]')) === '1 of 1 questions shown' && (await exists('[data-testid="question-row-math-201"]')), String(await textOf('[data-testid="bank-count"]')));
await clickDomWait('[data-testid="tab-transfer"]', 350);

await clickDomWait('[data-testid="transfer-reset"]', 300);
check('Reset to starter bank asks for confirmation', await exists('[data-testid="transfer-reset-box"]'));
await clickDomWait('[data-testid="transfer-reset-confirm"]', 450);
check('starter bank is back with 57 questions', String(await textOf('[data-testid="global-notice"]')).includes('The starter bank is back (57 questions).') && (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '57', String(await textOf('[data-testid="global-notice"]')));
await dismissNotice();

await setFileInput('[data-testid="transfer-import-file"]', EXPORT_PATH);
await sleep(700);
await clickDomWait('[data-testid="transfer-import-confirm"]', 500);
check('round trip: the exported 58-question file imports again', String(await textOf('[data-testid="global-notice"]')).includes('Imported 58 questions from study-island-teacher-export.json.') && (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '58', String(await textOf('[data-testid="global-notice"]')));
await clickDomWait('[data-testid="tab-bank"]', 400);
check('round-tripped bank shows math-13', (await exists('[data-testid="question-row-math-13"]')) && (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown', String(await textOf('[data-testid="bank-count"]')));
await shot('teacher-07-bank-roundtrip');

// ================= 9. PERSISTENCE =================
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after reload');
await sleep(700);
check('saved bank survives a page reload', (await textOf('[data-testid="stat-total"]')) === '58' && (await evaluate(`document.querySelector('[data-testid="topic-row-math"]')?.textContent ?? ''`)).includes('13'), JSON.stringify({ total: await textOf('[data-testid="stat-total"]'), math: await textOf('[data-testid="topic-row-math"]') }));
await shot('teacher-08-after-reload');

// ================= 10. CLASS MANAGEMENT =================
await clickDomWait('[data-testid="tab-classes"]', 350);
check(
  'Classes tab opens with an honest empty state',
  (await exists('[data-testid="classes-panel"]')) &&
    (await exists('[data-testid="classes-empty"]')) &&
    String(await textOf('[data-testid="classes-empty"]')).includes('No classes yet') &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '0',
  String(await textOf('[data-testid="classes-empty"]')).replace(/\s+/g, ' ').slice(0, 120),
);
await shot('teacher-15-classes-empty');

await clickDomWait('[data-testid="class-add"]', 350);
check(
  'Add class opens the class editor',
  (await exists('[data-testid="class-modal"]')) && (await textOf('[data-testid="class-editor-title"]')) === 'Create class',
  String(await textOf('[data-testid="class-editor-title"]')),
);
await clickDomWait('[data-testid="class-save"]', 350);
const classErrors = String(await textOf('[data-testid="class-errors"]'));
check(
  'saving an empty class shows readable required messages',
  classErrors.includes('Class name is required.') &&
    classErrors.includes('Grade is required.') &&
    classErrors.includes('Subject is required.'),
  classErrors.replace(/\s+/g, ' ').slice(0, 150),
);
await shot('teacher-16-class-editor-validation');

await setInput('[data-testid="class-name-input"]', 'Grade 5 Math');
await setInput('[data-testid="class-grade-input"]', 'Grade 5');
await setInput('[data-testid="class-subject-input"]', 'math');
await setInput('[data-testid="class-description-input"]', 'Fractions, decimals and word problems.');
check('editing a class field clears the old validation message', (await exists('[data-testid="class-errors"]')) === false);
await clickDomWait('[data-testid="class-save"]', 450);
const firstClassCard = String(await textOf('[data-testid="class-card-class-001"]'));
check(
  'a valid class is saved and shown as a card with real values',
  firstClassCard.includes('Grade 5 Math') &&
    firstClassCard.includes('Grade 5') &&
    firstClassCard.includes('Math') &&
    firstClassCard.includes('0 students') &&
    firstClassCard.includes('No students yet') &&
    (await exists('[data-testid="class-created-class-001"]')) &&
    String(await textOf('[data-testid="global-notice"]')).includes('Created class "Grade 5 Math".'),
  firstClassCard.replace(/\s+/g, ' ').slice(0, 180),
);
check(
  'creating a class updates the Classes tab count',
  (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Created class "Grade 5 Math".'),
  String(await textOf('[data-testid="global-notice"]')),
);

await clickDomWait('[data-testid="class-add"]', 350);
await setInput('[data-testid="class-name-input"]', '  grade 5   MATH ');
await setInput('[data-testid="class-grade-input"]', 'Grade 5');
await setInput('[data-testid="class-subject-input"]', 'math');
await clickDomWait('[data-testid="class-save"]', 350);
const duplicateClassErrors = String(await textOf('[data-testid="class-errors"]'));
check(
  'a duplicate class name is blocked without closing the form',
  duplicateClassErrors.includes('already exists') &&
    (await exists('[data-testid="class-modal"]')) &&
    (await countOf('.class-card')) === 1,
  duplicateClassErrors.replace(/\s+/g, ' ').slice(0, 120),
);
await setInput('[data-testid="class-name-input"]', 'Grade 5 Science');
await setInput('[data-testid="class-subject-input"]', 'science');
await clickDomWait('[data-testid="class-save"]', 450);
check(
  'a second valid class is added to the dashboard',
  (await exists('[data-testid="class-card-class-002"]')) && (await countOf('.class-card')) === 2 &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '2',
  String(await textOf('[data-testid="class-card-class-002"]')).replace(/\s+/g, ' ').slice(0, 140),
);
await dismissNotice();
await shot('teacher-17-classes-dashboard');

const storedClassesBefore = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-classes-v1') ?? '{}'`)));
await clickDomWait('[data-testid="class-edit-class-001"]', 350);
const editClassValues = JSON.parse(String(await evaluate(`JSON.stringify({ name: document.querySelector('[data-testid="class-name-input"]')?.value, grade: document.querySelector('[data-testid="class-grade-input"]')?.value, subject: document.querySelector('[data-testid="class-subject-input"]')?.value, description: document.querySelector('[data-testid="class-description-input"]')?.value })`)));
check(
  'Edit opens the class editor with the saved values',
  (await textOf('[data-testid="class-editor-title"]')) === 'Edit class' &&
    editClassValues.name === 'Grade 5 Math' &&
    editClassValues.grade === 'Grade 5' &&
    editClassValues.subject === 'math' &&
    editClassValues.description === 'Fractions, decimals and word problems.',
  JSON.stringify(editClassValues),
);
await setInput('[data-testid="class-name-input"]', 'Grade 5 Mathematics');
await setInput('[data-testid="class-description-input"]', 'Fractions, decimals, geometry and word problems.');
await clickDomWait('[data-testid="class-save"]', 450);
const storedClassesAfter = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-classes-v1') ?? '{}'`)));
const firstBefore = (storedClassesBefore.classes ?? []).find((item) => item.id === 'class-001');
const firstAfter = (storedClassesAfter.classes ?? []).find((item) => item.id === 'class-001');
check(
  'editing a class saves immediately and keeps its id and creation date',
  Boolean(firstBefore && firstAfter) &&
    firstAfter.id === firstBefore.id &&
    firstAfter.createdAt === firstBefore.createdAt &&
    firstAfter.studentIds === undefined &&
    firstBefore.studentIds === undefined &&
    firstAfter.name === 'Grade 5 Mathematics' &&
    String(await textOf('[data-testid="class-card-class-001"]')).includes('Grade 5 Mathematics') &&
    String(await textOf('[data-testid="global-notice"]')).includes('Updated class "Grade 5 Mathematics".'),
  String(await textOf('[data-testid="global-notice"]')),
);
await dismissNotice();

await clickDomWait('[data-testid="class-view-class-001"]', 350);
const detailsText = String(await textOf('[data-testid="class-details"]'));
check(
  'View class shows the saved facts, description and an empty student list',
  (await exists('[data-testid="class-details"]')) &&
    (await textOf('[data-testid="class-details-name"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="class-details-grade"]')) === 'Grade 5' &&
    (await textOf('[data-testid="class-details-subject"]')) === 'Math' &&
    String(await textOf('[data-testid="class-details-description"]')).includes('geometry') &&
    (await textOf('[data-testid="class-details-students"]')) === '0 students' &&
    (await textOf('[data-testid="class-details-created"]'))?.trim().length > 0 &&
    (await exists('[data-testid="class-student-empty"]')) &&
    detailsText.includes('No students yet'),
  detailsText.replace(/\s+/g, ' ').slice(0, 160),
);
await shot('teacher-18-class-details');
await clickDomWait('[data-testid="class-details-back"]', 350);
check(
  'Back to classes returns to the class cards',
  (await exists('[data-testid="classes-panel"]')) && (await exists('[data-testid="class-card-class-002"]')),
);

await clickDomWait('[data-testid="class-delete-class-002"]', 350);
const deleteDialogText = String(await textOf('[data-testid="class-delete-modal"]'));
check(
  'Delete opens a confirmation dialog that names the class',
  (await exists('[data-testid="class-delete-modal"]')) &&
    deleteDialogText.includes('Grade 5 Science') &&
    deleteDialogText.includes('cannot be undone'),
  deleteDialogText.replace(/\s+/g, ' ').slice(0, 150),
);
await clickDomWait('[data-testid="class-delete-cancel"]', 300);
check(
  'Cancel keeps the class and closes the dialog',
  (await exists('[data-testid="class-delete-modal"]')) === false && (await exists('[data-testid="class-card-class-002"]')),
);
await clickDomWait('[data-testid="class-delete-class-002"]', 300);
await clickDomWait('[data-testid="class-delete-confirm"]', 450);
check(
  'Confirming delete removes only that class',
  (await exists('[data-testid="class-card-class-002"]')) === false &&
    (await exists('[data-testid="class-delete-modal"]')) === false &&
    (await exists('[data-testid="class-card-class-001"]')) &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Deleted class "Grade 5 Science".'),
  String(await textOf('[data-testid="global-notice"]')),
);

await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after class reload');
await sleep(600);
check(
  'class changes do not alter the saved question bank',
  (await textOf('[data-testid="stat-total"]')) === '58' &&
    (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '58',
  String(await textOf('[data-testid="stat-total"]')),
);
await clickDomWait('[data-testid="tab-classes"]', 350);
check(
  'the saved class survives a page reload',
  (await exists('[data-testid="class-card-class-001"]')) &&
    String(await textOf('[data-testid="class-card-class-001"]')).includes('Grade 5 Mathematics') &&
    (await exists('[data-testid="class-card-class-002"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1',
  String(await textOf('[data-testid="class-card-class-001"]')).replace(/\s+/g, ' ').slice(0, 150),
);
await shot('teacher-19-classes-after-reload');

// ================= 11. STUDENT MANAGEMENT =================
await clickDomWait('[data-testid="class-add"]', 350);
await setInput('[data-testid="class-name-input"]', 'Grade 5 Science');
await setInput('[data-testid="class-grade-input"]', 'Grade 5');
await setInput('[data-testid="class-subject-input"]', 'science');
await clickDomWait('[data-testid="class-save"]', 450);
await dismissNotice();
check(
  'setup: a second class exists for student assignment',
  (await exists('[data-testid="class-card-class-002"]')) &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '2',
  String(await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)),
);

await clickDomWait('[data-testid="tab-students"]', 350);
check(
  'Students tab opens with an honest empty state and zero count',
  (await exists('[data-testid="students-panel"]')) &&
    (await exists('[data-testid="students-empty"]')) &&
    String(await textOf('[data-testid="students-empty"]')).includes('No students yet') &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '0' &&
    (await textOf('[data-testid="student-count"]')) === '0 students' &&
    (await exists('[data-testid="student-empty-add"]')),
  String(await textOf('[data-testid="student-count"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-27-students-empty');

await clickDomWait('[data-testid="student-add"]', 350);
check(
  'Add student opens the student editor',
  (await exists('[data-testid="student-modal"]')) &&
    (await textOf('[data-testid="student-editor-title"]')) === 'Create student',
  String(await textOf('[data-testid="student-editor-title"]')),
);
await clickDomWait('[data-testid="student-save"]', 350);
const studentErrors = String(await textOf('[data-testid="student-errors"]'));
check(
  'saving an empty student shows readable required messages',
  studentErrors.includes('Full name is required.') &&
    studentErrors.includes('Grade is required.') &&
    studentErrors.includes('Student ID is required.'),
  studentErrors.replace(/\s+/g, ' ').slice(0, 150),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-28-student-editor-validation');

await setInput('[data-testid="student-fullname-input"]', '  Maya   Patel ');
await setInput('[data-testid="student-grade-input"]', 'Grade 5');
await setInput('[data-testid="student-number-input"]', ' STU-1001 ');
await setInput('[data-testid="student-class-input"]', 'class-001');
check('editing a student field clears the old validation message', (await exists('[data-testid="student-errors"]')) === false);
await clickDomWait('[data-testid="student-save"]', 500);
const mayaCardText = String(await textOf('[data-testid="student-card-student-001"]'));
check(
  'a valid student is saved with trimmed values, an internal id and an assigned class',
  (await exists('[data-testid="student-modal"]')) === false &&
    mayaCardText.includes('Maya Patel') &&
    mayaCardText.includes('STU-1001') &&
    mayaCardText.includes('Grade 5') &&
    (await textOf('[data-testid="student-status-student-001"]')) === 'Assigned' &&
    (await textOf('[data-testid="student-class-student-001"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="student-number-student-001"]')) === 'STU-1001' &&
    (await textOf('[data-testid="student-count"]')) === '1 student' &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Created student "Maya Patel".'),
  mayaCardText.replace(/\s+/g, ' ').slice(0, 180),
);

await dismissNotice();
await clickDomWait('[data-testid="student-add"]', 300);
await setInput('[data-testid="student-fullname-input"]', 'Liam Chen');
await setInput('[data-testid="student-grade-input"]', 'Grade 5');
await setInput('[data-testid="student-number-input"]', 'STU-1002');
await clickDomWait('[data-testid="student-save"]', 500);
check(
  'a student without a class is saved as not assigned',
  (await exists('[data-testid="student-card-student-002"]')) &&
    (await textOf('[data-testid="student-status-student-002"]')) === 'Not assigned' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'No class yet' &&
    (await textOf('[data-testid="student-count"]')) === '2 students' &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '2',
  String(await textOf('[data-testid="student-card-student-002"]')).replace(/\s+/g, ' ').slice(0, 160),
);

await clickDomWait('[data-testid="student-add"]', 300);
await setInput('[data-testid="student-fullname-input"]', 'Copy Student');
await setInput('[data-testid="student-grade-input"]', 'Grade 5');
await setInput('[data-testid="student-number-input"]', ' stu-1001 ');
await clickDomWait('[data-testid="student-save"]', 350);
const duplicateStudentErrors = String(await textOf('[data-testid="student-errors"]'));
check(
  'a duplicate Student ID is blocked without closing the form',
  duplicateStudentErrors.includes('already exists') &&
    duplicateStudentErrors.includes('stu-1001') &&
    (await exists('[data-testid="student-modal"]')) &&
    (await countOf('.student-card')) === 2,
  duplicateStudentErrors.replace(/\s+/g, ' ').slice(0, 140),
);
await clickDomWait('[data-testid="student-cancel"]', 300);

await setInput('[data-testid="student-search"]', 'maya');
check(
  'search finds a student by name',
  (await countOf('.student-card')) === 1 &&
    (await exists('[data-testid="student-card-student-001"]')) &&
    (await textOf('[data-testid="student-showing"]')) === '1 of 2 students shown' &&
    (await exists('[data-testid="student-filters-clear"]')),
  String(await textOf('[data-testid="student-showing"]')),
);
await setInput('[data-testid="student-search"]', '1002');
check(
  'search finds a student by Student ID',
  (await countOf('.student-card')) === 1 && (await exists('[data-testid="student-card-student-002"]')),
  String(await textOf('[data-testid="student-showing"]')),
);
await setInput('[data-testid="student-search"]', 'nobody');
check(
  'a filter with no matches shows an honest empty state',
  (await countOf('.student-card')) === 0 &&
    (await exists('[data-testid="student-filter-empty"]')) &&
    (await textOf('[data-testid="student-showing"]')) === '0 of 2 students shown',
  String(await textOf('[data-testid="student-showing"]')),
);
await clickDomWait('[data-testid="student-filters-clear"]', 300);
check(
  'clear filters shows both students again',
  (await countOf('.student-card')) === 2 && (await exists('[data-testid="student-showing"]')) === false,
);
const unassignedFilterValue = String(await evaluate(`Array.from(document.querySelector('[data-testid="student-filter-class"]')?.options ?? []).find((option) => option.textContent === 'No class assigned')?.value ?? ''`));
await setInput('[data-testid="student-filter-class"]', 'class-001');
check(
  'class filter shows only students in that class',
  (await countOf('.student-card')) === 1 &&
    (await exists('[data-testid="student-card-student-001"]')) &&
    (await textOf('[data-testid="student-showing"]')) === '1 of 2 students shown',
  String(await textOf('[data-testid="student-showing"]')),
);
await setInput('[data-testid="student-filter-class"]', unassignedFilterValue);
check(
  'class filter can show students without a class',
  (await countOf('.student-card')) === 1 &&
    (await exists('[data-testid="student-card-student-002"]')) &&
    unassignedFilterValue !== '',
  String(await textOf('[data-testid="student-showing"]')),
);
await clickDomWait('[data-testid="student-filters-clear"]', 300);
await dismissNotice();
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-29-students-dashboard');

const studentsBeforeEdit = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-students-v1') ?? '{}'`)));
const mayaBefore = (studentsBeforeEdit.students ?? []).find((student) => student.id === 'student-001');
await clickDomWait('[data-testid="student-edit-student-001"]', 350);
const editStudentValues = JSON.parse(String(await evaluate(`JSON.stringify({ title: document.querySelector('[data-testid="student-editor-title"]')?.textContent, fullName: document.querySelector('[data-testid="student-fullname-input"]')?.value, grade: document.querySelector('[data-testid="student-grade-input"]')?.value, studentNumber: document.querySelector('[data-testid="student-number-input"]')?.value, classId: document.querySelector('[data-testid="student-class-input"]')?.value })`)));
check(
  'Edit opens the student editor with the saved values',
  editStudentValues.title === 'Edit student' &&
    editStudentValues.fullName === 'Maya Patel' &&
    editStudentValues.grade === 'Grade 5' &&
    editStudentValues.studentNumber === 'STU-1001' &&
    editStudentValues.classId === 'class-001',
  JSON.stringify(editStudentValues),
);
await setInput('[data-testid="student-number-input"]', ' stu-1002 ');
await clickDomWait('[data-testid="student-save"]', 350);
check(
  'editing a student blocks another student Student ID',
  String(await textOf('[data-testid="student-errors"]')).includes('already exists') &&
    (await exists('[data-testid="student-modal"]')),
  String(await textOf('[data-testid="student-errors"]')).replace(/\s+/g, ' ').slice(0, 130),
);
await setInput('[data-testid="student-number-input"]', ' STU-1010 ');
await clickDomWait('[data-testid="student-save"]', 500);
const studentsAfterEdit = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-students-v1') ?? '{}'`)));
const mayaAfter = (studentsAfterEdit.students ?? []).find((student) => student.id === 'student-001');
check(
  'editing a student saves immediately and keeps the internal id and creation date',
  Boolean(mayaBefore && mayaAfter) &&
    mayaAfter.id === mayaBefore.id &&
    mayaAfter.createdAt === mayaBefore.createdAt &&
    mayaAfter.updatedAt !== mayaBefore.updatedAt &&
    mayaAfter.studentNumber === 'STU-1010' &&
    (await textOf('[data-testid="student-number-student-001"]')) === 'STU-1010' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Updated student "Maya Patel".'),
  String(await textOf('[data-testid="global-notice"]')),
);

await dismissNotice();
await clickDomWait('[data-testid="student-edit-student-002"]', 300);
await setInput('[data-testid="student-class-input"]', 'class-002');
await clickDomWait('[data-testid="student-save"]', 500);
check(
  'a student can be assigned to an existing class',
  (await textOf('[data-testid="student-status-student-002"]')) === 'Assigned' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'Grade 5 Science' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Updated student "Liam Chen".'),
  String(await textOf('[data-testid="global-notice"]')),
);

await clickDomWait('[data-testid="student-edit-student-002"]', 300);
await setInput('[data-testid="student-class-input"]', 'class-001');
await clickDomWait('[data-testid="student-save"]', 500);
check(
  'a student can be reassigned to another class',
  (await textOf('[data-testid="student-status-student-002"]')) === 'Assigned' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'Grade 5 Mathematics',
);
await clickDomWait('[data-testid="tab-classes"]', 350);
check(
  'class cards show counts derived from assigned students',
  (await textOf('[data-testid="class-student-count-class-001"]')) === '2 students' &&
    (await textOf('[data-testid="class-student-count-class-002"]')) === '0 students' &&
    (await textOf('[data-testid="class-status-class-001"]')) === 'Active' &&
    (await textOf('[data-testid="class-status-class-002"]')) === 'No students yet',
  JSON.stringify({ c1: await textOf('[data-testid="class-student-count-class-001"]'), c2: await textOf('[data-testid="class-student-count-class-002"]') }),
);

await clickDomWait('[data-testid="tab-students"]', 300);
await clickDomWait('[data-testid="student-edit-student-001"]', 300);
await setInput('[data-testid="student-class-input"]', '');
await clickDomWait('[data-testid="student-save"]', 500);
check(
  'a student can be removed from a class without being deleted',
  (await textOf('[data-testid="student-status-student-001"]')) === 'Not assigned' &&
    (await textOf('[data-testid="student-class-student-001"]')) === 'No class yet' &&
    (await exists('[data-testid="student-card-student-001"]')),
  String(await textOf('[data-testid="student-class-student-001"]')),
);
await clickDomWait('[data-testid="tab-classes"]', 300);
check(
  'removing a student updates the class count immediately',
  (await textOf('[data-testid="class-student-count-class-001"]')) === '1 student' &&
    (await textOf('[data-testid="class-student-count-class-002"]')) === '0 students',
  String(await textOf('[data-testid="class-student-count-class-001"]')),
);

await clickDomWait('[data-testid="tab-students"]', 300);
await clickDomWait('[data-testid="student-edit-student-001"]', 300);
await setInput('[data-testid="student-class-input"]', 'class-001');
await clickDomWait('[data-testid="student-save"]', 500);
await clickDomWait('[data-testid="tab-classes"]', 350);
await clickDomWait('[data-testid="class-view-class-001"]', 350);
const rosterText = String(await textOf('[data-testid="class-details"]'));
check(
  'class details show the actual assigned students and count',
  (await textOf('[data-testid="class-details-students"]')) === '2 students' &&
    (await exists('[data-testid="class-student-student-001"]')) &&
    (await exists('[data-testid="class-student-student-002"]')) &&
    (await exists('[data-testid="class-student-empty"]')) === false &&
    rosterText.includes('Maya Patel') &&
    rosterText.includes('Liam Chen') &&
    rosterText.includes('STU-1010') &&
    rosterText.includes('STU-1002'),
  rosterText.replace(/\s+/g, ' ').slice(0, 170),
);
await dismissNotice();
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-30-class-details-with-students');

await clickDomWait('[data-testid="class-student-student-001"]', 450);
const profileText = String(await textOf('[data-testid="student-profile"]'));
check(
  'a class student link opens that student profile',
  (await exists('[data-testid="student-profile"]')) &&
    (await textOf('[data-testid="student-profile-name"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="student-profile-number"]')) === 'STU-1010' &&
    (await textOf('[data-testid="student-profile-grade"]')) === 'Grade 5' &&
    (await textOf('[data-testid="student-profile-class"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="student-profile-status"]')) === 'Assigned' &&
    String(await textOf('[data-testid="student-profile-created"]')).trim().length > 0 &&
    String(await textOf('[data-testid="student-profile-updated"]')).trim().length > 0 &&
    (await exists('[data-testid="student-profile-progress-empty"]')) &&
    profileText.includes('No academic progress yet') &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"]')?.getAttribute('aria-current')`)) === 'page',
  profileText.replace(/\s+/g, ' ').slice(0, 170),
);
await dismissNotice();
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-31-student-profile');
await clickDomWait('[data-testid="student-profile-back"]', 350);
check(
  'Back to students returns to the student list',
  (await exists('[data-testid="students-panel"]')) && (await countOf('.student-card')) === 2,
);

await clickDomWait('[data-testid="student-delete-student-002"]', 300);
const deleteStudentDialogText = String(await textOf('[data-testid="student-delete-modal"]'));
check(
  'Delete opens a confirmation dialog that names the student',
  (await exists('[data-testid="student-delete-modal"]')) &&
    deleteStudentDialogText.includes('Liam Chen') &&
    deleteStudentDialogText.includes('cannot be undone'),
  deleteStudentDialogText.replace(/\s+/g, ' ').slice(0, 150),
);
await clickDomWait('[data-testid="student-delete-cancel"]', 300);
check(
  'Cancel keeps the student and closes the dialog',
  (await exists('[data-testid="student-delete-modal"]')) === false &&
    (await exists('[data-testid="student-card-student-002"]')),
);
await clickDomWait('[data-testid="student-delete-student-002"]', 300);
await clickDomWait('[data-testid="student-delete-confirm"]', 500);
check(
  'Confirming delete removes the student and updates the count',
  (await exists('[data-testid="student-card-student-002"]')) === false &&
    (await countOf('.student-card')) === 1 &&
    (await textOf('[data-testid="student-count"]')) === '1 student' &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Deleted student "Liam Chen".'),
  String(await textOf('[data-testid="global-notice"]')),
);

await dismissNotice();
await clickDomWait('[data-testid="student-view-student-001"]', 400);
check(
  'View profile opens the profile from the student card',
  (await exists('[data-testid="student-profile"]')) &&
    (await textOf('[data-testid="student-profile-name"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="student-profile-number"]')) === 'STU-1010' &&
    (await exists('[data-testid="student-profile-progress-empty"]')),
  String(await textOf('[data-testid="student-profile-name"]')),
);
await clickDomWait('[data-testid="student-profile-back"]', 300);

await clickDomWait('[data-testid="student-add"]', 300);
await setInput('[data-testid="student-fullname-input"]', 'Ava Brooks');
await setInput('[data-testid="student-grade-input"]', 'Grade 6');
await setInput('[data-testid="student-number-input"]', 'STU-2001');
await setInput('[data-testid="student-class-input"]', 'class-002');
await clickDomWait('[data-testid="student-save"]', 500);
check(
  'a new student can use another grade and the freed internal id',
  (await exists('[data-testid="student-card-student-002"]')) &&
    (await textOf('[data-testid="student-name-student-002"]')) === 'Ava Brooks' &&
    (await textOf('[data-testid="student-number-student-002"]')) === 'STU-2001' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'Grade 5 Science' &&
    (await textOf('[data-testid="student-status-student-002"]')) === 'Assigned' &&
    (await textOf('[data-testid="student-count"]')) === '2 students' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Created student "Ava Brooks".'),
  String(await textOf('[data-testid="student-card-student-002"]')).replace(/\s+/g, ' ').slice(0, 160),
);

await setInput('[data-testid="student-filter-grade"]', 'Grade 6');
check(
  'grade filter shows only students in that grade',
  (await countOf('.student-card')) === 1 &&
    (await exists('[data-testid="student-card-student-002"]')) &&
    (await textOf('[data-testid="student-showing"]')) === '1 of 2 students shown',
  String(await textOf('[data-testid="student-showing"]')),
);
await clickDomWait('[data-testid="student-filters-clear"]', 300);

await clickDomWait('[data-testid="tab-classes"]', 350);
check(
  'class counts match the remaining student records',
  (await textOf('[data-testid="class-student-count-class-001"]')) === '1 student' &&
    (await textOf('[data-testid="class-student-count-class-002"]')) === '1 student' &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '2',
  JSON.stringify({ c1: await textOf('[data-testid="class-student-count-class-001"]'), c2: await textOf('[data-testid="class-student-count-class-002"]') }),
);
await clickDomWait('[data-testid="class-delete-class-002"]', 300);
const classDeleteWithStudentsText = String(await textOf('[data-testid="class-delete-modal"]'));
check(
  'class delete warns that assigned students stay and become unassigned',
  (await exists('[data-testid="class-delete-students-note"]')) &&
    classDeleteWithStudentsText.includes('1 student is assigned to this class') &&
    classDeleteWithStudentsText.includes('stay in Students') &&
    classDeleteWithStudentsText.includes('become unassigned'),
  classDeleteWithStudentsText.replace(/\s+/g, ' ').slice(0, 190),
);
await clickDomWait('[data-testid="class-delete-confirm"]', 500);
check(
  'deleting a class unassigns its students and keeps them',
  (await exists('[data-testid="class-card-class-002"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1' &&
    (await exists('[data-testid="class-delete-modal"]')) === false &&
    String(await textOf('[data-testid="global-notice"]')).includes('Deleted class "Grade 5 Science". 1 student was unassigned.'),
  String(await textOf('[data-testid="global-notice"]')),
);
const studentsAfterClassDelete = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-students-v1') ?? '{}'`)));
const avaAfterDelete = (studentsAfterClassDelete.students ?? []).find((student) => student.fullName === 'Ava Brooks');
check(
  'class deletion keeps the student record and clears only its class link',
  Boolean(avaAfterDelete) &&
    avaAfterDelete.id === 'student-002' &&
    avaAfterDelete.classId === null &&
    (studentsAfterClassDelete.students ?? []).length === 2,
  JSON.stringify(avaAfterDelete),
);

await clickDomWait('[data-testid="tab-students"]', 350);
check(
  'the unassigned student shows Not assigned after class deletion',
  (await textOf('[data-testid="student-status-student-002"]')) === 'Not assigned' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'No class yet',
  String(await textOf('[data-testid="student-class-student-002"]')),
);
await dismissNotice();

await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after student reload');
await sleep(700);
check(
  'student changes do not alter the saved question bank or class count',
  (await textOf('[data-testid="stat-total"]')) === '58' &&
    (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '58' &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1' &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '2',
  JSON.stringify({ questions: await textOf('[data-testid="stat-total"]'), students: await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`) }),
);
await clickDomWait('[data-testid="tab-students"]', 350);
check(
  'saved students survive a page reload with their class assignment',
  (await exists('[data-testid="student-card-student-001"]')) &&
    (await textOf('[data-testid="student-class-student-001"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="student-status-student-001"]')) === 'Assigned' &&
    (await exists('[data-testid="student-card-student-002"]')) &&
    (await textOf('[data-testid="student-name-student-002"]')) === 'Ava Brooks' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'No class yet' &&
    (await textOf('[data-testid="student-status-student-002"]')) === 'Not assigned' &&
    (await textOf('[data-testid="student-count"]')) === '2 students',
  String(await textOf('[data-testid="student-card-student-001"]')).replace(/\s+/g, ' ').slice(0, 150),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-32-students-after-reload');

await clickDomWait('[data-testid="tab-classes"]', 350);
check(
  'class counts and status match after reload',
  (await textOf('[data-testid="class-student-count-class-001"]')) === '1 student' &&
    (await textOf('[data-testid="class-status-class-001"]')) === 'Active' &&
    (await exists('[data-testid="class-card-class-002"]')) === false,
  String(await textOf('[data-testid="class-student-count-class-001"]')),
);
await clickDomWait('[data-testid="class-view-class-001"]', 350);
check(
  'class details still show the correct assigned student after reload',
  (await textOf('[data-testid="class-details-students"]')) === '1 student' &&
    (await exists('[data-testid="class-student-student-001"]')) &&
    (await exists('[data-testid="class-student-student-002"]')) === false &&
    String(await textOf('[data-testid="class-details"]')).includes('Maya Patel') &&
    (await exists('[data-testid="class-student-empty"]')) === false,
  String(await textOf('[data-testid="class-details-students"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-33-class-details-after-student-reload');

// ================= 12. TEST & QUIZ CREATION =================
const bankRawBeforeTests = await evaluate(`localStorage.getItem('study-island-teacher-questions-v1')`);
const classesRawBeforeTests = await evaluate(`localStorage.getItem('study-island-teacher-classes-v1')`);
const studentsRawBeforeTests = await evaluate(`localStorage.getItem('study-island-teacher-students-v1')`);
const selectedQuestionIds = () => evaluate(`Array.from(document.querySelectorAll('.selected-question-item')).map((item) => item.dataset.questionId)`);
const selectedCountText = () => textOf('[data-testid="selected-question-count"]');

await clickDomWait('[data-testid="tab-tests"]', 350);
check(
  'Tests tab opens with an honest empty state and zero counts',
  (await exists('[data-testid="tests-panel"]')) &&
    (await countOf('.tab')) === 9 &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"]')?.getAttribute('aria-current')`)) === 'page' &&
    String(await textOf('[data-testid="tab-tests"]')).includes('Tests') &&
    (await exists('[data-testid="tests-empty"]')) &&
    String(await textOf('[data-testid="tests-empty"]')).includes('No tests yet') &&
    (await textOf('[data-testid="test-total-count"]')) === '0 tests' &&
    (await textOf('[data-testid="test-draft-count"]')) === '0 drafts' &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`)) === '0' &&
    (await exists('[data-testid="test-empty-add"]')),
  String(await textOf('[data-testid="tests-empty"]')).replace(/\s+/g, ' ').slice(0, 120),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-44-tests-empty');

await clickDomWait('[data-testid="test-add"]', 350);
check(
  'Create test opens the editor with the full Question Bank available',
  (await exists('[data-testid="test-modal"]')) &&
    (await textOf('[data-testid="test-editor-title"]')) === 'Create test' &&
    (await textOf('[data-testid="question-selector-count"]')) === '58 of 58 questions shown' &&
    (await selectedCountText()) === '0 questions selected' &&
    (await exists('[data-testid="selected-empty"]')) &&
    (await textOf('[data-testid="test-save"]')) === 'Save draft',
  JSON.stringify({ title: await textOf('[data-testid="test-editor-title"]'), available: await textOf('[data-testid="question-selector-count"]') }),
);
await clickDomWait('[data-testid="test-save"]', 350);
const emptyTestErrors = String(await textOf('[data-testid="test-errors"]'));
check(
  'saving an empty test is blocked with readable required messages',
  emptyTestErrors.includes('Test title is required.') &&
    emptyTestErrors.includes('Subject is required.') &&
    emptyTestErrors.includes('Grade is required.') &&
    emptyTestErrors.includes('Select at least one question.') &&
    (await exists('[data-testid="test-modal"]')),
  emptyTestErrors.replace(/\s+/g, ' ').slice(0, 170),
);
await shot('teacher-45-test-editor-validation');

await setInput('[data-testid="test-title-input"]', '  Grade 5   Fractions Quiz  ');
check('editing a test field clears the old validation message', (await exists('[data-testid="test-errors"]')) === false);
await setInput('[data-testid="test-subject-input"]', 'math');
await setInput('[data-testid="test-grade-input"]', 'Grade 5');
await setInput('[data-testid="test-description-input"]', '  Covers fractions and decimals.  ');
await setInput('[data-testid="test-instructions-input"]', '  Read each question and choose one answer.  ');
await setInput('[data-testid="test-class-input"]', 'class-001');
await setInput('[data-testid="test-time-limit-input"]', '20');

// ================= 13. QUESTION SELECTION, REMOVAL AND ORDERING =================
await setInput('[data-testid="question-selector-search"]', '7 × 8');
check(
  'question picker search finds one Question Bank question',
  (await textOf('[data-testid="question-selector-count"]')) === '1 of 58 questions shown' &&
    (await exists('[data-testid="question-option-math-01"]')),
  String(await textOf('[data-testid="question-selector-count"]')),
);
await clickDomWait('[data-testid="question-add-math-01"]', 300);
check(
  'adding a question updates the selected count and disables its Add button',
  (await selectedCountText()) === '1 question selected' &&
    (await exists('[data-testid="selected-question-math-01"]')) &&
    (await evaluate(`document.querySelector('[data-testid="question-add-math-01"]')?.disabled === true`)) &&
    String(await textOf('[data-testid="question-add-math-01"]')).includes('Added'),
  String(await textOf('[data-testid="question-add-math-01"]')).replace(/\s+/g, ' ').trim(),
);
await clickDomWait('[data-testid="question-selector-clear"]', 300);
check(
  'question picker clear filters shows all 58 questions again',
  (await textOf('[data-testid="question-selector-count"]')) === '58 of 58 questions shown' &&
    (await countOf('.question-option')) === 58,
  String(await textOf('[data-testid="question-selector-count"]')),
);
await setInput('[data-testid="question-selector-subject"]', 'science');
check(
  'question picker subject filter shows the 11 science questions',
  (await textOf('[data-testid="question-selector-count"]')) === '11 of 58 questions shown' &&
    (await exists('[data-testid="question-option-science-01"]')),
  String(await textOf('[data-testid="question-selector-count"]')),
);
await setInput('[data-testid="question-selector-type"]', 'true-false');
check(
  'question picker type filter is honest when no question has that type',
  (await textOf('[data-testid="question-selector-count"]')) === '0 of 58 questions shown' &&
    (await exists('[data-testid="question-selector-empty"]')) &&
    String(await textOf('[data-testid="question-selector-empty"]')).includes('No questions match these filters'),
  String(await textOf('[data-testid="question-selector-empty"]')).replace(/\s+/g, ' ').slice(0, 110),
);
await clickDomWait('[data-testid="question-selector-clear"]', 300);
await clickDomWait('[data-testid="question-add-math-02"]', 300);
await setInput('[data-testid="question-selector-search"]', 'What is 12 × 12?');
check(
  'question picker search finds the added bank question math-13',
  (await textOf('[data-testid="question-selector-count"]')) === '1 of 58 questions shown' &&
    (await exists('[data-testid="question-option-math-13"]')),
  String(await textOf('[data-testid="question-selector-count"]')),
);
await clickDomWait('[data-testid="question-add-math-13"]', 300);
check(
  'three selected questions are listed in the order they were added',
  (await selectedCountText()) === '3 questions selected' &&
    JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-01', 'math-02', 'math-13']),
  JSON.stringify(await selectedQuestionIds()),
);
await evaluate(`document.querySelector('[data-testid="question-add-math-13"]')?.click()`);
await sleep(200);
check(
  'a selected question cannot be added twice',
  (await selectedCountText()) === '3 questions selected' &&
    (await countOf('.selected-question-item')) === 3 &&
    JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-01', 'math-02', 'math-13']) &&
    (await evaluate(`document.querySelector('[data-testid="question-add-math-13"]')?.disabled === true`)),
  String(await selectedCountText()),
);
await clickDomWait('[data-testid="question-remove-math-13"]', 300);
check(
  'removing a selected question updates the count and makes it available again',
  (await selectedCountText()) === '2 questions selected' &&
    (await exists('[data-testid="selected-question-math-13"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="question-add-math-13"]')?.disabled === false`)),
  String(await selectedCountText()),
);
await clickDomWait('[data-testid="question-add-math-13"]', 300);
await clickDomWait('[data-testid="question-move-down-math-01"]', 300);
check(
  'moving a selected question down changes the order',
  JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-02', 'math-01', 'math-13']) &&
    (await evaluate(`document.querySelector('[data-testid="question-move-up-math-02"]')?.disabled === true`)),
  JSON.stringify(await selectedQuestionIds()),
);
await clickDomWait('[data-testid="question-move-up-math-13"]', 300);
check(
  'moving a selected question up changes the order and keeps the last Down button disabled',
  JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-02', 'math-13', 'math-01']) &&
    (await evaluate(`document.querySelector('[data-testid="question-move-down-math-01"]')?.disabled === true`)),
  JSON.stringify(await selectedQuestionIds()),
);

await setInput('[data-testid="test-grade-input"]', 'Grade 6');
check(
  'changing the test grade shows an inline class mismatch hint',
  String(await textOf('[data-testid="test-class-hint"]')).includes('selected class is for Grade 5') &&
    (await evaluate(`document.querySelector('[data-testid="test-class-hint"]')?.classList.contains('warn') === true`)),
  String(await textOf('[data-testid="test-class-hint"]')),
);
await clickDomWait('[data-testid="test-save"]', 350);
const mismatchErrors = String(await textOf('[data-testid="test-errors"]'));
check(
  'saving with a class from another grade is blocked with a clear message',
  mismatchErrors.includes('The selected class is for Grade 5.') &&
    mismatchErrors.includes('Grade 6 class') &&
    (await exists('[data-testid="test-modal"]')),
  mismatchErrors.replace(/\s+/g, ' ').slice(0, 150),
);
await setInput('[data-testid="test-grade-input"]', 'Grade 5');
check(
  'fixing the grade clears the error and keeps the selected Grade 5 class',
  (await exists('[data-testid="test-errors"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="test-class-input"]')?.value`)) === 'class-001' &&
    (await evaluate(`document.querySelector('[data-testid="test-class-hint"]')?.classList.contains('warn') === false`)),
  String(await textOf('[data-testid="test-class-hint"]')),
);

await evaluate(`document.querySelector('[data-testid="test-modal"] .modal-body')?.scrollTo({ top: 0 })`);
await sleep(200);
await shot('teacher-46-test-editor-fields');
await evaluate(`document.querySelector('.test-builder-grid')?.scrollIntoView({ block: 'center' })`);
await sleep(250);
await shot('teacher-47-test-editor-questions');

// ================= 14. TEST PREVIEW BEFORE SAVING =================
await clickDomWait('[data-testid="test-preview-open"]', 400);
check(
  'Preview opens a separate read-only test preview with the draft fields',
  (await exists('[data-testid="test-preview-modal"]')) &&
    (await textOf('[data-testid="test-preview-title"]')) === 'Grade 5 Fractions Quiz' &&
    (await textOf('[data-testid="test-preview-subject"]')) === 'Math' &&
    (await textOf('[data-testid="test-preview-grade"]')) === 'Grade 5' &&
    (await textOf('[data-testid="test-preview-status"]')) === 'Draft' &&
    String(await textOf('[data-testid="test-preview-description"]')).trim() === 'Covers fractions and decimals.' &&
    String(await textOf('[data-testid="test-preview-instructions"]')).trim() === 'Read each question and choose one answer.' &&
    (await textOf('[data-testid="test-preview-class"]')) === 'Grade 5 Mathematics (Grade 5)' &&
    (await textOf('[data-testid="test-preview-time"]')) === '20 minutes' &&
    (await textOf('[data-testid="test-preview-question-count"]')) === '3 questions' &&
    (await exists('[data-testid="test-preview-missing"]')) === false,
  JSON.stringify({ title: await textOf('[data-testid="test-preview-title"]'), time: await textOf('[data-testid="test-preview-time"]') }),
);
const draftPreviewQuestions = JSON.parse(String(await evaluate(`JSON.stringify(Array.from(document.querySelectorAll('.test-preview-question')).map((item) => ({ id: item.dataset.questionId, text: item.querySelector('.test-preview-question-text')?.textContent ?? '', type: item.querySelector('[data-testid^="test-preview-type-"]')?.textContent ?? '', correct: Array.from(item.querySelectorAll('.test-preview-choice.correct')).map((choice) => choice.textContent ?? '').join(' ') })))`)));
check(
  'Preview shows questions in the selected order with types, answer options and correct answers',
  draftPreviewQuestions.length === 3 &&
    draftPreviewQuestions[0].id === 'math-02' && draftPreviewQuestions[0].text.includes('25% of 80') && draftPreviewQuestions[0].type === 'Multiple choice' && draftPreviewQuestions[0].correct.includes('20') &&
    draftPreviewQuestions[1].id === 'math-13' && draftPreviewQuestions[1].text.includes('12 × 12') && draftPreviewQuestions[1].correct.includes('144') &&
    draftPreviewQuestions[2].id === 'math-01' && draftPreviewQuestions[2].text.includes('7 × 8') && draftPreviewQuestions[2].correct.includes('56'),
  JSON.stringify(draftPreviewQuestions.map((item) => ({ id: item.id, type: item.type }))),
);
const previewControls = JSON.parse(String(await evaluate(`JSON.stringify({ fields: document.querySelectorAll('[data-testid="test-preview-modal"] input, [data-testid="test-preview-modal"] select, [data-testid="test-preview-modal"] textarea').length, choiceButtons: document.querySelectorAll('[data-testid="test-preview-modal"] button.preview-choice').length, answerChoices: document.querySelectorAll('[data-testid="test-preview-modal"] li.test-preview-choice').length, buttons: Array.from(document.querySelectorAll('[data-testid="test-preview-modal"] button')).map((button) => button.dataset.testid) })`)));
check(
  'test preview is read-only and has no student answer controls',
  previewControls.fields === 0 &&
    previewControls.choiceButtons === 0 &&
    previewControls.answerChoices >= 12 &&
    previewControls.buttons.length === 2 &&
    previewControls.buttons.includes('test-preview-close') &&
    previewControls.buttons.includes('test-preview-back'),
  JSON.stringify(previewControls),
);
await evaluate(`document.querySelector('[data-testid="test-preview-modal"] .modal-body')?.scrollTo({ top: 0 })`);
await sleep(200);
await shot('teacher-48-test-preview-draft');
await clickDomWait('[data-testid="test-preview-back"]', 350);
const editorValuesAfterPreview = JSON.parse(String(await evaluate(`JSON.stringify({ previewOpen: document.querySelector('[data-testid="test-preview-modal"]') !== null, title: document.querySelector('[data-testid="test-title-input"]')?.value, grade: document.querySelector('[data-testid="test-grade-input"]')?.value, description: document.querySelector('[data-testid="test-description-input"]')?.value, limit: document.querySelector('[data-testid="test-time-limit-input"]')?.value })`)));
check(
  'closing the preview returns to the editor with the form state and question order preserved',
  editorValuesAfterPreview.previewOpen === false &&
    (await exists('[data-testid="test-modal"]')) &&
    editorValuesAfterPreview.title === '  Grade 5   Fractions Quiz  ' &&
    editorValuesAfterPreview.grade === 'Grade 5' &&
    editorValuesAfterPreview.description === '  Covers fractions and decimals.  ' &&
    editorValuesAfterPreview.limit === '20' &&
    (await selectedCountText()) === '3 questions selected' &&
    JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-02', 'math-13', 'math-01']),
  JSON.stringify(editorValuesAfterPreview),
);

// ================= 15. SAVE DRAFT AND CHECK CARD / STORAGE =================
await clickDomWait('[data-testid="test-save"]', 500);
const firstCardText = String(await textOf('[data-testid="test-card-test-001"]'));
check(
  'Save draft creates a real draft test card with all expected fields',
  (await exists('[data-testid="test-modal"]')) === false &&
    firstCardText.includes('Grade 5 Fractions Quiz') &&
    (await textOf('[data-testid="test-title-test-001"]')) === 'Grade 5 Fractions Quiz' &&
    (await textOf('[data-testid="test-subject-test-001"]')) === 'Math' &&
    (await textOf('[data-testid="test-grade-test-001"]')) === 'Grade 5' &&
    (await textOf('[data-testid="test-questions-test-001"]')) === '3 questions' &&
    (await textOf('[data-testid="test-class-test-001"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Draft' &&
    String(await textOf('[data-testid="test-updated-test-001"]')).trim().length > 0 &&
    String(await textOf('[data-testid="test-updated-test-001"]')) !== 'Unknown date' &&
    (await textOf('[data-testid="test-total-count"]')) === '1 test' &&
    (await textOf('[data-testid="test-draft-count"]')) === '1 draft' &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`)) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Created test draft "Grade 5 Fractions Quiz".'),
  firstCardText.replace(/\s+/g, ' ').slice(0, 190),
);
const storedTestsAfterFirst = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-tests-v1') ?? '{}'`)));
const firstStored = (storedTestsAfterFirst.tests ?? [])[0];
check(
  'the first test is saved in its own versioned storage envelope with question ids only',
  storedTestsAfterFirst.schema === 'study-island-tests' &&
    storedTestsAfterFirst.version === 1 &&
    (storedTestsAfterFirst.tests ?? []).length === 1 &&
    firstStored?.id === 'test-001' &&
    firstStored?.title === 'Grade 5 Fractions Quiz' &&
    firstStored?.subject === 'math' &&
    firstStored?.grade === 'Grade 5' &&
    firstStored?.description === 'Covers fractions and decimals.' &&
    firstStored?.instructions === 'Read each question and choose one answer.' &&
    firstStored?.classId === 'class-001' &&
    firstStored?.timeLimitMinutes === 20 &&
    JSON.stringify(firstStored?.questionIds) === JSON.stringify(['math-02', 'math-13', 'math-01']) &&
    firstStored?.status === 'draft' &&
    firstStored?.createdAt === firstStored?.updatedAt &&
    !Number.isNaN(Date.parse(firstStored?.createdAt)) &&
    firstStored?.questions === undefined,
  JSON.stringify({ title: firstStored?.title, questionIds: firstStored?.questionIds, limit: firstStored?.timeLimitMinutes }),
);
check(
  'saving a test does not change question bank, class or student storage',
  (await evaluate(`localStorage.getItem('study-island-teacher-questions-v1')`)) === bankRawBeforeTests &&
    (await evaluate(`localStorage.getItem('study-island-teacher-classes-v1')`)) === classesRawBeforeTests &&
    (await evaluate(`localStorage.getItem('study-island-teacher-students-v1')`)) === studentsRawBeforeTests,
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-49-tests-dashboard-first-test');
await dismissNotice();

// Second, smaller test for search and filters.
await clickDomWait('[data-testid="test-add"]', 350);
await setInput('[data-testid="test-title-input"]', '  Grade 6   Math Warmup  ');
await setInput('[data-testid="test-subject-input"]', 'math');
await setInput('[data-testid="test-grade-input"]', 'Grade 6');
await setInput('[data-testid="question-selector-search"]', 'What is 25% of 80?');
check(
  'question picker search finds a question by its text',
  (await textOf('[data-testid="question-selector-count"]')) === '1 of 58 questions shown' &&
    (await exists('[data-testid="question-option-math-02"]')),
  String(await textOf('[data-testid="question-selector-count"]')),
);
await clickDomWait('[data-testid="question-add-math-02"]', 300);
await clickDomWait('[data-testid="test-save"]', 500);
check(
  'a second test without optional fields or class is saved as test-002',
  (await exists('[data-testid="test-card-test-002"]')) &&
    (await textOf('[data-testid="test-title-test-002"]')) === 'Grade 6 Math Warmup' &&
    (await textOf('[data-testid="test-grade-test-002"]')) === 'Grade 6' &&
    (await textOf('[data-testid="test-questions-test-002"]')) === '1 question' &&
    (await textOf('[data-testid="test-class-test-002"]')) === 'No class assigned' &&
    (await textOf('[data-testid="test-status-test-002"]')) === 'Draft' &&
    (await textOf('[data-testid="test-total-count"]')) === '2 tests' &&
    (await textOf('[data-testid="test-draft-count"]')) === '2 drafts' &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`)) === '2' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Created test draft "Grade 6 Math Warmup".'),
  String(await textOf('[data-testid="test-card-test-002"]')).replace(/\s+/g, ' ').slice(0, 190),
);
const storedTestsAfterSecond = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-tests-v1') ?? '{}'`)));
const secondStored = (storedTestsAfterSecond.tests ?? []).find((item) => item.id === 'test-002');
check(
  'the second test stores null optional values without extra copies of question content',
  Boolean(secondStored) &&
    secondStored.title === 'Grade 6 Math Warmup' &&
    secondStored.classId === null &&
    secondStored.timeLimitMinutes === null &&
    JSON.stringify(secondStored.questionIds) === JSON.stringify(['math-02']) &&
    !('description' in secondStored) &&
    !('instructions' in secondStored) &&
    secondStored.questions === undefined,
  JSON.stringify(secondStored),
);
await dismissNotice();
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-50-tests-dashboard');

// ================= 16. SEARCH AND FILTERS =================
await setInput('[data-testid="test-search"]', 'fractions');
check(
  'test search finds a test by title',
  (await textOf('[data-testid="test-showing"]')) === '1 of 2 tests shown' &&
    (await exists('[data-testid="test-card-test-001"]')) &&
    (await exists('[data-testid="test-card-test-002"]')) === false,
  String(await textOf('[data-testid="test-showing"]')),
);
await clickDomWait('[data-testid="test-filters-clear"]', 300);
check(
  'clearing test filters shows both tests again',
  (await countOf('.test-card')) === 2 && (await exists('[data-testid="test-showing"]')) === false,
);
await setInput('[data-testid="test-filter-subject"]', 'science');
check(
  'test subject filter with no match shows an honest empty state',
  (await textOf('[data-testid="test-showing"]')) === '0 of 2 tests shown' &&
    (await exists('[data-testid="test-filter-empty"]')),
  String(await textOf('[data-testid="test-showing"]')),
);
await clickDomWait('[data-testid="test-filters-clear"]', 300);
await setInput('[data-testid="test-filter-grade"]', 'Grade 6');
check(
  'test grade filter shows only tests for that grade',
  (await textOf('[data-testid="test-showing"]')) === '1 of 2 tests shown' &&
    (await exists('[data-testid="test-card-test-002"]')) &&
    (await exists('[data-testid="test-card-test-001"]')) === false,
  String(await textOf('[data-testid="test-showing"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-51-tests-filtered');
await clickDomWait('[data-testid="test-filters-clear"]', 300);

// ================= 17. PREVIEW SAVED TEST =================
await clickDomWait('[data-testid="test-preview-test-001"]', 400);
check(
  'Preview on a saved test card shows the saved test fields',
  (await exists('[data-testid="test-preview-modal"]')) &&
    (await textOf('[data-testid="test-preview-title"]')) === 'Grade 5 Fractions Quiz' &&
    (await textOf('[data-testid="test-preview-time"]')) === '20 minutes' &&
    (await textOf('[data-testid="test-preview-question-count"]')) === '3 questions' &&
    JSON.stringify(await evaluate(`Array.from(document.querySelectorAll('.test-preview-question')).map((item) => item.dataset.questionId)`)) === JSON.stringify(['math-02', 'math-13', 'math-01']),
  String(await textOf('[data-testid="test-preview-title"]')),
);
await clickDomWait('[data-testid="test-preview-close"]', 300);
check('closing saved test preview returns to the tests dashboard', (await exists('[data-testid="test-preview-modal"]')) === false && (await exists('[data-testid="test-card-test-001"]')));

// ================= 18. EDIT TEST =================
await clickDomWait('[data-testid="test-edit-test-001"]', 400);
const editTestValues = JSON.parse(String(await evaluate(`JSON.stringify({ title: document.querySelector('[data-testid="test-editor-title"]')?.textContent, name: document.querySelector('[data-testid="test-title-input"]')?.value, subject: document.querySelector('[data-testid="test-subject-input"]')?.value, grade: document.querySelector('[data-testid="test-grade-input"]')?.value, description: document.querySelector('[data-testid="test-description-input"]')?.value, instructions: document.querySelector('[data-testid="test-instructions-input"]')?.value, classId: document.querySelector('[data-testid="test-class-input"]')?.value, limit: document.querySelector('[data-testid="test-time-limit-input"]')?.value })`)));
check(
  'Edit opens the test editor with the saved values, questions and order',
  editTestValues.title === 'Edit test' &&
    editTestValues.name === 'Grade 5 Fractions Quiz' &&
    editTestValues.subject === 'math' &&
    editTestValues.grade === 'Grade 5' &&
    editTestValues.description === 'Covers fractions and decimals.' &&
    editTestValues.instructions === 'Read each question and choose one answer.' &&
    editTestValues.classId === 'class-001' &&
    editTestValues.limit === '20' &&
    (await selectedCountText()) === '3 questions selected' &&
    JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-02', 'math-13', 'math-01']) &&
    (await textOf('[data-testid="question-selector-count"]')) === '58 of 58 questions shown',
  JSON.stringify(editTestValues),
);
await setInput('[data-testid="test-title-input"]', '  Grade 5   Fractions Review ');
await setInput('[data-testid="test-description-input"]', '  Updated fractions review.  ');
await setInput('[data-testid="test-instructions-input"]', '  Show your work on each question.  ');
await setInput('[data-testid="test-time-limit-input"]', '45');
await clickDomWait('[data-testid="question-move-down-math-02"]', 300);
check(
  'editing can reorder selected questions',
  JSON.stringify(await selectedQuestionIds()) === JSON.stringify(['math-13', 'math-02', 'math-01']),
  JSON.stringify(await selectedQuestionIds()),
);
await evaluate(`document.querySelector('[data-testid="test-modal"] .modal-body')?.scrollTo({ top: 0 })`);
await sleep(200);
await shot('teacher-52-test-editor-edit');
await clickDomWait('[data-testid="test-save"]', 500);
check(
  'Save changes updates the card and reports the saved title',
  (await exists('[data-testid="test-modal"]')) === false &&
    (await textOf('[data-testid="test-title-test-001"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="test-questions-test-001"]')) === '3 questions' &&
    (await textOf('[data-testid="test-class-test-001"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Draft' &&
    (await textOf('[data-testid="test-total-count"]')) === '2 tests' &&
    (await textOf('[data-testid="test-draft-count"]')) === '2 drafts' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Updated test "Grade 5 Fractions Review".'),
  String(await textOf('[data-testid="global-notice"]')),
);
const storedTestsAfterEdit = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-tests-v1') ?? '{}'`)));
const editedStored = (storedTestsAfterEdit.tests ?? []).find((item) => item.id === 'test-001');
const untouchedSecond = (storedTestsAfterEdit.tests ?? []).find((item) => item.id === 'test-002');
check(
  'editing keeps the test id, creation date and status while saving new values and order',
  Boolean(editedStored && untouchedSecond) &&
    editedStored.id === firstStored.id &&
    editedStored.createdAt === firstStored.createdAt &&
    editedStored.updatedAt !== firstStored.updatedAt &&
    !Number.isNaN(Date.parse(editedStored.updatedAt)) &&
    editedStored.status === 'draft' &&
    editedStored.title === 'Grade 5 Fractions Review' &&
    editedStored.description === 'Updated fractions review.' &&
    editedStored.instructions === 'Show your work on each question.' &&
    editedStored.timeLimitMinutes === 45 &&
    JSON.stringify(editedStored.questionIds) === JSON.stringify(['math-13', 'math-02', 'math-01']) &&
    editedStored.classId === 'class-001' &&
    JSON.stringify(untouchedSecond) === JSON.stringify(secondStored),
  JSON.stringify({ id: editedStored?.id, createdAt: editedStored?.createdAt, updatedAt: editedStored?.updatedAt, questionIds: editedStored?.questionIds }),
);
check(
  'editing and saving tests still does not change question bank, class or student storage',
  (await evaluate(`localStorage.getItem('study-island-teacher-questions-v1')`)) === bankRawBeforeTests &&
    (await evaluate(`localStorage.getItem('study-island-teacher-classes-v1')`)) === classesRawBeforeTests &&
    (await evaluate(`localStorage.getItem('study-island-teacher-students-v1')`)) === studentsRawBeforeTests,
);
await dismissNotice();

await clickDomWait('[data-testid="test-preview-test-001"]', 400);
check(
  'preview after edit shows the new title, time limit and question order',
  (await textOf('[data-testid="test-preview-title"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="test-preview-time"]')) === '45 minutes' &&
    String(await textOf('[data-testid="test-preview-description"]')).trim() === 'Updated fractions review.' &&
    String(await textOf('[data-testid="test-preview-instructions"]')).trim() === 'Show your work on each question.' &&
    JSON.stringify(await evaluate(`Array.from(document.querySelectorAll('.test-preview-question')).map((item) => item.dataset.questionId)`)) === JSON.stringify(['math-13', 'math-02', 'math-01']),
  JSON.stringify({ title: await textOf('[data-testid="test-preview-title"]'), time: await textOf('[data-testid="test-preview-time"]') }),
);
await evaluate(`document.querySelector('[data-testid="test-preview-modal"] .modal-body')?.scrollTo({ top: 0 })`);
await sleep(200);
await shot('teacher-53-test-preview-saved');
await clickDomWait('[data-testid="test-preview-back"]', 300);

// ================= 19. DELETE TEST WITH CONFIRMATION =================
await clickDomWait('[data-testid="test-delete-test-002"]', 300);
const deleteTestDialogText = String(await textOf('[data-testid="test-delete-modal"]'));
check(
  'Delete opens a confirmation dialog that names the test and explains the Question Bank stays',
  (await exists('[data-testid="test-delete-modal"]')) &&
    deleteTestDialogText.includes('Grade 6 Math Warmup') &&
    deleteTestDialogText.includes('cannot be undone') &&
    deleteTestDialogText.includes('Question Bank are not changed'),
  deleteTestDialogText.replace(/\s+/g, ' ').slice(0, 180),
);
await shot('teacher-54-test-delete-confirm');
await clickDomWait('[data-testid="test-delete-cancel"]', 300);
check(
  'Cancel keeps the test and closes the delete dialog',
  (await exists('[data-testid="test-delete-modal"]')) === false && (await exists('[data-testid="test-card-test-002"]')),
);
await clickDomWait('[data-testid="test-delete-test-002"]', 300);
await clickDomWait('[data-testid="test-delete-confirm"]', 450);
check(
  'Confirming delete removes only that test and updates counts',
  (await exists('[data-testid="test-delete-modal"]')) === false &&
    (await exists('[data-testid="test-card-test-002"]')) === false &&
    (await exists('[data-testid="test-card-test-001"]')) &&
    (await textOf('[data-testid="test-total-count"]')) === '1 test' &&
    (await textOf('[data-testid="test-draft-count"]')) === '1 draft' &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`)) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Deleted test "Grade 6 Math Warmup".'),
  String(await textOf('[data-testid="global-notice"]')),
);
const storedTestsAfterDelete = JSON.parse(String(await evaluate(`localStorage.getItem('study-island-teacher-tests-v1') ?? '{}'`)));
check(
  'deleting a test keeps the remaining test and the Question Bank data unchanged',
  (storedTestsAfterDelete.tests ?? []).length === 1 &&
    storedTestsAfterDelete.tests[0]?.id === 'test-001' &&
    JSON.stringify(storedTestsAfterDelete.tests[0]?.questionIds) === JSON.stringify(['math-13', 'math-02', 'math-01']) &&
    (await evaluate(`localStorage.getItem('study-island-teacher-questions-v1')`)) === bankRawBeforeTests,
  JSON.stringify({ ids: (storedTestsAfterDelete.tests ?? []).map((item) => item.id) }),
);
await dismissNotice();
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-55-tests-after-delete');

// ================= 20. RELOAD PERSISTENCE =================
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after tests reload');
await sleep(700);
check(
  'after reload the bank, class and student data are unchanged and tab counts are intact',
  (await textOf('[data-testid="stat-total"]')) === '58' &&
    (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '58' &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1' &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '2' &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`)) === '1' &&
    (await evaluate(`localStorage.getItem('study-island-teacher-questions-v1')`)) === bankRawBeforeTests &&
    (await evaluate(`localStorage.getItem('study-island-teacher-classes-v1')`)) === classesRawBeforeTests &&
    (await evaluate(`localStorage.getItem('study-island-teacher-students-v1')`)) === studentsRawBeforeTests,
  JSON.stringify({ questions: await textOf('[data-testid="stat-total"]'), tests: await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`) }),
);
await clickDomWait('[data-testid="tab-tests"]', 350);
check(
  'the saved draft test survives reload with its card fields and counts',
  (await exists('[data-testid="test-card-test-001"]')) &&
    (await textOf('[data-testid="test-title-test-001"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="test-subject-test-001"]')) === 'Math' &&
    (await textOf('[data-testid="test-grade-test-001"]')) === 'Grade 5' &&
    (await textOf('[data-testid="test-questions-test-001"]')) === '3 questions' &&
    (await textOf('[data-testid="test-class-test-001"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Draft' &&
    (await exists('[data-testid="test-card-test-002"]')) === false &&
    (await textOf('[data-testid="test-total-count"]')) === '1 test' &&
    (await textOf('[data-testid="test-draft-count"]')) === '1 draft',
  String(await textOf('[data-testid="test-card-test-001"]')).replace(/\s+/g, ' ').slice(0, 180),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-56-tests-after-reload');
await clickDomWait('[data-testid="test-preview-test-001"]', 400);
check(
  'saved test details and question order survive reload in the preview',
  (await textOf('[data-testid="test-preview-title"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="test-preview-time"]')) === '45 minutes' &&
    (await textOf('[data-testid="test-preview-class"]')) === 'Grade 5 Mathematics (Grade 5)' &&
    String(await textOf('[data-testid="test-preview-description"]')).trim() === 'Updated fractions review.' &&
    String(await textOf('[data-testid="test-preview-instructions"]')).trim() === 'Show your work on each question.' &&
    JSON.stringify(await evaluate(`Array.from(document.querySelectorAll('.test-preview-question')).map((item) => item.dataset.questionId)`)) === JSON.stringify(['math-13', 'math-02', 'math-01']),
  String(await textOf('[data-testid="test-preview-title"]')),
);
await clickDomWait('[data-testid="test-preview-close"]', 300);

await clickDomWait('[data-testid="tab-classes"]', 350);
check(
  'existing Class Management data still works after the tests flow',
  (await exists('[data-testid="class-card-class-001"]')) &&
    (await textOf('[data-testid="class-card-class-001"]'))?.includes('Grade 5 Mathematics') &&
    (await textOf('[data-testid="class-student-count-class-001"]')) === '1 student',
  String(await textOf('[data-testid="class-student-count-class-001"]')),
);
await clickDomWait('[data-testid="tab-students"]', 350);
check(
  'existing Student Management data still shows both students and class assignment',
  (await exists('[data-testid="student-card-student-001"]')) &&
    (await textOf('[data-testid="student-name-student-001"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="student-class-student-001"]')) === 'Grade 5 Mathematics' &&
    (await exists('[data-testid="student-card-student-002"]')) &&
    (await textOf('[data-testid="student-name-student-002"]')) === 'Ava Brooks' &&
    (await textOf('[data-testid="student-class-student-002"]')) === 'No class yet',
  String(await textOf('[data-testid="student-card-student-001"]')).replace(/\s+/g, ' ').slice(0, 130),
);
await clickDomWait('[data-testid="tab-bank"]', 350);
check(
  'existing Question Bank data still shows all 58 questions including math-13',
  (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown' &&
    (await exists('[data-testid="question-row-math-13"]')) &&
    String(await textOf('[data-testid="question-row-math-13"]')).includes('What is 12 × 12?'),
  String(await textOf('[data-testid="bank-count"]')),
);

// ================= 21. PHASE 3.4 QUESTION BANK ENHANCEMENTS =================
check(
  'question bank shows the total count and the new type filter',
  (await textOf('[data-testid="bank-total"]')) === '58 questions total' &&
    (await exists('[data-testid="filter-type"]')),
  JSON.stringify({ total: await textOf('[data-testid="bank-total"]'), typeFilter: await exists('[data-testid="filter-type"]') }),
);
check(
  'question cards show topic, type, difficulty and answer option count',
  (await textOf('[data-testid="question-topic-math-01"]')) === 'Math' &&
    (await textOf('[data-testid="question-type-math-01"]')) === 'Multiple choice' &&
    /^(Easy|Medium|Hard)$/.test(String(await textOf('[data-testid="question-difficulty-math-01"]'))) &&
    (await textOf('[data-testid="question-options-math-01"]')) === '4 answer options',
  JSON.stringify({ topic: await textOf('[data-testid="question-topic-math-01"]'), type: await textOf('[data-testid="question-type-math-01"]'), difficulty: await textOf('[data-testid="question-difficulty-math-01"]'), options: await textOf('[data-testid="question-options-math-01"]') }),
);

await setInput('[data-testid="filter-type"]', 'true-false');
check(
  'question type filter shows the no-results state when the bank has no true / false questions',
  (await textOf('[data-testid="bank-count"]')) === '0 of 58 questions shown' &&
    (await exists('[data-testid="bank-no-results"]')) &&
    (await exists('[data-testid="bank-empty"]')),
  String(await textOf('[data-testid="bank-count"]')),
);
await shot('teacher-72-bank-type-filter-empty');
await clickDomWait('[data-testid="filters-clear"]', 300);
check('clear filters restores all 58 questions', (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown');

await setInput('[data-testid="bank-search"]', '164');
check(
  'search finds a question by one of its answer options',
  (await textOf('[data-testid="bank-count"]')) === '1 of 58 questions shown' &&
    (await exists('[data-testid="question-row-math-13"]')),
  String(await textOf('[data-testid="bank-count"]')),
);
await setInput('[data-testid="filter-topic"]', 'math');
check(
  'answer search works together with the topic filter',
  (await textOf('[data-testid="bank-count"]')) === '1 of 58 questions shown' &&
    (await exists('[data-testid="question-row-math-13"]')),
  String(await textOf('[data-testid="bank-count"]')),
);
await clickDomWait('[data-testid="filters-clear"]', 300);

// Editor: invalid edit is blocked, Cancel keeps data, and create mode starts clean after edit mode.
await clickDomWait('[data-testid="q-edit-math-01"]', 400);
check(
  'Edit opens the editor with the existing id and says the id stays the same',
  (await textOf('[data-testid="editor-title"]')) === 'Edit math-01' &&
    String(await textOf('.editor-card .modal-sub')).includes('The id stays the same when you save.'),
  String(await textOf('.editor-card .modal-sub')),
);
await setInput('[data-testid="editor-text"]', '');
await clickDomWait('[data-testid="editor-save"]', 350);
check(
  'invalid edit is blocked with a message and the editor stays open',
  (await exists('[data-testid="editor-modal"]')) &&
    String(await textOf('[data-testid="editor-errors"]')).includes('Question text is missing.'),
  String(await textOf('[data-testid="editor-errors"]')).replace(/\s+/g, ' ').slice(0, 100),
);
await shot('teacher-73-editor-validation');
await clickDomWait('[data-testid="editor-cancel"]', 300);
check(
  'Cancel keeps the original question unchanged',
  (await exists('[data-testid="editor-modal"]')) === false &&
    String(await textOf('[data-testid="question-row-math-01"]')).includes('What is 7 × 8?'),
);
await clickDomWait('[data-testid="add-question"]', 400);
const addStateAfterEdit = JSON.parse(String(await evaluate(`JSON.stringify({ title: document.querySelector('[data-testid="editor-title"]')?.textContent, text: document.querySelector('[data-testid="editor-text"]')?.value })`)));
check(
  'switching from edit to create opens a clean form without stale edit data',
  addStateAfterEdit.title === 'Add question' && addStateAfterEdit.text === '',
  JSON.stringify(addStateAfterEdit),
);
await clickDomWait('[data-testid="editor-cancel"]', 300);

// Test integration: edits use the stable question id and do not rewrite saved tests.
const testsRawBeforeQuestionEdit = await evaluate(`localStorage.getItem('study-island-teacher-tests-v1')`);
await clickDomWait('[data-testid="q-edit-math-13"]', 400);
await setInput('[data-testid="editor-text"]', 'What is 12 × 12? (edited in bank)');
await clickDomWait('[data-testid="editor-save"]', 500);
check(
  'editing a question referenced by a saved test saves in the bank',
  String(await textOf('[data-testid="global-notice"]')).includes('Saved math-13.') &&
    String(await textOf('[data-testid="question-row-math-13"]')).includes('(edited in bank)'),
  String(await textOf('[data-testid="global-notice"]')),
);
await dismissNotice();
check(
  'editing a question does not rewrite saved test storage',
  (await evaluate(`localStorage.getItem('study-island-teacher-tests-v1')`)) === testsRawBeforeQuestionEdit,
);
await clickDomWait('[data-testid="tab-tests"]', 350);
await clickDomWait('[data-testid="test-preview-test-001"]', 400);
const previewMath13Edited = String(await evaluate(`document.querySelector('.test-preview-question[data-question-id="math-13"]')?.textContent ?? ''`));
check(
  'saved test preview shows the edited question text through the stable id',
  previewMath13Edited.includes('What is 12 × 12? (edited in bank)'),
  previewMath13Edited.replace(/\s+/g, ' ').slice(0, 120),
);
await shot('teacher-74-test-preview-question-edit');
await clickDomWait('[data-testid="test-preview-close"]', 300);
await clickDomWait('[data-testid="tab-bank"]', 350);
await clickDomWait('[data-testid="q-edit-math-13"]', 400);
await setInput('[data-testid="editor-text"]', 'What is 12 × 12?');
await clickDomWait('[data-testid="editor-save"]', 500);
await dismissNotice();
check(
  'the original math-13 text can be restored with the same id',
  String(await textOf('[data-testid="question-row-math-13"]')).includes('What is 12 × 12?') &&
    String(await textOf('[data-testid="question-row-math-13"]')).includes('(edited in bank)') === false,
);

// Delete confirmation: warning for referenced questions and Cancel safety.
await clickDomWait('[data-testid="q-delete-math-13"]', 350);
const referencedDeleteText = String(await textOf('[data-testid="delete-confirm-math-13"]'));
check(
  'delete dialog asks to confirm and warns about the saved test that uses the question',
  referencedDeleteText.includes('Delete math-13?') &&
    referencedDeleteText.includes('1 saved test uses this question.') &&
    referencedDeleteText.includes('missing in saved tests') &&
    referencedDeleteText.includes('The tests are not changed.'),
  referencedDeleteText.replace(/\s+/g, ' ').slice(0, 210),
);
await shot('teacher-75-question-delete-warning');
await clickDomWait('[data-testid="q-delete-no-math-13"]', 300);
check(
  'Cancel keeps the referenced question and leaves saved test data unchanged',
  (await exists('[data-testid="question-row-math-13"]')) &&
    (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown' &&
    (await evaluate(`localStorage.getItem('study-island-teacher-tests-v1')`)) === testsRawBeforeQuestionEdit,
);

// Import validation: mixed file with a new question, duplicates and an invalid record.
await clickDomWait('[data-testid="tab-transfer"]', 350);
const mixedPath = '/tmp/phase34-mixed-bank.json';
writeFileSync(
  mixedPath,
  JSON.stringify(
    {
      schema: 'study-island-questions',
      version: 1,
      questions: [
        { id: 'math-01', topic: 'math', type: 'multiple-choice', difficulty: 'hard', text: 'MIXED FILE MUST NOT REPLACE THIS', choices: ['a', 'b'], answer: 0, why: 'Changed explanation.' },
        { id: 'math-301', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'What is 6 × 7?', choices: ['40', '42', '44', '46'], answer: 1, why: '6 × 7 = 42.' },
        { id: 'math-301', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'Second copy with the same id.', choices: ['40', '42', '44', '46'], answer: 1, why: '6 × 7 = 42.' },
        { id: 'bad-2', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'Broken?', choices: ['a', 'b'], answer: 9, why: '' },
      ],
    },
    null,
    2,
  ),
);
await setFileInput('[data-testid="transfer-import-file"]', mixedPath);
await sleep(600);
const importPreview = String(await textOf('[data-testid="transfer-import-preview"]'));
check(
  'import preview reports new questions, skipped duplicates and errors before saving',
  (await exists('[data-testid="transfer-import-box"]')) &&
    importPreview.includes('New questions: 1') &&
    importPreview.includes('Skipped duplicates: 2') &&
    importPreview.includes('Errors: 1') &&
    String(await textOf('[data-testid="transfer-import-skipped"]')).includes('math-01') &&
    String(await textOf('[data-testid="transfer-import-skipped"]')).includes('math-301') &&
    String(await textOf('[data-testid="transfer-import-errors"]')).includes('Question 4: Choose the correct answer.'),
  importPreview.replace(/\s+/g, ' ').slice(0, 180),
);
check(
  'replace is blocked while the file has invalid records',
  (await evaluate(`document.querySelector('[data-testid="transfer-import-confirm"]')?.disabled === true`)) &&
    (await exists('[data-testid="transfer-replace-blocked"]')),
);
await shot('teacher-76-import-preview-summary');
await clickDomWait('[data-testid="transfer-import-merge"]', 500);
const mergeNotice = String(await textOf('[data-testid="global-notice"]'));
check(
  'safe merge imports only the new question and shows imported, skipped and error counts',
  mergeNotice.includes('Imported 1 questions from phase34-mixed-bank.json.') &&
    mergeNotice.includes('2 skipped.') &&
    mergeNotice.includes('1 errors.') &&
    (await textOf('[data-testid="import-summary-imported"]')) === 'Imported: 1' &&
    (await textOf('[data-testid="import-summary-skipped"]')) === 'Skipped: 2' &&
    (await textOf('[data-testid="import-summary-errors"]')) === 'Errors: 1' &&
    (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '59',
  JSON.stringify({ notice: mergeNotice, imported: await textOf('[data-testid="import-summary-imported"]'), skipped: await textOf('[data-testid="import-summary-skipped"]'), errors: await textOf('[data-testid="import-summary-errors"]') }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-77-import-outcome');
await dismissNotice();
await clickDomWait('[data-testid="tab-bank"]', 350);
check(
  'merge keeps existing math-01 unchanged and adds math-301',
  (await exists('[data-testid="question-row-math-301"]')) &&
    String(await textOf('[data-testid="question-row-math-01"]')).includes('What is 7 × 8?') &&
    String(await textOf('[data-testid="question-row-math-01"]')).includes('48') &&
    String(await textOf('[data-testid="question-row-math-01"]')).includes('MIXED FILE MUST NOT REPLACE THIS') === false &&
    String(await textOf('[data-testid="question-row-math-301"]')).includes('What is 6 × 7?') &&
    (await textOf('[data-testid="bank-total"]')) === '59 questions total',
  String(await textOf('[data-testid="bank-total"]')),
);
await clickDomWait('[data-testid="q-delete-math-301"]', 350);
const unreferencedDeleteText = String(await textOf('[data-testid="delete-confirm-math-301"]'));
check(
  'delete dialog says when no saved test uses the question',
  unreferencedDeleteText.includes('No saved tests use this question.'),
  unreferencedDeleteText.replace(/\s+/g, ' ').slice(0, 150),
);
await clickDomWait('[data-testid="q-delete-yes-math-301"]', 450);
check(
  'confirmed delete removes the unreferenced question and returns to 58 questions',
  (await exists('[data-testid="question-row-math-301"]')) === false &&
    (await textOf('[data-testid="bank-total"]')) === '58 questions total' &&
    String(await textOf('[data-testid="global-notice"]')).includes('Deleted math-301 from the bank.'),
  String(await textOf('[data-testid="global-notice"]')),
);
await dismissNotice();

// Malformed JSON import.
await clickDomWait('[data-testid="tab-transfer"]', 350);
const malformedPath = '/tmp/phase34-malformed-bank.json';
writeFileSync(malformedPath, '{not valid json');
await setFileInput('[data-testid="transfer-import-file"]', malformedPath);
await sleep(600);
check(
  'malformed JSON is rejected with a readable message and no import box',
  String(await textOf('[data-testid="transfer-import-errors"]')).includes('not valid JSON') &&
    (await exists('[data-testid="transfer-import-box"]')) === false &&
    String(await textOf('[data-testid="global-notice"]')).startsWith('The file was not imported') &&
    (await evaluate(`document.querySelector('[data-testid="tab-bank"] .tab-count')?.textContent`)) === '58',
  String(await textOf('[data-testid="global-notice"]')).slice(0, 110),
);
await dismissNotice();

// Reload persistence after all Phase 3.4 checks.
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after phase 3.4 reload');
await sleep(700);
await clickDomWait('[data-testid="tab-bank"]', 350);
check(
  'after reload the 58-question bank, new filters and other sections are intact',
  (await textOf('[data-testid="bank-total"]')) === '58 questions total' &&
    (await textOf('[data-testid="bank-count"]')) === '58 of 58 questions shown' &&
    (await exists('[data-testid="filter-type"]')) &&
    (await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`)) === '1' &&
    (await evaluate(`document.querySelector('[data-testid="tab-classes"] .tab-count')?.textContent`)) === '1' &&
    (await evaluate(`document.querySelector('[data-testid="tab-students"] .tab-count')?.textContent`)) === '2',
  JSON.stringify({ bank: await textOf('[data-testid="bank-total"]'), tests: await evaluate(`document.querySelector('[data-testid="tab-tests"] .tab-count')?.textContent`) }),
);
await shot('teacher-78-bank-after-phase34-reload');
await clickDomWait('[data-testid="tab-tests"]', 350);
await clickDomWait('[data-testid="test-preview-test-001"]', 400);
const previewAfterReload = String(await evaluate(`document.querySelector('.test-preview-question[data-question-id="math-13"]')?.textContent ?? ''`));
check(
  'after reload the saved test still previews the restored math-13 text',
  previewAfterReload.includes('What is 12 × 12?') && previewAfterReload.includes('(edited in bank)') === false,
  previewAfterReload.replace(/\s+/g, ' ').slice(0, 120),
);
await clickDomWait('[data-testid="test-preview-close"]', 300);

// ================= 22. PHASE 3.5 STUDENT TEST-TAKING =================
const studentAttemptsStored = async () => {
  const raw = await evaluate(`localStorage.getItem('study-island-student-attempts-v1')`);
  if (!raw) return [];
  try {
    return JSON.parse(String(raw)).attempts ?? [];
  } catch {
    return [];
  }
};
const storedTest = async (id) => {
  const raw = await evaluate(`localStorage.getItem('study-island-teacher-tests-v1')`);
  if (!raw) return null;
  try {
    return (JSON.parse(String(raw)).tests ?? []).find((test) => test.id === id) ?? null;
  } catch {
    return null;
  }
};

await clickDomWait('[data-testid="tab-tests"]', 350);
check(
  'Phase 3.5 starts with the saved draft test, publish controls and zero attempts',
  (await textOf('[data-testid="test-status-test-001"]')) === 'Draft' &&
    (await exists('[data-testid="test-publish-test-001"]')) &&
    (await exists('[data-testid="test-unpublish-test-001"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="test-edit-test-001"]')?.disabled === false`)) &&
    (await evaluate(`document.querySelector('[data-testid="test-delete-test-001"]')?.disabled === false`)) &&
    (await textOf('[data-testid="test-attempts-test-001"]')) === '0 submitted attempts' &&
    (await textOf('[data-testid="test-published-count"]')) === '0 published' &&
    (await evaluate(`document.querySelector('[data-testid="tab-student-tests"] .tab-count')?.textContent`)) === '0',
  JSON.stringify({ status: await textOf('[data-testid="test-status-test-001"]'), attempts: await textOf('[data-testid="test-attempts-test-001"]') }),
);

// Student identification with the real saved students.
await clickDomWait('[data-testid="tab-student-tests"]', 400);
const pickerText = String(await textOf('[data-testid="student-identity"]'));
check(
  'Student tests tab opens with the saved students and a clear no-sign-in note',
  (await exists('[data-testid="student-tests-panel"]')) &&
    (await exists('[data-testid="student-identity"]')) &&
    (await exists('[data-testid="student-pick-student-001"]')) &&
    (await exists('[data-testid="student-pick-student-002"]')) &&
    pickerText.includes('Maya Patel') &&
    pickerText.includes('STU-1010') &&
    pickerText.includes('Grade 5') &&
    pickerText.includes('Grade 5 Mathematics') &&
    pickerText.includes('Ava Brooks') &&
    pickerText.includes('STU-2001') &&
    pickerText.includes('Grade 6') &&
    pickerText.includes('No class yet') &&
    String(await textOf('[data-testid="student-local-note"]')).includes('not secure authentication') &&
    (await exists('[data-testid="student-test-dashboard"]')) === false,
  pickerText.replace(/\s+/g, ' ').slice(0, 180),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-114-student-identify');

await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'Choosing Maya shows her identity and hides the unpublished draft test',
  (await textOf('[data-testid="student-current-name"]')) === 'Maya Patel' &&
    String(await textOf('[data-testid="student-current-meta"]')).includes('STU-1010') &&
    String(await textOf('[data-testid="student-current-meta"]')).includes('Grade 5 Mathematics') &&
    (await textOf('[data-testid="student-test-count"]')) === '0 tests for you' &&
    (await exists('[data-testid="student-tests-empty"]')) &&
    String(await textOf('[data-testid="student-tests-empty"]')).includes('No tests are available for you yet.') &&
    (await exists('[data-testid="student-test-card-test-001"]')) === false,
  String(await textOf('[data-testid="student-test-count"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-115-student-empty-dashboard');

// Teacher publish, preview and unpublish controls.
await clickDomWait('[data-testid="tab-tests"]', 350);
await clickDomWait('[data-testid="test-publish-test-001"]', 500);
const publishNotice = String(await textOf('[data-testid="global-notice"]'));
check(
  'Publishing a valid draft shows Published, disables edit/delete and enables unpublish',
  publishNotice.includes('Published test "Grade 5 Fractions Review".') &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Published' &&
    (await textOf('[data-testid="test-published-count"]')) === '1 published' &&
    (await textOf('[data-testid="test-draft-count"]')) === '0 drafts' &&
    (await exists('[data-testid="test-publish-test-001"]')) === false &&
    (await exists('[data-testid="test-unpublish-test-001"]')) &&
    (await evaluate(`document.querySelector('[data-testid="test-edit-test-001"]')?.disabled === true`)) &&
    (await evaluate(`document.querySelector('[data-testid="test-delete-test-001"]')?.disabled === true`)) &&
    (await textOf('[data-testid="test-attempts-test-001"]')) === '0 submitted attempts' &&
    (await evaluate(`document.querySelector('[data-testid="tab-student-tests"] .tab-count')?.textContent`)) === '1' &&
    (await storedTest('test-001'))?.status === 'published',
  JSON.stringify({ notice: publishNotice, status: await textOf('[data-testid="test-status-test-001"]') }),
);
await dismissNotice();
await clickDomWait('[data-testid="test-preview-test-001"]', 400);
check(
  'Published test preview shows Published status',
  (await textOf('[data-testid="test-preview-status"]')) === 'Published',
  String(await textOf('[data-testid="test-preview-status"]')),
);
await clickDomWait('[data-testid="test-preview-close"]', 300);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-116-teacher-published');

await clickDomWait('[data-testid="test-unpublish-test-001"]', 450);
const unpublishNotice = String(await textOf('[data-testid="global-notice"]'));
check(
  'Unpublishing returns the test to Draft and enables editing again',
  unpublishNotice.includes('Unpublished test "Grade 5 Fractions Review".') &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Draft' &&
    (await exists('[data-testid="test-publish-test-001"]')) &&
    (await exists('[data-testid="test-unpublish-test-001"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="test-edit-test-001"]')?.disabled === false`)) &&
    (await evaluate(`document.querySelector('[data-testid="test-delete-test-001"]')?.disabled === false`)) &&
    (await textOf('[data-testid="test-published-count"]')) === '0 published' &&
    (await textOf('[data-testid="test-draft-count"]')) === '1 draft' &&
    (await evaluate(`document.querySelector('[data-testid="tab-student-tests"] .tab-count')?.textContent`)) === '0' &&
    (await storedTest('test-001'))?.status === 'draft',
  JSON.stringify({ notice: unpublishNotice, status: await textOf('[data-testid="test-status-test-001"]') }),
);
await dismissNotice();

await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'A test unpublished again is hidden from the student dashboard',
  (await textOf('[data-testid="student-test-count"]')) === '0 tests for you' &&
    (await exists('[data-testid="student-test-card-test-001"]')) === false,
  String(await textOf('[data-testid="student-test-count"]')),
);

await clickDomWait('[data-testid="tab-tests"]', 350);
await clickDomWait('[data-testid="test-publish-test-001"]', 450);
check('Republishing publishes test-001 again', (await textOf('[data-testid="test-status-test-001"]')) === 'Published' && (await storedTest('test-001'))?.status === 'published');
await dismissNotice();

// Published test eligibility and card details.
await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'Maya sees the published test with all card facts and Available status',
  (await textOf('[data-testid="student-test-count"]')) === '1 test for you' &&
    (await exists('[data-testid="student-test-card-test-001"]')) &&
    (await textOf('[data-testid="student-test-title-test-001"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="student-test-subject-test-001"]')) === 'Math' &&
    (await textOf('[data-testid="student-test-grade-test-001"]')) === 'Grade 5' &&
    (await textOf('[data-testid="student-test-questions-test-001"]')) === '3 questions' &&
    (await textOf('[data-testid="student-test-time-test-001"]')) === '45 minutes' &&
    (await textOf('[data-testid="student-test-class-test-001"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="student-test-status-test-001"]')) === 'Available' &&
    (await exists('[data-testid="student-test-start-test-001"]')),
  String(await textOf('[data-testid="student-test-card-test-001"]')).replace(/\s+/g, ' ').slice(0, 180),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-117-student-dashboard-available');

await clickDomWait('[data-testid="student-change"]', 350);
await clickDomWait('[data-testid="student-pick-student-002"]', 400);
check(
  'A Grade 6 unassigned student does not see the Grade 5 class test',
  (await textOf('[data-testid="student-current-name"]')) === 'Ava Brooks' &&
    (await textOf('[data-testid="student-test-count"]')) === '0 tests for you' &&
    (await exists('[data-testid="student-tests-empty"]')) &&
    (await exists('[data-testid="student-test-card-test-001"]')) === false,
  String(await textOf('[data-testid="student-test-count"]')),
);
await clickDomWait('[data-testid="student-change"]', 300);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);

// Instructions, begin, runner and answers.
await clickDomWait('[data-testid="student-test-start-test-001"]', 400);
check(
  'Start test opens instructions before the timer starts or an attempt is created',
  (await exists('[data-testid="student-test-intro"]')) &&
    (await textOf('[data-testid="student-intro-title"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="student-intro-description"]')) === 'Updated fractions review.' &&
    (await textOf('[data-testid="student-intro-instructions"]')) === 'Show your work on each question.' &&
    (await textOf('[data-testid="student-intro-student"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="student-intro-questions"]')) === '3 questions' &&
    (await textOf('[data-testid="student-intro-time"]')) === '45 minutes' &&
    (await exists('[data-testid="test-timer"]')) === false &&
    (await exists('[data-testid="student-test-runner"]')) === false &&
    (await studentAttemptsStored()).length === 0,
  JSON.stringify({ title: await textOf('[data-testid="student-intro-title"]'), time: await textOf('[data-testid="student-intro-time"]') }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-118-student-intro');
await clickDomWait('[data-testid="student-test-begin"]', 500);
const firstRunAttempts = await studentAttemptsStored();
const firstRunAttempt = firstRunAttempts[0];
const firstTimer = JSON.parse(String(await evaluate(`JSON.stringify({ remaining: Number(document.querySelector('[data-testid="test-timer"]')?.getAttribute('data-remaining-seconds')), value: document.querySelector('[data-testid="test-timer-value"]')?.textContent ?? null, warning: document.querySelector('[data-testid="test-timer-warning"]') !== null })`)));
check(
  'Begin test creates one timed attempt and shows the runner header, timer and question',
  (await exists('[data-testid="student-test-runner"]')) &&
    (await textOf('[data-testid="student-runner-title"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="student-runner-subject"]')) === 'Math' &&
    (await textOf('[data-testid="student-runner-student"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="student-runner-progress"]')) === 'Question 1 of 3' &&
    (await textOf('[data-testid="student-question-position"]')) === 'Question 1 of 3' &&
    String(await textOf('[data-testid="student-question-text"]')).includes('12 × 12') &&
    (await countOf('[data-testid^="student-choice-label-"]')) === 4 &&
    (await exists('[data-testid="test-timer"]')) &&
    /^\d{2}:\d{2}$/.test(String(firstTimer.value)) &&
    firstTimer.remaining <= 2700 && firstTimer.remaining >= 2500 &&
    firstTimer.warning === false &&
    firstRunAttempts.length === 1 &&
    firstRunAttempt?.status === 'in-progress' &&
    firstRunAttempt?.testId === 'test-001' &&
    firstRunAttempt?.studentId === 'student-001' &&
    typeof firstRunAttempt?.timerDeadlineAt === 'string' &&
    JSON.stringify(firstRunAttempt?.answers) === '{}' &&
    firstRunAttempt?.currentQuestionIndex === 0,
  JSON.stringify({ remaining: firstTimer.remaining, attempt: firstRunAttempt?.id }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-119-student-runner');

await clickDomWait('[data-testid="student-choice-label-1"]', 350);
const answeredOne = await studentAttemptsStored();
check(
  'Selecting a choice marks question 1 answered and saves the selected index',
  (await evaluate(`document.querySelector('[data-testid="student-choice-1"]')?.checked === true`)) &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-1"]')?.getAttribute('data-state')`)) === 'answered' &&
    (await textOf('[data-testid="student-runner-answered"]')) === '1 of 3 answered' &&
    answeredOne[0]?.answers?.['math-13'] === '1',
  JSON.stringify(answeredOne[0]?.answers),
);

await clickDomWait('[data-testid="student-next"]', 350);
check(
  'Next moves to question 2 and keeps question navigation state',
  (await textOf('[data-testid="student-question-position"]')) === 'Question 2 of 3' &&
    (await evaluate(`document.querySelector('[data-testid="student-question-card"]')?.getAttribute('data-question-id')`)) === 'math-02' &&
    String(await textOf('[data-testid="student-question-text"]')).includes('25% of 80') &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-2"]')?.getAttribute('data-current')`)) === 'true' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-2"]')?.getAttribute('data-state')`)) === 'unanswered',
  String(await textOf('[data-testid="student-question-text"]')),
);
await clickDomWait('[data-testid="student-choice-label-0"]', 350);
const answeredTwo = await studentAttemptsStored();
check(
  'Answering question 2 updates progress and saves the second answer',
  (await textOf('[data-testid="student-runner-answered"]')) === '2 of 3 answered' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-2"]')?.getAttribute('data-state')`)) === 'answered' &&
    answeredTwo[0]?.answers?.['math-02'] === '0',
  JSON.stringify(answeredTwo[0]?.answers),
);

await clickDomWait('[data-testid="student-nav-3"]', 350);
check(
  'Numbered navigation opens unexplained question 3 and marks it unanswered',
  (await textOf('[data-testid="student-question-position"]')) === 'Question 3 of 3' &&
    (await evaluate(`document.querySelector('[data-testid="student-question-card"]')?.getAttribute('data-question-id')`)) === 'math-01' &&
    String(await textOf('[data-testid="student-question-text"]')).includes('7 × 8') &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-3"]')?.getAttribute('data-current')`)) === 'true' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-3"]')?.getAttribute('data-state')`)) === 'unanswered' &&
    (await evaluate(`document.querySelector('[data-testid="student-prev"]')?.disabled === false`)) &&
    (await evaluate(`document.querySelector('[data-testid="student-next"]')?.disabled === true`)),
  String(await textOf('[data-testid="student-question-position"]')),
);
await clickDomWait('[data-testid="student-nav-1"]', 350);
check(
  'Going back to question 1 keeps the selected answer and answered markers',
  (await evaluate(`document.querySelector('[data-testid="student-question-card"]')?.getAttribute('data-question-id')`)) === 'math-13' &&
    (await evaluate(`document.querySelector('[data-testid="student-choice-1"]')?.checked === true`)) &&
    (await textOf('[data-testid="student-runner-answered"]')) === '2 of 3 answered' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-1"]')?.getAttribute('data-current')`)) === 'true' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-1"]')?.getAttribute('data-state')`)) === 'answered',
  String(await textOf('[data-testid="student-runner-answered"]')),
);

// Save & exit, reload and resume.
await clickDomWait('[data-testid="student-exit"]', 400);
const exitedAttempts = await studentAttemptsStored();
check(
  'Save & exit returns to the dashboard with In progress status and one saved attempt',
  (await exists('[data-testid="student-test-dashboard"]')) &&
    (await textOf('[data-testid="student-test-status-test-001"]')) === 'In progress' &&
    (await exists('[data-testid="student-test-continue-test-001"]')) &&
    (await exists('[data-testid="student-test-start-test-001"]')) === false &&
    exitedAttempts.length === 1 &&
    exitedAttempts[0]?.status === 'in-progress' &&
    exitedAttempts[0]?.currentQuestionIndex === 0 &&
    exitedAttempts[0]?.answers?.['math-13'] === '1' &&
    exitedAttempts[0]?.answers?.['math-02'] === '0',
  JSON.stringify({ status: await textOf('[data-testid="student-test-status-test-001"]'), attempts: exitedAttempts.length }),
);

await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after phase 3.5 reload');
await sleep(600);
await clickDomWait('[data-testid="tab-results"]', 400);
check(
  'Phase 3.6: Results shows an honest empty state while the only attempt is in progress',
  (await exists('[data-testid="results-panel"]')) &&
    (await exists('[data-testid="results-empty"]')) &&
    String(await textOf('[data-testid="results-empty"]')).includes('No submitted attempts yet') &&
    (await countOf('.result-row')) === 0 &&
    (await textOf('[data-testid="results-total-count"]')) === '0 submitted attempts' &&
    (await evaluate(`document.querySelector('[data-testid="tab-results"]')?.getAttribute('aria-current')`)) === 'page' &&
    (await evaluate(`document.querySelector('[data-testid="tab-results"] .tab-count')?.textContent`)) === '0' &&
    (await studentAttemptsStored()).length === 1 &&
    (await studentAttemptsStored())[0]?.status === 'in-progress',
  JSON.stringify({ count: await textOf('[data-testid="results-total-count"]'), attempts: (await studentAttemptsStored()).length }),
);
await clickDomWait('[data-testid="tab-dashboard"]', 400);
check(
  'Dashboard submitted-attempt statistic excludes in-progress attempts',
  (await textOf('[data-testid="stat-submitted-attempts"]')) === '0',
  String(await textOf('[data-testid="stat-submitted-attempts"]')),
);
await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
const reloadedAttempts = await studentAttemptsStored();
check(
  'After reload the in-progress attempt is not duplicated and the card still shows In progress',
  reloadedAttempts.length === 1 &&
    reloadedAttempts[0]?.status === 'in-progress' &&
    (await textOf('[data-testid="student-test-count"]')) === '1 test for you' &&
    (await textOf('[data-testid="student-test-status-test-001"]')) === 'In progress' &&
    (await exists('[data-testid="student-test-continue-test-001"]')),
  JSON.stringify({ attempts: reloadedAttempts.length, status: await textOf('[data-testid="student-test-status-test-001"]') }),
);
await clickDomWait('[data-testid="student-test-continue-test-001"]', 500);
const resumedTimer = JSON.parse(String(await evaluate(`JSON.stringify({ remaining: Number(document.querySelector('[data-testid="test-timer"]')?.getAttribute('data-remaining-seconds')), value: document.querySelector('[data-testid="test-timer-value"]')?.textContent ?? null })`)));
check(
  'Continue test resumes in the runner with answers, question and timer restored',
  (await exists('[data-testid="student-test-intro"]')) === false &&
    (await exists('[data-testid="student-test-runner"]')) &&
    (await textOf('[data-testid="student-question-position"]')) === 'Question 1 of 3' &&
    (await evaluate(`document.querySelector('[data-testid="student-choice-1"]')?.checked === true`)) &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-1"]')?.getAttribute('data-state')`)) === 'answered' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-2"]')?.getAttribute('data-state')`)) === 'answered' &&
    (await evaluate(`document.querySelector('[data-testid="student-nav-3"]')?.getAttribute('data-state')`)) === 'unanswered' &&
    (await exists('[data-testid="test-timer"]')) &&
    /^\d{2}:\d{2}$/.test(String(resumedTimer.value)) &&
    resumedTimer.remaining > 2000 && resumedTimer.remaining <= 2700 &&
    (await studentAttemptsStored()).length === 1,
  JSON.stringify({ remaining: resumedTimer.remaining }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-120-student-resumed');

// Submit confirmation, cancellation, submission and result.
await clickDomWait('[data-testid="student-submit"]', 350);
const submitDialogText = String(await textOf('[data-testid="student-submit-dialog"]'));
check(
  'Submit opens confirmation with answered, total and unanswered counts plus a warning',
  (await exists('[data-testid="student-submit-dialog"]')) &&
    (await textOf('[data-testid="student-submit-answered"]')) === '2' &&
    (await textOf('[data-testid="student-submit-total"]')) === '3' &&
    (await textOf('[data-testid="student-submit-unanswered"]')) === '1' &&
    submitDialogText.includes('1 question is unanswered.') &&
    submitDialogText.includes('Cancel') &&
    submitDialogText.includes('Submit test'),
  submitDialogText.replace(/\s+/g, ' ').slice(0, 180),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-121-submit-dialog');
await clickDomWait('[data-testid="student-submit-cancel"]', 350);
check(
  'Cancel closes the dialog and keeps the test in progress',
  (await exists('[data-testid="student-submit-dialog"]')) === false &&
    (await exists('[data-testid="student-test-runner"]')) &&
    (await studentAttemptsStored())[0]?.status === 'in-progress',
);
await clickDomWait('[data-testid="student-submit"]', 350);
await clickDomWait('[data-testid="student-submit-confirm"]', 500);
const submittedAttempts = await studentAttemptsStored();
check(
  'Confirm submits the attempt and shows the basic result summary',
  (await exists('[data-testid="student-test-result"]')) &&
    (await textOf('[data-testid="student-result-title"]')) === 'Test submitted' &&
    String(await textOf('[data-testid="student-result-sub"]')).includes('Maya Patel') &&
    String(await textOf('[data-testid="student-result-sub"]')).includes('Grade 5 Fractions Review') &&
    (await textOf('[data-testid="student-result-score"]')) === '33%' &&
    (await textOf('[data-testid="student-result-correct"]')) === '1' &&
    (await textOf('[data-testid="student-result-incorrect"]')) === '1' &&
    (await textOf('[data-testid="student-result-unanswered"]')) === '1' &&
    (await textOf('[data-testid="student-result-total"]')) === '3' &&
    (await exists('[data-testid="student-result-note"]')) === false &&
    (await exists('[data-testid="student-result-back"]')),
  JSON.stringify({ score: await textOf('[data-testid="student-result-score"]'), correct: await textOf('[data-testid="student-result-correct"]') }),
);
check(
  'Submitted attempt is saved once with score fields and read-only status',
  submittedAttempts.length === 1 &&
    submittedAttempts[0]?.status === 'submitted' &&
    typeof submittedAttempts[0]?.submittedAt === 'string' &&
    submittedAttempts[0]?.scorePercentage === 33 &&
    submittedAttempts[0]?.correctCount === 1 &&
    submittedAttempts[0]?.incorrectCount === 1 &&
    submittedAttempts[0]?.unansweredCount === 1 &&
    submittedAttempts[0]?.answers?.['math-13'] === '1' &&
    submittedAttempts[0]?.answers?.['math-02'] === '0' &&
    submittedAttempts[0]?.answers?.['math-01'] === undefined,
  JSON.stringify(submittedAttempts[0]),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-122-result');

await clickDomWait('[data-testid="student-result-back"]', 400);
check(
  'Back to tests shows Submitted with a View result button and no start button',
  (await textOf('[data-testid="student-test-status-test-001"]')) === 'Submitted' &&
    (await exists('[data-testid="student-test-result-test-001"]')) &&
    (await exists('[data-testid="student-test-start-test-001"]')) === false &&
    (await exists('[data-testid="student-test-continue-test-001"]')) === false,
  String(await textOf('[data-testid="student-test-status-test-001"]')),
);
await clickDomWait('[data-testid="student-test-result-test-001"]', 400);
check(
  'View result reopens the submitted result as read-only',
  (await textOf('[data-testid="student-result-title"]')) === 'Test submitted' &&
    (await textOf('[data-testid="student-result-score"]')) === '33%' &&
    (await countOf('[data-testid="student-test-result"] input, [data-testid="student-test-result"] textarea')) === 0,
  String(await countOf('[data-testid="student-test-result"] input, [data-testid="student-test-result"] textarea')),
);

await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app after submitted reload');
await sleep(600);
await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
const persistedSubmitted = await studentAttemptsStored();
check(
  'After reload the submitted test stays Submitted and is not duplicated',
  persistedSubmitted.length === 1 &&
    persistedSubmitted[0]?.status === 'submitted' &&
    persistedSubmitted[0]?.scorePercentage === 33 &&
    (await textOf('[data-testid="student-test-status-test-001"]')) === 'Submitted' &&
    (await exists('[data-testid="student-test-result-test-001"]')) &&
    (await exists('[data-testid="student-test-start-test-001"]')) === false,
  JSON.stringify({ attempts: persistedSubmitted.length, score: persistedSubmitted[0]?.scorePercentage }),
);
await clickDomWait('[data-testid="student-test-result-test-001"]', 400);
check(
  'Submitted result remains read-only after reload',
  (await textOf('[data-testid="student-result-score"]')) === '33%' &&
    (await countOf('[data-testid="student-test-result"] input, [data-testid="student-test-result"] textarea')) === 0,
);
await clickDomWait('[data-testid="student-result-back"]', 350);

// Teacher attempt count and unpublishing with a saved attempt.
await clickDomWait('[data-testid="tab-tests"]', 400);
check(
  'Teacher card shows one submitted attempt and keeps edit/delete disabled',
  (await textOf('[data-testid="test-attempts-test-001"]')) === '1 submitted attempt' &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Published' &&
    (await evaluate(`document.querySelector('[data-testid="test-edit-test-001"]')?.disabled === true`)) &&
    (await evaluate(`document.querySelector('[data-testid="test-delete-test-001"]')?.disabled === true`)),
  String(await textOf('[data-testid="test-attempts-test-001"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-123-teacher-submitted-count');
await clickDomWait('[data-testid="test-unpublish-test-001"]', 450);
check(
  'Unpublishing after submission keeps the submitted attempt count',
  (await textOf('[data-testid="test-status-test-001"]')) === 'Draft' &&
    (await textOf('[data-testid="test-attempts-test-001"]')) === '1 submitted attempt' &&
    (await studentAttemptsStored()).length === 1 &&
    (await studentAttemptsStored())[0]?.status === 'submitted',
  JSON.stringify({ status: await textOf('[data-testid="test-status-test-001"]'), attempts: await textOf('[data-testid="test-attempts-test-001"]') }),
);
await dismissNotice();
await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'Student no longer sees the unpublished test while the saved attempt stays intact',
  (await textOf('[data-testid="student-test-count"]')) === '0 tests for you' &&
    (await exists('[data-testid="student-test-card-test-001"]')) === false &&
    (await studentAttemptsStored()).length === 1 &&
    (await studentAttemptsStored())[0]?.status === 'submitted',
  String(await textOf('[data-testid="student-test-count"]')),
);
await clickDomWait('[data-testid="tab-tests"]', 400);
await clickDomWait('[data-testid="test-publish-test-001"]', 450);
await dismissNotice();
await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'Republishing shows the previous Submitted status without a new attempt',
  (await textOf('[data-testid="student-test-status-test-001"]')) === 'Submitted' &&
    (await exists('[data-testid="student-test-result-test-001"]')) &&
    (await studentAttemptsStored()).length === 1,
  String(await textOf('[data-testid="student-test-status-test-001"]')),
);

// Timer warning and automatic submission with a real 1-minute test.
await clickDomWait('[data-testid="tab-tests"]', 400);
await clickDomWait('[data-testid="test-add"]', 350);
await setInput('[data-testid="test-title-input"]', 'Grade 5 Quick Timer Check');
await setInput('[data-testid="test-subject-input"]', 'math');
await setInput('[data-testid="test-grade-input"]', 'Grade 5');
await setInput('[data-testid="test-class-input"]', 'class-001');
await setInput('[data-testid="test-time-limit-input"]', '1');
await setInput('[data-testid="question-selector-search"]', 'What is 12 × 12?');
await clickDomWait('[data-testid="question-add-math-13"]', 300);
await clickDomWait('[data-testid="test-save"]', 500);
check(
  'A second valid test can be created for the timer flow',
  (await exists('[data-testid="test-card-test-002"]')) &&
    (await textOf('[data-testid="test-title-test-002"]')) === 'Grade 5 Quick Timer Check' &&
    (await textOf('[data-testid="test-status-test-002"]')) === 'Draft' &&
    (await textOf('[data-testid="test-total-count"]')) === '2 tests' &&
    (await textOf('[data-testid="test-draft-count"]')) === '1 draft' &&
    (await textOf('[data-testid="test-published-count"]')) === '1 published' &&
    (await exists('[data-testid="test-publish-test-002"]')),
  String(await textOf('[data-testid="test-card-test-002"]')).replace(/\s+/g, ' ').slice(0, 150),
);
await dismissNotice();
await clickDomWait('[data-testid="test-publish-test-002"]', 450);
check(
  'Publishing the 1-minute test shows two published tests',
  (await textOf('[data-testid="test-status-test-002"]')) === 'Published' &&
    (await textOf('[data-testid="test-published-count"]')) === '2 published' &&
    (await textOf('[data-testid="test-attempts-test-002"]')) === '0 submitted attempts',
  String(await textOf('[data-testid="test-published-count"]')),
);
await dismissNotice();

await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'Maya sees both tests with Submitted and Available statuses',
  (await textOf('[data-testid="student-test-count"]')) === '2 tests for you' &&
    (await textOf('[data-testid="student-test-status-test-001"]')) === 'Submitted' &&
    (await textOf('[data-testid="student-test-status-test-002"]')) === 'Available' &&
    (await exists('[data-testid="student-test-result-test-001"]')) &&
    (await exists('[data-testid="student-test-start-test-002"]')),
  JSON.stringify({ count: await textOf('[data-testid="student-test-count"]') }),
);
await clickDomWait('[data-testid="student-test-start-test-002"]', 400);
check(
  'The 1-minute test intro shows its time limit and no timer before begin',
  (await textOf('[data-testid="student-intro-title"]')) === 'Grade 5 Quick Timer Check' &&
    (await textOf('[data-testid="student-intro-time"]')) === '1 minute' &&
    (await exists('[data-testid="test-timer"]')) === false,
  String(await textOf('[data-testid="student-intro-time"]')),
);
await clickDomWait('[data-testid="student-test-begin"]', 500);
const lowTimer = JSON.parse(String(await evaluate(`JSON.stringify({ remaining: Number(document.querySelector('[data-testid="test-timer"]')?.getAttribute('data-remaining-seconds')), value: document.querySelector('[data-testid="test-timer-value"]')?.textContent ?? null, warning: document.querySelector('[data-testid="test-timer-warning"]')?.textContent ?? null })`)));
check(
  'A 1-minute test shows the countdown and low-time warning from the start',
  (await exists('[data-testid="student-test-runner"]')) &&
    (await exists('[data-testid="test-timer"]')) &&
    lowTimer.remaining > 0 && lowTimer.remaining <= 60 &&
    /^\d{2}:\d{2}$/.test(String(lowTimer.value)) &&
    String(lowTimer.warning).includes('Less than one minute left'),
  JSON.stringify(lowTimer),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-124-timer-warning');
await clickDomWait('[data-testid="student-choice-label-1"]', 350);
const quickAttempts = await studentAttemptsStored();
const quickAttempt = quickAttempts.find((attempt) => attempt.testId === 'test-002');
check(
  'Answering the 1-minute test saves a second attempt without changing the first',
  quickAttempts.length === 2 &&
    quickAttempt?.status === 'in-progress' &&
    quickAttempt?.studentId === 'student-001' &&
    quickAttempt?.answers?.['math-13'] === '1' &&
    quickAttempts.find((attempt) => attempt.testId === 'test-001')?.status === 'submitted',
  JSON.stringify({ attempts: quickAttempts.length, quick: quickAttempt?.id }),
);

// Shorten only the saved deadline to test auto-submit without waiting a full minute.
await evaluate(`(() => {
  const key = 'study-island-student-attempts-v1';
  const data = JSON.parse(localStorage.getItem(key));
  const attempt = data.attempts.find((item) => item.testId === 'test-002');
  attempt.timerDeadlineAt = new Date(Date.now() + 1500).toISOString();
  attempt.remainingTimeSeconds = 1;
  localStorage.setItem(key, JSON.stringify(data));
})()`);
await send('Page.reload', { ignoreCache: false });
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 20000, 'teacher app before auto submit');
await sleep(600);
await clickDomWait('[data-testid="tab-student-tests"]', 400);
await clickDomWait('[data-testid="student-pick-student-001"]', 400);
check(
  'Reload keeps the timed attempt in progress with both tests intact',
  (await textOf('[data-testid="student-test-status-test-001"]')) === 'Submitted' &&
    (await textOf('[data-testid="student-test-status-test-002"]')) === 'In progress' &&
    (await exists('[data-testid="student-test-continue-test-002"]')) &&
    (await studentAttemptsStored()).length === 2,
  JSON.stringify({ one: await textOf('[data-testid="student-test-status-test-001"]'), two: await textOf('[data-testid="student-test-status-test-002"]') }),
);
await clickDomWait('[data-testid="student-test-continue-test-002"]', 400);
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="student-test-result"]')`), 6000, 'timer auto submission');
const autoAttempts = await studentAttemptsStored();
const autoAttempt = autoAttempts.find((attempt) => attempt.testId === 'test-002');
check(
  'When the timer reaches zero the test submits automatically and shows the result',
  (await exists('[data-testid="student-test-result"]')) &&
    (await textOf('[data-testid="student-result-title"]')) === 'Test submitted' &&
    (await textOf('[data-testid="student-result-score"]')) === '100%' &&
    (await textOf('[data-testid="student-result-correct"]')) === '1' &&
    (await textOf('[data-testid="student-result-incorrect"]')) === '0' &&
    (await textOf('[data-testid="student-result-unanswered"]')) === '0' &&
    (await textOf('[data-testid="student-result-total"]')) === '1' &&
    String(await textOf('[data-testid="global-notice"]')).includes('was submitted automatically.'),
  JSON.stringify({ notice: await textOf('[data-testid="global-notice"]'), score: await textOf('[data-testid="student-result-score"]') }),
);
check(
  'Automatic submission saves the graded submitted attempt once with zero time left',
  autoAttempts.length === 2 &&
    autoAttempt?.status === 'submitted' &&
    typeof autoAttempt?.submittedAt === 'string' &&
    autoAttempt?.remainingTimeSeconds === 0 &&
    autoAttempt?.scorePercentage === 100 &&
    autoAttempt?.correctCount === 1 &&
    autoAttempt?.incorrectCount === 0 &&
    autoAttempt?.unansweredCount === 0 &&
    autoAttempts.find((attempt) => attempt.testId === 'test-001')?.status === 'submitted',
  JSON.stringify({ attempts: autoAttempts.length, status: autoAttempt?.status, remaining: autoAttempt?.remainingTimeSeconds }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-125-auto-submit-result');

await clickDomWait('[data-testid="tab-tests"]', 400);
check(
  'Teacher cards show one submitted attempt for each test',
  (await textOf('[data-testid="test-attempts-test-001"]')) === '1 submitted attempt' &&
    (await textOf('[data-testid="test-attempts-test-002"]')) === '1 submitted attempt' &&
    (await textOf('[data-testid="test-published-count"]')) === '2 published' &&
    (await evaluate(`document.querySelector('[data-testid="test-edit-test-002"]')?.disabled === true`)) &&
    (await evaluate(`document.querySelector('[data-testid="test-delete-test-002"]')?.disabled === true`)),
  JSON.stringify({ one: await textOf('[data-testid="test-attempts-test-001"]'), two: await textOf('[data-testid="test-attempts-test-002"]') }),
);
await dismissNotice();

// ================= 23. PHASE 3.6 TEACHER RESULTS REVIEW =================
const storedAttemptsForResults = await studentAttemptsStored();
const attempt001 = storedAttemptsForResults.find((attempt) => attempt.id === 'attempt-001');
const attempt002 = storedAttemptsForResults.find((attempt) => attempt.id === 'attempt-002');
await clickDomWait('[data-testid="tab-results"]', 450);
const resultHeaders = await evaluate(`Array.from(document.querySelectorAll('.results-table thead th')).map((th) => th.textContent)`);
check(
  'Phase 3.6: Results tab opens with submitted attempts newest first and all required columns',
  (await exists('[data-testid="results-panel"]')) &&
    (await exists('[data-testid="results-table"]')) &&
    (await evaluate(`document.querySelector('[data-testid="tab-results"]')?.getAttribute('aria-current')`)) === 'page' &&
    (await countOf('.tab')) === 9 &&
    (await textOf('[data-testid="results-total-count"]')) === '2 submitted attempts' &&
    (await evaluate(`document.querySelector('[data-testid="tab-results"] .tab-count')?.textContent`)) === '2' &&
    JSON.stringify(resultHeaders) === JSON.stringify(['Student', 'Student ID', 'Class', 'Test', 'Subject', 'Status', 'Score', 'Correct', 'Incorrect', 'Unanswered', 'Submitted At']) &&
    (await countOf('.result-row')) === 2 &&
    (await evaluate(`document.querySelector('.result-row')?.getAttribute('data-testid')`)) === 'result-row-attempt-002' &&
    (await textOf('[data-testid="result-open-attempt-002"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="result-student-number-attempt-002"]')) === 'STU-1010' &&
    (await textOf('[data-testid="result-class-attempt-002"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="result-test-attempt-002"]')) === 'Grade 5 Quick Timer Check' &&
    (await textOf('[data-testid="result-subject-attempt-002"]')) === 'Math' &&
    (await textOf('[data-testid="result-status-attempt-002"]')) === 'Submitted' &&
    (await textOf('[data-testid="result-score-attempt-002"]')) === '100%' &&
    (await textOf('[data-testid="result-correct-attempt-002"]')) === '1' &&
    (await textOf('[data-testid="result-incorrect-attempt-002"]')) === '0' &&
    (await textOf('[data-testid="result-unanswered-attempt-002"]')) === '0' &&
    (await evaluate(`document.querySelector('[data-testid="result-submitted-attempt-002"]')?.getAttribute('datetime')`)) === attempt002?.submittedAt &&
    (await textOf('[data-testid="result-score-attempt-001"]')) === '33%' &&
    (await textOf('[data-testid="result-correct-attempt-001"]')) === '1' &&
    (await textOf('[data-testid="result-incorrect-attempt-001"]')) === '1' &&
    (await textOf('[data-testid="result-unanswered-attempt-001"]')) === '1' &&
    /^[A-Z][a-z]{2} \d{1,2}, \d{4}/.test(String(await textOf('[data-testid="result-submitted-attempt-001"]'))) &&
    (await studentAttemptsStored()).length === 2,
  JSON.stringify({ headers: resultHeaders, total: await textOf('[data-testid="results-total-count"]'), first: await textOf('[data-testid="result-test-attempt-002"]') }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-147-results');

await setInput('[data-testid="results-search"]', 'Fractions');
check(
  'Phase 3.6: search finds a submitted attempt by test title and shows the filtered count',
  (await countOf('.result-row')) === 1 &&
    (await exists('[data-testid="result-row-attempt-001"]')) &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 1 of 2 submitted attempts' &&
    (await exists('[data-testid="results-filters-clear"]')),
  JSON.stringify({ rows: await countOf('.result-row'), showing: await textOf('[data-testid="results-showing"]') }),
);
await setInput('[data-testid="results-search"]', 'STU-1010');
check(
  'Phase 3.6: search finds submitted attempts by Student ID',
  (await countOf('.result-row')) === 2 &&
    (await exists('[data-testid="result-row-attempt-001"]')) &&
    (await exists('[data-testid="result-row-attempt-002"]')),
  String(await countOf('.result-row')),
);
await setInput('[data-testid="results-search"]', 'maya');
check(
  'Phase 3.6: search finds submitted attempts by student name',
  (await countOf('.result-row')) === 2 &&
    (await exists('[data-testid="result-row-attempt-001"]')) &&
    (await exists('[data-testid="result-row-attempt-002"]')),
  String(await countOf('.result-row')),
);
await setInput('[data-testid="results-search"]', 'math');
check(
  'Phase 3.6: search finds submitted attempts by subject',
  (await countOf('.result-row')) === 2,
  String(await countOf('.result-row')),
);
await setInput('[data-testid="results-search"]', 'no such result');
check(
  'Phase 3.6: a search with no matches shows the filtered empty state',
  (await countOf('.result-row')) === 0 &&
    (await exists('[data-testid="results-filter-empty"]')) &&
    String(await textOf('[data-testid="results-filter-empty"]')).includes('No results match these filters') &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 0 of 2 submitted attempts',
  String(await textOf('[data-testid="results-showing"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-148-results-empty-search');
await clickDomWait('[data-testid="results-empty-clear"]', 350);
check(
  'Phase 3.6: Clear filters from the empty state resets search and shows all results',
  (await evaluate(`document.querySelector('[data-testid="results-search"]')?.value`)) === '' &&
    (await countOf('.result-row')) === 2 &&
    (await exists('[data-testid="results-filter-empty"]')) === false &&
    (await exists('[data-testid="results-showing"]')) === false &&
    (await exists('[data-testid="results-filters-clear"]')) === false,
  JSON.stringify({ search: await evaluate(`document.querySelector('[data-testid="results-search"]')?.value`), rows: await countOf('.result-row') }),
);

await setInput('[data-testid="results-filter-subject"]', 'math');
await setInput('[data-testid="results-filter-test"]', 'test-002');
check(
  'Phase 3.6: subject and test filters narrow the results together',
  (await countOf('.result-row')) === 1 &&
    (await exists('[data-testid="result-row-attempt-002"]')) &&
    (await exists('[data-testid="result-row-attempt-001"]')) === false &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 1 of 2 submitted attempts' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-subject"]')?.value`)) === 'math' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-test"]')?.value`)) === 'test-002' &&
    String(await textOf('[data-testid="results-filter-subject"] option:checked')).includes('Math'),
  JSON.stringify({ rows: await countOf('.result-row'), showing: await textOf('[data-testid="results-showing"]') }),
);
await setInput('[data-testid="results-filter-class"]', 'class-001');
await setInput('[data-testid="results-filter-score"]', '50-69');
check(
  'Phase 3.6: class and score filters work together and show the empty state when nothing matches',
  (await countOf('.result-row')) === 0 &&
    (await exists('[data-testid="results-filter-empty"]')) &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 0 of 2 submitted attempts' &&
    (await exists('[data-testid="results-filters-clear"]')),
  JSON.stringify({ rows: await countOf('.result-row'), showing: await textOf('[data-testid="results-showing"]') }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-149-results-empty-filters');
await clickDomWait('[data-testid="results-filters-clear"]', 350);
check(
  'Phase 3.6: Clear filters resets all four filters and the filtered count',
  (await countOf('.result-row')) === 2 &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-class"]')?.value`)) === '__all_classes__' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-subject"]')?.value`)) === '__all_subjects__' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-test"]')?.value`)) === '__all_tests__' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-score"]')?.value`)) === 'all' &&
    (await exists('[data-testid="results-showing"]')) === false,
  JSON.stringify({ rows: await countOf('.result-row') }),
);

await setInput('[data-testid="results-filter-score"]', '0-49');
check(
  'Phase 3.6: 0–49% score filter keeps only the 33% attempt',
  (await countOf('.result-row')) === 1 &&
    (await exists('[data-testid="result-row-attempt-001"]')) &&
    (await textOf('[data-testid="result-score-attempt-001"]')) === '33%' &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 1 of 2 submitted attempts',
  String(await textOf('[data-testid="results-showing"]')),
);
await setInput('[data-testid="results-filter-score"]', '90-100');
check(
  'Phase 3.6: 90–100% score filter keeps only the 100% attempt',
  (await countOf('.result-row')) === 1 &&
    (await exists('[data-testid="result-row-attempt-002"]')) &&
    (await textOf('[data-testid="result-score-attempt-002"]')) === '100%' &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 1 of 2 submitted attempts',
  String(await textOf('[data-testid="results-showing"]')),
);

await setInput('[data-testid="results-search"]', 'Fractions');
await setInput('[data-testid="results-filter-class"]', 'class-001');
await setInput('[data-testid="results-filter-subject"]', 'math');
await setInput('[data-testid="results-filter-test"]', 'test-001');
await setInput('[data-testid="results-filter-score"]', '0-49');
check(
  'Phase 3.6: search and all filters work together to show one attempt',
  (await countOf('.result-row')) === 1 &&
    (await exists('[data-testid="result-row-attempt-001"]')) &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 1 of 2 submitted attempts',
  String(await textOf('[data-testid="results-showing"]')),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-150-results-filtered');

await clickDomWait('[data-testid="result-row-attempt-001"]', 450);
const resultDetailText = String(await textOf('[data-testid="result-detail"]'));
check(
  'Phase 3.6: clicking a result row opens the read-only detail with all required facts',
  (await exists('[data-testid="result-detail"]')) &&
    (await exists('[data-testid="result-table"]')) === false &&
    (await exists('[data-testid="results-table"]')) === false &&
    (await exists('[data-testid="result-detail-back"]')) &&
    (await textOf('[data-testid="result-detail-student"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="result-detail-student-name"]')) === 'Maya Patel' &&
    (await textOf('[data-testid="result-detail-student-id"]')) === 'STU-1010' &&
    (await textOf('[data-testid="result-detail-class"]')) === 'Grade 5 Mathematics' &&
    (await textOf('[data-testid="result-detail-test"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="result-detail-test-title"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="result-detail-subject"]')) === 'Math' &&
    (await textOf('[data-testid="result-detail-status"]')) === 'Submitted' &&
    (await textOf('[data-testid="result-detail-score"]')) === '33%' &&
    (await textOf('[data-testid="result-detail-correct"]')) === '1' &&
    (await textOf('[data-testid="result-detail-incorrect"]')) === '1' &&
    (await textOf('[data-testid="result-detail-unanswered"]')) === '1' &&
    (await textOf('[data-testid="result-detail-total"]')) === '3' &&
    (await evaluate(`document.querySelector('[data-testid="result-detail-submitted"]')?.getAttribute('datetime')`)) === attempt001?.submittedAt &&
    /^[A-Z][a-z]{2} \d{1,2}, \d{4}/.test(String(await textOf('[data-testid="result-detail-submitted"]'))) &&
    (await countOf('[data-testid="result-detail"] input, [data-testid="result-detail"] textarea, [data-testid="result-detail"] select, [data-testid="result-detail"] [contenteditable="true"]')) === 0 &&
    (await countOf('[data-testid="result-detail"] details')) === 0 &&
    resultDetailText.includes('What is 12 × 12?') === false &&
    resultDetailText.includes('25% of 80') === false &&
    resultDetailText.includes('7 × 8') === false &&
    String(await textOf('[data-testid="result-detail-readonly"]')).includes('read-only'),
  JSON.stringify({ student: await textOf('[data-testid="result-detail-student"]'), test: await textOf('[data-testid="result-detail-test"]'), score: await textOf('[data-testid="result-detail-score"]'), controls: await countOf('[data-testid="result-detail"] input, [data-testid="result-detail"] textarea, [data-testid="result-detail"] select') }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-151-result-detail');
await clickDomWait('[data-testid="result-detail-back"]', 450);
check(
  'Phase 3.6: Back returns to Results and preserves search and filter state',
  (await exists('[data-testid="results-table"]')) &&
    (await exists('[data-testid="result-detail"]')) === false &&
    (await evaluate(`document.querySelector('[data-testid="results-search"]')?.value`)) === 'Fractions' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-class"]')?.value`)) === 'class-001' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-subject"]')?.value`)) === 'math' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-test"]')?.value`)) === 'test-001' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-score"]')?.value`)) === '0-49' &&
    (await countOf('.result-row')) === 1 &&
    (await exists('[data-testid="result-row-attempt-001"]')) &&
    (await textOf('[data-testid="results-showing"]')) === 'Showing 1 of 2 submitted attempts',
  JSON.stringify({ search: await evaluate(`document.querySelector('[data-testid="results-search"]')?.value`), rows: await countOf('.result-row') }),
);
await clickDomWait('[data-testid="results-filters-clear"]', 350);
check(
  'Phase 3.6: clearing filters after returning from detail shows both attempts again',
  (await countOf('.result-row')) === 2 &&
    (await evaluate(`document.querySelector('[data-testid="results-search"]')?.value`)) === '' &&
    (await evaluate(`document.querySelector('[data-testid="results-filter-score"]')?.value`)) === 'all',
  String(await countOf('.result-row')),
);

await clickDomWait('[data-testid="tab-dashboard"]', 400);
check(
  'Phase 3.6: Dashboard shows the submitted-attempt statistic from stored data',
  (await textOf('[data-testid="stat-submitted-attempts"]')) === '2' &&
    (await evaluate(`document.querySelector('[data-testid="tab-results"] .tab-count')?.textContent`)) === '2' &&
    (await textOf('[data-testid="results-total-count"]')) === null &&
    (await studentAttemptsStored()).length === 2,
  JSON.stringify({ stat: await textOf('[data-testid="stat-submitted-attempts"]'), tab: await evaluate(`document.querySelector('[data-testid="tab-results"] .tab-count')?.textContent`) }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-152-dashboard-submitted-attempts');

// No-student empty state with saved attempts preserved.
await clickDomWait('[data-testid="tab-students"]', 400);
await clickDomWait('[data-testid="student-delete-student-002"]', 300);
await clickDomWait('[data-testid="student-delete-confirm"]', 450);
await clickDomWait('[data-testid="student-delete-student-001"]', 300);
await clickDomWait('[data-testid="student-delete-confirm"]', 450);
const afterStudentDelete = await studentAttemptsStored();
check(
  'Deleting the students leaves an empty student list and keeps both attempts stored',
  (await textOf('[data-testid="student-count"]')) === '0 students' &&
    (await countOf('.student-card')) === 0 &&
    afterStudentDelete.length === 2 &&
    afterStudentDelete.every((attempt) => attempt.status === 'submitted'),
  JSON.stringify({ count: await textOf('[data-testid="student-count"]'), attempts: afterStudentDelete.length }),
);
await dismissNotice();

// Phase 3.6: submitted results survive deleted students with honest fallback labels.
await clickDomWait('[data-testid="tab-results"]', 400);
check(
  'Phase 3.6: Results keeps submitted attempts with missing-student fallbacks after student deletion',
  (await textOf('[data-testid="results-total-count"]')) === '2 submitted attempts' &&
    (await countOf('.result-row')) === 2 &&
    (await textOf('[data-testid="result-open-attempt-001"]')) === 'Student not found' &&
    (await textOf('[data-testid="result-student-number-attempt-001"]')) === 'Unknown' &&
    (await textOf('[data-testid="result-class-attempt-001"]')) === 'Unknown' &&
    (await textOf('[data-testid="result-test-attempt-001"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="result-subject-attempt-001"]')) === 'Math' &&
    (await textOf('[data-testid="result-score-attempt-001"]')) === '33%' &&
    (await evaluate(`document.querySelector('[data-testid="tab-results"] .tab-count')?.textContent`)) === '2' &&
    (await studentAttemptsStored()).length === 2,
  JSON.stringify({ total: await textOf('[data-testid="results-total-count"]'), student: await textOf('[data-testid="result-open-attempt-001"]') }),
);
await clickDomWait('[data-testid="result-row-attempt-001"]', 400);
check(
  'Phase 3.6: detail opens safely when the student and class records are missing',
  (await textOf('[data-testid="result-detail-student"]')) === 'Student not found' &&
    (await textOf('[data-testid="result-detail-student-id"]')) === 'Unknown' &&
    (await textOf('[data-testid="result-detail-class"]')) === 'Unknown' &&
    (await textOf('[data-testid="result-detail-test-title"]')) === 'Grade 5 Fractions Review' &&
    (await textOf('[data-testid="result-detail-subject"]')) === 'Math' &&
    (await textOf('[data-testid="result-detail-score"]')) === '33%' &&
    (await countOf('[data-testid="result-detail"] input, [data-testid="result-detail"] textarea, [data-testid="result-detail"] select')) === 0,
  JSON.stringify({ student: await textOf('[data-testid="result-detail-student"]'), klass: await textOf('[data-testid="result-detail-class"]'), test: await textOf('[data-testid="result-detail-test-title"]') }),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-153-result-detail-missing-student');
await clickDomWait('[data-testid="result-detail-back"]', 400);
await clickDomWait('[data-testid="tab-dashboard"]', 400);
check(
  'Phase 3.6: Dashboard submitted-attempt statistic stays 2 after student deletion',
  (await textOf('[data-testid="stat-submitted-attempts"]')) === '2' &&
    (await studentAttemptsStored()).length === 2,
  String(await textOf('[data-testid="stat-submitted-attempts"]')),
);
await clickDomWait('[data-testid="tab-student-tests"]', 400);
check(
  'Student tests tab shows an honest empty state when no students exist',
  (await exists('[data-testid="student-tests-no-students"]')) &&
    String(await textOf('[data-testid="student-tests-no-students"]')).includes('No students yet') &&
    (await exists('[data-testid="student-identity"]')) === false &&
    (await exists('[data-testid="student-test-dashboard"]')) === false &&
    (await studentAttemptsStored()).length === 2,
  String(await textOf('[data-testid="student-tests-no-students"]')).replace(/\s+/g, ' ').slice(0, 120),
);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(150);
await shot('teacher-126-no-students');

// Existing data stays intact after the student flow.
await clickDomWait('[data-testid="tab-tests"]', 400);
check(
  'Teacher tests remain intact after student deletion and attempts are still counted',
  (await exists('[data-testid="test-card-test-001"]')) &&
    (await exists('[data-testid="test-card-test-002"]')) &&
    (await textOf('[data-testid="test-status-test-001"]')) === 'Published' &&
    (await textOf('[data-testid="test-status-test-002"]')) === 'Published' &&
    (await textOf('[data-testid="test-total-count"]')) === '2 tests' &&
    (await textOf('[data-testid="test-published-count"]')) === '2 published' &&
    (await textOf('[data-testid="test-attempts-test-001"]')) === '1 submitted attempt' &&
    (await textOf('[data-testid="test-attempts-test-002"]')) === '1 submitted attempt' &&
    (await studentAttemptsStored()).length === 2,
  JSON.stringify({ tests: await textOf('[data-testid="test-total-count"]'), published: await textOf('[data-testid="test-published-count"]') }),
);
await clickDomWait('[data-testid="tab-bank"]', 400);
check(
  'Question Bank remains intact after the student test-taking flow',
  (await textOf('[data-testid="bank-total"]')) === '58 questions total' &&
    (await exists('[data-testid="question-row-math-13"]')) &&
    String(await textOf('[data-testid="question-row-math-13"]')).includes('What is 12 × 12?'),
  String(await textOf('[data-testid="bank-total"]')),
);
await clickDomWait('[data-testid="tab-classes"]', 400);
check(
  'Class Management remains intact after the student test-taking flow',
  (await exists('[data-testid="class-card-class-001"]')) &&
    String(await textOf('[data-testid="class-card-class-001"]')).includes('Grade 5 Mathematics') &&
    (await textOf('[data-testid="class-student-count-class-001"]')) === '0 students',
  String(await textOf('[data-testid="class-student-count-class-001"]')),
);
// Sign out, confirm the gate returns, and sign back in with the same account.
await clickDomWait('[data-testid="teacher-signout"]', 900);
await waitFor(() => exists('[data-testid="teacher-auth-screen"]'), 8000, 'sign-out gate');
check('Sign out returns to the sign-in gate and hides the dashboard', await exists('[data-testid="teacher-auth-screen"]') && !(await exists('[data-testid="tab-dashboard"]')) && !(await exists('[data-testid="auth-badge"]')));
const unauthenticatedStatus = (await fetch('http://127.0.0.1:8017/api/english/teacher/tests')).status;
check('Protected endpoint rejects a request without a session cookie', unauthenticatedStatus === 401, String(unauthenticatedStatus));
await setInput('[data-testid="teacher-auth-login"]', teacherEmail);
await setInput('[data-testid="teacher-auth-password"]', teacherPassword);
await clickDomWait('[data-testid="teacher-auth-submit"]', 900);
await waitFor(() => evaluate(`!!document.querySelector('[data-testid="tab-dashboard"]')`), 12000, 'dashboard after sign-in');
check('Signing in with the registered teacher account opens the dashboard again', await exists('[data-testid="tab-dashboard"]') && String(await textOf('[data-testid="auth-badge"]')).includes('Browser Check Teacher'));
// Signed-out session restore calls /api/auth/me; Chrome logs each expected 401 network response.
const unexpectedConsole = consoleMessages.filter((message) => !message.includes('Failed to load resource: the server responded with a status of 401 (Unauthorized)'));
check('no unexpected console errors or warnings were logged', unexpectedConsole.length === 0, JSON.stringify(unexpectedConsole).slice(0, 300));

console.log('EXPORT_FILE', EXPORT_PATH, existsSync(EXPORT_PATH) ? 'present' : 'missing');
console.log('CONSOLE_MESSAGES', JSON.stringify(consoleMessages, null, 2));
const failed = results.filter((r) => !r.ok);
console.log('CHECKS', JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.map((f) => f.name) }));
ws.close();
if (failed.length > 0) process.exitCode = 1;
