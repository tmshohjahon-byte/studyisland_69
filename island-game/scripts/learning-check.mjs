/**
 * Browser, integration and responsive check for Game Phase 2: Learning System.
 * Needs: Vite dev server on http://127.0.0.1:5174 and headless Chrome with CDP on port 9222.
 * It uses real clicks on the HUD, the Learning Panel, lessons, quizzes, mistake review, progress,
 * reset confirmation and the 3D world, then checks persistence and five screen sizes.
 * Screenshots go to SHOT_DIR (default /tmp). Exit code 1 on failure.
 */
import { writeFileSync } from 'node:fs';

const CDP_PORT = 9222;
const APP_URL = 'http://127.0.0.1:5174/';
const OUT_DIR = process.env.SHOT_DIR ?? '/tmp';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

const stateOf = () => evaluate(`JSON.stringify(window.__studyIsland.state())`).then((s) => JSON.parse(s));
const questsOf = () => evaluate(`JSON.stringify(window.__studyIsland.quests())`).then((s) => JSON.parse(s));
const learningOf = () => evaluate(`JSON.stringify(window.__studyIsland.learning())`).then((s) => JSON.parse(s));
const storedLearning = () => evaluate(`localStorage.getItem('study-island-learning-v1')`).then((s) => (s ? JSON.parse(s) : null));
const textOf = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent ?? null`);
const exists = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}) !== null`);
const boxOf = (selector) =>
  evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; el.scrollIntoView({ block: 'center', inline: 'center' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
const viewOf = () => evaluate(`JSON.stringify(window.__studyIsland.view())`).then((v) => JSON.parse(v));

async function shot(name) {
  const res = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${OUT_DIR}/${name}.png`, Buffer.from(res.data, 'base64'));
  console.log('SHOT', name);
}

async function mouseMove(p) {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y });
}

async function clickAt(p, settle = 350) {
  await mouseMove(p);
  await sleep(110);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
  await sleep(45);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(settle);
}

async function clickDomWait(selector, settle = 260) {
  const box = await boxOf(selector);
  if (!box) throw new Error(`No element for click: ${selector}`);
  await clickAt(box, settle);
}

async function pressEscape() {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
}

async function dragMouse(from, to, steps = 10) {
  await mouseMove(from);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: from.x, y: from.y, button: 'left', buttons: 1, clickCount: 1 });
  for (let i = 1; i <= steps; i += 1) {
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: from.x + ((to.x - from.x) * i) / steps,
      y: from.y + ((to.y - from.y) * i) / steps,
      button: 'left',
      buttons: 1,
    });
    await sleep(25);
  }
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: to.x, y: to.y, button: 'left', buttons: 0, clickCount: 1 });
}

async function dblclickSky() {
  const sky = { x: 720, y: 50 };
  await mouseMove(sky);
  for (let i = 0; i < 2; i += 1) {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sky.x, y: sky.y, button: 'left', buttons: 1, clickCount: i + 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sky.x, y: sky.y, button: 'left', buttons: 0, clickCount: i + 1 });
    await sleep(70);
  }
  await sleep(400);
}

async function setViewport(width, height, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await evaluate(`window.dispatchEvent(new Event('resize'))`);
  await sleep(650);
}

const layerOpen = () => evaluate(`document.querySelector('[data-testid="learning-layer"]')?.hidden === false`);
const layerClosed = () => evaluate(`document.querySelector('[data-testid="learning-layer"]')?.hidden === true`);

async function waitForLearningPanelSettled() {
  await waitFor(
    () =>
      evaluate(`(() => {
        if (document.querySelector('[data-testid="learning-layer"]')?.hidden !== false) return false;
        const panel = document.querySelector('.learning-panel');
        if (!panel) return false;
        const t = getComputedStyle(panel).transform;
        return t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
      })()`),
    6000,
    'learning panel entrance animation',
  );
  await sleep(60);
}

async function openLearning() {
  await clickDomWait('[data-testid="nav-learning"]', 200);
  await waitForLearningPanelSettled();
}

async function reloadGame(label) {
  await send('Page.reload', { ignoreCache: false });
  await sleep(1000);
  await waitFor(
    () => evaluate(`document.readyState === 'complete' && !!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]'))`),
    60000,
    label,
  );
  await sleep(3200);
}

async function scrollBodyTop() {
  await evaluate(`(() => { const b = document.querySelector('.learning-body'); if (b) b.scrollTop = 0; })()`);
  await sleep(60);
}

/** Checks that each selected element can be scrolled into view and hit at its center. */
async function controlChecks(selectors) {
  return evaluate(`(() => {
    const panel = document.querySelector('[data-testid="learning-panel"]');
    const body = panel?.querySelector('.learning-body');
    if (!panel) return JSON.stringify([{ sel: 'panel', ok: false }]);
    const out = [];
    for (const sel of ${JSON.stringify(selectors)}) {
      const els = [...panel.querySelectorAll(sel)];
      if (els.length === 0) { out.push({ sel, count: 0, ok: false }); continue; }
      for (const el of els) {
        el.scrollIntoView({ block: 'center', inline: 'nearest' });
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const hit = document.elementFromPoint(cx, cy);
        const inViewport = r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1;
        const widthOk = !body || !body.contains(el) || r.width <= body.clientWidth + 1;
        const hitOk = !!hit && (hit === el || el.contains(hit));
        const minSize = Math.min(r.width, r.height) >= 28;
        out.push({ sel, count: els.length, w: Math.round(r.width), h: Math.round(r.height), ok: inViewport && widthOk && hitOk && minSize, inViewport, widthOk, hitOk, minSize });
      }
    }
    return JSON.stringify(out);
  })()`).then((v) => JSON.parse(v));
}

// ---------- layout reports for responsive checks ----------

async function baseReport(viewport, view) {
  const raw = await evaluate(`(() => {
    const panel = document.querySelector('[data-testid="learning-panel"]');
    const overlay = document.querySelector('[data-testid="learning-layer"]');
    if (!panel || !overlay || overlay.hidden) return null;
    const R = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
    const inside = (r) => !!r && r.l >= -1 && r.t >= -1 && r.r <= innerWidth + 1 && r.b <= innerHeight + 1;
    const hit = (el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
      const h = document.elementFromPoint(x, y);
      return !!h && (h === el || el.contains(h));
    };
    const headerEl = panel.querySelector('.learning-header');
    const tabsEl = panel.querySelector('.learning-tabs');
    const bodyEl = panel.querySelector('.learning-body');
    const footerEl = panel.querySelector('.learning-footer');
    const header = R(headerEl);
    const tabs = R(tabsEl);
    const body = R(bodyEl);
    const footer = R(footerEl);
    const p = R(panel);
    const close = panel.querySelector('[data-testid="learning-close"]');
    const back = panel.querySelector('[data-testid="learning-back"]');
    const tabEls = [...panel.querySelectorAll('.learning-tab')];
    const overlap = (a, b) => (a && b ? Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t)) : 0);
    const overlaps = [['header/tabs', overlap(header, tabs)], ['tabs/body', overlap(tabs, body)], ['body/footer', overlap(body, footer)]].filter(([, v]) => v > 1).map(([k]) => k);
    return JSON.stringify({
      viewport: '${viewport}', view: '${view}',
      panel: p, header, tabs, body, footer,
      panelInside: inside(p),
      closeInside: inside(R(close)), closeHit: hit(close),
      backInside: inside(R(back)), backHit: hit(back),
      tabInside: tabEls.length === 3 && tabEls.every((el) => inside(R(el))),
      tabsHit: tabEls.length === 3 && tabEls.every(hit),
      overlaps,
      panelOverflow: panel.scrollWidth - panel.clientWidth,
      bodyOverflow: bodyEl ? bodyEl.scrollWidth - bodyEl.clientWidth : 0,
      rootScroll: document.documentElement.scrollWidth,
      iw: innerWidth, ih: innerHeight,
      openPanels: document.querySelectorAll('.overlay:not([hidden]) .panel').length,
    });
  })()`);
  const report = raw ? JSON.parse(raw) : null;
  if (!report) return null;
  const baseOk = report.panelInside && report.rootScroll <= report.iw && report.panelOverflow <= 1 && report.bodyOverflow <= 1 && report.overlaps.length === 0 && report.openPanels === 1;
  const controlsOk = report.closeInside && report.closeHit && report.backInside && report.backHit && report.tabInside && report.tabsHit;
  return { ...report, baseOk, controlsOk };
}

