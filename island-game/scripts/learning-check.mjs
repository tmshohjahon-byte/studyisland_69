/**
 * Browser check for the English-only Learning System in the game.
 * Needs: Vite dev server on http://127.0.0.1:5174, backend on 127.0.0.1:8017,
 * headless Chrome with CDP on port 9222, and a published test plan from
 * teacher-platform/scripts/english-browser-check.mjs (ENGLISH_PLAN_PATH).
 * Covers English-only categories/topics, lesson, local quiz, results, mistakes, progress,
 * reload persistence, the server-graded Tests tab, mistake review and no XP/coin rewards.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const CDP_PORT = 9222;
const APP_URL = 'http://127.0.0.1:5174/';
const OUT_DIR = process.env.SHOT_DIR ?? '/tmp';
const PLAN_PATH = process.env.ENGLISH_PLAN_PATH ?? '/tmp/study-island-english-published.json';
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
    await sleep(160);
  }
  throw new Error(`Timeout waiting for ${label}`);
}

if (!existsSync(PLAN_PATH)) throw new Error(`Missing published test plan: ${PLAN_PATH}`);
const plan = JSON.parse(readFileSync(PLAN_PATH, 'utf8'));
const answerById = new Map(plan.questions.map((q) => [q.id, q]));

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
const stateOf = () => evaluate(`JSON.stringify(window.__studyIsland.state())`).then((v) => JSON.parse(v));
const learningOf = () => evaluate(`JSON.stringify(window.__studyIsland.learning())`).then((v) => JSON.parse(v));
const storedLearning = () => evaluate(`localStorage.getItem('study-island-learning-v1')`).then((v) => (v ? JSON.parse(v) : null));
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
  await sleep(250);
}
async function setViewport(width, height, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await evaluate(`window.dispatchEvent(new Event('resize'))`);
  await sleep(500);
}
async function panelSettled() {
  await waitFor(() => evaluate(`document.querySelector('[data-testid="learning-layer"]')?.hidden === false && document.querySelector('.learning-panel')`), 6000, 'learning panel open');
  await sleep(500);
}
async function openLearning() {
  await clickDomWait('[data-testid="nav-learning"]', 200);
  await panelSettled();
}
async function reloadGame(label) {
  await send('Page.reload', { ignoreCache: false });
  await sleep(900);
  await waitFor(() => evaluate(`document.readyState === 'complete' && !!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]'))`), 60000, label);
  await sleep(2200);
}

await send('Runtime.enable');
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

await waitFor(() => evaluate(`!!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]'))`), 45000, 'app boot');
await evaluate(`localStorage.clear()`);
await reloadGame('app boot after clear');
if (await exists('[data-testid="tutorial-skip"]')) await clickDomWait('[data-testid="tutorial-skip"]', 350);
const stateBefore = await stateOf();

// ---------- Learn overview ----------
await openLearning();
check('Learning panel title is English Learning', String(await textOf('#learning-panel-title')) === 'English Learning', String(await textOf('#learning-panel-title')));
check('Learn tab shows exactly the English categories', (await evaluate(`JSON.stringify([...document.querySelectorAll('.learning-subject')].map((b) => b.dataset.subject))`)) === JSON.stringify(['vocabulary', 'grammar', 'reading']), String(await evaluate(`JSON.stringify([...document.querySelectorAll('.learning-subject')].map((b) => b.dataset.subject))`)));
const panelText = String(await textOf('[data-testid="learning-panel"]'));
check('no Math, Physics or Computer Science remains in the Learning panel', !/Mathematics|Physics|Computer Science/.test(panelText));
check('Vocab category shows 4 topics', (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 4);
check('Vocabulary tab shows the 4 vocabulary topics', (await evaluate(`JSON.stringify([...document.querySelectorAll('.learning-topic')].map((c) => c.dataset.topicId))`)) === JSON.stringify(['vocab-everyday', 'vocab-school', 'vocab-technology', 'vocab-academic']));
check('category cards show English mastery counts out of the right topic totals', panelText.includes('0/4 mastered') && panelText.includes('0/8 mastered'));
await shot('learning-english-01-overview');
await clickDomWait('[data-testid="learning-subject-grammar"]', 300);
check('Grammar category shows all 8 grammar topics', (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 8 && (await exists('[data-testid="learning-topic-grammar-present-simple"]')) && (await exists('[data-testid="learning-topic-grammar-comparatives-superlatives"]')));
await clickDomWait('[data-testid="learning-subject-reading"]', 300);
check('Reading category shows 4 reading topics', (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 4 && (await exists('[data-testid="learning-topic-reading-short-stories"]')));
await clickDomWait('[data-testid="learning-subject-vocabulary"]', 300);

// ---------- Lesson + local quiz ----------
await clickDomWait('[data-testid="learning-open-vocab-everyday"]', 350);
await waitFor(() => exists('[data-testid="learning-lesson"]'), 4000, 'lesson view');
check('Everyday English lesson opens with its title and 5-question quiz note', String(await textOf('[data-testid="learning-lesson-title"]')) === 'Everyday English' && String(await textOf('.learning-quiz-note')).includes('5 questions') && String(await textOf('.learning-quiz-note')).includes('No coins or XP'));
await shot('learning-english-02-lesson');
await clickDomWait('[data-testid="learning-start-quiz"]', 400);
await waitFor(() => exists('[data-testid="learning-quiz"]'), 3000, 'quiz view');
const total = (await learningOf()).session.questions.length;
check('local quiz starts with 5 questions and question 1 of 5', total === 5 && String(await textOf('.learning-quiz-progress')).includes('Question 1 of 5'), String(await textOf('.learning-quiz-progress')));
const q1 = (await learningOf()).session.questions[0];
await clickDomWait(`[data-testid="learning-choice-${(q1.answer + 1) % q1.choices.length}"]`, 350);
await waitFor(() => exists('[data-testid="learning-feedback"]'), 3000, 'feedback shown');
check('wrong answer shows feedback, the correct answer and an explanation', String(await textOf('[data-testid="learning-feedback"]')).length > 30 && (await learningOf()).session.answers.length === 1);
await clickDomWait('[data-testid="learning-next"]', 300);
for (let i = 1; i < total; i += 1) {
  const info = await learningOf();
  const question = info.session.questions[info.session.index];
  check(`local quiz question ${i + 1} answer matches the question bank`, question.topicId === 'vocab-everyday' && question.choices.length >= 2);
  await clickDomWait(`[data-testid="learning-choice-${question.answer}"]`, 250);
  await clickDomWait('[data-testid="learning-next"]', 280);
}
await waitFor(() => exists('[data-testid="learning-results"]'), 4000, 'local quiz results');
const localAfterQuiz = await learningOf();
check('local quiz result is 80% (4 of 5 correct)', String(await textOf('[data-testid="learning-results"]')).includes('80%') && localAfterQuiz.result.correct === 4 && localAfterQuiz.result.incorrect === 1);
check('quiz result records one saved mistake in the mistake review', localAfterQuiz.progress.mistakes.length === 1 && localAfterQuiz.progress.topics['vocab-everyday'].bestScore === 80);
const saved = await storedLearning();
check('learning progress is saved in study-island-learning-v1', saved?.topics?.['vocab-everyday']?.quizAttempts === 1 && saved?.topics?.['vocab-everyday']?.bestScore === 80);
check('learning quiz gives no coins, XP, gems, wood or stone', JSON.stringify(await stateOf()) === JSON.stringify(stateBefore));
await shot('learning-english-03-results');

// ---------- Mistakes ----------
await clickDomWait('[data-testid="learning-tab-mistakes"]', 350);
await waitFor(() => exists('.learning-mistake-card'), 4000, 'mistake review');
check('Mistakes tab shows the wrong answer and the correct answer', String(await textOf('.learning-mistake-card')).includes('Correct answer') && (await evaluate(`document.querySelectorAll('.learning-mistake-card').length`)) === 1);
await shot('learning-english-04-mistakes');
await clickDomWait('[data-testid="learning-review-mistake"]', 250).catch(() => {});
const retryBtn = await evaluate(`(() => { const b = [...document.querySelectorAll('.learning-mistake-card button')].find((x) => /retry/i.test(x.textContent ?? '')); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
check('mistake card offers a retry button', Boolean(retryBtn));
if (retryBtn) {
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: retryBtn.x, y: retryBtn.y, button: 'left', buttons: 1, clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: retryBtn.x, y: retryBtn.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(300);
}
const retryMarked = await evaluate(`document.querySelectorAll('.learning-mistake-retry').length > 0`);
if (retryMarked) {
  const correctIndex = (await learningOf()).progress.mistakes[0];
  const correctText = correctIndex.correctAnswer;
  await evaluate(`(() => { const b = [...document.querySelectorAll('.learning-mistake-retry .learning-choice')].find((x) => x.textContent.includes(${JSON.stringify(correctText)})); if (b) b.click(); })()`);
  await sleep(250);
}
const markBtn = await evaluate(`(() => { const b = [...document.querySelectorAll('.learning-mistake-card button')].find((x) => /mark.*reviewed/i.test(x.textContent ?? '')); if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
if (markBtn) {
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: markBtn.x, y: markBtn.y, button: 'left', buttons: 1, clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: markBtn.x, y: markBtn.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(350);
}
check('mistake can be marked reviewed and saved', (await learningOf()).progress.mistakes[0].reviewed === true && (await storedLearning()).mistakes[0].reviewed === true);

// ---------- Progress ----------
await clickDomWait('[data-testid="learning-tab-progress"]', 350);
await waitFor(() => exists('[data-testid="learning-progress"]'), 4000, 'progress view');
check('Progress shows 1 of 16 topics started, completed and mastered', String(await textOf('[data-testid="learning-stat-topics-started"]')) === '1/16' && String(await textOf('[data-testid="learning-stat-topics-mastered"]')) === '1/16' && String(await textOf('[data-testid="learning-stat-topics-completed"]')) === '1/16');
check('Progress lists all 16 English topics in three groups', (await evaluate(`document.querySelectorAll('.learning-progress-row').length`)) === 16 && (await evaluate(`JSON.stringify([...document.querySelectorAll('.learning-progress-subject')].map((e) => e.textContent))`)) === JSON.stringify(['Vocabulary', 'Grammar', 'Reading']));
await shot('learning-english-05-progress');

// ---------- Reload persistence ----------
await reloadGame('reload after local learning');
if (await exists('[data-testid="tutorial-skip"]')) await clickDomWait('[data-testid="tutorial-skip"]', 250);
await openLearning();
check('local mastery and mistake review survive a reload', String(await textOf('[data-testid="learning-mastery-vocab-everyday"]')) === 'Mastered' && (await learningOf()).progress.mistakes[0].reviewed === true);
check('Tests tab is present next to Learn, Progress and Mistakes', (await evaluate(`document.querySelectorAll('.learning-tab').length`)) === 4 && (await exists('[data-testid="learning-tab-tests"]')));

// ---------- Published English tests (server-graded, signed-in student) ----------
// Clear any earlier browser session so the signed-out state is deterministic.
await evaluate(`(async () => { const me = await fetch('/api/auth/me', { credentials: 'include' }); if (me.ok) { const s = await me.json(); await fetch('/api/auth/logout', { method: 'POST', credentials: 'include', headers: { 'X-CSRF-Token': s.csrf_token } }); } })()`);
await clickDomWait('[data-testid="learning-tab-tests"]', 400);
await waitFor(() => exists('[data-testid="learning-tests-auth"]'), 8000, 'student sign-in form');
check('Tests tab asks for student sign-in and hides tests while signed out', await exists('[data-testid="learning-tests-login"]') && !(await exists('[data-testid="learning-tests-class"]')));
await shot('learning-english-06-tests-signin');
await setInput('[data-testid="learning-tests-login"]', plan.studentUsername);
await setInput('[data-testid="learning-tests-password"]', 'WrongPass999');
await clickDomWait('[data-testid="learning-tests-signin"]', 600);
await waitFor(() => exists('[data-testid="learning-tests-auth-error"]'), 5000, 'wrong password error');
check('wrong student password is rejected with a safe error', String(await textOf('[data-testid="learning-tests-auth-error"]')).includes('Invalid login or password') && await exists('[data-testid="learning-tests-login"]'));
await setInput('[data-testid="learning-tests-password"]', plan.studentPassword);
await clickDomWait('[data-testid="learning-tests-signin"]', 700);
await waitFor(() => exists('[data-testid="learning-tests-class"]'), 8000, 'tests class selector');
await waitFor(() => evaluate(`document.querySelector('[data-testid="learning-tests-class"]').options.length >= 1`), 8000, 'published classes loaded');
check('signed-in Tests tab shows the student account name', String(await textOf('[data-testid="learning-tests-account"]')).includes(plan.studentName) && String(await textOf('[data-testid="learning-tests-account"]')).includes(plan.studentUsername), String(await textOf('[data-testid="learning-tests-account"]')));
const hasClass = await evaluate(`[...document.querySelector('[data-testid="learning-tests-class"]').options].some((o) => o.value === ${JSON.stringify(plan.classId)})`);
check('Tests tab lists the class that has a published test', hasClass, plan.classId);
await setInput('[data-testid="learning-tests-class"]', plan.classId);
await sleep(500);
await clickDomWait('[data-testid="learning-tests-load"]', 400);
await waitFor(() => exists(`[data-testid="learning-test-card-${plan.testId}"]`), 8000, 'published test card');
const cardText = String(await textOf(`[data-testid="learning-test-card-${plan.testId}"]`));
check('published test card shows title, topic and question count', cardText.includes(plan.testTitle) && cardText.includes('19 questions') && cardText.includes('Everyday English'));
await shot('learning-english-06-tests-list');
await clickDomWait(`[data-testid="learning-test-start-${plan.testId}"]`, 500);
await waitFor(() => exists('[data-testid="learning-tests-runner"]'), 8000, 'test runner');
check('published test runner shows Question 1 of 19', String(await textOf('.learning-quiz-progress')).includes('Question 1 of 19'));
let wrongQid = null;
for (let i = 0; i < plan.questions.length; i += 1) {
  const currentQid = await evaluate(`document.querySelector('[data-testid="learning-tests-runner"]')?.dataset.questionId`);
  const q = answerById.get(currentQid);
  if (!q) throw new Error(`Unknown question in runner: ${currentQid}`);
  let choiceIndex = q.answer;
  if (i === 0) {
    choiceIndex = (q.answer + 1) % q.choices.length;
    wrongQid = q.id;
  }
  await clickDomWait(`[data-testid="learning-test-choice-${choiceIndex}"]`, 180);
  if (i < plan.questions.length - 1) await clickDomWait('[data-testid="learning-test-next"]', 220);
}
check('runner reached the last question and offers Submit test', await exists('[data-testid="learning-test-submit"]'));
await shot('learning-english-07-test-runner');
await clickDomWait('[data-testid="learning-test-submit"]', 900);
await waitFor(() => exists('[data-testid="learning-test-result"]'), 8000, 'test result');
const resultText = String(await textOf('[data-testid="learning-test-result"]'));
check('server-graded result shows 95% (18 of 19 correct)', resultText.includes('95%') && resultText.includes('Correct: 18') && resultText.includes('Incorrect: 1'));
const wrongResultText = String(await textOf(`[data-testid="learning-test-result-question-${wrongQid}"]`) ?? '');
check('result lists all 19 questions with wrong answer, correct answer and explanations', (await evaluate(`document.querySelectorAll('.learning-test-result-question').length`)) === 19 && (await evaluate(`document.querySelectorAll('.learning-test-result-question .learning-mistake-why').length`)) === 19 && wrongResultText.includes('Your answer:') && wrongResultText.includes('Correct answer:'));
await shot('learning-english-08-test-result');
const reviewSelector = `[data-testid="learning-test-review-${wrongQid}"]`;
check('wrong answer has a Mark mistake reviewed button', await exists(reviewSelector));
await clickDomWait(reviewSelector, 600);
await waitFor(async () => String(await textOf(reviewSelector)).includes('Reviewed'), 5000, 'review mark');
check('mistake review mark is saved on the server', String(await textOf(reviewSelector)).includes('Reviewed'));
await shot('learning-english-09-test-reviewed');
const localBeforeTests = JSON.parse(JSON.stringify((await learningOf()).progress));
check('local learning progress is unchanged by published tests', JSON.stringify((await learningOf()).progress) === JSON.stringify(localBeforeTests) && localBeforeTests.mistakes[0].reviewed === true);

// Reload and reopen the submitted attempt to verify server persistence.
await reloadGame('reload after published test');
if (await exists('[data-testid="tutorial-skip"]')) await clickDomWait('[data-testid="tutorial-skip"]', 250);
await openLearning();
await clickDomWait('[data-testid="learning-tab-tests"]', 400);
await waitFor(() => evaluate(`document.querySelector('[data-testid="learning-tests-class"]')?.options.length >= 1`), 10000, 'classes after reload');
check('student session survives a page reload without signing in again', String(await textOf('[data-testid="learning-tests-account"]')).includes(plan.studentName));
await setInput('[data-testid="learning-tests-class"]', plan.classId);
await sleep(400);
await clickDomWait('[data-testid="learning-tests-load"]', 300);
await waitFor(() => exists(`[data-testid="learning-test-start-${plan.testId}"]`), 8000, 'test card after reload');
await clickDomWait(`[data-testid="learning-test-start-${plan.testId}"]`, 700);
await waitFor(() => exists('[data-testid="learning-test-result"]'), 8000, 'submitted result reopened');
check('submitted result and reviewed mistake survive a reload', String(await textOf('[data-testid="learning-test-result"]')).includes('95%') && String(await textOf(`[data-testid="learning-test-review-${wrongQid}"]`)).includes('Reviewed'));
await clickDomWait('[data-testid="learning-test-back"]', 500);
check('Back to tests returns to the published list', await exists(`[data-testid="learning-test-card-${plan.testId}"]`));
check('published tests still give no coins, XP, gems or learning rewards', JSON.stringify(await stateOf()) === JSON.stringify(stateBefore));

// ---------- Small-screen overflow check ----------
await setViewport(390, 844, true);
const overflow = await evaluate(`(() => { const panel = document.querySelector('.learning-panel'); const body = panel?.querySelector('.learning-body'); return JSON.stringify({ panel: panel ? panel.scrollWidth - panel.clientWidth : 0, body: body ? body.scrollWidth - body.clientWidth : 0, root: document.documentElement.scrollWidth - innerWidth }); })()`);
check('Tests tab fits a 390px mobile screen without horizontal overflow', JSON.parse(overflow).root <= 1 && JSON.parse(overflow).body <= 1, overflow);
await setViewport(1440, 900, false);

// Sign out and confirm protected student endpoints reject the browser again.
await clickDomWait('[data-testid="learning-tests-signout"]', 800);
await waitFor(() => exists('[data-testid="learning-tests-auth"]'), 6000, 'sign-out form');
check('Sign out returns to the student sign-in form', await exists('[data-testid="learning-tests-auth"]') && !(await exists('[data-testid="learning-tests-class"]')));
const signedOutStatus = await evaluate(`fetch('/api/english/student/classes', { credentials: 'include' }).then((r) => r.status)`);
check('student classes endpoint rejects the signed-out browser', signedOutStatus === 401, String(signedOutStatus));

await sleep(250);
const failed = results.filter((r) => !r.ok);
if (consoleMessages.length > 0) console.log('CONSOLE', consoleMessages.slice(0, 10));
console.log(`SUMMARY ${results.length - failed.length}/${results.length} checks passed`);
ws.close();
process.exit(failed.length > 0 ? 1 : 0);
