import { describe, expect, it, vi } from 'vitest';
import { QUEST_SAVE_KEY, SAVE_KEY } from '@/core/balance';
import type { StorageLike } from '@/core/storage';
import { validateQuestDefinition, validateQuestDefinitions, type QuestDefinition } from '@/game/quests/Quest';
import { QuestManager } from '@/game/quests/QuestManager';
import {
  createEmptyQuestProgress,
  loadQuestProgress,
  resetQuestProgress,
  sanitizeQuestProgress,
  saveQuestProgress,
} from '@/game/quests/QuestProgress';
import {
  QUEST_BY_ID,
  QUEST_DEFINITIONS,
  validateQuestRegistry,
} from '@/game/quests/QuestRegistry';
import {
  ISLAND_GUIDE_TARGET_ID,
  KNOWN_QUEST_TARGET_IDS,
  KNOWLEDGE_CRYSTAL_TARGET_ID,
  locationAt,
} from '@/game/quests/questTargets';

class MemoryStorage implements StorageLike {
  readonly data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

function freshManager(): QuestManager {
  return new QuestManager(QUEST_DEFINITIONS, createEmptyQuestProgress());
}

function stateOf(manager: QuestManager, id: string) {
  return manager.snapshot().find((quest) => quest.id === id)!;
}

/** Accepts and completes the first two quests to reach Discover Knowledge. */
function reachDiscover(manager: QuestManager): void {
  manager.accept('welcome');
  manager.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID });
  manager.accept('explore');
  manager.handleEvent({ type: 'reach-location', targetId: 'old-library' });
}

describe('quest definitions and validation', () => {
  it('has a valid built-in registry of four linked quests', () => {
    expect(validateQuestRegistry()).toEqual([]);
    expect(QUEST_DEFINITIONS.map((quest) => quest.id)).toEqual(['welcome', 'explore', 'discover', 'island-explorer']);
    expect(QUEST_DEFINITIONS).toHaveLength(4);
    expect(QUEST_BY_ID.explore!.prerequisites).toEqual(['welcome']);
    expect(QUEST_BY_ID.discover!.prerequisites).toEqual(['explore']);
    expect(QUEST_BY_ID['island-explorer']!.prerequisites).toEqual(['discover']);
  });

  it('only uses known world targets and supported objective types', () => {
    const targets = new Set(KNOWN_QUEST_TARGET_IDS);
    for (const quest of QUEST_DEFINITIONS) {
      for (const objective of quest.objectives) {
        expect(targets.has(objective.targetId), objective.targetId).toBe(true);
        expect(['interact', 'reach-location', 'collect']).toContain(objective.type);
        expect(objective.requiredAmount).toBeGreaterThanOrEqual(1);
      }
    }
    expect(QUEST_BY_ID.welcome!.objectives[0]!.type).toBe('interact');
    expect(QUEST_BY_ID.explore!.objectives[0]!.type).toBe('reach-location');
    expect(QUEST_BY_ID.discover!.objectives[0]).toMatchObject({
      type: 'collect',
      targetId: KNOWLEDGE_CRYSTAL_TARGET_ID,
      requiredAmount: 3,
    });
    expect(QUEST_BY_ID['island-explorer']!.objectives).toHaveLength(2);
  });

  it('reports broken quest definitions', () => {
    expect(validateQuestDefinition(null)).not.toEqual([]);
    expect(
      validateQuestDefinition({
        id: 'Bad Id',
        title: '',
        description: '',
        objectives: [
          { id: 'a', description: '', type: 'dance', targetId: '', requiredAmount: 0 },
          { id: 'a', description: 'dup', type: 'interact', targetId: 'x', requiredAmount: 1.5 },
        ],
        prerequisites: 'welcome',
      }).length,
    ).toBeGreaterThanOrEqual(7);

    const base: QuestDefinition = {
      id: 'one',
      title: 'One',
      description: 'First quest.',
      objectives: [{ id: 'obj', description: 'Do it', type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID, requiredAmount: 1 }],
    };
    expect(validateQuestDefinitions([base, { ...base }])).toContain('Duplicate quest id "one".');
    expect(validateQuestDefinitions([{ ...base, id: 'two', prerequisites: ['missing'] }])[0]).toMatch(/unknown quest/);
    expect(validateQuestDefinitions([{ ...base, prerequisites: ['one'] }])[0]).toMatch(/cannot require itself/);
    const cycleA: QuestDefinition = { ...base, id: 'a', prerequisites: ['b'] };
    const cycleB: QuestDefinition = { ...base, id: 'b', prerequisites: ['a'] };
    expect(validateQuestDefinitions([cycleA, cycleB]).some((error) => error.includes('cycle'))).toBe(true);
    expect(validateQuestDefinitions([])).not.toEqual([]);
  });

  it('resolves real visit locations from ground coordinates', () => {
    expect(locationAt(6.0, -4.9)?.id).toBe('old-library');
    expect(locationAt(2.0, 9.0)?.id).toBe('sunset-deck');
    expect(locationAt(0, 0)).toBeNull();
  });
});