async function metrics(view) {
  const raw = await evaluate(`(() => {
    const panel = document.querySelector('[data-testid="learning-panel"]');
    const bodyEl = panel?.querySelector('.learning-body');
    if (!panel || !bodyEl) return null;
    const bodyR = bodyEl.getBoundingClientRect();
    const withinBodyWidth = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= bodyR.left - 1 && r.right <= bodyR.right + 1; };
    const font = (sel) => { const el = panel.querySelector(sel); return el ? parseFloat(getComputedStyle(el).fontSize) : 0; };
    const cards = [...panel.querySelectorAll('.learning-subject, .learning-topic, .learning-stat, .learning-progress-row, .learning-mistake-card, .learning-lesson, .learning-quiz, .learning-results')];
    const badCards = cards.filter((el) => !withinBodyWidth(el)).map((el) => el.className).slice(0, 5);
    return JSON.stringify({
      view: '${view}',
      cardCount: cards.length,
      cardsWidthOk: cards.length > 0 && badCards.length === 0,
      badCards,
      subjectTitle: font('.subject-title'),
      topicTitle: font('.learning-topic-title'),
      topicDesc: font('.learning-topic-desc'),
      lessonTitle: font('.learning-lesson-title'),
      paragraph: font('.learning-paragraph'),
      objective: font('.learning-objectives li'),
      exampleLine: font('.learning-example-line'),
      question: font('.learning-question'),
      choice: font('.learning-choice'),
      statValue: font('.learning-stat-value'),
      statLabel: font('.learning-stat-label'),
      facts: font('.learning-progress-facts'),
      mistakeQuestion: font('.learning-mistake-question'),
      mistakeWhy: font('.learning-mistake-why'),
      subjectCount: panel.querySelectorAll('.learning-subject').length,
      topicCount: panel.querySelectorAll('.learning-topic').length,
      statCount: panel.querySelectorAll('.learning-stat').length,
      progressRowCount: panel.querySelectorAll('.learning-progress-row').length,
      mistakeCardCount: panel.querySelectorAll('.learning-mistake-card').length,
      lessonSections: panel.querySelectorAll('.learning-section').length,
      lessonExamples: panel.querySelectorAll('.learning-example').length,
      lessonObjectives: panel.querySelectorAll('.learning-objectives li').length,
      questionCount: panel.querySelectorAll('.learning-choice').length,
      quizDots: panel.querySelectorAll('.learning-dot').length,
      startQuizVisible: !!panel.querySelector('[data-testid="learning-start-quiz"]'),
      resetStartVisible: !!panel.querySelector('[data-testid="learning-reset-start"]'),
      feedbackVisible: !!panel.querySelector('[data-testid="learning-feedback"]'),
      feedbackText: panel.querySelector('[data-testid="learning-feedback"]')?.textContent?.length ?? 0,
      nextVisible: !!panel.querySelector('[data-testid="learning-next"]'),
    });
  })()`);
  return raw ? JSON.parse(raw) : null;
}

function reportBase(viewport, view, base) {
  check(
    `${viewport} ${view}: Learning panel fits the screen, scrolls safely and has no overlapping panel areas`,
    Boolean(base) && base.baseOk,
    JSON.stringify(base ? { baseOk: base.baseOk, panelInside: base.panelInside, rootScroll: base.rootScroll, iw: base.iw, panelOverflow: base.panelOverflow, bodyOverflow: base.bodyOverflow, overlaps: base.overlaps, openPanels: base.openPanels } : null),
  );
  check(
    `${viewport} ${view}: close, tab and Back controls are inside the panel and not blocked`,
    Boolean(base) && base.controlsOk,
    JSON.stringify(base ? { controlsOk: base.controlsOk, closeInside: base.closeInside, closeHit: base.closeHit, backInside: base.backInside, backHit: base.backHit, tabInside: base.tabInside, tabsHit: base.tabsHit } : null),
  );
}

await send('Runtime.enable');
await send('Page.enable');
await send('Log.enable');
await setViewport(1440, 900, false);

await waitFor(
  () => evaluate(`!!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]'))`),
  45000,
  'app boot',
);
await sleep(500);
await evaluate(`localStorage.clear()`);
await reloadGame('app boot after clear');

