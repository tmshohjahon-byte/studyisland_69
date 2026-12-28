/** Minimal storage shape used by local-first adapters. It also makes the adapters easy to test. */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/** Returns the browser storage when it is available. Some privacy modes block it. */
export function browserStorage(): StorageLike | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch (error) {
    console.warn('Local storage is not available.', error);
    return null;
  }
}