describe('quest lifecycle', () => {
  it('starts with only the first quest available and the rest locked', () => {
    const manager = freshManager();
    const snapshot = manager.snapshot();
    expect(snapshot.map((quest) => quest.status)).toEqual(['available', 'locked', 'locked', 'locked']);
    expect(snapshot.every((quest) => quest.objectives.every((obj) => obj.currentAmount === 0 && !obj.completed))).toBe(true);
    expect(manager.activeQuests()).toEqual([]);
    expect(manager.markersNeeded()).toEqual([ISLAND_GUIDE_TARGET_ID]);
  });

  it('accepts an available quest once and rejects locked, active and unknown quests', () => {
    const manager = freshManager();
    expect(manager.accept('explore')).toMatchObject({ ok: false, reason: 'locked' });
    expect(manager.accept('nope')).toMatchObject({ ok: false, reason: 'unknown' });
    expect(manager.accept('welcome')).toMatchObject({ ok: true });
    expect(stateOf(manager, 'welcome').status).toBe('active');
    expect(manager.accept('welcome')).toMatchObject({ ok: false, reason: 'active' });
    expect(manager.activeQuests().map((quest) => quest.id)).toEqual(['welcome']);
    expect(manager.markersNeeded()).toEqual([ISLAND_GUIDE_TARGET_ID]);
    expect(manager.statusLabels().welcome).toBe('Active');
  });

  it('does not progress locked or unaccepted quests', () => {
    const manager = freshManager();
    expect(manager.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID }).changed).toBe(false);
    expect(manager.handleEvent({ type: 'reach-location', targetId: 'old-library' }).changed).toBe(false);
    expect(manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID }).changed).toBe(false);
    expect(manager.statusOf('welcome')).toBe('available');
  });

  it('completes an interact quest, unlocks the next quest and never repeats completion', () => {
    const manager = freshManager();
    manager.accept('welcome');
    const result = manager.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID });
    expect(result.changed).toBe(true);
    expect(result.objectiveCompleted).toHaveLength(1);
    expect(result.objectiveCompleted[0]).toMatchObject({ questId: 'welcome', objectiveId: 'talk-guide', currentAmount: 1, requiredAmount: 1 });
    expect(result.questCompleted).toHaveLength(1);
    expect(result.questCompleted[0]).toMatchObject({ questId: 'welcome', questTitle: 'Welcome to Study Island' });
    expect(result.questCompleted[0]!.unlocked).toEqual([{ id: 'explore', title: 'Explore the Island' }]);
    expect(stateOf(manager, 'welcome').status).toBe('completed');
    expect(stateOf(manager, 'welcome').objectives[0]).toMatchObject({ currentAmount: 1, completed: true });
    expect(stateOf(manager, 'explore').status).toBe('available');

    // A repeated event must not complete anything again.
    const again = manager.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID });
    expect(again).toEqual({ changed: false, objectiveCompleted: [], questCompleted: [] });
    expect(manager.progressState().completed.filter((id) => id === 'welcome')).toHaveLength(1);
    expect(manager.accept('welcome')).toMatchObject({ ok: false, reason: 'completed' });
    expect(manager.activeQuests()).toEqual([]);
  });

  it('completes a reach-location quest through a real location event', () => {
    const manager = freshManager();
    manager.accept('welcome');
    manager.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID });
    manager.accept('explore');
    expect(manager.handleEvent({ type: 'reach-location', targetId: 'sunset-deck' }).changed).toBe(false);
    const result = manager.handleEvent({ type: 'reach-location', targetId: 'old-library' });
    expect(result.questCompleted[0]).toMatchObject({ questId: 'explore' });
    expect(result.questCompleted[0]!.unlocked.map((item) => item.id)).toEqual(['discover']);
    expect(stateOf(manager, 'explore').objectives[0]).toMatchObject({ description: 'Visit the Old Library', currentAmount: 1, completed: true });
    expect(manager.markersNeeded()).toContain(KNOWLEDGE_CRYSTAL_TARGET_ID);
    expect(manager.markersNeeded()).not.toContain(ISLAND_GUIDE_TARGET_ID);
  });

  it('tracks collect objective progress one crystal at a time until 3 of 3', () => {
    const manager = freshManager();
    reachDiscover(manager);
    manager.accept('discover');
    expect(manager.canProgress({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID })).toBe(true);

    const first = manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID, amount: 1 });
    expect(first.changed).toBe(true);
    expect(first.objectiveCompleted).toEqual([]);
    expect(stateOf(manager, 'discover').objectives[0]).toMatchObject({ currentAmount: 1, requiredAmount: 3, completed: false });

    manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID, amount: 1 });
    expect(stateOf(manager, 'discover').objectives[0]).toMatchObject({ currentAmount: 2, completed: false });
    expect(stateOf(manager, 'discover').status).toBe('active');
    expect(manager.collectedCount(KNOWLEDGE_CRYSTAL_TARGET_ID)).toBe(2);

    const third = manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID, amount: 1 });
    expect(third.objectiveCompleted).toHaveLength(1);
    expect(third.questCompleted[0]!.questId).toBe('discover');
    expect(third.questCompleted[0]!.unlocked.map((item) => item.id)).toEqual(['island-explorer']);
    expect(stateOf(manager, 'discover').objectives[0]).toMatchObject({ currentAmount: 3, completed: true });
    expect(stateOf(manager, 'island-explorer').status).toBe('available');

    // Extra collections after completion do nothing and never complete twice.
    expect(manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID }).changed).toBe(false);
    expect(manager.collectedCount(KNOWLEDGE_CRYSTAL_TARGET_ID)).toBe(3);
    expect(manager.progressState().completed.filter((id) => id === 'discover')).toHaveLength(1);
  });

  it('handles a multiple-objective quest in any order and completes only when all are done', () => {
    const manager = freshManager();
    reachDiscover(manager);
    manager.accept('discover');
    for (let i = 0; i < 3; i += 1) manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID });
    manager.accept('island-explorer');

    const first = manager.handleEvent({ type: 'reach-location', targetId: 'sunset-deck' });
    expect(first.objectiveCompleted.map((item) => item.objectiveId)).toEqual(['visit-deck']);
    expect(first.questCompleted).toEqual([]);
    expect(stateOf(manager, 'island-explorer').status).toBe('active');
    expect(stateOf(manager, 'island-explorer').objectives.map((obj) => obj.completed)).toEqual([true, false]);

    const second = manager.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID });
    expect(second.objectiveCompleted.map((item) => item.objectiveId)).toEqual(['report-guide']);
    expect(second.questCompleted[0]!.questId).toBe('island-explorer');
    expect(second.questCompleted[0]!.unlocked).toEqual([]);
    expect(stateOf(manager, 'island-explorer').status).toBe('completed');
    expect(stateOf(manager, 'island-explorer').objectives.every((obj) => obj.completed)).toBe(true);

    // Same quest in reverse objective order.
    const reverse = freshManager();
    reachDiscover(reverse);
    reverse.accept('discover');
    for (let i = 0; i < 3; i += 1) reverse.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID });
    reverse.accept('island-explorer');
    reverse.handleEvent({ type: 'interact', targetId: ISLAND_GUIDE_TARGET_ID });
    expect(stateOf(reverse, 'island-explorer').status).toBe('active');
    const done = reverse.handleEvent({ type: 'reach-location', targetId: 'sunset-deck' });
    expect(done.questCompleted[0]!.questId).toBe('island-explorer');
  });

  it('ignores invalid events and wrong targets', () => {
    const manager = freshManager();
    manager.accept('welcome');
    expect(manager.handleEvent({ type: 'interact', targetId: 'old-library' }).changed).toBe(false);
    expect(manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID }).changed).toBe(false);
    expect(manager.handleEvent({ type: 'interact', targetId: '' }).changed).toBe(false);
    expect(manager.handleEvent(null as never).changed).toBe(false);
    expect(stateOf(manager, 'welcome').status).toBe('active');
  });

  it('accepts only unlocked dependents after all prerequisites are complete', () => {
    const manager = freshManager();
    expect(manager.accept('island-explorer')).toMatchObject({ ok: false, reason: 'locked' });
    reachDiscover(manager);
    expect(manager.accept('island-explorer')).toMatchObject({ ok: false, reason: 'locked' });
    manager.accept('discover');
    for (let i = 0; i < 3; i += 1) manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID });
    expect(manager.accept('island-explorer')).toMatchObject({ ok: true });
  });
});