// ================= 1. FRESH STATE, TUTORIAL AND LEARNING BUTTON =================
check(
  'fresh island still shows the welcome guide at step 1 of 4',
  (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === false`)) &&
    (await textOf('.tutorial-panel .panel-sub')) === 'Step 1 of 4',
  String(await textOf('.tutorial-panel .panel-sub')),
);
await clickDomWait('[data-testid="tutorial-skip"]', 400);
const freshState = await stateOf();
check(
  'tutorial skip works and the fresh island starts with the saved default values',
  (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) &&
    freshState.coins === 45 && freshState.xp === 0 && freshState.level === 1 &&
    (await storedLearning()) === null,
  JSON.stringify({ coins: freshState.coins, xp: freshState.xp, level: freshState.level }),
);

const navInfo = await evaluate(
  `JSON.stringify([...document.querySelectorAll('.hud .nav-btn')].map((b) => ({ feature: b.dataset.feature, label: b.querySelector('.nav-label')?.textContent, testid: b.dataset.testid, icon: !!b.querySelector('.nav-icon svg') })))`,
).then((v) => JSON.parse(v));
check(
  'left navigation has a live Learning button in the expected order with an icon',
  navInfo.map((b) => b.feature).join(',') === 'game,learning,league,friends,club,daily' &&
    navInfo.some((b) => b.feature === 'learning' && b.label === 'Learning' && b.testid === 'nav-learning' && b.icon) &&
    navInfo.every((b) => b.icon && b.label.length > 1),
  JSON.stringify(navInfo.map((b) => `${b.feature}:${b.label}`)),
);
check(
  'the Learning button is reachable and no placeholder layer or Learning layer is open yet',
  (await evaluate(`(() => { const b = document.querySelector('[data-testid="nav-learning"]'); b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!hit && (hit === b || b.contains(hit)); })()`)) &&
    (await layerClosed()) &&
    (await evaluate(`window.__studyIsland.currentFeature() === null`)),
);

// ================= 2. OPEN / CLOSE PATHS =================
await openLearning();
check(
  'Learning button opens the Learning Panel at the Learn overview',
  (await layerOpen()) &&
    (await exists('[data-testid="learning-panel"]')) &&
    (await textOf('#learning-panel-title')) === 'Learning' &&
    (await textOf('.learning-panel .panel-sub')) === 'Lessons, quizzes, progress and mistake review.' &&
    (await exists('.learning-tab.active[data-testid="learning-tab-learn"]')) &&
    (await evaluate(`document.querySelector('[data-testid="nav-learning"]')?.classList.contains('active') === true`)) &&
    (await evaluate(`window.__studyIsland.currentFeature() === 'learning'`)) &&
    (await learningOf()).panelOpen === true,
);
check(
  'open Learning Panel blocks clicks on the HUD behind it',
  await evaluate(`(() => { const r = document.querySelector('[data-testid="study-btn"]').getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(hit && hit.closest('[data-testid="learning-layer"]')); })()`),
);
await shot('learning-01-panel-learn-1440');

await clickDomWait('[data-testid="learning-close"]', 280);
const closedX = (await layerClosed()) && (await evaluate(`window.__studyIsland.currentFeature() === null`)) && (await evaluate(`document.querySelectorAll('.nav-btn.active').length === 0`));
await openLearning();
await pressEscape();
await sleep(280);
const closedEsc = (await layerClosed()) && (await evaluate(`window.__studyIsland.currentFeature() === null`));
await openLearning();
const backdropHit = await evaluate(`document.elementFromPoint(8, 8)?.closest('[data-testid="learning-layer"]') !== null`);
await clickAt({ x: 8, y: 8 }, 280);
const closedBackdrop = backdropHit && (await layerClosed());
await openLearning();
await clickDomWait('[data-testid="learning-back"]', 280);
const closedBack = (await layerClosed()) && (await evaluate(`document.querySelectorAll('.nav-btn.active').length === 0`));
check(
  'Learning Panel closes with X, Escape, backdrop click and Back, and clears the menu highlight',
  closedX && closedEsc && closedBackdrop && closedBack,
  JSON.stringify({ closedX, closedEsc, closedBackdrop, closedBack }),
);
check('closing the panel clears the quiz session without deleting saved progress', (await learningOf()).session === null && (await storedLearning()) === null);

// ================= 3. SUBJECTS AND TOPICS =================
await openLearning();
const subjectIds = await evaluate(`JSON.stringify([...document.querySelectorAll('.learning-subject')].map((b) => b.dataset.subject))`).then((v) => JSON.parse(v));
check(
  'Learn view shows the four subjects with Mathematics selected by default',
  JSON.stringify(subjectIds) === JSON.stringify(['math', 'physics', 'computer-science', 'english']) &&
    (await evaluate(`document.querySelector('.learning-subject.active')?.dataset.subject === 'math'`)),
  JSON.stringify(subjectIds),
);
check(
  'Mathematics shows three topic cards with Not Started mastery badges and Open lesson buttons',
  (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 3 &&
    (await exists('[data-testid="learning-topic-math-algebra"]')) &&
    (await exists('[data-testid="learning-topic-math-linear-equations"]')) &&
    (await exists('[data-testid="learning-topic-math-geometry"]')) &&
    (await textOf('[data-testid="learning-mastery-math-algebra"]')) === 'Not Started' &&
    String(await textOf('[data-testid="learning-topic-math-linear-equations"]')).includes('Recommended after: Algebra Basics') &&
    (await exists('[data-testid="learning-open-math-algebra"]')),
);

await clickDomWait('[data-testid="learning-subject-physics"]', 280);
check(
  'choosing Physics swaps the topic cards to the Physics topics',
  (await evaluate(`document.querySelector('.learning-subject.active')?.dataset.subject === 'physics'`)) &&
    (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 3 &&
    (await exists('[data-testid="learning-topic-physics-motion"]')) &&
    (await exists('[data-testid="learning-topic-physics-forces"]')) &&
    (await exists('[data-testid="learning-topic-physics-energy"]')) &&
    (await exists('[data-testid="learning-topic-math-algebra"]')) === false,
);
await clickDomWait('[data-testid="learning-subject-computer-science"]', 280);
check(
  'choosing Computer Science shows its three topics and the recommended prerequisite hint',
  (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 3 &&
    (await exists('[data-testid="learning-topic-cs-programming"]')) &&
    (await exists('[data-testid="learning-topic-cs-python"]')) &&
    (await exists('[data-testid="learning-topic-cs-algorithms"]')) &&
    String(await textOf('[data-testid="learning-topic-cs-python"]')).includes('Recommended after: Programming Basics'),
);
await clickDomWait('[data-testid="learning-subject-english"]', 280);
check(
  'choosing English shows its three topics',
  (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 3 &&
    (await exists('[data-testid="learning-topic-english-vocabulary"]')) &&
    (await exists('[data-testid="learning-topic-english-grammar"]')) &&
    (await exists('[data-testid="learning-topic-english-reading"]')),
);
await clickDomWait('[data-testid="learning-subject-math"]', 280);
check('switching back to Mathematics restores the Math topic cards', (await exists('[data-testid="learning-open-math-algebra"]')) && (await evaluate(`document.querySelectorAll('.learning-topic').length`)) === 3);

// ================= 4. LESSON VIEW =================
const gameBeforeLearning = await stateOf();
await clickDomWait('[data-testid="learning-open-math-algebra"]', 380);
const afterLessonOpen = await learningOf();
check(
  'Open lesson shows the complete Algebra Basics lesson',
  (await exists('[data-testid="learning-lesson"]')) &&
    (await textOf('[data-testid="learning-lesson-title"]')) === 'Algebra Basics' &&
    (await evaluate(`document.querySelectorAll('.learning-objectives li').length`)) >= 2 &&
    (await evaluate(`document.querySelectorAll('.learning-section').length`)) >= 2 &&
    (await evaluate(`document.querySelectorAll('.learning-example').length`)) >= 1 &&
    (await evaluate(`document.querySelectorAll('.learning-key-concepts li').length`)) >= 2 &&
    (await exists('[data-testid="learning-start-quiz"]')) &&
    (await exists('[data-testid="learning-lesson-back"]')),
);
check(
  'opening a lesson marks it as started, saves the topic as Learning and leaves the lesson not yet completed',
  afterLessonOpen.progress.topics['math-algebra']?.lessonStarted === true &&
    afterLessonOpen.progress.topics['math-algebra']?.lessonCompleted === false &&
    afterLessonOpen.progress.topics['math-algebra']?.quizAttempts === 0 &&
    afterLessonOpen.progress.topics['math-algebra']?.bestScore === null &&
    (await textOf('[data-testid="learning-lesson"] .mastery-badge')) === 'Learning' &&
    (await storedLearning())?.version === 1 &&
    (await storedLearning())?.topics['math-algebra']?.lessonStarted === true,
  JSON.stringify(afterLessonOpen.progress.topics['math-algebra']),
);
check('opening the lesson gives no coins, XP or other game rewards', JSON.stringify(await stateOf()) === JSON.stringify(gameBeforeLearning));
await shot('learning-02-lesson-1440');

// Lesson back goes to the topic list without losing the started state.
await clickDomWait('[data-testid="learning-lesson-back"]', 300);
check(
  'Back to topics returns to the Learn overview and shows the topic as Learning',
  (await exists('[data-testid="learning-lesson"]')) === false &&
    (await textOf('[data-testid="learning-mastery-math-algebra"]')) === 'Learning' &&
    String(await textOf('[data-testid="learning-topic-progress-math-algebra"]')).includes('Lesson started'),
);
await clickDomWait('[data-testid="learning-open-math-algebra"]', 350);

// ================= 5. QUIZ: WRONG ANSWER, FEEDBACK, MISTAKE SAVE, DUPLICATE GUARD =================
await clickDomWait('[data-testid="learning-start-quiz"]', 380);
const quizStart = await learningOf();
const firstAttemptId = quizStart.session?.attemptId;
const firstQuestion = quizStart.session?.questions?.[0];
check(
  'Start Quiz opens one question at a time and completes the lesson without counting an attempt yet',
  (await exists('[data-testid="learning-quiz"]')) &&
    (await textOf('[data-testid="learning-quiz-progress"]')) === 'Question 1 of 5' &&
    (await textOf('[data-testid="learning-question"]')) === firstQuestion?.text &&
    (await evaluate(`document.querySelectorAll('.learning-choice').length`)) === firstQuestion?.choices.length &&
    (await exists('[data-testid="learning-feedback"]')) === false &&
    (await exists('[data-testid="learning-next"]')) === false &&
    quizStart.progress.topics['math-algebra']?.lessonCompleted === true &&
    quizStart.progress.topics['math-algebra']?.lessonStarted === true &&
    quizStart.progress.topics['math-algebra']?.quizAttempts === 0 &&
    quizStart.progress.topics['math-algebra']?.bestScore === null &&
    quizStart.progress.mistakes.length === 0,
  JSON.stringify({ attemptId: firstAttemptId, entry: quizStart.progress.topics['math-algebra'] }),
);

const wrongIndex = (firstQuestion.answer + 1) % firstQuestion.choices.length;
await clickDomWait(`[data-testid="learning-choice-${wrongIndex}"]`, 380);
const afterWrong = await learningOf();
const wrongFeedbackText = String(await textOf('[data-testid="learning-feedback"]'));
const savedMistake = afterWrong.progress.mistakes[0];
check(
  'a wrong answer shows feedback with the correct answer and the explanation',
  (await exists('[data-testid="learning-feedback"]')) &&
    wrongFeedbackText.includes('Not quite') &&
    wrongFeedbackText.includes(firstQuestion.choices[firstQuestion.answer]) &&
    wrongFeedbackText.includes(firstQuestion.explanation) &&
    String(await textOf('[data-testid="learning-wrong-note"]')).includes(firstQuestion.choices[wrongIndex]) &&
    afterWrong.feedback?.correct === false &&
    afterWrong.feedback?.selectedIndex === wrongIndex &&
    afterWrong.feedback?.correctIndex === firstQuestion.answer,
);
check(
  'all answer choices are disabled after answering so a second choice cannot be submitted',
  await evaluate(`[...document.querySelectorAll('.learning-choice')].every((b) => b.disabled === true) && document.querySelectorAll('.learning-choice').length === ${firstQuestion.choices.length}`),
);
await evaluate(`document.querySelector('[data-testid="learning-choice-${firstQuestion.answer}"]')?.click()`);
await sleep(150);
const afterDuplicate = await learningOf();
check(
  'an accidental second answer click does not add an answer or a second mistake',
  afterDuplicate.session.answers.length === 1 &&
    afterDuplicate.progress.mistakes.length === 1 &&
    afterDuplicate.feedback?.selectedIndex === wrongIndex &&
    afterDuplicate.feedback?.correct === false,
);
check(
  'the wrong answer is saved to Mistake Review immediately with question, topic, answers, explanation and timestamp',
  Boolean(savedMistake) &&
    savedMistake.questionId === firstQuestion.id &&
    savedMistake.topicId === 'math-algebra' &&
    savedMistake.attemptId === firstAttemptId &&
    savedMistake.selectedAnswer === firstQuestion.choices[wrongIndex] &&
    savedMistake.correctAnswer === firstQuestion.choices[firstQuestion.answer] &&
    savedMistake.explanation === firstQuestion.explanation &&
    savedMistake.reviewed === false &&
    !Number.isNaN(Date.parse(savedMistake.timestamp)) &&
    (await storedLearning())?.mistakes?.length === 1 &&
    (await storedLearning())?.mistakes?.[0]?.questionId === firstQuestion.id,
  JSON.stringify(savedMistake),
);
check(
  'mistake review stays separate from quiz scoring: unfinished quiz has no attempt, best or latest score',
  afterWrong.progress.topics['math-algebra']?.quizAttempts === 0 &&
    afterWrong.progress.topics['math-algebra']?.bestScore === null &&
    afterWrong.progress.topics['math-algebra']?.latestScore === null &&
    afterWrong.result === null &&
    JSON.stringify(await stateOf()) === JSON.stringify(gameBeforeLearning),
);
await evaluate(`document.querySelector('[data-testid="learning-feedback"]')?.scrollIntoView({ block: 'center' });`);
await sleep(120);
await shot('learning-03-quiz-feedback-1440');

// ================= 6. COMPLETE QUIZ 4/5 = 80% = MASTERED =================
await clickDomWait('[data-testid="learning-next"]', 320);
const stepTwo = await learningOf();
check(
  'Next question moves to question 2 with fresh choices and no feedback',
  (await textOf('[data-testid="learning-quiz-progress"]')) === 'Question 2 of 5' &&
    stepTwo.session?.index === 1 &&
    stepTwo.session?.answered === false &&
    stepTwo.feedback === null &&
    (await exists('[data-testid="learning-feedback"]')) === false &&
    (await textOf('[data-testid="learning-question"]')) === stepTwo.session?.questions?.[1]?.text,
);
let allCorrectFeedback = true;
let allExplanations = true;
let lastNextText = '';
for (let i = 1; i < 5; i += 1) {
  const cur = await learningOf();
  const question = cur.session.questions[cur.session.index];
  await clickDomWait(`[data-testid="learning-choice-${question.answer}"]`, 280);
  const fb = await learningOf();
  if (!(fb.feedback?.correct === true && String(await textOf('[data-testid="learning-feedback"]')).includes('Correct!') && String(await textOf('[data-testid="learning-feedback"]')).includes(question.explanation))) {
    allCorrectFeedback = false;
    allExplanations = false;
  }
  if (!(await textOf('[data-testid="learning-feedback"]')).includes(question.explanation)) allExplanations = false;
  lastNextText = String(await textOf('[data-testid="learning-next"]'));
  if (i < 4 && lastNextText !== 'Next question') allCorrectFeedback = false;
  await clickDomWait('[data-testid="learning-next"]', 360);
}
check('each correct answer gives positive feedback and its explanation', allCorrectFeedback && allExplanations);
check('the last question replaces Next with See results', lastNextText === 'See results', lastNextText);

const resultsState = await learningOf();
const resultLine = String(await textOf('[data-testid="learning-result-score"]'));
check(
  'the quiz result shows the final score, best/latest score and 80% Mastered status',
  (await exists('[data-testid="learning-results"]')) &&
    (await textOf('.learning-results .summary-circle')) === '4/5' &&
    resultLine.includes('4 of 5') &&
    resultLine.includes('80%') &&
    resultLine.includes('Best score: 80%') &&
    resultLine.includes('Latest: 80%') &&
    (await textOf('[data-testid="learning-result-mastery"]')) === 'Mastered' &&
    (await evaluate(`document.querySelectorAll('.learning-result-item').length`)) === 5 &&
    (await evaluate(`document.querySelectorAll('.learning-result-item.correct').length`)) === 4 &&
    (await evaluate(`document.querySelectorAll('.learning-result-item.wrong').length`)) === 1 &&
    (await exists('[data-testid="learning-retry"]')) &&
    (await exists('[data-testid="learning-topics-back"]')) &&
    (await exists('[data-testid="learning-go-mistakes"]')),
  JSON.stringify({ resultLine, mastery: await textOf('[data-testid="learning-result-mastery"]') }),
);
const entryAfterFirst = resultsState.progress.topics['math-algebra'];
check(
  'finishing the quiz records one attempt, best 80, latest 80, correct 4, incorrect 1 and a completed topic',
  resultsState.session?.completedAt !== null &&
    resultsState.result?.scorePercent === 80 &&
    entryAfterFirst?.lessonStarted === true &&
    entryAfterFirst?.lessonCompleted === true &&
    entryAfterFirst?.quizAttempts === 1 &&
    entryAfterFirst?.bestScore === 80 &&
    entryAfterFirst?.latestScore === 80 &&
    entryAfterFirst?.correctAnswers === 4 &&
    entryAfterFirst?.incorrectAnswers === 1 &&
    !Number.isNaN(Date.parse(entryAfterFirst?.lastAttemptAt ?? '')) &&
    (await storedLearning())?.topics['math-algebra']?.quizAttempts === 1 &&
    (await storedLearning())?.topics['math-algebra']?.bestScore === 80 &&
    resultsState.progress.mistakes.length === 1 &&
    (await evaluate(`window.__studyIsland.learning().currentQuestionAnswer === null`)),
  JSON.stringify({ entry: entryAfterFirst, stored: (await storedLearning())?.topics['math-algebra'] }),
);
check('Learning quizzes give no coins or XP (the Study reward save is unchanged)', JSON.stringify(await stateOf()) === JSON.stringify(gameBeforeLearning));
await evaluate(`document.querySelector('[data-testid="learning-results"]')?.scrollIntoView({ block: 'start' });`);
await sleep(100);
await shot('learning-04-results-1440');

// ================= 7. RETRY QUIZ: NEW ATTEMPT, LATEST 40, BEST 80 KEPT =================
await clickDomWait('[data-testid="learning-retry"]', 400);
const retryStart = await learningOf();
const retryAttemptId = retryStart.session?.attemptId;
check(
  'Retry starts a fresh quiz with a new attempt id, cleared answers and no result',
  (await exists('[data-testid="learning-quiz"]')) &&
    (await textOf('[data-testid="learning-quiz-progress"]')) === 'Question 1 of 5' &&
    retryAttemptId !== firstAttemptId &&
    retryStart.session?.index === 0 &&
    retryStart.session?.answers?.length === 0 &&
    retryStart.session?.answered === false &&
    retryStart.feedback === null &&
    retryStart.result === null &&
    retryStart.progress.topics['math-algebra']?.quizAttempts === 1 &&
    retryStart.progress.topics['math-algebra']?.bestScore === 80 &&
    (await exists('[data-testid="learning-feedback"]')) === false,
  JSON.stringify({ firstAttemptId, retryAttemptId, entry: retryStart.progress.topics['math-algebra'] }),
);
for (let i = 0; i < 5; i += 1) {
  const cur = await learningOf();
  const question = cur.session.questions[cur.session.index];
  const choice = i < 2 ? question.answer : (question.answer + 1) % question.choices.length;
  await clickDomWait(`[data-testid="learning-choice-${choice}"]`, 260);
  if (i < 4 && (await learningOf()).progress.topics['math-algebra']?.quizAttempts !== 1) {
    check('retry does not record an attempt before it finishes', false, JSON.stringify((await learningOf()).progress.topics['math-algebra']));
  }
  await clickDomWait('[data-testid="learning-next"]', 300);
}
const afterRetry = await learningOf();
const entryAfterRetry = afterRetry.progress.topics['math-algebra'];
const retryResultLine = String(await textOf('[data-testid="learning-result-score"]'));
check(
  'the retry result shows 2/5 = 40%, best 80% and latest 40%, and the topic stays Mastered',
  (await exists('[data-testid="learning-results"]')) &&
    (await textOf('.learning-results .summary-circle')) === '2/5' &&
    retryResultLine.includes('2 of 5') &&
    retryResultLine.includes('40%') &&
    retryResultLine.includes('Best score: 80%') &&
    retryResultLine.includes('Latest: 40%') &&
    (await textOf('[data-testid="learning-result-mastery"]')) === 'Mastered' &&
    (await evaluate(`document.querySelectorAll('.learning-result-item.wrong').length`)) === 3 &&
    afterRetry.result?.attemptId === retryAttemptId &&
    afterRetry.result?.scorePercent === 40,
  JSON.stringify({ retryResultLine, result: afterRetry.result }),
);
check(
  'the second attempt updates attempts, latest, answer totals and keeps best score while adding separate mistakes',
  entryAfterRetry?.quizAttempts === 2 &&
    entryAfterRetry?.bestScore === 80 &&
    entryAfterRetry?.latestScore === 40 &&
    entryAfterRetry?.correctAnswers === 6 &&
    entryAfterRetry?.incorrectAnswers === 4 &&
    afterRetry.progress.mistakes.length === 4 &&
    afterRetry.progress.mistakes.filter((m) => m.attemptId === firstAttemptId).length === 1 &&
    afterRetry.progress.mistakes.filter((m) => m.attemptId === retryAttemptId).length === 3 &&
    (await storedLearning())?.topics['math-algebra']?.quizAttempts === 2 &&
    (await storedLearning())?.topics['math-algebra']?.bestScore === 80 &&
    (await storedLearning())?.topics['math-algebra']?.latestScore === 40 &&
    JSON.stringify(await stateOf()) === JSON.stringify(gameBeforeLearning),
  JSON.stringify({ entry: entryAfterRetry, mistakes: afterRetry.progress.mistakes.length }),
);

// ================= 8. MISTAKE REVIEW =================
await clickDomWait('[data-testid="learning-go-mistakes"]', 350);
const mistakesInitial = await learningOf();
check(
  'Review mistakes opens the Mistakes tab with four saved mistakes',
  (await evaluate(`document.querySelector('.learning-tab.active')?.dataset.testid === 'learning-tab-mistakes'`)) &&
    (await textOf('[data-testid="learning-mistakes-summary"]')) === 'To review: 4 · Reviewed: 0 · Total: 4' &&
    (await evaluate(`document.querySelectorAll('.learning-mistake-card').length`)) === 4 &&
    (await textOf('.learning-tab.active .learning-tab-badge')) === '4' &&
    mistakesInitial.session?.completedAt !== null,
);
const mistakeId = await evaluate(`document.querySelector('.learning-mistake-card')?.dataset.mistakeId ?? null`);
const record = mistakesInitial.progress.mistakes.find((m) => m.id === mistakeId);
const cardSel = `[data-testid="learning-mistake-${mistakeId}"]`;
check(
  'a mistake card shows the question, your answer, correct answer, explanation, time and actions',
  Boolean(record) &&
    (await exists(cardSel)) &&
    String(await textOf(cardSel)).includes('Your answer:') &&
    String(await textOf(cardSel)).includes(record.selectedAnswer) &&
    String(await textOf(cardSel)).includes('Correct answer:') &&
    String(await textOf(cardSel)).includes(record.correctAnswer) &&
    String(await textOf(cardSel)).includes(record.explanation) &&
    String(await textOf(cardSel)).includes('Answered ') &&
    (await exists(`[data-testid="learning-mistake-retry-${mistakeId}"]`)) &&
    (await exists(`[data-testid="learning-mistake-mark-${mistakeId}"]`)),
  mistakeId,
);

await clickDomWait(`[data-testid="learning-mistake-retry-${mistakeId}"]`, 300);
const retryPanelId = `learning-mistake-retry-panel-${mistakeId}`;
const choicePrefix = `learning-mistake-choice-${mistakeId}-`;
const retryChoiceCount = await evaluate(`document.querySelectorAll('[data-testid^="${choicePrefix}"]').length`);
const correctChoiceIndex = await evaluate(
  `(() => [...document.querySelectorAll('[data-testid^="${choicePrefix}"]')].findIndex((b) => b.querySelector('.learning-choice-text')?.textContent === ${JSON.stringify(record.correctAnswer)}))()`,
);
check(
  'Retry question opens a separate practice panel with the choices for that question',
  (await exists(`[data-testid="${retryPanelId}"]`)) &&
    retryChoiceCount >= 2 &&
    correctChoiceIndex >= 0 &&
    String(await textOf(`[data-testid="${retryPanelId}"]`)).includes('does not change your quiz attempts'),
  JSON.stringify({ retryChoiceCount, correctChoiceIndex }),
);
const reviewWrongIndex = (correctChoiceIndex + 1) % retryChoiceCount;
await clickDomWait(`[data-testid="${choicePrefix}${reviewWrongIndex}"]`, 300);
const reviewWrongText = String(await textOf(`[data-testid="learning-mistake-feedback-${mistakeId}"]`));
check(
  'mistake retry gives feedback and the explanation for a wrong practice answer',
  reviewWrongText.includes('Not quite') &&
    reviewWrongText.includes(record.correctAnswer) &&
    reviewWrongText.includes(record.explanation) &&
    (await evaluate(`[...document.querySelectorAll('[data-testid^="${choicePrefix}"]')].every((b) => b.disabled === true)`)),
);
await clickDomWait(`[data-testid="learning-mistake-again-${mistakeId}"]`, 300);
check(
  'Try again resets the practice answer without closing the panel',
  (await exists(`[data-testid="learning-mistake-feedback-${mistakeId}"]`)) === false &&
    (await evaluate(`[...document.querySelectorAll('[data-testid^="${choicePrefix}"]')].every((b) => b.disabled === false)`)),
);
await clickDomWait(`[data-testid="${choicePrefix}${correctChoiceIndex}"]`, 300);
const reviewGoodText = String(await textOf(`[data-testid="learning-mistake-feedback-${mistakeId}"]`));
const afterPractice = await learningOf();
check(
  'retrying a mistake does not change quiz attempts, scores, results or mistake count',
  reviewGoodText.includes('Correct!') &&
    reviewGoodText.includes(record.explanation) &&
    afterPractice.progress.topics['math-algebra']?.quizAttempts === 2 &&
    afterPractice.progress.topics['math-algebra']?.bestScore === 80 &&
    afterPractice.progress.topics['math-algebra']?.latestScore === 40 &&
    afterPractice.progress.mistakes.length === 4 &&
    afterPractice.progress.mistakes.find((m) => m.id === mistakeId)?.reviewed === false &&
    afterPractice.result?.attemptId === retryAttemptId,
  JSON.stringify({ attempts: afterPractice.progress.topics['math-algebra']?.quizAttempts, mistakes: afterPractice.progress.mistakes.length }),
);

await clickDomWait(`[data-testid="learning-mistake-mark-${mistakeId}"]`, 300);
const afterMark = await learningOf();
check(
  'Mark as reviewed saves the status, updates the summary and the Mistakes tab badge',
  afterMark.progress.mistakes.find((m) => m.id === mistakeId)?.reviewed === true &&
    (await storedLearning())?.mistakes?.find((m) => m.id === mistakeId)?.reviewed === true &&
    (await evaluate(`document.querySelector(${JSON.stringify(cardSel)})?.dataset.reviewed === 'true'`)) &&
    String(await textOf(`${cardSel} .mastery-badge`)) === 'Reviewed' &&
    (await textOf('[data-testid="learning-mistakes-summary"]')) === 'To review: 3 · Reviewed: 1 · Total: 4' &&
    (await textOf('.learning-tab.active .learning-tab-badge')) === '3' &&
    afterMark.progress.topics['math-algebra']?.quizAttempts === 2,
);
await clickDomWait(`[data-testid="learning-mistake-mark-${mistakeId}"]`, 280);
check(
  'Mark as not reviewed toggles the status back and updates the counts',
  (await learningOf()).progress.mistakes.find((m) => m.id === mistakeId)?.reviewed === false &&
    (await textOf('[data-testid="learning-mistakes-summary"]')) === 'To review: 4 · Reviewed: 0 · Total: 4',
);
await clickDomWait(`[data-testid="learning-mistake-mark-${mistakeId}"]`, 280);
check(
  'marking reviewed again persists the reviewed state for reload',
  (await learningOf()).progress.mistakes.find((m) => m.id === mistakeId)?.reviewed === true &&
    (await storedLearning())?.mistakes?.filter((m) => m.reviewed).length === 1,
);
await evaluate(`document.querySelector(${JSON.stringify(cardSel)})?.scrollIntoView({ block: 'center' });`);
await sleep(100);
await shot('learning-05-mistakes-1440');

// ================= 9. PROGRESS VIEW AND RESET CONFIRMATION (CANCEL) =================
await clickDomWait('[data-testid="learning-tab-progress"]', 320);
const progressStats = {
  started: await textOf('[data-testid="learning-stat-topics-started"]'),
  completed: await textOf('[data-testid="learning-stat-topics-completed"]'),
  lessons: await textOf('[data-testid="learning-stat-lessons-completed"]'),
  mastered: await textOf('[data-testid="learning-stat-topics-mastered"]'),
  attempts: await textOf('[data-testid="learning-stat-quiz-attempts"]'),
  best: await textOf('[data-testid="learning-stat-best-score"]'),
  latest: await textOf('[data-testid="learning-stat-latest-score"]'),
  correct: await textOf('[data-testid="learning-stat-correct-answers"]'),
  incorrect: await textOf('[data-testid="learning-stat-incorrect-answers"]'),
};
check(
  'Progress view shows tracked topics, lessons, attempts, best/latest scores and answer totals',
  progressStats.started === '1/12' &&
    progressStats.completed === '1/12' &&
    progressStats.lessons === '1/12' &&
    progressStats.mastered === '1/12' &&
    progressStats.attempts === '2' &&
    progressStats.best === '80%' &&
    progressStats.latest === '40%' &&
    progressStats.correct === '6' &&
    progressStats.incorrect === '4' &&
    (await evaluate(`document.querySelectorAll('.learning-progress-row').length`)) === 12,
  JSON.stringify(progressStats),
);
const mathRowText = String(await textOf('[data-testid="learning-progress-topic-math-algebra"]'));
check(
  'the per-topic progress row shows mastery, lesson completion and all saved counts',
  mathRowText.includes('Algebra Basics') &&
    mathRowText.includes('Mastered') &&
    mathRowText.includes('Lesson: Completed') &&
    mathRowText.includes('Attempts: 2') &&
    mathRowText.includes('Best: 80%') &&
    mathRowText.includes('Latest: 40%') &&
    mathRowText.includes('Correct: 6') &&
    mathRowText.includes('Incorrect: 4') &&
    mathRowText.includes('Last attempt:') &&
    String(await textOf('[data-testid="learning-progress-topic-math-geometry"]')).includes('Not started') &&
    String(await textOf('[data-testid="learning-progress-topic-math-geometry"]')).includes('Not Started'),
  mathRowText.slice(0, 200),
);
await clickDomWait('[data-testid="learning-reset-start"]', 300);
check(
  'Reset learning progress asks for confirmation before deleting anything',
  (await exists('[data-testid="learning-reset-box"]')) &&
    (await exists('[data-testid="learning-reset-confirm"]')) &&
    (await exists('[data-testid="learning-reset-cancel"]')) &&
    (await exists('[data-testid="learning-reset-start"]')) === false &&
    (await storedLearning())?.topics['math-algebra']?.quizAttempts === 2,
);
await clickDomWait('[data-testid="learning-reset-cancel"]', 300);
check(
  'Cancel keeps all learning progress and closes the confirmation',
  (await exists('[data-testid="learning-reset-box"]')) === false &&
    (await exists('[data-testid="learning-reset-start"]')) &&
    (await learningOf()).progress.topics['math-algebra']?.quizAttempts === 2 &&
    (await learningOf()).progress.mistakes.length === 4,
);
await scrollBodyTop();
await shot('learning-06-progress-1440');
await clickDomWait('[data-testid="learning-back"]', 300);
check('Back to the island closes the Learning Panel from the Progress tab', (await layerClosed()) && (await learningOf()).panelOpen === false);

// ================= 10. REFRESH PERSISTENCE =================
await reloadGame('app after learning reload');
const storedAfterReload = await storedLearning();
check(
  'reload restores learning progress, mistakes and reviewed status from the dedicated key',
  storedAfterReload?.version === 1 &&
    storedAfterReload?.topics['math-algebra']?.quizAttempts === 2 &&
    storedAfterReload?.topics['math-algebra']?.bestScore === 80 &&
    storedAfterReload?.topics['math-algebra']?.latestScore === 40 &&
    storedAfterReload?.topics['math-algebra']?.correctAnswers === 6 &&
    storedAfterReload?.topics['math-algebra']?.incorrectAnswers === 4 &&
    storedAfterReload?.topics['math-algebra']?.lessonCompleted === true &&
    storedAfterReload?.mistakes?.length === 4 &&
    storedAfterReload?.mistakes?.filter((m) => m.reviewed).length === 1 &&
    (await storedLearning()) !== null &&
    (await evaluate(`localStorage.getItem('study-island-quests-v1') === null`)),
  JSON.stringify({ tasks: storedAfterReload?.topics, mistakes: storedAfterReload?.mistakes?.length }),
);
const reloadedBeforePanel = await learningOf();
check(
  'an unfinished quiz is not restored: after reload the session and result are empty',
  reloadedBeforePanel.session === null && reloadedBeforePanel.result === null && reloadedBeforePanel.feedback === null,
);
await openLearning();
const reloadLearnState = await learningOf();
check(
  'Learn overview after reload shows the saved Mastered topic and no open quiz',
  reloadLearnState.session === null &&
    reloadLearnState.result === null &&
    (await exists('[data-testid="learning-quiz"]')) === false &&
    (await textOf('[data-testid="learning-mastery-math-algebra"]')) === 'Mastered' &&
    String(await textOf('[data-testid="learning-topic-progress-math-algebra"]')).includes('Attempts: 2') &&
    String(await textOf('[data-testid="learning-topic-progress-math-algebra"]')).includes('Best: 80%') &&
    String(await textOf('[data-testid="learning-topic-progress-math-algebra"]')).includes('Latest: 40%'),
);
await clickDomWait('[data-testid="learning-tab-progress"]', 280);
check(
  'Progress view after reload keeps every saved statistic',
  (await textOf('[data-testid="learning-stat-topics-started"]')) === '1/12' &&
    (await textOf('[data-testid="learning-stat-topics-completed"]')) === '1/12' &&
    (await textOf('[data-testid="learning-stat-lessons-completed"]')) === '1/12' &&
    (await textOf('[data-testid="learning-stat-topics-mastered"]')) === '1/12' &&
    (await textOf('[data-testid="learning-stat-quiz-attempts"]')) === '2' &&
    (await textOf('[data-testid="learning-stat-best-score"]')) === '80%' &&
    (await textOf('[data-testid="learning-stat-latest-score"]')) === '40%' &&
    (await textOf('[data-testid="learning-stat-correct-answers"]')) === '6' &&
    (await textOf('[data-testid="learning-stat-incorrect-answers"]')) === '4',
);
await clickDomWait('[data-testid="learning-tab-mistakes"]', 280);
check(
  'Mistake Review after reload keeps four mistakes and one reviewed mistake',
  (await textOf('[data-testid="learning-mistakes-summary"]')) === 'To review: 3 · Reviewed: 1 · Total: 4' &&
    (await evaluate(`document.querySelectorAll('.learning-mistake-card').length`)) === 4 &&
    (await evaluate(`document.querySelectorAll('.learning-mistake-card[data-reviewed="true"]').length`)) === 1 &&
    (await textOf('.learning-tab.active .learning-tab-badge')) === '3',
);
await clickDomWait('[data-testid="learning-close"]', 280);

// ================= 11. REGRESSIONS: MOVEMENT, CAMERA, STUDY ROUND, QUEST, HUD, GAME SAVE =================
await dblclickSky();
const avatarBefore = (await questsOf()).avatar;
let avatarAfter = avatarBefore;
let movedBy = 0;
for (const [x, z] of [[3.2, 2.6], [2.2, 3.4], [-2.0, 2.5], [0.5, 3.5]]) {
  const point = await evaluate(`window.__studyIsland.pointAt(${x}, ${z}, 0.05)`);
  if (!point) continue;
  const onCanvas = await evaluate(`document.elementFromPoint(${point.x}, ${point.y})?.id === 'scene'`);
  if (!onCanvas) continue;
  await clickAt(point, 150);
  await sleep(950);
  avatarAfter = (await questsOf()).avatar;
  movedBy = Math.hypot(avatarAfter.x - avatarBefore.x, avatarAfter.z - avatarBefore.z);
  if (movedBy > 0.25) break;
}
check('real ground clicks still move the explorer avatar on the 3D island', movedBy > 0.25, JSON.stringify({ before: avatarBefore, after: avatarAfter }));

const camBefore = await viewOf();
const dragStart = { x: 1160, y: 560 };
const dragFree = await evaluate(`document.elementFromPoint(${dragStart.x}, ${dragStart.y})?.id === 'scene'`);
if (dragFree) {
  await dragMouse(dragStart, { x: 960, y: 520 });
  await sleep(800);
}
const camAfter = await viewOf();
check(
  'camera orbit drag still rotates the island view',
  dragFree && Math.abs(camAfter.azimuth - camBefore.azimuth) > 0.1 && camAfter.azimuth !== camAfter.targetAzimuth,
  JSON.stringify({ dragFree, before: camBefore.azimuth.toFixed(3), after: camAfter.azimuth.toFixed(3) }),
);
await dblclickSky();

// Study round still uses the original rewards and quiz/practice flow.
await clickDomWait('[data-testid="study-btn"]', 450);
check('Study button still opens the subject picker', await exists('.topic-grid'));
await clickDomWait('[data-topic="science"]', 500);
check('choosing Science still starts a Science round', (await textOf('.topic-tag')) === 'Science', String(await textOf('.topic-tag')));
for (let q = 0; q < 5; q += 1) {
  const answer = await evaluate(`window.__studyIsland.quizAnswer()`);
  await clickDomWait(`[data-choice="${answer}"]`, 180);
  if ((await exists('.feedback')) === false) check('Study answer feedback still shows after an answer', false);
  await clickDomWait('[data-testid="quiz-next"]', 330);
}
check('Study round summary still shows 5/5', (await textOf('.summary-circle')) === '5/5', String(await textOf('.summary-circle')));
await clickDomWait('[data-testid="quiz-finish"]', 500);
const afterStudy = await stateOf();
check(
  'Study rewards are unchanged: first perfect round gives coins, wood, stone, gems and XP',
  afterStudy.coins === 189 && afterStudy.wood === 11 && afterStudy.stone === 4 && afterStudy.gems === 2 && afterStudy.level === 1 && afterStudy.xp === 50 &&
    (await evaluate(`document.querySelector('.quiz-panel')?.closest('.overlay')?.hidden === true`)),
  JSON.stringify({ coins: afterStudy.coins, wood: afterStudy.wood, stone: afterStudy.stone, gems: afterStudy.gems, level: afterStudy.level, xp: afterStudy.xp }),
);
check(
  'Learning quizzes did not write rewards into the island save; Study saved its own rewards',
  (await evaluate(`!!localStorage.getItem('study-island-3d-v1')`)) &&
    JSON.parse(await evaluate(`localStorage.getItem('study-island-3d-v1')`)).coins === 189 &&
    JSON.parse(await evaluate(`localStorage.getItem('study-island-3d-v1')`)).xp === 50 &&
    (await storedLearning())?.topics['math-algebra']?.quizAttempts === 2,
);

await reloadGame('app after Study reload');
await dblclickSky();
const reloadedGame = await stateOf();
const hudResources = await evaluate(
  `JSON.stringify(Object.fromEntries([...document.querySelectorAll('.hud .resource-item')].map((el) => [el.dataset.key, el.querySelector('.res-value').textContent])))`,
).then((v) => JSON.parse(v));
check(
  'reload keeps the island game save and HUD values in sync beside learning progress',
  reloadedGame.coins === 189 && reloadedGame.xp === 50 && reloadedGame.level === 1 &&
    (await textOf('.hud .level-title')) === 'Level 1' &&
    ['coins', 'wood', 'stone', 'gems'].every((key) => hudResources[key] === String(reloadedGame[key])) &&
    (await storedLearning())?.topics['math-algebra']?.quizAttempts === 2 &&
    (await storedLearning())?.mistakes?.length === 4,
  JSON.stringify({ level: reloadedGame.level, hud: hudResources }),
);

// Quest System still opens, accepts and persists beside learning data.
await clickDomWait('[data-testid="quest-btn"]', 500);
await waitFor(() => evaluate(`document.querySelector('[data-testid="quest-layer"]')?.hidden === false && !!document.querySelector('.quest-panel')`), 6000, 'quest panel');
check(
  'Quest System still opens the real Quest Panel from the HUD',
  (await textOf('.quest-panel .panel-title')) === 'Quests' && (await exists('[data-testid="quest-accept-welcome"]')),
);
await clickDomWait('[data-testid="quest-accept-welcome"]', 420);
await clickDomWait('[data-testid="quest-back"]', 300);
check(
  'accepting a quest still shows the active tracker without changing learning data',
  (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === false`)) &&
    String(await textOf('[data-testid="tracker-quest-welcome"]')).includes('Welcome to Study Island') &&
    (await questsOf()).quests.find((q) => q.id === 'welcome')?.status === 'active' &&
    (await storedLearning())?.topics['math-algebra']?.quizAttempts === 2,
);
await reloadGame('app after quest reload');
const questAfterReload = await questsOf();
check(
  'quest progress persists across reload and storage keys stay separate',
  questAfterReload.quests.find((q) => q.id === 'welcome')?.status === 'active' &&
    (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === false`)) &&
    (await storedLearning())?.topics['math-algebra']?.bestScore === 80 &&
    JSON.parse(await evaluate(`localStorage.getItem('study-island-3d-v1')`)).coins === 189 &&
    (await evaluate(`!!localStorage.getItem('study-island-quests-v1') && !!localStorage.getItem('study-island-learning-v1')`)),
);

// ================= 12. RESPONSIVE CHECKS AT FIVE SCREEN SIZES =================
const viewports = [
  { name: '1440x900', w: 1440, h: 900, mobile: false },
  { name: '1366x768', w: 1366, h: 768, mobile: false },
  { name: '768x1024', w: 768, h: 1024, mobile: false },
  { name: '390x844', w: 390, h: 844, mobile: true },
  { name: '320x700', w: 320, h: 700, mobile: true },
];

for (const vp of viewports) {
  await setViewport(vp.w, vp.h, vp.mobile);
  await sleep(300);
  await openLearning();

  // --- Learn overview ---
  let base = await baseReport(vp.name, 'learn');
  let m = await metrics('learn');
  reportBase(vp.name, 'learn', base);
  let controls = await controlChecks([
    '[data-testid="learning-subject-math"]',
    '[data-testid="learning-subject-physics"]',
    '[data-testid="learning-subject-computer-science"]',
    '[data-testid="learning-subject-english"]',
    '[data-testid="learning-open-math-algebra"]',
  ]);
  check(
    `${vp.name} learn: subjects and topic cards fit the panel and every control is clickable`,
    Boolean(m) && m.subjectCount === 4 && m.topicCount === 3 && m.cardsWidthOk && m.subjectTitle >= 13 && m.topicTitle >= 14 && m.topicDesc >= 11 && controls.length === 5 && controls.every((c) => c.ok),
    JSON.stringify({ subjectCount: m?.subjectCount, topicCount: m?.topicCount, cardsWidthOk: m?.cardsWidthOk, fonts: { subjectTitle: m?.subjectTitle, topicTitle: m?.topicTitle, topicDesc: m?.topicDesc }, badControls: controls.filter((c) => !c.ok) }),
  );
  await scrollBodyTop();
  await shot(`learning-resp-${vp.w}-learn`);

  // --- Lesson view ---
  await clickDomWait('[data-testid="learning-open-math-algebra"]', 340);
  base = await baseReport(vp.name, 'lesson');
  m = await metrics('lesson');
  reportBase(vp.name, 'lesson', base);
  controls = await controlChecks(['[data-testid="learning-lesson-back"]', '[data-testid="learning-start-quiz"]']);
  check(
    `${vp.name} lesson: lesson text is readable, fits the screen and Back/Start Quiz are clickable`,
    Boolean(m) &&
      m.cardsWidthOk &&
      m.lessonTitle >= 18 &&
      m.paragraph >= 13 &&
      m.objective >= 12 &&
      m.exampleLine >= 12 &&
      m.lessonSections >= 1 &&
      m.lessonExamples >= 1 &&
      m.lessonObjectives >= 1 &&
      m.startQuizVisible &&
      controls.length === 2 &&
      controls.every((c) => c.ok),
    JSON.stringify({ fonts: { title: m?.lessonTitle, paragraph: m?.paragraph, objective: m?.objective, example: m?.exampleLine }, cardsWidthOk: m?.cardsWidthOk, sections: m?.lessonSections, examples: m?.lessonExamples, controls: controls.map((c) => ({ sel: c.sel, ok: c.ok, w: c.w, h: c.h })) }),
  );
  if (vp.w === 768 || vp.w === 320) {
    await scrollBodyTop();
    await shot(`learning-resp-${vp.w}-lesson`);
  }

  // --- Quiz view and usable controls ---
  await clickDomWait('[data-testid="learning-start-quiz"]', 380);
  base = await baseReport(vp.name, 'quiz');
  m = await metrics('quiz');
  reportBase(vp.name, 'quiz', base);
  controls = await controlChecks(['.learning-choice']);
  check(
    `${vp.name} quiz: question is readable and all answer choices are reachable with usable sizes`,
    Boolean(m) &&
      m.cardsWidthOk &&
      m.question >= 16 &&
      m.questionCount >= 2 &&
      m.quizDots >= 1 &&
      controls.length === m.questionCount &&
      controls.every((c) => c.ok && c.h >= 36),
    JSON.stringify({ fonts: { question: m?.question, choice: m?.choice }, questionCount: m?.questionCount, choices: controls.map((c) => ({ w: c.w, h: c.h, ok: c.ok })) }),
  );
  await scrollBodyTop();
  if (vp.w === 1440 || vp.w === 390) await shot(`learning-resp-${vp.w}-quiz`);
  await clickDomWait('[data-testid="learning-choice-0"]', 340);
  const feedbackM = await metrics('quiz');
  const feedbackControls = await controlChecks(['[data-testid="learning-next"]']);
  check(
    `${vp.name} quiz feedback: feedback text is shown and Next question is reachable`,
    feedbackM?.feedbackVisible === true && feedbackM.feedbackText > 20 && feedbackM.nextVisible === true && feedbackControls.length === 1 && feedbackControls.every((c) => c.ok),
    JSON.stringify({ feedbackVisible: feedbackM?.feedbackVisible, feedbackText: feedbackM?.feedbackText, next: feedbackControls[0] }),
  );
  if (vp.w === 320) {
    await evaluate(`document.querySelector('[data-testid="learning-feedback"]')?.scrollIntoView({ block: 'center' });`);
    await sleep(80);
    await shot('learning-resp-320-quiz-feedback');
  }
  await clickDomWait('[data-testid="learning-quiz-back"]', 300);

  // --- Progress view ---
  await clickDomWait('[data-testid="learning-tab-progress"]', 300);
  base = await baseReport(vp.name, 'progress');
  m = await metrics('progress');
  reportBase(vp.name, 'progress', base);
  controls = await controlChecks(['[data-testid="learning-reset-start"]']);
  check(
    `${vp.name} progress: statistic tiles and all 12 topic rows fit, and Reset is reachable`,
    Boolean(m) &&
      m.cardsWidthOk &&
      m.statCount === 9 &&
      m.progressRowCount === 12 &&
      m.statValue >= 16 &&
      m.statLabel >= 11 &&
      m.facts >= 11.5 &&
      m.resetStartVisible &&
      controls.length === 1 &&
      controls.every((c) => c.ok),
    JSON.stringify({ statCount: m?.statCount, rows: m?.progressRowCount, cardsWidthOk: m?.cardsWidthOk, fonts: { value: m?.statValue, label: m?.statLabel, facts: m?.facts }, reset: controls[0] }),
  );
  if (vp.w === 1366 || vp.w === 320) {
    await scrollBodyTop();
    await shot(`learning-resp-${vp.w}-progress`);
  }

  // --- Mistakes view ---
  await clickDomWait('[data-testid="learning-tab-mistakes"]', 300);
  base = await baseReport(vp.name, 'mistakes');
  m = await metrics('mistakes');
  reportBase(vp.name, 'mistakes', base);
  controls = await controlChecks(['.learning-mistake-card:first-child .learning-mistake-actions .btn']);
  check(
    `${vp.name} mistakes: mistake cards fit, text is readable and review actions are clickable`,
    Boolean(m) &&
      m.cardsWidthOk &&
      m.mistakeCardCount >= 1 &&
      m.mistakeQuestion >= 13 &&
      m.mistakeWhy >= 11.5 &&
      controls.length === 2 &&
      controls.every((c) => c.ok),
    JSON.stringify({ cards: m?.mistakeCardCount, cardsWidthOk: m?.cardsWidthOk, fonts: { question: m?.mistakeQuestion, why: m?.mistakeWhy }, actions: controls.map((c) => ({ w: c.w, h: c.h, ok: c.ok })) }),
  );
  if (vp.w === 390) {
    await scrollBodyTop();
    await shot('learning-resp-390-mistakes');
  }

  await clickDomWait('[data-testid="learning-close"]', 300);
  check(`${vp.name}: the Learning Panel closes cleanly after the responsive checks`, (await layerClosed()) && (await evaluate(`window.__studyIsland.currentFeature() === null`)));
}

await setViewport(1440, 900, false);
await sleep(400);

// ================= 13. EXPLICIT LEARNING RESET CLEARS ONLY LEARNING DATA =================
await openLearning();
await clickDomWait('[data-testid="learning-tab-progress"]', 300);
await clickDomWait('[data-testid="learning-reset-start"]', 300);
await scrollBodyTop();
await evaluate(`document.querySelector('[data-testid="learning-reset-box"]')?.scrollIntoView({ block: 'center' });`);
await sleep(100);
await shot('learning-07-reset-confirm-1440');
await clickDomWait('[data-testid="learning-reset-confirm"]', 500);
const afterLearningReset = await learningOf();
check(
  'confirming Reset clears learning progress, mistakes and quiz state, and removes the learning key',
  afterLearningReset.progress.version === 1 &&
    JSON.stringify(afterLearningReset.progress.topics) === '{}' &&
    afterLearningReset.progress.mistakes.length === 0 &&
    afterLearningReset.session === null &&
    afterLearningReset.result === null &&
    (await storedLearning()) === null &&
    (await textOf('[data-testid="learning-stat-topics-started"]')) === '0/12' &&
    (await textOf('[data-testid="learning-stat-quiz-attempts"]')) === '0' &&
    (await textOf('[data-testid="learning-stat-best-score"]')) === '-',
  JSON.stringify(afterLearningReset.progress),
);
const islandAfterLearningReset = await stateOf();
const questAfterLearningReset = await questsOf();
check(
  'Reset learning progress keeps the island save, rewards and quest progress unchanged',
  islandAfterLearningReset.coins === 189 &&
    islandAfterLearningReset.xp === 50 &&
    questAfterLearningReset.quests.find((q) => q.id === 'welcome')?.status === 'active' &&
    (await evaluate(`localStorage.getItem('study-island-3d-v1') !== null && localStorage.getItem('study-island-quests-v1') !== null`)),
  JSON.stringify({ coins: islandAfterLearningReset.coins, xp: islandAfterLearningReset.xp, quest: questAfterLearningReset.quests.find((q) => q.id === 'welcome')?.status }),
);
await clickDomWait('[data-testid="learning-tab-mistakes"]', 280);
check(
  'Mistake Review is empty after reset with a clear empty state',
  (await exists('[data-testid="learning-mistakes-empty"]')) &&
    (await textOf('[data-testid="learning-mistakes-summary"]')) === 'To review: 0 · Reviewed: 0 · Total: 0' &&
    (await evaluate(`document.querySelectorAll('.learning-mistake-card').length`)) === 0,
);
await clickDomWait('[data-testid="learning-tab-learn"]', 280);
check(
  'Learn overview after reset shows topics as Not Started again',
  (await textOf('[data-testid="learning-mastery-math-algebra"]')) === 'Not Started' &&
    String(await textOf('[data-testid="learning-topic-progress-math-algebra"]')).includes('Not started yet') &&
    (await exists('[data-testid="learning-open-math-algebra"]')),
);
await clickDomWait('[data-testid="learning-close"]', 280);

// ================= 14. SETTINGS RESET ALSO CLEARS LEARNING PROGRESS =================
await openLearning();
await clickDomWait('[data-testid="learning-open-math-algebra"]', 320);
check('opening a lesson after the learning reset starts saving progress again', (await storedLearning())?.topics['math-algebra']?.lessonStarted === true);
await clickDomWait('[data-testid="learning-close"]', 280);
await clickDomWait('[data-testid="settings-btn"]', 400);
check('Settings button still opens Settings beside the Learning feature', await exists('.settings-panel'));
await clickDomWait('[data-testid="reset-start"]', 300);
await clickDomWait('[data-testid="reset-confirm"]', 700);
const tutorialShownAfterSettingsReset = (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === false`)) && (await textOf('.tutorial-panel .panel-sub')) === 'Step 1 of 4';
await clickDomWait('[data-testid="tutorial-skip"]', 400);
const afterSettingsReset = await learningOf();
const gameAfterSettingsReset = await stateOf();
const questsAfterSettingsReset = await questsOf();
check(
  'Settings Reset progress clears learning progress, removes the learning key and returns to a fresh island and tutorial',
  tutorialShownAfterSettingsReset &&
    (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) &&
    afterSettingsReset.progress.topics && Object.keys(afterSettingsReset.progress.topics).length === 0 &&
    afterSettingsReset.progress.mistakes.length === 0 &&
    afterSettingsReset.session === null &&
    (await storedLearning()) === null &&
    gameAfterSettingsReset.coins === 45 &&
    gameAfterSettingsReset.xp === 0 &&
    gameAfterSettingsReset.level === 1 &&
    questsAfterSettingsReset.progress.completed.length === 0 &&
    (await evaluate(`localStorage.getItem('study-island-quests-v1') === null && localStorage.getItem('study-island-learning-v1') === null`)),
  JSON.stringify({ learning: afterSettingsReset.progress, coins: gameAfterSettingsReset.coins, xp: gameAfterSettingsReset.xp, tutorialShownAfterSettingsReset }),
);

console.log('CONSOLE_MESSAGES', JSON.stringify(consoleMessages, null, 2));
check('no console errors or warnings during the learning check', consoleMessages.length === 0, consoleMessages.slice(0, 3).join(' | '));
const failed = results.filter((r) => !r.ok);
console.log('CHECKS', JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.map((f) => f.name) }));
ws.close();
if (failed.length > 0) process.exitCode = 1;
