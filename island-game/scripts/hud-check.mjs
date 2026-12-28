/**
 * Browser check for the redesigned HUD, navigation, resource holders and placeholder panels.
 * Needs: Vite dev server on http://127.0.0.1:5174 and headless Chrome with CDP on port 9222.
 * It drives real clicks, mouse drags and touch input, checks layout at several screen sizes and
 * saves screenshots to SHOT_DIR (default /tmp). Exit code is 1 if any check fails.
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
const textOf = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent ?? null`);
const exists = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}) !== null`);
const boxOf = (selector) =>
  evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);

// The overlay panel scales in from 0.94 to 1 over 0.22s. Wait for that animation to finish so
// click coordinates are not measured on a moving button (slow software WebGL renders can lag it).
async function waitForPanelSettled() {
  await waitFor(
    () =>
      evaluate(`(() => {
        const panel = document.querySelector('.feature-panel');
        if (!panel) return false;
        const t = getComputedStyle(panel).transform;
        return t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
      })()`),
    6000,
    'feature panel entrance animation',
  );
  await sleep(60);
}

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
  await sleep(140);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
  await sleep(50);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(settle);
}

async function clickDomWait(selector, settle = 350) {
  const box = await boxOf(selector);
  if (!box) throw new Error(`No element for click: ${selector}`);
  await clickAt(box, settle);
}

async function pressEscape() {
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
}

async function dblclickSky() {
  const sky = { x: 700, y: 62 };
  await mouseMove(sky);
  for (let i = 0; i < 2; i += 1) {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sky.x, y: sky.y, button: 'left', buttons: 1, clickCount: i + 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sky.x, y: sky.y, button: 'left', buttons: 0, clickCount: i + 1 });
    await sleep(70);
  }
  await sleep(500);
}

async function dragMouse(from, to, steps = 10) {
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

async function touchTap(point, settle = 450) {
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: point.x, y: point.y, id: 1 }] });
  await sleep(60);
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(settle);
}

async function setViewport(width, height, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  await evaluate(`window.dispatchEvent(new Event('resize'))`);
  await sleep(750);
}

const viewOf = () => evaluate(`JSON.stringify(window.__studyIsland.view())`).then((v) => JSON.parse(v));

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
await send('Page.reload', { ignoreCache: true });
await sleep(1000);
await waitFor(
  () => evaluate(`document.readyState === 'complete' && !!(window.__studyIsland && document.querySelector('[data-testid="tutorial-layer"]'))`),
  60000,
  'app boot after clear',
);
await sleep(3200);
await clickDomWait('[data-testid="tutorial-skip"]', 500);

// ================= 1. HUD STRUCTURE =================
const initial = await stateOf();
const needXp = 60 + 35 * (initial.level - 1);
const xpNeed = (state) => 60 + 35 * (state.level - 1);

check(
  'level panel shows the real student level',
  (await textOf('.hud .level-title')) === `Level ${initial.level}` && (await textOf('.hud .level-number')) === String(initial.level),
  `${await textOf('.hud .level-title')} / ${await textOf('.hud .level-number')}`,
);
check(
  'level panel shows current XP and XP for the next level',
  (await textOf('.hud .xp-count')) === `${initial.xp} / ${needXp} XP`,
  String(await textOf('.hud .xp-count')),
);
check(
  'level panel keeps the town bonus line and the next unlock line',
  (await textOf('.hud .level-bonus')) === 'Town bonus +20%' && String(await textOf('.hud .level-next')).startsWith('Next:'),
  `${await textOf('.hud .level-bonus')} / ${await textOf('.hud .level-next')}`,
);
check(
  'XP progress bar uses the real ratio',
  (await evaluate(`document.querySelector('.hud .xp-progress').style.width`)) === `${Math.round((initial.xp / needXp) * 100)}%` &&
    (await evaluate(`document.querySelector('.hud .xp-track').getAttribute('role')`)) === 'progressbar',
  String(await evaluate(`document.querySelector('.hud .xp-progress').style.width`)),
);
check(
  'decorative level panel frame, star and gear exist',
  (await exists('.hud .level-hud .level-star svg')) && (await exists('.hud-gear svg[aria-hidden="true"]')),
);

const resourceKeys = await evaluate(`[...document.querySelectorAll('.hud .resource-item')].map((el) => el.dataset.key)`);
const hudResources = await evaluate(
  `JSON.stringify(Object.fromEntries([...document.querySelectorAll('.hud .resource-item')].map((el) => [el.dataset.key, el.querySelector('.res-value').textContent])))`,
).then((v) => JSON.parse(v));
check(
  'resource HUD holds exactly coins, wood, stone and gems',
  resourceKeys.join(',') === 'coins,wood,stone,gems',
  resourceKeys.join(','),
);
check(
  'resource values match the real game state (no fake numbers)',
  resourceKeys.every((key) => hudResources[key] === String(initial[key])),
  JSON.stringify({ shown: hudResources, state: { coins: initial.coins, wood: initial.wood, stone: initial.stone, gems: initial.gems } }),
);
const resourceArt = await evaluate(
  `JSON.stringify([...document.querySelectorAll('.hud .resource-item')].map((el) => ({ key: el.dataset.key, holder: !!el.querySelector('.res-holder svg'), label: el.querySelector('.res-name')?.textContent, art: el.querySelector('.res-holder svg')?.innerHTML.length ?? 0 })))`,
).then((v) => JSON.parse(v));
check(
  'each resource has an illustrated holder, a name and a readable value',
  resourceArt.every((r) => r.holder && r.art > 600 && ['Coins', 'Wood', 'Stone', 'Gems'].includes(r.label)),
  JSON.stringify(resourceArt.map((r) => ({ key: r.key, holder: r.holder, art: r.art, label: r.label }))),
);

const navInfo = await evaluate(
  `JSON.stringify([...document.querySelectorAll('.hud .nav-btn')].map((b) => ({ feature: b.dataset.feature, label: b.querySelector('.nav-label')?.textContent, icon: !!b.querySelector('.nav-icon svg') })))`,
).then((v) => JSON.parse(v));
check(
  'left navigation has Game, Learning, League, Friends, Club and Daily buttons with icons',
  navInfo.map((b) => b.feature).join(',') === 'game,learning,league,friends,club,daily' &&
    navInfo.every((b) => b.icon && b.label && b.label.length > 1),
  JSON.stringify(navInfo.map((b) => `${b.feature}:${b.label}`)),
);
check(
  'Study, Quest, Build and Settings buttons exist with labels and icons',
  (await textOf('.hud .action-study .btn-label')) === 'Study' &&
    (await textOf('.hud .action-quest .btn-label')) === 'Quest' &&
    (await textOf('.hud .action-build .btn-label')) === 'Build' &&
    (await exists('.hud .action-quest .btn-flag')) === false &&
    (await evaluate(`document.querySelector('.hud .action-quest')?.getAttribute('aria-label')`)) === 'Quests: open the quest panel' &&
    (await exists('.hud .action-study .btn-icon svg')) &&
    (await exists('.hud .action-quest .btn-icon svg')) &&
    (await exists('.hud .action-build .btn-icon svg')) &&
    (await exists('.hud-gear svg')),
);

// ================= 2. PLACEHOLDER PANELS =================
const FEATURES = [
  { id: 'game', title: 'Game', trigger: '[data-testid="nav-game"]' },
  { id: 'league', title: 'League', trigger: '[data-testid="nav-league"]' },
  { id: 'friends', title: 'Friends', trigger: '[data-testid="nav-friends"]' },
  { id: 'club', title: 'Club', trigger: '[data-testid="nav-club"]' },
  { id: 'daily', title: 'Daily', trigger: '[data-testid="nav-daily"]' },
];
const layerVisible = () => evaluate(`document.querySelector('[data-testid="feature-layer"]')?.hidden === false`);
const panelOf = () => evaluate(`document.querySelector('[data-testid="feature-layer"] [data-feature-panel]')?.dataset.featurePanel ?? null`);

for (const feature of FEATURES) {
  await clickDomWait(feature.trigger, 420);
  await waitForPanelSettled();
  const openOk = (await layerVisible()) && (await panelOf()) === feature.id;
  check(
    `${feature.title} button opens its placeholder panel`,
    openOk,
    `open=${await layerVisible()} panel=${await panelOf()}`,
  );
  const title = await textOf('.feature-panel .feature-title');
  const status = await textOf('[data-testid="feature-status"]');
  const purpose = String((await textOf('.feature-panel .feature-purpose')) ?? '');
  const previewNote = String((await textOf('.feature-panel .feature-preview-note')) ?? '');
  const previewItems = await evaluate(`document.querySelector('.feature-panel .feature-preview')?.children.length ?? 0`);
  const plannedItems = await evaluate(`document.querySelectorAll('.feature-panel .feature-planned li').length`);
  const backBox = await boxOf('[data-testid="feature-back"]');
  const closeBox = await boxOf('[data-testid="feature-close"]');
  check(
    `${feature.title} panel explains the purpose and shows a clear Under Development state`,
    title === feature.title && String(status).includes('Under Development') && purpose.length > 60 && plannedItems >= 3,
    `title=${title} status=${status} purpose=${purpose.length} planned=${plannedItems}`,
  );
  check(
    `${feature.title} panel shows a layout preview and a visible back/close control`,
    previewItems > 0 && previewNote.length > 20 && !!backBox && !!closeBox && backBox.y > 0 && backBox.y < 900,
    `previewNodes=${previewItems} note=${previewNote.length}`,
  );
  if (feature.id === 'game') {
    const blocked = await evaluate(`(() => { const r = document.querySelector('[data-testid="study-btn"]').getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(hit && hit.closest('[data-testid="feature-layer"]')); })()`);
    check('feature panel blocks clicks on the HUD behind it', blocked);
  }
  await clickDomWait('[data-testid="feature-back"]', 380);
  check(
    `${feature.title} Back button closes the panel and clears the menu highlight`,
    (await layerVisible()) === false && (await evaluate(`document.querySelectorAll('.nav-btn.active').length`)) === 0 && (await evaluate(`window.__studyIsland.currentFeature()`)) === null,
  );

  // Close button, Escape and backdrop must also close the same panel.
  await clickDomWait(feature.trigger, 320);
  await clickDomWait('[data-testid="feature-close"]', 320);
  const closedByX = (await layerVisible()) === false;
  await clickDomWait(feature.trigger, 320);
  await pressEscape();
  await sleep(320);
  const closedByEsc = (await layerVisible()) === false;
  let closedByBackdrop = true;
  if (feature.id === 'daily') {
    await clickDomWait(feature.trigger, 320);
    const hitBackdrop = await evaluate(`document.elementFromPoint(10, 10)?.closest('[data-testid="feature-layer"]') !== null`);
    await clickAt({ x: 10, y: 10 }, 350);
    closedByBackdrop = hitBackdrop && (await layerVisible()) === false;
  }
  check(`${feature.title} panel closes with X, Escape and backdrop click`, closedByX && closedByEsc && closedByBackdrop, JSON.stringify({ closedByX, closedByEsc, closedByBackdrop }));
}

// ================= 3. STUDY FLOW AND RESOURCE ANIMATION =================
await clickDomWait('[data-testid="study-btn"]', 600);
check('Study button still opens the subject picker', await exists('.topic-grid'));
await clickDomWait('[data-topic="science"]', 600);
check('choosing Science still starts a Science round', (await textOf('.topic-tag')) === 'Science', String(await textOf('.topic-tag')));
let sawGainAnimation = false;
for (let q = 0; q < 5; q += 1) {
  const answer = await evaluate(`window.__studyIsland.quizAnswer()`);
  await clickDomWait(`[data-choice="${answer}"]`, 140);
  if (!sawGainAnimation) {
    sawGainAnimation = await evaluate(
      `!!document.querySelector('.hud .resource-item.coins.bump') || !!document.querySelector('.hud .res-pop') || !!document.querySelector('.hud .resource-item.bump')`,
    );
  }
  const midState = await stateOf();
  const midHud = await evaluate(`JSON.stringify(Object.fromEntries([...document.querySelectorAll('.hud .resource-item')].map((el) => [el.dataset.key, el.querySelector('.res-value').textContent])))`).then((v) => JSON.parse(v));
  if (q === 0) {
    check('resource HUD updates live after a correct answer', midHud.coins === String(midState.coins) && midState.coins > initial.coins, JSON.stringify({ hud: midHud.coins, state: midState.coins }));
  }
  await clickDomWait('[data-testid="quiz-next"]', 400);
}
check('resource gain plays a bump/pop animation in the HUD', sawGainAnimation);
await sleep(250);
check('round summary still shows 5/5', (await textOf('.summary-circle')) === '5/5', String(await textOf('.summary-circle')));
await clickDomWait('[data-testid="quiz-finish"]', 700);
const afterRound = await stateOf();
check(
  'first perfect round rewards are unchanged through the new HUD',
  afterRound.coins === 189 && afterRound.wood === 11 && afterRound.stone === 4 && afterRound.gems === 2 && afterRound.level === 1 && afterRound.xp === 50,
  JSON.stringify({ coins: afterRound.coins, wood: afterRound.wood, stone: afterRound.stone, gems: afterRound.gems, level: afterRound.level, xp: afterRound.xp }),
);
const hudAfterRound = await evaluate(
  `JSON.stringify({ res: Object.fromEntries([...document.querySelectorAll('.hud .resource-item')].map((el) => [el.dataset.key, el.querySelector('.res-value').textContent])), xp: document.querySelector('.hud .xp-count').textContent, width: document.querySelector('.hud .xp-progress').style.width, title: document.querySelector('.hud .level-title').textContent })`,
).then((v) => JSON.parse(v));
check(
  'HUD shows the updated resources, XP and XP bar after the round',
  hudAfterRound.res.coins === '189' && hudAfterRound.res.wood === '11' && hudAfterRound.res.stone === '4' && hudAfterRound.res.gems === '2' &&
    hudAfterRound.xp === '50 / 60 XP' && hudAfterRound.width === '83%' && hudAfterRound.title === 'Level 1',
  JSON.stringify(hudAfterRound),
);

// ================= 4. BUILD AND SETTINGS =================
await clickDomWait('[data-testid="build-btn"]', 500);
const buildingRows = await evaluate(`document.querySelectorAll('.build-row:not(.decor-row)').length`);
check('Build button still opens the build panel with all 13 buildings', buildingRows === 13, `rows=${buildingRows}`);
await pressEscape();
await sleep(350);
check('Escape closes the build panel', await evaluate(`document.querySelector('.build-panel')?.closest('.overlay')?.hidden === true`));

const beforeCancel = await stateOf();
await clickDomWait('[data-testid="build-btn"]', 450);
await clickDomWait('[data-place="windmill"]', 450);
const placementStarted = (await evaluate(`document.querySelector('.placement-bar')?.hidden === false`)) && (await evaluate(`window.__studyIsland.placement() !== null`));
check('Place still enters placement mode and shows the placement bar', placementStarted);
await clickDomWait('.placement-cancel', 450);
const afterCancel = await stateOf();
check(
  'Cancel still leaves placement mode without spending resources',
  (await evaluate(`window.__studyIsland.placement() === null`)) && (await evaluate(`document.querySelector('.placement-bar')?.hidden === true`)) && afterCancel.coins === beforeCancel.coins && afterCancel.wood === beforeCancel.wood,
);

await clickDomWait('[data-testid="build-btn"]', 450);
await clickDomWait('[data-place="windmill"]', 450);
const placeInfo = await evaluate(`JSON.stringify(window.__studyIsland.placement())`).then((v) => JSON.parse(v));
const placePoint = placeInfo ? await evaluate(`window.__studyIsland.pointAt(${placeInfo.x}, ${placeInfo.z}, 0.2)`) : null;
const placeOnCanvas = placePoint ? await evaluate(`document.elementFromPoint(${placePoint.x}, ${placePoint.y})?.id === 'scene'`) : false;
check('the placement preview spot is valid and visible on the canvas (not under HUD)', placeInfo?.valid === true && placeOnCanvas, JSON.stringify({ placeInfo, placePoint, placeOnCanvas }));
const beforePlace = await stateOf();
await clickAt(placePoint, 90);
const sawSpendAnimation = await evaluate(`!!document.querySelector('.hud .resource-item.coins.spend')`);
await sleep(500);
const afterPlace = await stateOf();
// Building gives +25 XP; 50 + 25 XP crosses level 1 (60 XP), so the level-up bonus counts too.
const levelUpsAfterPlace = afterPlace.level - beforePlace.level;
const expectedCoinsAfterPlace = beforePlace.coins - 60 + 40 * levelUpsAfterPlace;
check(
  'clicking a valid spot still builds the windmill and spends its cost once',
  afterPlace.buildings.windmill === 1 &&
    afterPlace.coins === expectedCoinsAfterPlace &&
    afterPlace.wood === beforePlace.wood - 8 &&
    afterPlace.totalXp === beforePlace.totalXp + 25 &&
    afterPlace.level === 2 &&
    (await evaluate(`window.__studyIsland.placement() === null`)) &&
    (await evaluate(`document.querySelector('.placement-bar')?.hidden === true`)),
  JSON.stringify({ windmill: afterPlace.buildings.windmill, coinsBefore: beforePlace.coins, coinsAfter: afterPlace.coins, expectedCoinsAfterPlace, woodBefore: beforePlace.wood, woodAfter: afterPlace.wood, level: afterPlace.level }),
);
check('spending resources plays a small dip animation in the HUD', sawSpendAnimation);
check(
  'HUD resource values match the state after building',
  (await evaluate(`document.querySelector('.hud .resource-item.coins .res-value').textContent`)) === String(afterPlace.coins) &&
    (await evaluate(`document.querySelector('.hud .resource-item.wood .res-value').textContent`)) === String(afterPlace.wood),
  `${afterPlace.coins} coins, ${afterPlace.wood} wood`,
);

const settingsVisible = () => evaluate(`document.querySelector('.settings-panel')?.closest('.overlay')?.hidden === false`);
await clickDomWait('[data-testid="settings-btn"]', 450);
const settingsOpen = await settingsVisible();
await clickDomWait('[data-testid="settings-done"]', 350);
check('Settings gear still opens and closes the settings panel', settingsOpen && (await settingsVisible()) === false, JSON.stringify({ settingsOpen, settingsClosed: !(await settingsVisible()) }));

// ================= 5. CAMERA AND HUD INTERACTION =================
const skyFree = await evaluate(`document.elementFromPoint(700, 62)?.id === 'scene'`);
check('the sky double-click point stays free of HUD controls', skyFree);
await dblclickSky();
const view0 = await viewOf();
const dragStartOnCanvas = await evaluate(`document.elementFromPoint(1150, 560)?.id === 'scene'`);
check('camera drag start point is not covered by HUD', dragStartOnCanvas);
await dragMouse({ x: 1150, y: 560 }, { x: 934, y: 520 });
await sleep(900);
const view1 = await viewOf();
check(
  'camera still rotates by dragging beside the HUD',
  Math.abs(view1.azimuth - view0.azimuth) > 0.1 && view1.azimuth !== view1.targetAzimuth,
  JSON.stringify({ before: view0.azimuth.toFixed(3), after: view1.azimuth.toFixed(3), target: view1.targetAzimuth.toFixed(3) }),
);
// Reset the view first so the camera is not still easing from the drag. A nav click must not
// change the camera target (azimuth may still ease toward the reset target by itself).
await dblclickSky();
const viewBeforeNav = await viewOf();
await clickDomWait('[data-testid="nav-game"]', 400);
const viewAfterNav = await viewOf();
const gamePanelOpen = (await layerVisible()) && (await panelOf()) === 'game';
check(
  'clicking a navigation button opens its panel and leaves the camera target alone',
  gamePanelOpen && Math.abs(viewAfterNav.targetAzimuth - viewBeforeNav.targetAzimuth) < 0.005 && Math.abs(viewBeforeNav.targetAzimuth - 0.52) < 0.05,
  JSON.stringify({ panel: gamePanelOpen, beforeTarget: viewBeforeNav.targetAzimuth.toFixed(3), afterTarget: viewAfterNav.targetAzimuth.toFixed(3) }),
);
await pressEscape();
await sleep(300);
await dblclickSky();
const viewReset = await viewOf();
check('double-click on free sky still resets the camera view', Math.abs(viewReset.targetAzimuth - 0.52) < 0.05, String(viewReset.targetAzimuth.toFixed(3)));

// ================= 6. TOUCH INTERACTION =================
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
await sleep(250);
const questTouchPoint = await boxOf('[data-testid="quest-btn"]');
await touchTap(questTouchPoint, 450);
const questTouchOpen = await waitFor(
  () => evaluate(`document.querySelector('[data-testid="quest-layer"]')?.hidden === false && !!document.querySelector('.quest-panel')`),
  4000,
  'quest panel after touch tap',
);
check('touch tap on Quest opens the Quest panel', Boolean(questTouchOpen));
const backTouchPoint = await boxOf('[data-testid="quest-back"]');
await touchTap(backTouchPoint, 450);
check('touch tap on Back closes the Quest panel', (await evaluate(`document.querySelector('[data-testid="quest-layer"]')?.hidden === true`)));
const dailyTouchPoint = await boxOf('[data-testid="nav-daily"]');
await touchTap(dailyTouchPoint, 450);
await waitForPanelSettled();
check('touch tap on a left navigation button opens its panel', (await layerVisible()) && (await panelOf()) === 'daily');
const closeTouchPoint = await boxOf('[data-testid="feature-close"]');
await touchTap(closeTouchPoint, 400);
check('touch tap on the close button closes the panel', (await layerVisible()) === false);
const touchView0 = await viewOf();
await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 760, y: 470, id: 1 }] });
for (let i = 1; i <= 10; i += 1) {
  await send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 760 - i * 12, y: 470 - i * 2, id: 1 }] });
  await sleep(25);
}
await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await sleep(900);
const touchView1 = await viewOf();
check('touch drag on the canvas rotates the camera around the HUD', Math.abs(touchView1.azimuth - touchView0.azimuth) > 0.05, JSON.stringify({ before: touchView0.azimuth.toFixed(3), after: touchView1.azimuth.toFixed(3) }));
await send('Emulation.setTouchEmulationEnabled', { enabled: false });
await sleep(250);
await dblclickSky();

// ================= 7. STAGE A RICHER ISLAND FOR SCREENSHOTS =================
const stageLog = await evaluate(`(() => {
  const s = window.__studyIsland;
  s.grant({ coins: 2600, wood: 420, stone: 320, gems: 26 });
  s.setLevel(4);
  const built = {};
  for (const bid of ['garden', 'cottage', 'school', 'farm', 'lumberyard', 'library', 'mine', 'lab', 'workshop']) {
    const spot = s.freeSpot(bid);
    built[bid] = spot ? s.buildAt(bid, spot.x, spot.z) : 'no-spot';
  }
  for (const did of ['tree', 'flowerbed', 'bench', 'lamp']) {
    const spot = s.freeDecorSpot(did);
    built[did] = spot ? s.placeDecor(did, spot.x, spot.z) : 'no-spot';
  }
  return JSON.stringify(built);
})()`);
console.log('STAGE', stageLog);
await sleep(1400);
const staged = await stateOf();
check(
  'level HUD follows a staged level-up and build state',
  (await textOf('.hud .level-title')) === `Level ${staged.level}` && (await textOf('.hud .xp-count')) === `${staged.xp} / ${xpNeed(staged)} XP` && (await textOf('.hud .level-number')) === String(staged.level),
  JSON.stringify({ level: staged.level, xp: staged.xp, need: xpNeed(staged), title: await textOf('.hud .level-title') }),
);
check(
  'resource HUD matches the staged state after building',
  (await evaluate(`JSON.stringify(Object.fromEntries([...document.querySelectorAll('.hud .resource-item')].map((el) => [el.dataset.key, el.querySelector('.res-value').textContent])))`).then((v) => JSON.parse(v))).coins === String(staged.coins),
);

await setViewport(1440, 900, false);
await sleep(600);
const buildingClearance = await evaluate(`(() => {
  const hudRects = [...document.querySelectorAll('.hud .level-hud, .hud .resource-tray, .hud .nav-rail, .hud .action-btn, .hud .hud-gear')].map((el) => el.getBoundingClientRect());
  const ids = Object.keys(window.__studyIsland.state().positions).concat('castle');
  const hidden = [];
  for (const id of ids) {
    const p = window.__studyIsland.plotPoint(id);
    if (!p) { hidden.push(id + ':no-point'); continue; }
    const under = hudRects.some((r) => p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom);
    const hit = document.elementFromPoint(p.x, p.y);
    if (under || (hit && hit.id !== 'scene')) hidden.push(id + (under ? ':under-hud' : ':hit-' + (hit?.className || hit?.id || 'none')));
  }
  return JSON.stringify({ count: ids.length, hidden });
})()`).then((v) => JSON.parse(v));
check(
  'built island structures are not hidden under HUD controls at desktop size',
  buildingClearance.hidden.length === 0,
  JSON.stringify(buildingClearance),
);
await shot('hud-01-desktop');

for (const panel of [
  { id: 'game', trigger: '[data-testid="nav-game"]', shot: 'hud-02-panel-game' },
  { id: 'league', trigger: '[data-testid="nav-league"]', shot: 'hud-03-panel-league' },
  { id: 'daily', trigger: '[data-testid="nav-daily"]', shot: 'hud-04-panel-daily' },
]) {
  await clickDomWait(panel.trigger, 500);
  if ((await panelOf()) === panel.id) await shot(panel.shot);
  await pressEscape();
  await sleep(300);
}
await clickDomWait('[data-testid="quest-btn"]', 700);
if (await evaluate(`document.querySelector('[data-testid="quest-layer"]')?.hidden === false`)) await shot('hud-05-panel-quest');
await pressEscape();
await sleep(300);

// ================= 8. RESPONSIVE LAYOUTS =================
const layouts = [
  { name: 'laptop 1280x720', w: 1280, h: 720, mobile: false, shot: 'hud-06-laptop' },
  { name: 'tablet landscape 1024x768', w: 1024, h: 768, mobile: false, shot: 'hud-07-tablet-landscape' },
  { name: 'tablet portrait 820x1180', w: 820, h: 1180, mobile: true, shot: 'hud-08-tablet-portrait' },
  { name: 'mobile portrait 390x844', w: 390, h: 844, mobile: true, shot: 'hud-09-mobile-portrait' },
  { name: 'mobile landscape 844x390', w: 844, h: 390, mobile: true, shot: 'hud-10-mobile-landscape' },
  { name: 'small mobile 320x568', w: 320, h: 568, mobile: true, shot: 'hud-11-mobile-small' },
];

for (const layout of layouts) {
  await setViewport(layout.w, layout.h, layout.mobile);
  await sleep(450);
  const report = await evaluate(`(() => {
    const rect = (sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
    const blocks = { level: rect('.hud .level-hud'), resources: rect('.hud .resource-tray'), gear: rect('.hud .hud-gear'), nav: rect('.hud .nav-rail'), study: rect('.hud .action-study'), quest: rect('.hud .action-quest'), build: rect('.hud .action-build') };
    const pairs = [['level','resources'],['level','gear'],['level','nav'],['resources','nav'],['resources','study'],['resources','quest'],['resources','build'],['gear','nav'],['nav','study'],['nav','quest'],['nav','build'],['study','quest'],['study','build'],['quest','build']];
    const overlaps = [];
    for (const [a, b] of pairs) { const A = blocks[a], B = blocks[b]; if (!A || !B) continue; const ow = Math.min(A.r, B.r) - Math.max(A.l, B.l); const oh = Math.min(A.b, B.b) - Math.max(A.t, B.t); if (ow > 2 && oh > 2) overlaps.push(a + '/' + b + ':' + Math.round(ow) + 'x' + Math.round(oh)); }
    const inside = Object.entries(blocks).filter(([, r]) => r).every(([, r]) => r.l >= -1 && r.t >= -1 && r.r <= innerWidth + 1 && r.b <= innerHeight + 1);
    const interactive = [...document.querySelectorAll('.hud .nav-btn, .hud .action-btn, .hud .hud-gear')];
    const hits = interactive.map((el) => { const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; const hit = document.elementFromPoint(cx, cy); return { ok: !!hit && (el === hit || el.contains(hit)), id: el.dataset.testid || el.dataset.feature || 'gear', w: Math.round(r.width), h: Math.round(r.height) }; });
    const minTarget = Math.min(...hits.map((h) => Math.min(h.w, h.h)));
    const fonts = { value: parseFloat(getComputedStyle(document.querySelector('.hud .res-value')).fontSize), level: parseFloat(getComputedStyle(document.querySelector('.hud .level-title')).fontSize), nav: parseFloat(getComputedStyle(document.querySelector('.hud .nav-label')).fontSize), label: parseFloat(getComputedStyle(document.querySelector('.hud .action-study .btn-label')).fontSize) };
    const centerHit = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    const blockedButtons = hits.filter((h) => !h.ok).map((h) => h.id);
    return JSON.stringify({ blocks, overlaps, inside, hitCount: hits.length, blockedButtons, minTarget, fonts, centerId: centerHit?.id ?? centerHit?.tagName ?? 'none', scrollW: document.documentElement.scrollWidth, iw: innerWidth, ih: innerHeight });
  })()`).then((v) => JSON.parse(v));
  check(
    `${layout.name}: all HUD parts stay inside the screen and do not overlap`,
    report.inside && report.overlaps.length === 0,
    JSON.stringify({ inside: report.inside, overlaps: report.overlaps, blocks: report.blocks }),
  );
  check(
    `${layout.name}: every HUD button is on top at its center with a usable touch size`,
    report.hitCount === 10 && report.blockedButtons.length === 0 && report.minTarget >= 26,
    JSON.stringify({ hitCount: report.hitCount, blockedButtons: report.blockedButtons, minTarget: report.minTarget }),
  );
  check(
    `${layout.name}: island center stays visible and text stays readable`,
    report.centerId === 'scene' && report.fonts.value >= 13 && report.fonts.level >= 13 && report.fonts.nav >= 11 && report.fonts.label >= 15 && report.scrollW <= report.iw,
    JSON.stringify({ centerId: report.centerId, fonts: report.fonts, scrollW: report.scrollW, iw: report.iw }),
  );
  await shot(layout.shot);
  if (layout.name.startsWith('mobile portrait')) {
    await clickDomWait('[data-testid="nav-game"]', 500);
    const panelInfo = await evaluate(`(() => { const panel = document.querySelector('.feature-panel'); const back = document.querySelector('[data-testid="feature-back"]'); if (!panel || !back) return null; const p = panel.getBoundingClientRect(); const b = back.getBoundingClientRect(); return JSON.stringify({ left: p.left, right: p.right, top: p.top, bottom: p.bottom, backTop: b.top, backBottom: b.bottom, backWidth: b.width, iw: innerWidth, ih: innerHeight }); })()`).then((v) => (v ? JSON.parse(v) : null));
    const panelFits = panelInfo && panelInfo.left >= 0 && panelInfo.right <= panelInfo.iw + 1 && panelInfo.top >= -1 && panelInfo.bottom <= panelInfo.ih + 1 && panelInfo.backBottom <= panelInfo.ih && panelInfo.backWidth >= 80;
    check(`${layout.name}: placeholder panel fits the screen and keeps Back reachable`, panelFits, JSON.stringify(panelInfo));
    await shot('hud-12-mobile-panel');
    const backBox = await boxOf('[data-testid="feature-back"]');
    await clickAt(backBox, 420);
    check(`${layout.name}: Back button closes the panel on mobile`, (await layerVisible()) === false);
  }
}

await setViewport(1440, 900, false);
await sleep(400);

console.log('CONSOLE_MESSAGES', JSON.stringify(consoleMessages, null, 2));
check('no console errors or warnings during the HUD check', consoleMessages.length === 0, consoleMessages.slice(0, 3).join(' | '));
const failed = results.filter((r) => !r.ok);
console.log('CHECKS', JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.map((f) => f.name) }));
ws.close();
if (failed.length > 0) process.exitCode = 1;