describe('quest persistence', () => {
  it('saves and restores active objective progress and completed quests across a reload', () => {
    const storage = new MemoryStorage();
    const manager = freshManager();
    reachDiscover(manager);
    manager.accept('discover');
    manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID });
    saveQuestProgress(manager.progressState(), storage);

    const stored = JSON.parse(storage.getItem(QUEST_SAVE_KEY)!);
    expect(stored.version).toBe(1);
    expect(stored.completed).toEqual(['welcome', 'explore']);
    expect(stored.active.discover['collect-crystals']).toBe(1);

    const loaded = new QuestManager(QUEST_DEFINITIONS, loadQuestProgress(QUEST_DEFINITIONS, storage));
    expect(loaded.statusOf('welcome')).toBe('completed');
    expect(loaded.statusOf('explore')).toBe('completed');
    expect(loaded.statusOf('discover')).toBe('active');
    expect(loaded.statusOf('island-explorer')).toBe('locked');
    expect(stateOf(loaded, 'discover').objectives[0]).toMatchObject({ currentAmount: 1, requiredAmount: 3 });
    expect(loaded.accept('welcome')).toMatchObject({ ok: false, reason: 'completed' });
    expect(loaded.accept('discover')).toMatchObject({ ok: false, reason: 'active' });
    expect(loaded.markersNeeded()).toEqual([KNOWLEDGE_CRYSTAL_TARGET_ID]);
  });

  it('restores an accepted quest with zero progress as active', () => {
    const storage = new MemoryStorage();
    const manager = freshManager();
    manager.accept('welcome');
    saveQuestProgress(manager.progressState(), storage);
    const loaded = new QuestManager(QUEST_DEFINITIONS, loadQuestProgress(QUEST_DEFINITIONS, storage));
    expect(loaded.statusOf('welcome')).toBe('active');
    expect(stateOf(loaded, 'welcome').objectives[0]!.currentAmount).toBe(0);
  });

  it('rejects malformed stored quest data safely', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const broken = new MemoryStorage();
    broken.setItem(QUEST_SAVE_KEY, '{not json');
    expect(loadQuestProgress(QUEST_DEFINITIONS, broken)).toEqual(createEmptyQuestProgress());
    expect(warn).toHaveBeenCalled();

    expect(sanitizeQuestProgress(null, QUEST_DEFINITIONS)).toEqual(createEmptyQuestProgress());
    expect(sanitizeQuestProgress('oops', QUEST_DEFINITIONS)).toEqual(createEmptyQuestProgress());
    expect(sanitizeQuestProgress([], QUEST_DEFINITIONS)).toEqual(createEmptyQuestProgress());

    const cleaned = sanitizeQuestProgress(
      {
        version: 999,
        completed: ['welcome', 'welcome', 'ghost', 42, 'explore'],
        active: {
          welcome: { 'talk-guide': 1 }, // also completed: must stay only completed
          explore: { 'visit-library': 1 },
          discover: { 'collect-crystals': 'lots', unknown: 5 },
          'island-explorer': { 'visit-deck': 1 }, // prerequisites not done: dropped
          ghost: { x: 1 },
        },
      },
      QUEST_DEFINITIONS,
    );
    expect(cleaned.completed).toEqual(['welcome', 'explore']);
    expect(cleaned.active.welcome).toBeUndefined();
    expect(cleaned.active.explore).toBeUndefined();
    expect(cleaned.active.ghost).toBeUndefined();
    expect(cleaned.active['island-explorer']).toBeUndefined();
    // discover needs explore completed; sanitize processes completed first, so it stays active
    // with only safe amounts and no unknown objective keys.
    expect(cleaned.active.discover).toEqual({ 'collect-crystals': 0 });
    expect(cleaned.version).toBe(1);

    const clamped = sanitizeQuestProgress(
      {
        completed: ['welcome', 'explore'],
        active: { discover: { 'collect-crystals': 99.9, bogus: 4 } },
      },
      QUEST_DEFINITIONS,
    );
    // All objectives done means a consistent completed quest, not an active duplicate.
    expect(clamped.active.discover).toBeUndefined();
    expect(clamped.completed).toEqual(['welcome', 'explore', 'discover']);

    const negative = sanitizeQuestProgress(
      { completed: [], active: { welcome: { 'talk-guide': Number.NaN } } },
      QUEST_DEFINITIONS,
    );
    expect(negative.completed).toEqual([]);
    expect(negative.active.welcome).toEqual({ 'talk-guide': 0 });

    warn.mockRestore();
  });

  it('drops active quests whose prerequisites are missing and removes duplicates', () => {
    const cleaned = sanitizeQuestProgress(
      { completed: [], active: { explore: { 'visit-library': 1 }, discover: { 'collect-crystals': 2 } } },
      QUEST_DEFINITIONS,
    );
    expect(cleaned.completed).toEqual([]);
    expect(cleaned.active.explore).toBeUndefined();
    expect(cleaned.active.discover).toBeUndefined();
  });

  it('uses a dedicated key and does not overwrite unrelated game data', () => {
    expect(QUEST_SAVE_KEY).not.toBe(SAVE_KEY);
    const storage = new MemoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify({ coins: 123, level: 4 }));
    saveQuestProgress({ version: 1, active: { welcome: { 'talk-guide': 0 } }, completed: [] }, storage);
    expect(JSON.parse(storage.getItem(SAVE_KEY)!)).toEqual({ coins: 123, level: 4 });

    const fresh = resetQuestProgress(storage);
    expect(fresh).toEqual(createEmptyQuestProgress());
    expect(storage.getItem(QUEST_SAVE_KEY)).toBeNull();
    expect(JSON.parse(storage.getItem(SAVE_KEY)!)).toEqual({ coins: 123, level: 4 });
  });

  it('reset returns a clean lifecycle and handles missing storage', () => {
    expect(loadQuestProgress(QUEST_DEFINITIONS, null)).toEqual(createEmptyQuestProgress());
    saveQuestProgress(createEmptyQuestProgress(), null);
    expect(resetQuestProgress(null)).toEqual(createEmptyQuestProgress());

    const storage = new MemoryStorage();
    const manager = freshManager();
    reachDiscover(manager);
    manager.accept('discover');
    manager.handleEvent({ type: 'collect', targetId: KNOWLEDGE_CRYSTAL_TARGET_ID });
    saveQuestProgress(manager.progressState(), storage);
    manager.reset();
    resetQuestProgress(storage);
    expect(manager.snapshot().map((quest) => quest.status)).toEqual(['available', 'locked', 'locked', 'locked']);
    expect(manager.collectedCount(KNOWLEDGE_CRYSTAL_TARGET_ID)).toBe(0);
    expect(loadQuestProgress(QUEST_DEFINITIONS, storage)).toEqual(createEmptyQuestProgress());
  });
});
