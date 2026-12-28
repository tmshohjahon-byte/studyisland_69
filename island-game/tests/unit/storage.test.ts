import { describe, expect, it, vi } from 'vitest';
import { SAVE_KEY } from '@/core/balance';
import {
  createDefaultState,
  loadState,
  resetState,
  sanitizeState,
  saveState,
  type StorageLike,
} from '@/core/storage';

class MemoryStorage implements StorageLike {
  private readonly data = new Map<string, string>();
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

describe('game state storage', () => {
  it('starts with the same default values as the legacy game', () => {
    expect(createDefaultState()).toMatchObject({
      level: 1,
      xp: 0,
      coins: 45,
      wood: 6,
      stone: 2,
      gems: 0,
      buildings: {},
    });
  });

  it('saves and loads a state with positions and topic', () => {
    const storage = new MemoryStorage();
    const state = {
      ...createDefaultState(),
      coins: 321,
      level: 4,
      topic: 'science',
      buildings: { windmill: 2, castle: 2 },
      positions: { windmill: { x: -3.5, z: 2.25, rotY: 0.4 } },
    };
    saveState(state, storage);
    const loaded = loadState(storage);
    expect(loaded.coins).toBe(321);
    expect(loaded.level).toBe(4);
    expect(loaded.topic).toBe('science');
    expect(loaded.buildings.windmill).toBe(2);
    expect(loaded.buildings.castle).toBe(2);
    expect(loaded.positions.windmill).toEqual({ x: -3.5, z: 2.25, rotY: 0.4 });
  });

  it('drops bad positions and unknown topics from saved data', () => {
    const clean = sanitizeState({
      topic: 'art',
      buildings: { windmill: 1, garden: 1 },
      positions: {
        windmill: { x: 2, z: 3, rotY: 0 },
        garden: { x: 'near', z: 0, rotY: 0 },
        castle: { x: 0, z: 0, rotY: 0 },
        mine: { x: 1, z: 1, rotY: 0 },
      },
    });
    expect(clean.topic).toBe('mixed');
    expect(clean.positions).toEqual({ windmill: { x: 2, z: 3, rotY: 0 } });
  });

  it('loads an old save that has no positions or topic', () => {
    const storage = new MemoryStorage();
    storage.setItem(SAVE_KEY, JSON.stringify({ coins: 150, level: 3, buildings: { windmill: 2, cottage: 1 } }));
    const loaded = loadState(storage);
    expect(loaded.coins).toBe(150);
    expect(loaded.buildings).toEqual({ windmill: 2, cottage: 1 });
    expect(loaded.positions).toEqual({});
    expect(loaded.topic).toBe('mixed');
  });

  it('sanitizes broken saved data', () => {
    const clean = sanitizeState({ coins: -50, level: 0, buildings: { windmill: 9, unknown: 2, farm: 'x' }, stone: 'abc' });
    expect(clean.coins).toBe(0);
    expect(clean.level).toBe(1);
    expect(clean.buildings).toEqual({ windmill: 3 });
    expect(clean.stone).toBe(2);
    expect(sanitizeState(null)).toEqual(createDefaultState());
  });

  it('logs a warning and starts fresh when saved JSON is broken', () => {
    const storage = new MemoryStorage();
    storage.setItem(SAVE_KEY, '{broken');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(loadState(storage)).toEqual(createDefaultState());
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('reset deletes the saved game', () => {
    const storage = new MemoryStorage();
    saveState({ ...createDefaultState(), coins: 999 }, storage);
    const fresh = resetState(storage);
    expect(fresh).toEqual(createDefaultState());
    expect(storage.getItem(SAVE_KEY)).toBeNull();
  });
});
