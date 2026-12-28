/**
 * Browser check for the Study Island 3D game (phase 0-11 master run).
 * Needs: Vite dev server on http://127.0.0.1:5174 and headless Chrome with CDP on port 9222.
 * It drives the real UI and real mouse input (welcome guide, subject picker, quiz, practice
 * rewards, placement, decorations, info panel, upgrade, save/load, camera, settings,
 * question import, reset) and saves screenshots to SHOT_DIR (default /tmp).
 * When /tmp/study-island-teacher-export.json exists (made by the teacher platform check),
 * that real export file is imported into the game.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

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
    await sleep(250);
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
const clickDom = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
const exists = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}) !== null`);
const textOf = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent ?? null`);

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
  await sleep(180);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
  await sleep(50);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(settle);
}

async function clickDomWait(selector, settle = 350) {
  const box = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; el.scrollIntoView({ block: 'center', inline: 'center' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  if (!box) throw new Error(`No element for click: ${selector}`);
  await sleep(120);
  await clickAt(box, settle);
}

async function pressEscape() {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
}

async function setFileInput(selector, filePath) {
  await send('DOM.enable');
  const doc = await send('DOM.getDocument', { depth: 1 });
  const found = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector });
  if (!found.nodeId) throw new Error(`No file input for: ${selector}`);
  await send('DOM.setFileInputFiles', { files: [filePath], nodeId: found.nodeId });
}

const bankOf = () => evaluate(`JSON.stringify(window.__studyIsland.bank())`).then((s) => JSON.parse(s));

// Reloads the page and waits until the fresh app is fully up (avoids reading the old page).
async function reloadGame(label) {
  await send('Page.reload', { ignoreCache: false });
  await sleep(1000);
  await waitFor(
    () => evaluate(`document.readyState === 'complete' && !!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]') && document.querySelector('[data-testid="tutorial-layer"]'))`),
    60000,
    label,
  );
  await sleep(3500);
}

// Double click on empty sky (top centre, no HUD or buildings there) resets the camera view.
async function dblclickSky() {
  const sky = { x: 700, y: 62 };
  await mouseMove(sky);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sky.x, y: sky.y, button: 'left', buttons: 1, clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sky.x, y: sky.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(60);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sky.x, y: sky.y, button: 'left', buttons: 1, clickCount: 2 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sky.x, y: sky.y, button: 'left', buttons: 0, clickCount: 2 });
  await sleep(400);
}

await send('Runtime.enable');
await send('Page.enable');
await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

await waitFor(
  () => evaluate(`!!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]'))`),
  45000,
  'app boot',
);
await sleep(500);
// Start every run from a clean browser storage so the check is repeatable.
await evaluate(`localStorage.clear()`);
await reloadGame('app boot after clear');

const glInfo = await evaluate(`(() => {
  const c = document.getElementById('scene');
  const gl = c.getContext('webgl2') || c.getContext('webgl');
  return gl ? gl.getParameter(gl.VERSION) + ' | ' + gl.getParameter(gl.RENDERER) : 'NO_WEBGL';
})()`);
console.log('WEBGL', glInfo);
console.log('FATAL', await evaluate(`document.querySelector('.fatal')?.textContent ?? ''`));

// ================= 0. WELCOME GUIDE (first run) =================
check('welcome guide shows on a fresh island', (await exists('[data-testid="tutorial-layer"]:not([hidden])')) && (await textOf('.tutorial-panel .panel-sub')) === 'Step 1 of 4', String(await textOf('.tutorial-panel .panel-sub')));
check(
  'welcome guide blocks clicks on the HUD behind it',
  await evaluate(`(() => { const r = document.querySelector('[data-testid="study-btn"]').getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(hit && hit.closest('[data-testid="tutorial-layer"]')); })()`),
);
const guideState = await stateOf();
check(
  'a fresh save is version 2 with learning, decorations, tutorial and settings fields',
  guideState.version === 2 && guideState.tutorialStep === 0 && guideState.settings.reducedMotion === false && guideState.learning && Object.keys(guideState.learning).length === 0 && Object.keys(guideState.decorations ?? {}).length === 0,
  JSON.stringify({ version: guideState.version, tutorialStep: guideState.tutorialStep, settings: guideState.settings }),
);
await shot('island-00-tutorial');
await clickDomWait('[data-testid="tutorial-next"]', 300);
check('welcome guide moves to step 2', (await textOf('.tutorial-panel .panel-sub')) === 'Step 2 of 4', String(await textOf('.tutorial-panel .panel-sub')));
for (let i = 2; i < 4; i += 1) await clickDomWait('[data-testid="tutorial-next"]', 300);
check('welcome guide last step offers Start playing', (await textOf('[data-testid="tutorial-next"]')) === 'Start playing', String(await textOf('[data-testid="tutorial-next"]')));
await clickDomWait('[data-testid="tutorial-next"]', 500);
check(
  'welcome guide closes after the last step and is remembered as done',
  (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) && (await stateOf()).tutorialStep === 4,
  JSON.stringify({ step: (await stateOf()).tutorialStep }),
);

const initial = await stateOf();
check('fresh start values', initial.level === 1 && initial.coins === 45 && initial.wood === 6 && initial.stone === 2 && initial.gems === 0, JSON.stringify({ level: initial.level, coins: initial.coins }));
await shot('island-01-start');

// ================= 1. STUDY SYSTEM: subject picker + correct answers =================
await clickDomWait('[data-testid="study-btn"]', 600);
check('study button opens subject picker', await exists('.topic-grid'));
const topicButtons = await evaluate(`[...document.querySelectorAll('.topic-btn')].map((b) => b.dataset.topic)`);
check('subject picker lists 6 categories', topicButtons.length === 6 && topicButtons.includes('science') && topicButtons.includes('mixed'), topicButtons.join(','));
await shot('island-02-subjects');

await clickDomWait('[data-topic="science"]', 600);
const scienceTag = await textOf('.topic-tag');
check('choosing Science starts a Science round', scienceTag === 'Science', String(scienceTag));
const s0 = await stateOf();
let correctThisRound = 0;
for (let q = 0; q < 5; q += 1) {
  const answer = await evaluate(`window.__studyIsland.quizAnswer()`);
  await clickDomWait(`[data-choice="${answer}"]`, 500);
  if (q === 0) await shot('island-03-feedback');
  correctThisRound += 1;
  await clickDomWait('[data-testid="quiz-next"]', 400);
}
await sleep(250);
await shot('island-04-summary');
const summaryCircle = await textOf('.summary-circle');
check('5 correct answers summary shows 5/5', summaryCircle === '5/5', String(summaryCircle));
await clickDomWait('[data-testid="quiz-finish"]', 700);
const s1 = await stateOf();
check(
  'first perfect round rewards match the legacy numbers',
  s1.coins === 189 && s1.wood === 11 && s1.stone === 4 && s1.gems === 2 && s1.level === 1 && s1.xp === 50 && s1.totalCorrect === 5,
  JSON.stringify({ coins: s1.coins, wood: s1.wood, stone: s1.stone, gems: s1.gems, level: s1.level, xp: s1.xp }),
);
check('chosen subject is saved', s1.topic === 'science', s1.topic);

// ================= 2. STUDY SYSTEM: wrong answer shows correct answer + explanation =================
await clickDomWait('[data-testid="study-btn"]', 500);
check('Study button opens picker again', await exists('.topic-grid'));
check('Science is highlighted as last chosen subject', await exists('.topic-btn.active[data-topic="science"]'));
await clickDomWait('[data-topic="mixed"]', 600);
const beforeWrong = await stateOf();
const wrongAnswer = await evaluate(`window.__studyIsland.quizAnswer()`);
const wrongChoice = (wrongAnswer + 1) % 4;
await clickDomWait(`[data-choice="${wrongChoice}"]`, 500);
const fbTitle = await textOf('.feedback.bad .feedback-title');
const fbWhy = await textOf('.feedback.bad .feedback-why');
const markedCorrect = await exists('.choice.correct');
check('wrong answer shows the correct answer', typeof fbTitle === 'string' && fbTitle.startsWith('The correct answer is:') && markedCorrect, String(fbTitle));
check('wrong answer shows the explanation', typeof fbWhy === 'string' && fbWhy.length > 15, String(fbWhy).slice(0, 60));
const sWrong = await stateOf();
check('wrong answer gives no coins, wood or XP and breaks the streak', sWrong.coins === beforeWrong.coins && sWrong.wood === beforeWrong.wood && sWrong.xp === beforeWrong.xp && sWrong.level === beforeWrong.level && sWrong.streak === 0 && sWrong.totalAnswered === beforeWrong.totalAnswered + 1, JSON.stringify({ coins: sWrong.coins, xp: sWrong.xp, streak: sWrong.streak }));
await clickDomWait('[data-testid="quiz-next"]', 400);
for (let q = 1; q < 5; q += 1) {
  const answer = await evaluate(`window.__studyIsland.quizAnswer()`);
  await clickDomWait(`[data-choice="${answer}"]`, 420);
  await clickDomWait('[data-testid="quiz-next"]', 380);
}
await sleep(250);
const summaryMistakes = await evaluate(`document.querySelectorAll('.mistake').length`);
check('round with one mistake shows review section', summaryMistakes === 1, `mistakes=${summaryMistakes}`);
await shot('island-05-mistake-review');
await clickDomWait('[data-testid="quiz-finish"]', 700);
const s2 = await stateOf();
// 4 correct: q1..q4. Level 1 xp 50 + 40 = 90 -> level 2, xp 30 (needs 60). +40 coins, +1 gem for level up; 4/5 gives 1 gem.
check('4 correct of 5 levels up and gives round gems', s2.level === 2 && s2.xp === 30 && s2.gems === s1.gems + 1 + 1 && s2.totalCorrect === 9 && s2.totalAnswered === 10, JSON.stringify({ level: s2.level, xp: s2.xp, gems: s2.gems, correct: s2.totalCorrect, answered: s2.totalAnswered }));
const hudLevel = await textOf('.level-title');
check('level HUD shows the new level', hudLevel === 'Level 2', String(hudLevel));
const nextUnlock = await textOf('.level-next');
check('level HUD shows the next unlock', typeof nextUnlock === 'string' && nextUnlock.startsWith('Next:'), String(nextUnlock));

// ================= 2b. ANTI-FARM: unseen questions first, practice rewards, no gems on repeats =================
const scienceIds = Array.from({ length: 11 }, (_, i) => `science-${String(i + 1).padStart(2, '0')}`);
const unseenScience = (state) => scienceIds.filter((id) => (state.learning?.[id]?.correct ?? 0) === 0).length;
const sumCoins = (texts) => texts.reduce((sum, text) => sum + Number((/\+(\d+) coins/.exec(text) ?? [0, 0])[1]), 0);
const sumXp = (texts) => texts.reduce((sum, text) => sum + Number((/\+(\d+) XP/.exec(text) ?? [0, 0])[1]), 0);
let repeatsRound = null;
for (let roundNo = 1; roundNo <= 4 && repeatsRound === null; roundNo += 1) {
  const before = await stateOf();
  const unseen = unseenScience(before);
  const expectedNew = Math.min(5, unseen);
  const expectedPractice = 5 - expectedNew;
  await clickDomWait('[data-testid="study-btn"]', 450);
  await clickDomWait('[data-topic="science"]', 550);
  const rewardTexts = [];
  const practiceNotes = [];
  let practiceShot = false;
  for (let q = 0; q < 5; q += 1) {
    const answer = await evaluate(`window.__studyIsland.quizAnswer()`);
    await clickDomWait(`[data-choice="${answer}"]`, 430);
    rewardTexts.push((await textOf('.feedback-reward')) ?? '');
    const isPractice = await exists('[data-testid="practice-note"]');
    practiceNotes.push(isPractice);
    if (isPractice && !practiceShot) {
      await shot('island-05c-practice-feedback');
      practiceShot = true;
      console.log('PRACTICE_NOTE', await textOf('[data-testid="practice-note"]'));
    }
    await clickDomWait('[data-testid="quiz-next"]', 400);
  }
  await sleep(250);
  const info = await evaluate(`JSON.stringify(window.__studyIsland.round())`).then((s) => JSON.parse(s));
  const summaryWhy = String(await textOf('.summary-score .feedback-why'));
  const summaryCircleText = String(await textOf('.summary-circle'));
  check(
    `Science round ${roundNo}: ${expectedNew} new + ${expectedPractice} practice on unseen-first order`,
    info.newCorrect === expectedNew && info.practiceCount === expectedPractice && practiceNotes.filter(Boolean).length === expectedPractice && summaryCircleText === '5/5',
    JSON.stringify({ expectedNew, expectedPractice, info, notes: practiceNotes.filter(Boolean).length }),
  );
  if (expectedPractice > 0) {
    repeatsRound = { before, rewardTexts, info, summaryWhy, expectedNew, expectedPractice };
    await shot('island-05d-practice-summary');
  }
  await clickDomWait('[data-testid="quiz-finish"]', 650);
  const after = await stateOf();
  if (expectedPractice > 0) {
    const levelUps = after.level - before.level;
    const expectedGemsForRound = expectedNew >= 5 ? 2 : expectedNew >= 4 ? 1 : 0;
    const practiceRewards = rewardTexts.filter((text) => text.startsWith('Practice:'));
    check(
      'practice answers pay half coins and XP, give no wood or stone, and earn no round gems',
      practiceRewards.length === expectedPractice &&
        after.coins === before.coins + sumCoins(rewardTexts) + 40 * levelUps &&
        after.wood === before.wood + expectedNew &&
        after.gems === before.gems + expectedGemsForRound + levelUps &&
        sumXp(rewardTexts) === 10 * expectedNew + 5 * expectedPractice,
      JSON.stringify({ practiceRewards: practiceRewards.length, coinsDelta: after.coins - before.coins, sumCoins: sumCoins(rewardTexts), levelUps, woodDelta: after.wood - before.wood, gemsDelta: after.gems - before.gems, xpSum: sumXp(rewardTexts) }),
    );
    check(
      'summary names the first-time correct answers and explains the missing gems',
      summaryWhy.includes(`New correct answers: ${expectedNew} of 5`) && summaryWhy.includes('no round gems') && summaryWhy.includes('practice rewards'),
      summaryWhy,
    );
    const repeatedCount = Object.values(after.learning ?? {}).filter((entry) => entry.correct >= 2).length;
    const repeatedBefore = Object.values(before.learning ?? {}).filter((entry) => entry.correct >= 2).length;
    check('learning progress counts repeated correct answers per question', repeatedCount === repeatedBefore + expectedPractice, JSON.stringify({ repeatedBefore, repeatedCount }));
  }
}
check('Science repeats questions only after the unseen ones are used', repeatsRound !== null, 'reached a round with practice questions');

// ================= 3. BUILD SYSTEM: panel =================
await clickDomWait('[data-testid="build-btn"]', 500);
await sleep(200);
const allRows = await evaluate(`[...document.querySelectorAll('.build-row')].map((r) => r.dataset.row)`);
const rows = allRows.filter((r) => !r.startsWith('decor-'));
const decorRows = allRows.filter((r) => r.startsWith('decor-'));
const rowNames = await evaluate(`[...document.querySelectorAll('.build-row .build-name span:first-child')].map((n) => n.textContent)`);
check('Build button opens the building panel with 13 placeable buildings (with Workshop)', rows.length === 13, `${rows.length} rows`);
check('build panel includes Workshop, School, Library, Laboratory, House', ['Workshop', 'School', 'Library', 'Laboratory', 'Sunset House'].every((n) => rowNames.includes(n)), rowNames.join(', '));
check('build panel has a Decorations section with tree, flower bed, bench and lamp', decorRows.join(',') === 'decor-tree,decor-flowerbed,decor-bench,decor-lamp', decorRows.join(','));
const levelNow = (await stateOf()).level;
const decorIcons = await evaluate(`document.querySelectorAll('.decor-row .build-icon svg').length`);
const decorChips = await evaluate(`document.querySelectorAll('.decor-row .cost-chip').length`);
const lampLocked = await exists('[data-row="decor-lamp"].locked');
const lampLockText = String(await evaluate(`document.querySelector('[data-row="decor-lamp"] .build-lock')?.textContent ?? ''`));
check(
  'decoration rows show icons, cost chips and the lock state for the current student level',
  decorIcons === 4 && decorChips === (levelNow >= 3 ? 7 : 5) && (levelNow >= 3 ? !lampLocked && (await exists('[data-place-decor="lamp"]')) : lampLocked && lampLockText === 'Unlocks at level 3'),
  JSON.stringify({ levelNow, decorIcons, decorChips, lampLocked, lampLockText }),
);
await shot('island-06-build-panel');
check('build panel shows icons, costs and states', (await evaluate(`document.querySelectorAll('.build-row:not(.decor-row) .build-icon svg').length`)) === 13 && (await evaluate(`document.querySelectorAll('.build-row .cost-chip').length`)) > 0 && (await exists('.build-row.locked .build-lock')), 'icons + cost chips + locked notes');

// Windmill row is unlocked and affordable now.
const placeButton = await evaluate(`(() => { const b = document.querySelector('[data-place="windmill"]'); return b ? { disabled: b.disabled, text: b.textContent } : null; })()`);
check('windmill has an enabled Place button', placeButton && placeButton.disabled === false && placeButton.text === 'Place', JSON.stringify(placeButton));

// ================= 4. PLACEMENT: preview, invalid spot, overlap, valid spot =================
const beforePlace = await stateOf();
await clickDomWait('[data-place="windmill"]', 500);
check('Place closes the panel and enters placement mode', (await evaluate(`document.querySelector('.build-panel')?.closest('.overlay')?.hidden`)) !== false && (await exists('.placement-bar:not([hidden])')));
const placeInfo0 = await evaluate(`JSON.stringify(window.__studyIsland.placement())`).then(JSON.parse);
check('placement preview starts on a valid spot', placeInfo0 && placeInfo0.id === 'windmill' && placeInfo0.valid === true, JSON.stringify(placeInfo0));
await shot('island-07-placement-preview');

// Invalid spot: the fountain is a landmark
const fountainPoint = await evaluate(`window.__studyIsland.pointAt(0, 1.4, 0.6)`);
await mouseMove(fountainPoint);
await sleep(300);
const placeInfoInvalid = await evaluate(`JSON.stringify(window.__studyIsland.placement())`).then(JSON.parse);
check('preview turns invalid on a landmark', placeInfoInvalid && placeInfoInvalid.valid === false && placeInfoInvalid.issue === 'fixed', JSON.stringify(placeInfoInvalid));
const placeStateInvalid = String(await textOf('[data-testid="placement-state"]'));
check('placement bar explains the invalid spot with words (not color alone)', placeStateInvalid.startsWith('Cannot place here:') && placeStateInvalid.includes('landmark'), placeStateInvalid);
await shot('island-08-placement-invalid');
await clickAt(fountainPoint, 450);
const afterInvalid = await stateOf();
check(
  'click on an invalid spot deducts nothing and keeps placement mode',
  afterInvalid.coins === beforePlace.coins && afterInvalid.wood === beforePlace.wood && afterInvalid.buildings.windmill === undefined && (await evaluate(`window.__studyIsland.placement() !== null`)),
  JSON.stringify({ coins: afterInvalid.coins, wood: afterInvalid.wood }),
);

// Valid spot from the helper (also checks overlap by trying to place a second building close by later)
const spot = await evaluate(`window.__studyIsland.freeSpot('windmill')`);
check('a free valid spot exists for the windmill', spot !== null && Number.isFinite(spot.x), JSON.stringify(spot));
const spotPoint = await evaluate(`window.__studyIsland.pointAt(${spot.x}, ${spot.z}, 0.2)`);
await mouseMove(spotPoint);
await sleep(300);
const placeInfoValid = await evaluate(`JSON.stringify(window.__studyIsland.placement())`).then(JSON.parse);
check('preview is valid on the free spot', placeInfoValid && placeInfoValid.valid === true && Math.abs(placeInfoValid.x - spot.x) < 0.6 && Math.abs(placeInfoValid.z - spot.z) < 0.6, JSON.stringify(placeInfoValid));
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: spotPoint.x, y: spotPoint.y, button: 'left', buttons: 1, clickCount: 1 });
await sleep(50);
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: spotPoint.x, y: spotPoint.y, button: 'left', buttons: 0, clickCount: 1 });
await sleep(120);
await shot('island-09-construction');
await sleep(1300);
const afterPlace = await stateOf();
const expectedPlaceCoins = beforePlace.coins - 60 + (afterPlace.level - beforePlace.level) * 40;
check(
  'valid placement builds the windmill at the clicked spot and deducts cost once (60 coins, 8 wood)',
  afterPlace.buildings.windmill === 1 && afterPlace.coins === expectedPlaceCoins && afterPlace.wood === beforePlace.wood - 8 && afterPlace.positions.windmill && Math.abs(afterPlace.positions.windmill.x - placeInfoValid.x) < 0.05 && Math.abs(afterPlace.positions.windmill.z - placeInfoValid.z) < 0.05,
  JSON.stringify({ coins: afterPlace.coins, expectedCoins: expectedPlaceCoins, levelUps: afterPlace.level - beforePlace.level, wood: afterPlace.wood, position: afterPlace.positions.windmill, preview: { x: placeInfoValid.x, z: placeInfoValid.z } }),
);
check('placement mode ends after a successful build', (await evaluate(`window.__studyIsland.placement() === null`)) && (await evaluate(`document.querySelector('.placement-bar')?.hidden === true`)));
await shot('island-10-placed');

// ================= 5. BUILDING INTERACTIONS: click building -> info panel -> upgrade =================
const windmillPoint = await evaluate(`window.__studyIsland.plotPoint('windmill')`);
await mouseMove(windmillPoint);
await sleep(300);
const tip = await textOf('.hud-tip.show');
check('hover tip on a built building', tip === 'Windmill · Level 1 · click for info', String(tip));
await clickAt(windmillPoint, 500);
check('clicking a building opens its info panel', await exists('.info-panel') && (await textOf('.info-panel .panel-title')) === 'Windmill' && (await exists('[data-testid="info-upgrade"]')), String(await textOf('.info-panel .panel-title')));
const infoLevelBefore = await textOf('.info-panel .info-level-label');
check('info panel shows the building level and upgrade cost', infoLevelBefore === 'Level 1' && (await evaluate(`document.querySelectorAll('.info-panel .info-cost .cost-chip').length`)) > 0, String(infoLevelBefore));
await shot('island-11-info-panel');

// Not enough resources for the upgrade? The info panel disables the button in that case.
let upgradeEnabled = await evaluate(`document.querySelector('[data-testid="info-upgrade"]')?.disabled === false`);
if (!upgradeEnabled) {
  check('info upgrade button is disabled while resources are short', true, 'disabled as expected');
  await clickDomWait('[data-testid="info-close"]', 300);
  await evaluate(`window.__studyIsland.grant({ coins: 6000, wood: 500, stone: 500, gems: 90 })`);
  await sleep(250);
  const wpAgain = await evaluate(`window.__studyIsland.plotPoint('windmill')`);
  await clickAt(wpAgain, 450);
  upgradeEnabled = await evaluate(`document.querySelector('[data-testid="info-upgrade"]')?.disabled === false`);
}
const beforeUpgrade = await stateOf();
await clickDomWait('[data-testid="info-upgrade"]', 450);
const afterUpgrade = await stateOf();
check(
  'info panel upgrade raises the windmill to level 2 and spends the upgrade cost (40 coins, 5 wood) + 25 XP',
  upgradeEnabled && afterUpgrade.buildings.windmill === 2 && afterUpgrade.coins === beforeUpgrade.coins - 40 && afterUpgrade.wood === beforeUpgrade.wood - 5 && afterUpgrade.totalXp === beforeUpgrade.totalXp + 25 && afterUpgrade.positions.windmill.x === afterPlace.positions.windmill.x,
  JSON.stringify({ level: afterUpgrade.buildings.windmill, coinsBefore: beforeUpgrade.coins, coinsAfter: afterUpgrade.coins, woodBefore: beforeUpgrade.wood, woodAfter: afterUpgrade.wood, totalXpBefore: beforeUpgrade.totalXp, totalXpAfter: afterUpgrade.totalXp }),
);
check('info panel shows the new level after upgrade', (await textOf('.info-panel .info-level-label')) === 'Level 2', String(await textOf('.info-panel .info-level-label')));
await sleep(500);
await shot('island-12-upgraded');
await clickDomWait('[data-testid="info-close"]', 350);

// ================= 6. CASTLE (fixed building) info + upgrade =================
await evaluate(`window.__studyIsland.grant({ coins: 6000, wood: 500, stone: 500, gems: 90 })`);
await sleep(300);
const castlePoint = await evaluate(`window.__studyIsland.plotPoint('castle')`);
await mouseMove(castlePoint);
await sleep(300);
const castleTip = await textOf('.hud-tip.show');
check('hover tip on the castle', castleTip === 'Sky Castle · Level 1 · click for info', String(castleTip));
await clickAt(castlePoint, 500);
check('clicking the castle opens its info panel', (await textOf('.info-panel .panel-title')) === 'Sky Castle', String(await textOf('.info-panel .panel-title')));
await clickDomWait('[data-testid="info-upgrade"]', 600);
const castled = await stateOf();
check('castle upgrades to level 2 and adds no town bonus', castled.buildings.castle === 2, JSON.stringify({ castle: castled.buildings.castle }));
const bonusText = await textOf('.level-bonus');
check('town bonus counts only placeable buildings (+25% for one building)', bonusText === 'Town bonus +25%', String(bonusText));
await clickDomWait('[data-testid="info-close"]', 350);
await sleep(600);
await shot('island-13-castle-upgraded');

// ================= 6b. OVERLAP PREVENTION + CANCEL =================
const wm = castled.positions.windmill;
await clickDomWait('[data-testid="build-btn"]', 400);
await clickDomWait('[data-place="school"]', 450);
const nearWindmill = await evaluate(`window.__studyIsland.pointAt(${wm.x + 0.6}, ${wm.z + 0.2}, 0.2)`);
await mouseMove(nearWindmill);
await sleep(300);
const overlapInfo = await evaluate(`JSON.stringify(window.__studyIsland.placement())`).then(JSON.parse);
check('placement preview rejects a spot too close to another building', overlapInfo && overlapInfo.valid === false && overlapInfo.issue === 'building', JSON.stringify(overlapInfo));
await shot('island-13b-overlap-invalid');
const beforeOverlapClick = await stateOf();
await clickAt(nearWindmill, 420);
const afterOverlapClick = await stateOf();
check('overlapping placement is rejected without spending resources', afterOverlapClick.coins === beforeOverlapClick.coins && afterOverlapClick.wood === beforeOverlapClick.wood && afterOverlapClick.buildings.school === undefined, JSON.stringify({ coins: afterOverlapClick.coins, school: afterOverlapClick.buildings.school ?? null }));
const cancelBox = await evaluate(`(() => { const r = document.querySelector('.placement-cancel')?.getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; })()`);
await clickAt(cancelBox, 350);
check('Cancel button leaves placement mode without spending', (await evaluate(`window.__studyIsland.placement() === null`)) && (await evaluate(`document.querySelector('.placement-bar')?.hidden === true`)) && (await evaluate(`window.__studyIsland.state().buildings.school === undefined`)));
// Esc also cancels placement
await clickDomWait('[data-testid="build-btn"]', 400);
await clickDomWait('[data-place="school"]', 450);
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
await sleep(350);
check('Esc key cancels placement mode without spending', (await evaluate(`window.__studyIsland.placement() === null`)) && (await evaluate(`window.__studyIsland.state().buildings.school === undefined`)), await evaluate(`JSON.stringify(window.__studyIsland.placement())`));

// ================= 6c. DECORATIONS: placement bar words, placement, cost =================
await clickDomWait('[data-testid="build-btn"]', 400);
const decorButton = await evaluate(`(() => { const b = document.querySelector('[data-place-decor="flowerbed"]'); return b ? { disabled: b.disabled, text: b.textContent } : null; })()`);
check('flower bed has an enabled Place button in the Decorations section', decorButton && decorButton.disabled === false && decorButton.text === 'Place', JSON.stringify(decorButton));
const beforeDecor = await stateOf();
await clickDomWait('[data-place-decor="flowerbed"]', 500);
check('placing a decoration enters placement mode with its name in the bar', (await evaluate(`document.querySelector('.placement-bar')?.hidden === false`)) && String(await textOf('.placement-text')).includes('Flower Bed'), String(await textOf('.placement-text')));
check('placement bar tells the player the spot is free', String(await textOf('[data-testid="placement-state"]')).startsWith('Spot is free.'), String(await textOf('[data-testid="placement-state"]')));
const fountainPoint2 = await evaluate(`window.__studyIsland.pointAt(0, 1.4, 0.6)`);
await mouseMove(fountainPoint2);
await sleep(350);
const decorInvalidState = String(await textOf('[data-testid="placement-state"]'));
check('placement bar tells the player why a spot is not allowed (text, not only color)', decorInvalidState.includes('Cannot place here:') && decorInvalidState.includes('landmark'), decorInvalidState);
await shot('island-13c-decor-invalid');
await clickAt(fountainPoint2, 350);
const afterDecorInvalid = await stateOf();
check('invalid decoration click spends nothing and keeps placement mode', afterDecorInvalid.coins === beforeDecor.coins && (afterDecorInvalid.decorations?.flowerbed ?? []).length === 0 && (await evaluate(`window.__studyIsland.placement() !== null`)));
const bedSpot = await evaluate(`window.__studyIsland.freeDecorSpot('flowerbed')`);
check('a free spot exists for the flower bed', bedSpot !== null && Number.isFinite(bedSpot.x), JSON.stringify(bedSpot));
// Move the pointer over open ground the way a player does: scan a few open spots,
// skip points under HUD panels, and click as soon as the bar says the spot is free.
const bedCandidates = [[2.6, 6.4], [3.2, 4.6], [4.4, 2.4], [5.2, -3.0], [3.8, -3.2], [-3.4, 4.4], [-5.6, 3.2], [2.4, -5.4], [4.6, 5.0], [6.2, 0.4], [-3.8, -3.4], [-6.4, -1.2], [6.4, 1.6], [1.8, -6.6]];
let bedPoint = null;
let bedFree = '';
for (const [cx, cz] of bedCandidates) {
  const p = await evaluate(`window.__studyIsland.pointAt(${cx}, ${cz}, 0.2)`);
  if (!p) continue;
  const onCanvas = await evaluate(`document.elementFromPoint(${p.x}, ${p.y})?.id === 'scene'`);
  if (!onCanvas) continue;
  await mouseMove(p);
  await sleep(320);
  bedFree = String(await textOf('[data-testid="placement-state"]'));
  if (bedFree.startsWith('Spot is free.')) {
    bedPoint = p;
    break;
  }
}
check('placement bar turns to free on a valid spot', bedPoint !== null && bedFree.startsWith('Spot is free.'), `${bedFree} ${JSON.stringify(bedPoint)}`);
await shot('island-13d-decor-preview');
await clickAt(bedPoint, 800);
const afterDecor = await stateOf();
check('flower bed is placed, saved and paid once (30 coins, no wood, no XP)', (afterDecor.decorations?.flowerbed ?? []).length === 1 && afterDecor.coins === beforeDecor.coins - 30 && afterDecor.wood === beforeDecor.wood && afterDecor.xp === beforeDecor.xp, JSON.stringify({ coins: afterDecor.coins, before: beforeDecor.coins, flowerbed: afterDecor.decorations?.flowerbed?.length }));
check('decoration placement mode ends after success', (await evaluate(`window.__studyIsland.placement() === null`)) && (await evaluate(`document.querySelector('.placement-bar')?.hidden === true`)) && (await evaluate(`window.__studyIsland.decorCount()`)) === 1);
await shot('island-13e-decor-placed');

// ================= 7. PROGRESSION: unlock zones/buildings, fill the island =================
await evaluate(`window.__studyIsland.grant({ coins: 20000, wood: 1500, stone: 1500, gems: 200 })`);
await evaluate(`window.__studyIsland.setLevel(10)`);
await sleep(500);
const buildLog = {};
for (const bid of ['garden', 'cottage', 'school', 'farm', 'lumberyard', 'library', 'mine', 'lab', 'workshop', 'watchtower', 'academy', 'observatory']) {
  const s = await evaluate(`window.__studyIsland.freeSpot('${bid}')`);
  buildLog[bid] = s ? await evaluate(`window.__studyIsland.buildAt('${bid}', ${s.x}, ${s.z})`) : 'no-spot';
  await sleep(120);
}
check('every other building (including the Workshop) can be placed on a free spot', Object.keys(buildLog).length === 12 && Object.values(buildLog).every((v) => v === 'ok'), JSON.stringify(buildLog));
for (const bid of ['windmill', 'library', 'lab', 'workshop', 'observatory', 'academy']) {
  await evaluate(`window.__studyIsland.build('${bid}')`);
  await sleep(120);
}
await evaluate(`window.__studyIsland.build('library'); window.__studyIsland.build('observatory'); window.__studyIsland.build('castle'); window.__studyIsland.build('workshop')`);
await sleep(200);
const decorLog = {};
for (const did of ['tree', 'bench', 'lamp']) {
  const ds = await evaluate(`window.__studyIsland.freeDecorSpot('${did}')`);
  decorLog[did] = ds ? await evaluate(`window.__studyIsland.placeDecor('${did}', ${ds.x}, ${ds.z})`) : 'no-spot';
  await sleep(120);
}
check('tree, bench and lamp can be placed on free spots', Object.values(decorLog).every((v) => v === 'ok'), JSON.stringify(decorLog));
const filled = await stateOf();
check(
  'all 12 placeable buildings (with Workshop level 3), the castle and 4 decorations are on the island',
  Object.keys(filled.positions).length === 13 && filled.buildings.windmill === 3 && filled.buildings.library === 3 && filled.buildings.workshop === 3 && filled.buildings.observatory === 3 && filled.buildings.castle === 3 && (filled.decorations?.tree ?? []).length === 1 && (filled.decorations?.flowerbed ?? []).length === 1 && (filled.decorations?.bench ?? []).length === 1 && (filled.decorations?.lamp ?? []).length === 1 && filled.level >= 10,
  JSON.stringify({ built: Object.keys(filled.positions).length, workshop: filled.buildings.workshop, windmill: filled.buildings.windmill, library: filled.buildings.library, observatory: filled.buildings.observatory, castle: filled.buildings.castle, decor: Object.fromEntries(Object.entries(filled.decorations ?? {}).map(([k, v]) => [k, v.length])), level: filled.level }),
);
const nextAll = await textOf('.level-next');
check('HUD next-unlock line updates when all unlocks are done', nextAll === 'All buildings and areas unlocked!', String(nextAll));
const hudLvl2 = await textOf('.level-title');
check('HUD level equals saved level', hudLvl2 === `Level ${filled.level}`, String(hudLvl2));
await sleep(1000);
await shot('island-14-full-island');

// ================= 8. SAVE / LOAD =================
const beforeReload = await stateOf();
await reloadGame('app after reload');
const afterReload = await stateOf();
const canonical = (value) => {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]));
  }
  return value;
};
const same = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
check(
  'save/load restores the full state after a page reload',
  same(beforeReload, afterReload),
  JSON.stringify({ before: { coins: beforeReload.coins, level: beforeReload.level, built: Object.keys(beforeReload.positions).length }, after: { coins: afterReload.coins, level: afterReload.level, built: Object.keys(afterReload.positions).length } }),
);
check('the chosen subject (science) is saved too', afterReload.topic === 'science' && beforeReload.topic === afterReload.topic, afterReload.topic);
const windmillWorld = await evaluate(`JSON.stringify(window.__studyIsland.worldSpot('windmill'))`).then(JSON.parse);
check('placed positions are restored in the 3D world', windmillWorld && Math.abs(windmillWorld.x - afterReload.positions.windmill.x) < 0.01 && Math.abs(windmillWorld.z - afterReload.positions.windmill.z) < 0.01, JSON.stringify(windmillWorld));
check('all 4 decorations are restored in the 3D world after reload', (await evaluate(`window.__studyIsland.decorCount()`)) === 4, String(await evaluate(`window.__studyIsland.decorCount()`)));
check('the welcome guide stays closed after reload when it is done', (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) && afterReload.tutorialStep === 4);
await shot('island-15-after-reload');

// ================= 9. CAMERA CONTROLS =================
const view0 = await evaluate(`window.__studyIsland.view()`);
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 1150, y: 560, button: 'left', buttons: 1, clickCount: 1 });
for (let i = 1; i <= 12; i += 1) {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1150 - i * 22, y: 560 - i * 4, button: 'left', buttons: 1 });
  await sleep(25);
}
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 886, y: 512, button: 'left', buttons: 0, clickCount: 1 });
await sleep(1500);
const view1 = await evaluate(`window.__studyIsland.view()`);
check('drag rotates the camera smoothly', Math.abs(view1.azimuth - view0.azimuth) > 0.15 && view1.azimuth !== view1.targetAzimuth, JSON.stringify({ before: view0.azimuth.toFixed(3), after: view1.azimuth.toFixed(3), target: view1.targetAzimuth.toFixed(3) }));
await shot('island-16-rotated');

await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: -320 });
await sleep(1500);
const view2 = await evaluate(`window.__studyIsland.view()`);
check('wheel zooms in smoothly', view2.radius < view1.radius - 2 && view2.radius > 19, JSON.stringify({ before: view1.radius.toFixed(2), after: view2.radius.toFixed(2) }));
await shot('island-17-zoomed');
await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: -6000 });
await sleep(1200);
const view3 = await evaluate(`window.__studyIsland.view()`);
check('zoom is clamped at the closest view', view3.targetRadius === 19, JSON.stringify({ targetRadius: view3.targetRadius }));
await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: 9000 });
await sleep(600);
const view4 = await evaluate(`window.__studyIsland.view()`);
check('zoom is clamped at the farthest view', view4.targetRadius === 62, JSON.stringify({ targetRadius: view4.targetRadius }));

// Double click on empty sky (top centre, no HUD or buildings there) resets the view
const sky = { x: 700, y: 62 };
await evaluate(`(() => {
  const c = document.getElementById('scene');
  window.__dbl = { pd: 0, pu: 0, dc: 0, el: (document.elementFromPoint(${sky.x}, ${sky.y})?.id || document.elementFromPoint(${sky.x}, ${sky.y})?.className) };
  c.addEventListener('pointerdown', () => window.__dbl.pd++);
  c.addEventListener('pointerup', () => window.__dbl.pu++);
  c.addEventListener('dblclick', () => window.__dbl.dc++);
})()`);
await mouseMove(sky);
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sky.x, y: sky.y, button: 'left', buttons: 1, clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sky.x, y: sky.y, button: 'left', buttons: 0, clickCount: 1 });
await sleep(60);
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sky.x, y: sky.y, button: 'left', buttons: 1, clickCount: 2 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sky.x, y: sky.y, button: 'left', buttons: 0, clickCount: 2 });
await sleep(500);
console.log('DBL_DEBUG', await evaluate(`JSON.stringify({ ev: window.__dbl, view: window.__studyIsland.view(), overlay: document.querySelector('.overlay:not([hidden]) .panel-title')?.textContent ?? null })`));
await sleep(1300);
const view5 = await evaluate(`window.__studyIsland.view()`);
check('double-click resets the camera', Math.abs(view5.targetAzimuth - 0.52) < 0.02 && view5.targetRadius === 45, JSON.stringify({ targetAzimuth: view5.targetAzimuth, targetRadius: view5.targetRadius }));
await shot('island-18-reset-view');

// ================= 10. SETTINGS: reduced motion, tutorial replay, question import, reset progress =================
await clickDomWait('[data-testid="settings-btn"]', 500);
check('gear button opens Settings', (await exists('.settings-panel')) && (await textOf('.settings-panel .panel-title')) === 'Settings', String(await textOf('.settings-panel .panel-title')));
const bankSource0 = String(await textOf('[data-testid="bank-source"]'));
check('Settings shows the built-in question bank (57 questions)', bankSource0 === 'Current bank: built-in · 57 questions', bankSource0);
await shot('island-19-settings');
// Software WebGL runs at a low frame rate, so the idle timer is read from the camera
// (simulated seconds) instead of from wall-clock time.
const waitIdle = async (seconds) => {
  await waitFor(async () => {
    const v = await evaluate(`window.__studyIsland.view()`);
    return v.idleTime > seconds ? v : null;
  }, 120000, `idle ${seconds}s`);
  return evaluate(`window.__studyIsland.view()`);
};
await clickDomWait('[data-testid="settings-done"]', 350);
await dblclickSky();
const viewSwayOn = await waitIdle(6.3);
check('the idle camera sway moves the view after 5 idle seconds', viewSwayOn.idleSway === true && Math.abs(viewSwayOn.targetAzimuth - 0.52) > 0.05, JSON.stringify({ targetAzimuth: viewSwayOn.targetAzimuth, idleTime: viewSwayOn.idleTime }));
await clickDomWait('[data-testid="settings-btn"]', 400);
await clickDomWait('[data-testid="settings-reduced-motion"]', 300);
const rm = await stateOf();
check('reduced motion switch saves the setting and marks the page', rm.settings.reducedMotion === true && (await evaluate(`document.documentElement.classList.contains('reduce-motion')`)) === true, JSON.stringify(rm.settings));
await clickDomWait('[data-testid="settings-done"]', 350);
await dblclickSky();
const viewStill = await waitIdle(6.3);
check('reduced motion stops the idle camera sway', viewStill.idleSway === false && Math.abs(viewStill.targetAzimuth - 0.52) < 0.002, JSON.stringify({ targetAzimuth: viewStill.targetAzimuth, idleTime: viewStill.idleTime, idleSway: viewStill.idleSway }));
await clickDomWait('[data-testid="settings-btn"]', 400);
await clickDomWait('[data-testid="settings-reduced-motion"]', 300);
const rmOff = await stateOf();
check('reduced motion switch can be turned off again', rmOff.settings.reducedMotion === false && (await evaluate(`document.documentElement.classList.contains('reduce-motion')`)) === false, JSON.stringify(rmOff.settings));
await clickDomWait('[data-testid="settings-done"]', 350);
await dblclickSky();
const viewSway = await waitIdle(6.3);
check('the idle camera sway comes back without reduced motion', viewSway.idleSway === true && Math.abs(viewSway.targetAzimuth - 0.52) > 0.05, JSON.stringify({ targetAzimuth: viewSway.targetAzimuth, idleTime: viewSway.idleTime }));

// Welcome guide replay + Escape
await clickDomWait('[data-testid="settings-btn"]', 400);
await clickDomWait('[data-testid="settings-tutorial"]', 450);
check('Settings can show the welcome guide again', (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === false`)) && (await textOf('.tutorial-panel .panel-sub')) === 'Step 1 of 4', String(await textOf('.tutorial-panel .panel-sub')));
await pressEscape();
await sleep(350);
check('Escape closes the welcome guide and marks it as done', (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) && (await stateOf()).tutorialStep === 4);

// Question bank files: bad file, then valid file (teacher export when present)
const teacherExportPath = '/tmp/study-island-teacher-export.json';
let bankImportPath = teacherExportPath;
let expectedImported = 0;
if (existsSync(teacherExportPath)) {
  try {
    const exported = JSON.parse(readFileSync(teacherExportPath, 'utf8'));
    if (exported?.schema === 'study-island-questions' && Array.isArray(exported.questions) && exported.questions.length > 0) expectedImported = exported.questions.length;
  } catch {
    expectedImported = 0;
  }
}
let importSource = 'teacher export file';
if (expectedImported === 0) {
  importSource = 'generated from shared/questions.json';
  const shared = JSON.parse(readFileSync(new URL('../../shared/questions.json', import.meta.url), 'utf8'));
  shared.questions.push({ id: 'math-901', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'What is 100 + 1?', choices: ['99', '100', '101', '102'], answer: 2, why: '100 + 1 = 101.' });
  bankImportPath = '/tmp/study-island-questions-test.json';
  writeFileSync(bankImportPath, JSON.stringify(shared, null, 2));
  expectedImported = shared.questions.length;
}
console.log('BANK_IMPORT', importSource, bankImportPath, expectedImported);
const badBankPath = '/tmp/study-island-questions-bad.json';
writeFileSync(badBankPath, JSON.stringify({ schema: 'study-island-questions', version: 1, questions: [{ id: 'bad-1', topic: 'math', type: 'multiple-choice', difficulty: 'easy', text: 'Broken?', choices: ['a', 'b'], answer: 9, why: '' }] }, null, 2));

const beforeImport = await stateOf();
await clickDomWait('[data-testid="settings-btn"]', 400);
await setFileInput('[data-testid="settings-import-questions"]', badBankPath);
await sleep(800);
const badMsg = String(await textOf('[data-testid="import-message"]'));
check('a broken question file is rejected with a readable message', badMsg.startsWith('The file was not imported.') && badMsg.includes('correct answer'), badMsg);
check('a broken file leaves the bank (57) and progress unchanged', (await bankOf()).count === 57 && JSON.stringify(await stateOf()) === JSON.stringify(beforeImport));

await setFileInput('[data-testid="settings-import-questions"]', bankImportPath);
await sleep(900);
const goodMsg = String(await textOf('[data-testid="import-message"]'));
const bankAfter = await bankOf();
const bankSource1 = String(await textOf('[data-testid="bank-source"]'));
check('a valid question file is imported and shown in Settings', goodMsg.includes(`Question file imported: ${expectedImported} questions`) && bankAfter.custom === true && bankAfter.count === expectedImported && bankSource1 === `Current bank: imported file · ${expectedImported} questions`, `${goodMsg} | ${bankSource1}`);
check('importing questions does not change player progress', JSON.stringify(await stateOf()) === JSON.stringify(beforeImport));
await shot('island-20-imported-questions');
await clickDomWait('[data-testid="settings-done"]', 350);
await clickDomWait('[data-testid="study-btn"]', 450);
const pickerCounts = await evaluate(`(() => { const out = {}; document.querySelectorAll('.topic-btn').forEach((b) => { out[b.dataset.topic] = b.querySelector('.topic-count')?.textContent; }); return out; })()`);
check('the Study subject picker uses the imported bank', String(pickerCounts.mixed) === `${expectedImported} questions`, JSON.stringify(pickerCounts));
await clickDomWait('[data-testid="quiz-close"]', 350);
await clickDomWait('[data-testid="settings-btn"]', 400);
check('Settings offers a way back to the built-in bank', await exists('[data-testid="bank-reset"]'));
await clickDomWait('[data-testid="bank-reset"]', 450);
const backMsg = String(await textOf('[data-testid="import-message"]'));
const bankBack = await bankOf();
check('the built-in bank comes back (57 questions)', backMsg.includes('built-in question bank is in use again (57 questions)') && bankBack.custom === false && bankBack.count === 57, `${backMsg} | ${JSON.stringify(bankBack)}`);
await clickDomWait('[data-testid="settings-done"]', 350);

// Reset progress: cancel, then confirm
const beforeReset = await stateOf();
await clickDomWait('[data-testid="settings-btn"]', 400);
await clickDomWait('[data-testid="reset-start"]', 350);
check('Reset progress asks for confirmation first', (await exists('[data-testid="reset-confirm-box"]')) && String(await textOf('.confirm-text')).startsWith('Delete all progress?'), String(await textOf('.confirm-text')));
await shot('island-21-reset-confirm');
await clickDomWait('[data-testid="reset-cancel"]', 350);
check('Cancel keeps the island and closes the confirm box', (await exists('[data-testid="reset-confirm-box"]')) === false && JSON.stringify(await stateOf()) === JSON.stringify(beforeReset));
await clickDomWait('[data-testid="reset-start"]', 350);
await clickDomWait('[data-testid="reset-confirm"]', 700);
const fresh = await stateOf();
check(
  'confirmed reset deletes progress and starts a fresh version 2 island',
  fresh.level === 1 && fresh.coins === 45 && fresh.wood === 6 && fresh.stone === 2 && fresh.gems === 0 && Object.keys(fresh.buildings).length === 0 && Object.keys(fresh.positions).length === 0 && Object.keys(fresh.decorations ?? {}).length === 0 && Object.keys(fresh.learning ?? {}).length === 0 && fresh.totalAnswered === 0 && fresh.tutorialStep === 0 && fresh.settings.reducedMotion === false && fresh.version === 2,
  JSON.stringify({ level: fresh.level, coins: fresh.coins, tutorialStep: fresh.tutorialStep, version: fresh.version }),
);
check('reset clears the 3D island (no decorations) and frees the building sites', (await evaluate(`window.__studyIsland.decorCount()`)) === 0 && (await evaluate(`window.__studyIsland.freeSpot('windmill')`)) !== null);
check('the welcome guide shows again after a reset', (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === false`)) && (await textOf('.tutorial-panel .panel-sub')) === 'Step 1 of 4');
await shot('island-22-after-reset');
await clickDomWait('[data-testid="tutorial-skip"]', 400);
check('Skip guide closes the welcome guide for good', (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) && (await stateOf()).tutorialStep === 4);
await reloadGame('app after reset reload');
const afterFreshReload = await stateOf();
check(
  'the fresh island and finished guide survive a reload; the question bank stays built-in',
  afterFreshReload.level === 1 && afterFreshReload.coins === 45 && afterFreshReload.tutorialStep === 4 && (await evaluate(`document.querySelector('[data-testid="tutorial-layer"]')?.hidden === true`)) && (await bankOf()).count === 57,
  JSON.stringify({ level: afterFreshReload.level, coins: afterFreshReload.coins, tutorialStep: afterFreshReload.tutorialStep, bank: (await bankOf()).count }),
);
await shot('island-23-fresh-reload');

console.log('CONSOLE_MESSAGES', JSON.stringify(consoleMessages, null, 2));
const failed = results.filter((r) => !r.ok);
console.log('CHECKS', JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.map((f) => f.name) }));
ws.close();
if (failed.length > 0) process.exitCode = 1;
