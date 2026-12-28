/**
 * Browser/integration and responsive check for Game Phase 1: Quest System.
 * Needs: Vite dev server on http://127.0.0.1:5174 and headless Chrome with CDP on port 9222.
 * It drives real clicks on the 3D world, the real Quest Panel buttons and real ground clicks
 * for the explorer avatar. Screenshots go to SHOT_DIR (default /tmp). Exit code 1 on failure.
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
const textOf = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent ?? null`);
const exists = (selector) => evaluate(`document.querySelector(${JSON.stringify(selector)}) !== null`);
const boxOf = (selector) =>
  evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; el.scrollIntoView({ block: 'center', inline: 'center' }); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
const viewOf = () => evaluate(`JSON.stringify(window.__studyIsland.view())`).then((v) => JSON.parse(v));

const questById = (info, questId) => info.quests.find((quest) => quest.id === questId);
const notifications = () =>
  evaluate(
    `JSON.stringify([...document.querySelectorAll('.quest-notification')].map((node) => { const r = node.getBoundingClientRect(); const cs = getComputedStyle(node); return { kind: node.dataset.kind, text: node.textContent, opacity: parseFloat(cs.opacity), rect: { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } }; }))`,
  ).then((v) => JSON.parse(v));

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
  await sleep(120);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
  await sleep(45);
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 });
  await sleep(settle);
}

async function clickDomWait(selector, settle = 250) {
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
  await sleep(700);
}

const questLayerOpen = () => evaluate(`document.querySelector('[data-testid="quest-layer"]')?.hidden === false`);
const questLayerClosed = () => evaluate(`document.querySelector('[data-testid="quest-layer"]')?.hidden === true`);

async function waitForQuestPanelSettled() {
  await waitFor(
    () =>
      evaluate(`(() => {
        if (document.querySelector('[data-testid="quest-layer"]')?.hidden !== false) return false;
        const panel = document.querySelector('.quest-panel');
        if (!panel) return false;
        const t = getComputedStyle(panel).transform;
        return t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
      })()`),
    6000,
    'quest panel entrance animation',
  );
  await sleep(60);
}

async function openQuestPanel() {
  await clickDomWait('[data-testid="quest-btn"]', 200);
  await waitForQuestPanelSettled();
}

async function reloadGame(label) {
  await send('Page.reload', { ignoreCache: false });
  await sleep(1000);
  await waitFor(
    () => evaluate(`document.readyState === 'complete' && !!(window.__studyIsland && document.querySelector('[data-testid="study-btn"]') && document.querySelector('[data-testid="tutorial-layer"]'))`),
    60000,
    label,
  );
  await sleep(3200);
}

async function clickWorldPoint(point, settle = 250) {
  if (!point) return false;
  const onCanvas = await evaluate(`document.elementFromPoint(${point.x}, ${point.y})?.id === 'scene'`);
  if (!onCanvas) return false;
  await clickAt(point, settle);
  return true;
}

async function clickQuestTarget(name, settle = 220) {
  const point = await evaluate(`window.__studyIsland.questPoint(${JSON.stringify(name)})`);
  const ok = await clickWorldPoint(point, settle);
  if (!ok) throw new Error(`Quest target ${name} is not clickable on the canvas (${JSON.stringify(point)})`);
  await sleep(250);
}

async function walkToLocation(candidates, completedQuestId) {
  let clicked = false;
  for (const [x, z] of candidates) {
    const point = await evaluate(`window.__studyIsland.pointAt(${x}, ${z}, 0.05)`);
    if (!point) continue;
    const ok = await clickWorldPoint(point, 160);
    if (ok) {
      clicked = true;
      break;
    }
  }
  if (!clicked) throw new Error('No clickable ground point for walking');
  await waitFor(
    async () => {
      const info = await questsOf();
      return info.progress.completed.includes(completedQuestId);
    },
    45000,
    `location arrival for ${completedQuestId}`,
  );
  await sleep(400);
}

// ---------- layout reports ----------

async function panelReport(viewport) {
  const report = await evaluate(`(() => {
    const panel = document.querySelector('.quest-panel');
    const overlay = document.querySelector('[data-testid="quest-layer"]');
    if (!panel || !overlay || overlay.hidden) return null;
    const p = panel.getBoundingClientRect();
    const body = panel.querySelector('.quest-body');
    const title = panel.querySelector('.panel-title');
    const desc = panel.querySelector('.quest-desc');
    const obj = panel.querySelector('.quest-objective');
    const accept = panel.querySelector('.quest-accept');
    const back = panel.querySelector('[data-testid="quest-back"]');
    const close = panel.querySelector('[data-testid="quest-close"]');
    const rectOf = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
    const inside = (r) => r && r.l >= -1 && r.t >= -1 && r.r <= innerWidth + 1 && r.b <= innerHeight + 1;
    return JSON.stringify({
      viewport: '${viewport}',
      panel: rectOf(panel),
      back: rectOf(back),
      close: rectOf(close),
      accept: rectOf(accept),
      bodyScroll: body ? body.scrollHeight : 0,
      bodyClient: body ? body.clientHeight : 0,
      titleFont: title ? parseFloat(getComputedStyle(title).fontSize) : 0,
      descFont: desc ? parseFloat(getComputedStyle(desc).fontSize) : 0,
      objFont: obj ? parseFloat(getComputedStyle(obj).fontSize) : 0,
      panelInside: inside(rectOf(panel)),
      backInside: inside(rectOf(back)),
      closeInside: inside(rectOf(close)),
      acceptInside: accept ? inside(rectOf(accept)) : true,
      scrollW: document.documentElement.scrollWidth,
      iw: innerWidth,
      ih: innerHeight,
    });
  })()`);
  return report ? JSON.parse(report) : null;
}

async function trackerReport(viewport) {
  const report = await evaluate(`(() => {
    const tracker = document.querySelector('[data-testid="quest-tracker"]');
    if (!tracker || tracker.hidden) return null;
    const rectOf = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
    const t = rectOf(tracker);
    const controls = {};
    for (const [name, sel] of [
      ['level', '.hud .level-hud'],
      ['gear', '.hud .hud-gear'],
      ['resources', '.hud .resource-tray'],
      ['nav', '.hud .nav-rail'],
      ['study', '.hud .action-study'],
      ['quest', '.hud .action-quest'],
      ['build', '.hud .action-build'],
    ]) {
      const r = rectOf(document.querySelector(sel));
      if (r) controls[name] = r;
    }
    const overlaps = [];
    for (const [name, r] of Object.entries(controls)) {
      const ow = Math.min(t.r, r.r) - Math.max(t.l, r.l);
      const oh = Math.min(t.b, r.b) - Math.max(t.t, r.t);
      if (ow > 2 && oh > 2) overlaps.push(name + ':' + Math.round(ow) + 'x' + Math.round(oh));
    }
    const title = tracker.querySelector('.tracker-quest-name');
    const obj = tracker.querySelector('.tracker-objective');
    return JSON.stringify({
      viewport: '${viewport}',
      rect: t,
      inside: t.l >= -1 && t.t >= -1 && t.r <= innerWidth + 1 && t.b <= innerHeight + 1,
      overlaps,
      pointerEvents: getComputedStyle(tracker).pointerEvents,
      titleFont: title ? parseFloat(getComputedStyle(title).fontSize) : 0,
      objFont: obj ? parseFloat(getComputedStyle(obj).fontSize) : 0,
      centerId: document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.id ?? '',
      scrollW: document.documentElement.scrollWidth,
      iw: innerWidth,
    });
  })()`);
  return report ? JSON.parse(report) : null;
}

async function waitForNotificationVisible() {
  // Toast entrance is a short fade-in animation. Wait until it is actually visible.
  try {
    await waitFor(
      () => evaluate(`(() => { const n = document.querySelector('.quest-notification:not(.out)'); if (!n) return false; return parseFloat(getComputedStyle(n).opacity) > 0.85; })()`),
      2500,
      'quest notification fade-in',
    );
  } catch {
    // The checks below report the real state when no notification is visible.
  }
  await sleep(80);
}

async function checkResponsiveLayout(label, { panel = true, notification = true } = {}) {
  if (panel) {
    const p = await panelReport(label);
    check(
      `${label}: Quest panel fits the screen, scrolls safely and keeps every control reachable`,
      Boolean(p) && p.panelInside && p.backInside && p.closeInside && p.acceptInside && p.scrollW <= p.iw && p.titleFont >= 15 && p.descFont >= 11.5 && p.objFont >= 11.5,
      JSON.stringify(p),
    );
  }
  const t = await trackerReport(label);
  check(
    `${label}: active Quest tracker is on screen and does not cover HUD controls`,
    Boolean(t) && t.inside && t.overlaps.length === 0 && t.pointerEvents === 'none' && t.scrollW <= t.iw,
    JSON.stringify(t),
  );
  if (!notification) return;
  await waitForNotificationVisible();
  const notes = (await notifications()).filter((n) => n.opacity > 0.01);
  const vw = await evaluate('innerWidth');
  const vh = await evaluate('innerHeight');
  check(
    `${label}: quest notification stays visible inside the screen`,
    notes.length > 0 && notes.every((n) => n.opacity > 0.85 && n.rect.l >= -1 && n.rect.t >= -1 && n.rect.r <= vw + 1 && n.rect.b <= vh + 1 && n.text.length > 5),
    JSON.stringify(notes.map((n) => ({ kind: n.kind, text: n.text, rect: n.rect, opacity: n.opacity }))),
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
await clickDomWait('[data-testid="tutorial-skip"]', 400);

// ================= 1. FRESH QUEST STATE AND QUEST BUTTON =================
const fresh = await questsOf();
check(
  'fresh island starts with Welcome to Study Island available and the three later quests locked',
  fresh.quests.length === 4 &&
    JSON.stringify(fresh.quests.map((q) => [q.id, q.status])) ===
      JSON.stringify([['welcome', 'available'], ['explore', 'locked'], ['discover', 'locked'], ['island-explorer', 'locked']]) &&
    JSON.stringify(fresh.progress) === JSON.stringify({ version: 1, active: {}, completed: [] }) &&
    fresh.collectedCrystals === 0,
  JSON.stringify({ quests: fresh.quests.map((q) => [q.id, q.status]), progress: fresh.progress, crystals: fresh.collectedCrystals }),
);
check('only the Island Guide marker is shown at the start', JSON.stringify(fresh.markers) === JSON.stringify(['island-guide']), JSON.stringify(fresh.markers));
check(
  'the Quest button is live (no Soon flag) and the tracker is hidden before a quest is active',
  (await exists('[data-testid="quest-btn"] .btn-flag')) === false &&
    (await evaluate(`document.querySelector('[data-testid="quest-btn"]')?.getAttribute('aria-label')`)) === 'Quests: open the quest panel' &&
    (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === true`)),
);
check(
  'the island starts with no active quests in the tracker and three quest crystals in the world',
  (await evaluate(`[...document.querySelectorAll('.quest-notification')].length`)) === 0 &&
    (await evaluate(`!!window.__studyIsland.questPoint('crystal-0') && !!window.__studyIsland.questPoint('crystal-1') && !!window.__studyIsland.questPoint('crystal-2')`)),
);

// ================= 2. QUEST PANEL OPEN / CLOSE AND AVAILABLE QUEST =================
await openQuestPanel();
check('Quest button opens the Quest Panel', (await questLayerOpen()) && (await exists('.quest-panel')) && (await textOf('.quest-panel .panel-title')) === 'Quests', String(await textOf('.quest-panel .panel-title')));
check(
  'Quest Panel shows title, description, status, objectives and progress for the available quest',
  (await textOf('[data-testid="quest-status-welcome"]')) === 'Available to accept' &&
    String(await textOf('.quest-card[data-quest-id="welcome"] .quest-desc')).includes('Island Guide') &&
    (await textOf('[data-testid="quest-progress-welcome-talk-guide"]')) === '0/1' &&
    String(await textOf('[data-testid="quest-card-welcome"] .quest-objective')).includes('Talk to the Island Guide') &&
    (await exists('[data-testid="quest-accept-welcome"]')),
);
check(
  'locked quests explain their prerequisite and have no Accept button',
  (await textOf('[data-testid="quest-status-explore"]')) === 'Locked' &&
    String(await textOf('[data-testid="quest-locked-explore"]')).includes('Welcome to Study Island') &&
    (await exists('[data-testid="quest-accept-explore"]')) === false &&
    (await exists('[data-testid="quest-accept-island-explorer"]')) === false,
);
const panelFresh = await panelReport('1440x900');
check(
  '1440x900: Quest panel is readable, inside the screen and has no horizontal overflow',
  panelFresh && panelFresh.panelInside && panelFresh.backInside && panelFresh.closeInside && panelFresh.scrollW <= panelFresh.iw && panelFresh.titleFont >= 15 && panelFresh.descFont >= 12 && panelFresh.objFont >= 12,
  JSON.stringify(panelFresh),
);
check(
  'open Quest panel blocks clicks on the HUD behind it',
  await evaluate(`(() => { const r = document.querySelector('[data-testid="study-btn"]').getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(hit && hit.closest('[data-testid="quest-layer"]')); })()`),
);
await shot('quest-01-panel-available-1440');

// Close paths: X, Escape, backdrop, Back
await clickDomWait('[data-testid="quest-close"]', 250);
const closedX = await questLayerClosed();
await openQuestPanel();
await pressEscape();
await sleep(250);
const closedEsc = await questLayerClosed();
await openQuestPanel();
const backdropHit = await evaluate(`document.elementFromPoint(8, 8)?.closest('[data-testid="quest-layer"]') !== null`);
await clickAt({ x: 8, y: 8 }, 250);
const closedBackdrop = backdropHit && (await questLayerClosed());
await openQuestPanel();
await clickDomWait('[data-testid="quest-back"]', 250);
const closedBack = await questLayerClosed();
check('Quest Panel closes with X, Escape, backdrop click and Back', closedX && closedEsc && closedBackdrop && closedBack, JSON.stringify({ closedX, closedEsc, closedBackdrop, closedBack }));

// ================= 3. ACCEPT WELCOME (1440x900) =================
await openQuestPanel();
await clickDomWait('[data-testid="quest-accept-welcome"]', 160);
await waitFor(async () => questById(await questsOf(), 'welcome').status === 'active', 5000, 'welcome active');
const afterAccept = await questsOf();
check(
  'Accept Quest moves Welcome to active, saves it and does not close the panel',
  questById(afterAccept, 'welcome').status === 'active' &&
    afterAccept.progress.active.welcome['talk-guide'] === 0 &&
    (await questLayerOpen()) &&
    (await exists('[data-testid="quest-accept-welcome"]')) === false &&
    (await textOf('[data-testid="quest-status-welcome"]')) === 'Active',
  JSON.stringify({ status: questById(afterAccept, 'welcome').status, progress: afterAccept.progress }),
);
const dupActive = await evaluate(`window.__studyIsland.acceptQuest('welcome')`);
const lockedAccept = await evaluate(`window.__studyIsland.acceptQuest('explore')`);
check('duplicate acceptance and locked acceptance are rejected', dupActive === false && lockedAccept === false && (await questsOf()).progress.completed.length === 0);
await clickDomWait('[data-testid="quest-back"]', 160);
const acceptedNotes = await notifications();
check(
  'Quest accepted notification is shown briefly with the quest title',
  acceptedNotes.some((n) => n.kind === 'accepted' && n.text.includes('Quest accepted') && n.text.includes('Welcome to Study Island')),
  JSON.stringify(acceptedNotes.map((n) => ({ kind: n.kind, text: n.text }))),
);
check(
  'active Quest tracker appears with the quest title and objective 0/1, not available or locked quests',
  (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === false`)) &&
    (await exists('[data-testid="tracker-quest-welcome"]')) &&
    String(await textOf('[data-testid="tracker-quest-welcome"]')).includes('Welcome to Study Island') &&
    (await textOf('[data-testid="tracker-objective-welcome-talk-guide"]')) === '○Talk to the Island Guide0/1' &&
    (await exists('[data-testid="tracker-quest-explore"]')) === false,
  String(await textOf('[data-testid="tracker-quest-welcome"]')),
);
await checkResponsiveLayout('1440x900', { panel: false });
await shot('quest-02-accepted-tracker-1440');
await openQuestPanel();
await shot('quest-03-panel-active-1440');
await clickDomWait('[data-testid="quest-back"]', 200);

// ================= 4. INTERACT OBJECTIVE: TALK TO ISLAND GUIDE (1366x768) =================
await setViewport(1366, 768, false);
await dblclickSky();
await clickQuestTarget('island-guide', 140);
await waitFor(async () => questById(await questsOf(), 'welcome').status === 'completed', 8000, 'welcome completed');
const afterGuide = await questsOf();
check(
  'clicking the Island Guide on the 3D island completes the interact objective and the quest',
  questById(afterGuide, 'welcome').status === 'completed' &&
    questById(afterGuide, 'welcome').objectives[0].currentAmount === 1 &&
    questById(afterGuide, 'explore').status === 'available' &&
    afterGuide.progress.completed.includes('welcome') &&
    afterGuide.markers.includes('old-library'),
  JSON.stringify({ statuses: afterGuide.quests.map((q) => [q.id, q.status]), markers: afterGuide.markers }),
);
const guideNotes = await notifications();
check(
  'objective, quest completed and new quest unlocked notifications all appear once',
  ['objective', 'quest', 'unlock'].every((kind) => guideNotes.some((n) => n.kind === kind)) &&
    guideNotes.some((n) => n.kind === 'objective' && n.text.includes('Talk to the Island Guide')) &&
    guideNotes.some((n) => n.kind === 'quest' && n.text.includes('Welcome to Study Island')) &&
    guideNotes.some((n) => n.kind === 'unlock' && n.text.includes('Explore the Island')),
  JSON.stringify(guideNotes.map((n) => ({ kind: n.kind, text: n.text }))),
);
check('tracker hides when no quest is active', await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === true`));
await shot('quest-04-interact-notifications-1366');

await openQuestPanel();
check(
  'unlocked Explore the Island becomes available in the panel with its Accept button',
  (await textOf('[data-testid="quest-status-explore"]')) === 'Available to accept' &&
    (await exists('[data-testid="quest-accept-explore"]')) &&
    (await textOf('[data-testid="quest-progress-explore-visit-library"]')) === '0/1' &&
    String(await textOf('[data-testid="quest-card-explore"] .quest-desc')).includes('Old Library'),
);
const panel1366 = await panelReport('1366x768');
check(
  '1366x768: Quest panel fits the screen with readable text and no horizontal overflow',
  panel1366 && panel1366.panelInside && panel1366.backInside && panel1366.closeInside && panel1366.acceptInside && panel1366.scrollW <= panel1366.iw && panel1366.titleFont >= 15 && panel1366.descFont >= 11.5 && panel1366.objFont >= 11.5,
  JSON.stringify(panel1366),
);
await shot('quest-05-panel-explore-1366');
await clickDomWait('[data-testid="quest-accept-explore"]', 140);
await waitFor(async () => questById(await questsOf(), 'explore').status === 'active', 5000, 'explore active');
await clickDomWait('[data-testid="quest-back"]', 140);
await waitFor(async () => (await notifications()).some((n) => n.kind === 'accepted' && n.text.includes('Explore the Island')), 3000, 'explore accepted notice');
check(
  'accepting Explore shows the accepted notification and the active tracker with 0/1 progress',
  (await textOf('[data-testid="tracker-objective-explore-visit-library"]')) === '○Visit the Old Library0/1',
  String(await textOf('[data-testid="tracker-quest-explore"]')),
);
await checkResponsiveLayout('1366x768', { panel: false });
await shot('quest-06-tracker-explore-1366');

// ================= 5. REACH-LOCATION OBJECTIVE: VISIT OLD LIBRARY (768x1024) =================
await setViewport(768, 1024, false);
await dblclickSky();
const beforeWalk = await questsOf();
await walkToLocation(
  [
    [5.9, -4.3],
    [5.6, -4.5],
    [6.0, -4.4],
    [6.2, -5.0],
    [6.0, -5.4],
    [5.4, -4.8],
  ],
  'explore',
);
const afterReach = await questsOf();
check(
  'a real ground click walks the explorer to the Old Library and completes the reach-location objective',
  questById(afterReach, 'explore').status === 'completed' &&
    questById(afterReach, 'explore').objectives[0].currentAmount === 1 &&
    questById(afterReach, 'discover').status === 'available' &&
    Math.hypot(afterReach.avatar.x - beforeWalk.avatar.x, afterReach.avatar.z - beforeWalk.avatar.z) > 3 &&
    afterReach.markers.includes('knowledge-crystal'),
  JSON.stringify({ completed: afterReach.progress.completed, avatar: afterReach.avatar, markers: afterReach.markers }),
);
const reachNotes = await notifications();
check(
  'reach-location completion shows objective, quest and unlock notifications',
  reachNotes.some((n) => n.text.includes('Visit the Old Library')) && reachNotes.some((n) => n.kind === 'unlock' && n.text.includes('Discover Knowledge')),
  JSON.stringify(reachNotes.map((n) => ({ kind: n.kind, text: n.text }))),
);
await shot('quest-07-reach-notifications-768');

await openQuestPanel();
const panel768 = await panelReport('768x1024');
check(
  '768x1024: Discover Knowledge is available and the Quest panel fits the tablet screen',
  (await textOf('[data-testid="quest-status-discover"]')) === 'Available to accept' &&
    panel768 && panel768.panelInside && panel768.backInside && panel768.closeInside && panel768.acceptInside && panel768.scrollW <= panel768.iw && panel768.titleFont >= 15,
  JSON.stringify({ panel: panel768, status: await textOf('[data-testid="quest-status-discover"]') }),
);
await shot('quest-08-panel-discover-768');
await clickDomWait('[data-testid="quest-accept-discover"]', 140);
await waitFor(async () => questById(await questsOf(), 'discover').status === 'active', 5000, 'discover active');
await clickDomWait('[data-testid="quest-back"]', 140);
await waitFor(async () => (await notifications()).some((n) => n.kind === 'accepted' && n.text.includes('Discover Knowledge')), 3000, 'discover accepted notice');
check(
  'active tracker shows Discover Knowledge with Collect 3 Knowledge Crystals 0/3',
  String(await textOf('[data-testid="tracker-quest-discover"]')).includes('Collect 3 Knowledge Crystals') &&
    (await textOf('[data-testid="tracker-objective-discover-collect-crystals"]')) === '○Collect 3 Knowledge Crystals0/3',
  String(await textOf('[data-testid="tracker-objective-discover-collect-crystals"]')),
);
await checkResponsiveLayout('768x1024', { panel: false });
await shot('quest-09-tracker-discover-768');

// ================= 6. COLLECT OBJECTIVE: 3 KNOWLEDGE CRYSTALS (390x844) =================
await setViewport(390, 844, true);
await dblclickSky();
await openQuestPanel();
const panel390 = await panelReport('390x844');
check(
  '390x844: Quest panel fits the phone screen with readable text and no horizontal overflow',
  panel390 && panel390.panelInside && panel390.backInside && panel390.closeInside && panel390.scrollW <= panel390.iw && panel390.titleFont >= 15 && panel390.descFont >= 11.5 && panel390.objFont >= 11.5,
  JSON.stringify(panel390),
);
await shot('quest-10-panel-discover-390');
await clickDomWait('[data-testid="quest-back"]', 180);
await checkResponsiveLayout('390x844', { panel: false, notification: false });

await clickQuestTarget('crystal-0', 140);
await waitFor(async () => questById(await questsOf(), 'discover').objectives[0].currentAmount === 1, 5000, 'crystal 1 of 3');
const oneCrystal = await questsOf();
check(
  'clicking a Knowledge Crystal on the island advances the collect objective to 1/3 and updates the tracker',
  questById(oneCrystal, 'discover').objectives[0].currentAmount === 1 &&
    oneCrystal.collectedCrystals === 1 &&
    (await evaluate(`window.__studyIsland.questPoint('crystal-0') === null`)) &&
    (await textOf('[data-testid="tracker-objective-discover-collect-crystals"]')) === '○Collect 3 Knowledge Crystals1/3',
  String(await textOf('[data-testid="tracker-objective-discover-collect-crystals"]')),
);
await clickQuestTarget('crystal-1', 120);
await waitFor(async () => questById(await questsOf(), 'discover').objectives[0].currentAmount === 2, 5000, 'crystal 2 of 3');
check(
  'second crystal gives 2/3 progress while the quest stays active',
  questById(await questsOf(), 'discover').status === 'active' &&
    (await textOf('[data-testid="tracker-objective-discover-collect-crystals"]')) === '○Collect 3 Knowledge Crystals2/3',
  String(await textOf('[data-testid="tracker-objective-discover-collect-crystals"]')),
);
await shot('quest-11-collect-progress-390');
await clickQuestTarget('crystal-2', 120);
await waitFor(async () => questById(await questsOf(), 'discover').status === 'completed', 6000, 'discover completed');
const afterCollect = await questsOf();
check(
  'third crystal completes Discover Knowledge, unlocks Island Explorer and hides all crystals',
  afterCollect.progress.completed.includes('discover') &&
    questById(afterCollect, 'island-explorer').status === 'available' &&
    afterCollect.collectedCrystals === 3 &&
    (await evaluate(`window.__studyIsland.questPoint('crystal-0') === null && window.__studyIsland.questPoint('crystal-1') === null && window.__studyIsland.questPoint('crystal-2') === null`)),
  JSON.stringify({ completed: afterCollect.progress.completed, crystals: afterCollect.collectedCrystals }),
);
const collectNotes = await notifications();
check(
  'collect completion shows objective, quest completed and unlock notifications',
  collectNotes.some((n) => n.kind === 'objective' && n.text.includes('Collect 3 Knowledge Crystals')) &&
    collectNotes.some((n) => n.kind === 'quest' && n.text.includes('Discover Knowledge')) &&
    collectNotes.some((n) => n.kind === 'unlock' && n.text.includes('Island Explorer')),
  JSON.stringify(collectNotes.map((n) => ({ kind: n.kind, text: n.text }))),
);
await shot('quest-12-collect-complete-390');

await openQuestPanel();
await clickDomWait('[data-testid="quest-accept-island-explorer"]', 140);
await waitFor(async () => questById(await questsOf(), 'island-explorer').status === 'active', 5000, 'island-explorer active');
await clickDomWait('[data-testid="quest-back"]', 140);
await waitFor(async () => (await notifications()).some((n) => n.kind === 'accepted' && n.text.includes('Island Explorer')), 3000, 'island-explorer accepted notice');
const islandActive = await questsOf();
check(
  'Island Explorer has two objectives in the active tracker, both at 0/1',
  questById(islandActive, 'island-explorer').objectives.length === 2 &&
    (await textOf('[data-testid="tracker-objective-island-explorer-visit-deck"]')) === '○Visit the Sunset Deck0/1' &&
    (await textOf('[data-testid="tracker-objective-island-explorer-report-guide"]')) === '○Talk to the Island Guide again0/1',
  String(await textOf('[data-testid="tracker-quest-island-explorer"]')),
);
await checkResponsiveLayout('390x844', { panel: false });
await shot('quest-13-tracker-island-explorer-390');

// ================= 7. MULTIPLE OBJECTIVES + RELOAD (320x700) =================
await setViewport(320, 700, true);
await dblclickSky();
await openQuestPanel();
const panel320 = await panelReport('320x700');
check(
  '320x700: Quest panel fits the small phone screen with readable text and no horizontal overflow',
  panel320 && panel320.panelInside && panel320.backInside && panel320.closeInside && panel320.scrollW <= panel320.iw && panel320.titleFont >= 15 && panel320.descFont >= 11.5 && panel320.objFont >= 11.5,
  JSON.stringify(panel320),
);
await shot('quest-14-panel-320');
await clickDomWait('[data-testid="quest-back"]', 180);
const tracker320 = await trackerReport('320x700');
check(
  '320x700: active quest tracker stays on screen, out of HUD controls and click-through',
  tracker320 && tracker320.inside && tracker320.overlaps.length === 0 && tracker320.pointerEvents === 'none' && tracker320.scrollW <= tracker320.iw,
  JSON.stringify(tracker320),
);

await clickQuestTarget('island-guide', 140);
await waitFor(async () => questById(await questsOf(), 'island-explorer').objectives.find((o) => o.id === 'report-guide').completed, 6000, 'report guide objective');
const partial = await questsOf();
check(
  'Island Explorer tracks objective progress separately: guide 1/1, deck still 0/1, quest still active',
  questById(partial, 'island-explorer').status === 'active' &&
    questById(partial, 'island-explorer').objectives.find((o) => o.id === 'report-guide').currentAmount === 1 &&
    questById(partial, 'island-explorer').objectives.find((o) => o.id === 'visit-deck').currentAmount === 0 &&
    (await textOf('[data-testid="tracker-objective-island-explorer-report-guide"]')) === '✓Talk to the Island Guide again1/1' &&
    (await textOf('[data-testid="tracker-objective-island-explorer-visit-deck"]')) === '○Visit the Sunset Deck0/1',
  String(await textOf('[data-testid="tracker-quest-island-explorer"]')),
);
const partialNotes = await notifications();
check(
  'single objective completion notification appears without completing the two-objective quest',
  partialNotes.some((n) => n.kind === 'objective' && n.text.includes('Talk to the Island Guide again')) &&
    partialNotes.some((n) => n.kind === 'quest') === false,
  JSON.stringify(partialNotes.map((n) => ({ kind: n.kind, text: n.text }))),
);
await checkResponsiveLayout('320x700', { panel: false });
await shot('quest-15-objective-notification-320');

// Reload persistence: completed quests, active two-objective progress and hidden crystals.
const beforeReload = await questsOf();
await reloadGame('app after quest reload');
await dblclickSky();
const afterReload = await questsOf();
check(
  'reload restores completed quests and partial active objective progress from local storage',
  JSON.stringify(afterReload.progress.completed) === JSON.stringify(beforeReload.progress.completed) &&
    JSON.stringify(afterReload.progress.completed) === JSON.stringify(['welcome', 'explore', 'discover']) &&
    afterReload.progress.active['island-explorer']?.['report-guide'] === 1 &&
    afterReload.progress.active['island-explorer']?.['visit-deck'] === 0 &&
    questById(afterReload, 'island-explorer').status === 'active' &&
    questById(afterReload, 'island-explorer').objectives.find((o) => o.id === 'report-guide').currentAmount === 1,
  JSON.stringify(afterReload.progress),
);
check(
  'reload restores the tracker, hidden crystals and marker set; the Quest panel shows the saved statuses',
  (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === false`)) &&
    (await textOf('[data-testid="tracker-objective-island-explorer-report-guide"]')) === '✓Talk to the Island Guide again1/1' &&
    (await textOf('[data-testid="tracker-objective-island-explorer-visit-deck"]')) === '○Visit the Sunset Deck0/1' &&
    afterReload.collectedCrystals === 3 &&
    (await evaluate(`window.__studyIsland.questPoint('crystal-0') === null`)) &&
    (await evaluate(`(['island-guide', 'sunset-deck'].every((id) => window.__studyIsland.quests().markers.includes(id)))`)) &&
    (await evaluate(`!!localStorage.getItem('study-island-quests-v1') && !!localStorage.getItem('study-island-3d-v1')`)),
  JSON.stringify({
    trackerVisible: await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === false`),
    crystals: afterReload.collectedCrystals,
    markers: afterReload.markers,
    storageKeys: await evaluate(`Object.keys(localStorage).sort()`),
  }),
);
await openQuestPanel();
check(
  'after reload the Quest panel keeps Island Explorer active and three quests completed',
  (await textOf('[data-testid="quest-status-island-explorer"]')) === 'Active' &&
    (await textOf('[data-testid="quest-status-welcome"]')) === 'Completed' &&
    (await textOf('[data-testid="quest-status-explore"]')) === 'Completed' &&
    (await textOf('[data-testid="quest-status-discover"]')) === 'Completed' &&
    (await textOf('[data-testid="quest-progress-island-explorer-report-guide"]')) === '1/1' &&
    (await textOf('[data-testid="quest-progress-island-explorer-visit-deck"]')) === '0/1',
  String(await textOf('[data-testid="quest-summary"]')),
);
await clickDomWait('[data-testid="quest-back"]', 180);
await shot('quest-16-after-reload-320');

// ================= 8. COMPLETE MULTI-OBJECTIVE QUEST + DUPLICATE COMPLETION GUARD =================
await dblclickSky();
await walkToLocation(
  [
    [2.0, 8.8],
    [2.4, 9.0],
    [1.8, 9.2],
    [2.0, 8.4],
    [1.5, 8.8],
    [2.6, 9.2],
  ],
  'island-explorer',
);
const allDone = await questsOf();
check(
  'arriving at the Sunset Deck completes Island Explorer and the whole four-quest chain',
  JSON.stringify(allDone.progress.completed) === JSON.stringify(['welcome', 'explore', 'discover', 'island-explorer']) &&
    allDone.quests.every((q) => q.status === 'completed') &&
    allDone.quests.every((q) => q.objectives.every((o) => o.completed && o.currentAmount === o.requiredAmount)) &&
    (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === true`)),
  JSON.stringify({ completed: allDone.progress.completed, statuses: allDone.quests.map((q) => q.status) }),
);
const allDoneNotes = await notifications();
check(
  'quest completed notification appears for Island Explorer with no extra unlocked quest',
  allDoneNotes.some((n) => n.kind === 'quest' && n.text.includes('Island Explorer')) &&
    allDoneNotes.some((n) => n.kind === 'unlock') === false,
  JSON.stringify(allDoneNotes.map((n) => ({ kind: n.kind, text: n.text }))),
);
await shot('quest-17-all-complete-320');

// Wait for notices to disappear, then click the guide again: completed quests cannot repeat.
await sleep(4200);
await clickQuestTarget('island-guide', 150);
const repeatNotes = await notifications();
const afterRepeat = await questsOf();
check(
  'a completed quest cannot be completed again from the world',
  repeatNotes.filter((n) => n.kind === 'quest' || n.kind === 'objective' || n.kind === 'unlock').length === 0 &&
    JSON.stringify(afterRepeat.progress.completed) === JSON.stringify(['welcome', 'explore', 'discover', 'island-explorer']) &&
    afterRepeat.progress.completed.length === 4,
  JSON.stringify({ repeatNotes: repeatNotes.map((n) => n.kind), completed: afterRepeat.progress.completed }),
);

// Desktop all-complete panel + screenshot
await setViewport(1440, 900, false);
await dblclickSky();
await openQuestPanel();
check(
  'completed Quest panel shows all four quests as Completed with 4/4-style progress and no Accept buttons',
  (await evaluate(`document.querySelectorAll('.quest-card[data-status="completed"]').length`)) === 4 &&
    (await evaluate(`document.querySelectorAll('.quest-accept').length`)) === 0 &&
    (await textOf('[data-testid="quest-summary"]')) === 'Active: 0 · Available: 0 · Completed: 4' &&
    (await textOf('[data-testid="quest-progress-island-explorer-visit-deck"]')) === '1/1',
  String(await textOf('[data-testid="quest-summary"]')),
);
await shot('quest-18-all-complete-panel-1440');
await clickDomWait('[data-testid="quest-back"]', 200);

// ================= 9. EXISTING MOVEMENT AND HUD REMAIN FUNCTIONAL =================
const camBefore = await viewOf();
const dragStart = { x: 1160, y: 560 };
const dragFree = await evaluate(`document.elementFromPoint(${dragStart.x}, ${dragStart.y})?.id === 'scene'`);
if (dragFree) {
  await dragMouse(dragStart, { x: 960, y: 520 });
  await sleep(800);
}
const camAfter = await viewOf();
check(
  'camera orbit drag still rotates the island view beside the quest HUD',
  dragFree && Math.abs(camAfter.azimuth - camBefore.azimuth) > 0.1 && camAfter.azimuth !== camAfter.targetAzimuth,
  JSON.stringify({ dragFree, before: camBefore.azimuth.toFixed(3), after: camAfter.azimuth.toFixed(3) }),
);
await dblclickSky();
const gameState = await stateOf();
const hudResources = await evaluate(
  `JSON.stringify(Object.fromEntries([...document.querySelectorAll('.hud .resource-item')].map((el) => [el.dataset.key, el.querySelector('.res-value').textContent])))`,
).then((v) => JSON.parse(v));
check(
  'existing HUD level and resource values still match the saved game state',
  (await textOf('.hud .level-title')) === `Level ${gameState.level}` &&
    ['coins', 'wood', 'stone', 'gems'].every((key) => hudResources[key] === String(gameState[key])),
  JSON.stringify({ level: gameState.level, hud: hudResources }),
);
await clickDomWait('[data-testid="study-btn"]', 450);
const studyOpen = await exists('.topic-grid');
await clickDomWait('[data-testid="quiz-close"]', 350);
await clickDomWait('[data-testid="build-btn"]', 450);
const buildOpen = await exists('.build-panel');
await pressEscape();
await sleep(300);
await clickDomWait('[data-testid="nav-league"]', 350);
const placeholderOpen = (await evaluate(`document.querySelector('[data-testid="feature-layer"]')?.hidden === false`)) && (await textOf('.feature-panel .feature-title')) === 'League';
await pressEscape();
await sleep(250);
check('Study, Build and placeholder navigation still open and close normally', studyOpen && buildOpen && placeholderOpen, JSON.stringify({ studyOpen, buildOpen, placeholderOpen }));
await shot('quest-19-hud-after-quests-1440');

// ================= 10. RESET PROGRESS CLEARS QUEST STATE =================
await clickDomWait('[data-testid="settings-btn"]', 400);
await clickDomWait('[data-testid="reset-start"]', 300);
await clickDomWait('[data-testid="reset-confirm"]', 700);
await clickDomWait('[data-testid="tutorial-skip"]', 400);
const afterReset = await questsOf();
const afterResetGame = await stateOf();
check(
  'Reset progress clears quest progress and returns to the fresh quest lifecycle',
  JSON.stringify(afterReset.progress) === JSON.stringify({ version: 1, active: {}, completed: [] }) &&
    JSON.stringify(afterReset.quests.map((q) => q.status)) === JSON.stringify(['available', 'locked', 'locked', 'locked']) &&
    afterReset.collectedCrystals === 0 &&
    (await evaluate(`window.__studyIsland.questPoint('crystal-0') !== null && window.__studyIsland.questPoint('crystal-1') !== null && window.__studyIsland.questPoint('crystal-2') !== null`)) &&
    (await evaluate(`document.querySelector('[data-testid="quest-tracker"]')?.hidden === true`)) &&
    (await evaluate(`localStorage.getItem('study-island-quests-v1') === null`)) &&
    afterResetGame.coins === 45 &&
    afterResetGame.level === 1 &&
    Math.abs(afterReset.avatar.x - 1.2) < 0.01 &&
    Math.abs(afterReset.avatar.z - 5.8) < 0.01,
  JSON.stringify({ questProgress: afterReset.progress, crystals: afterReset.collectedCrystals, avatar: afterReset.avatar, coins: afterResetGame.coins }),
);
await openQuestPanel();
check(
  'after reset the Quest panel shows Welcome available again and no completed quests',
  (await textOf('[data-testid="quest-summary"]')) === 'Active: 0 · Available: 1 · Completed: 0' &&
    (await exists('[data-testid="quest-accept-welcome"]')) &&
    (await textOf('[data-testid="quest-status-explore"]')) === 'Locked',
  String(await textOf('[data-testid="quest-summary"]')),
);
await shot('quest-20-after-reset-1440');
await clickDomWait('[data-testid="quest-back"]', 200);

console.log('CONSOLE_MESSAGES', JSON.stringify(consoleMessages, null, 2));
check('no console errors or warnings during the quest check', consoleMessages.length === 0, consoleMessages.slice(0, 3).join(' | '));
await setViewport(1440, 900, false);
const failed = results.filter((r) => !r.ok);
console.log('CHECKS', JSON.stringify({ total: results.length, passed: results.length - failed.length, failed: failed.map((f) => f.name) }));
ws.close();
if (failed.length > 0) process.exitCode = 1;
