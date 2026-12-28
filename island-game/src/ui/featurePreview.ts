import { el } from './dom';
import type { FeaturePreviewKind } from './featureScreens';
import { hudIconSvg, type HudIconKind } from './icons';

function iconBox(kind: HudIconKind, cls = 'pv-ico'): HTMLElement {
  const span = el('span', cls);
  span.innerHTML = hudIconSvg(kind);
  span.setAttribute('aria-hidden', 'true');
  return span;
}

function bar(cls: string): HTMLElement {
  return el('span', `pv-bar ${cls}`);
}

function chip(text: string, cls = ''): HTMLElement {
  return el('span', `pv-chip ${cls}`.trim(), text);
}

function gamePreview(): HTMLElement {
  const wrap = el('div', 'pv-stack');
  const board = el('div', 'pv-board');
  const cards: Array<{ icon: HudIconKind; label: string; sub: string; live?: boolean }> = [
    { icon: 'game', label: 'Island view', sub: 'Your live island', live: true },
    { icon: 'quest', label: 'Activities', sub: 'Coming soon' },
    { icon: 'daily', label: 'Class news', sub: 'Coming soon' },
  ];
  for (const card of cards) {
    const node = el('div', 'pv-card');
    node.append(iconBox(card.icon), el('span', 'pv-label', card.label), el('span', 'pv-sub', card.sub));
    node.append(chip(card.live ? 'Live' : 'Soon', card.live ? 'live' : ''));
    board.append(node);
  }
  wrap.append(board);
  return wrap;
}

function leaguePreview(): HTMLElement {
  const wrap = el('div', 'pv-stack');
  const podium = el('div', 'pv-podium');
  const places: Array<{ place: string; rank: string; height: string }> = [
    { place: '2nd', rank: '2', height: 'mid' },
    { place: '1st', rank: '1', height: 'top' },
    { place: '3rd', rank: '3', height: 'low' },
  ];
  for (const place of places) {
    const col = el('div', `pv-podium-col ${place.height}`);
    const medal = el('span', 'pv-medal', place.rank);
    const block = el('span', 'pv-podium-block');
    block.append(el('span', 'pv-sub', 'Open slot'));
    col.append(medal, block, el('span', 'pv-label', place.place));
    podium.append(col);
  }
  wrap.append(podium);
  const foot = el('div', 'pv-foot');
  foot.append(el('span', '', 'Weekly class league'), chip('Soon'));
  wrap.append(foot);
  return wrap;
}

function friendsPreview(): HTMLElement {
  const wrap = el('div', 'pv-stack');
  for (const label of ['Classmate slot', 'Classmate slot', 'Classmate slot']) {
    const row = el('div', 'pv-row');
    row.append(el('span', 'pv-avatar'), el('span', 'pv-lines'));
    const lines = row.querySelector('.pv-lines');
    lines?.append(el('span', 'pv-sub', label), bar('w-60'));
    row.append(chip('Soon'));
    wrap.append(row);
  }
  const note = el('div', 'pv-foot');
  note.append(el('span', '', 'No private chat'), el('span', 'pv-lock', 'Safe by design'));
  wrap.append(note);
  return wrap;
}

function clubPreview(): HTMLElement {
  const wrap = el('div', 'pv-stack');
  const card = el('div', 'pv-club');
  card.append(iconBox('club', 'pv-ico big'));
  const info = el('div', 'pv-lines');
  info.append(el('span', 'pv-label', 'Club slot'), bar('w-60'));
  const dots = el('div', 'pv-dots');
  for (let i = 0; i < 5; i += 1) dots.append(el('span', 'pv-dot'));
  info.append(dots);
  card.append(info, chip('Soon'));
  wrap.append(card);
  for (const label of ['Shared goal', 'Club event']) {
    const row = el('div', 'pv-row');
    row.append(iconBox('quest'), el('span', 'pv-lines'), chip('Soon'));
    const lines = row.querySelector('.pv-lines');
    lines?.append(el('span', 'pv-sub', label), bar('w-70'));
    wrap.append(row);
  }
  return wrap;
}

function dailyPreview(): HTMLElement {
  const wrap = el('div', 'pv-stack');
  for (const label of ['Finish one Study round', 'Answer new questions correctly', 'Complete a lesson or quest']) {
    const row = el('div', 'pv-row pv-task');
    row.append(el('span', 'pv-check'));
    const lines = el('span', 'pv-lines');
    lines.append(el('span', 'pv-sub', label), bar('w-50'));
    row.append(lines, chip('Reward'));
    wrap.append(row);
  }
  const foot = el('div', 'pv-foot');
  foot.append(el('span', '', 'Resets each day'), el('span', 'pv-lock', 'No missed-day penalty'));
  wrap.append(foot);
  return wrap;
}

/** Builds a clearly marked, non-interactive layout preview for one placeholder feature. */
export function buildFeaturePreview(kind: FeaturePreviewKind): HTMLElement {
  const host = el('div', `feature-preview pv-${kind}`);
  const builders: Record<FeaturePreviewKind, () => HTMLElement> = {
    game: gamePreview,
    league: leaguePreview,
    friends: friendsPreview,
    club: clubPreview,
    daily: dailyPreview,
  };
  host.append(builders[kind]());
  host.setAttribute('aria-label', 'Layout preview, not active yet');
  return host;
}
