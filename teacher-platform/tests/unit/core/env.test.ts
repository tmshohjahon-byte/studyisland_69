import { describe, expect, it } from 'vitest';
import { readEnvString } from '@/core/utils/env';

describe('readEnvString', () => {
  it('returns a trimmed value', () => {
    expect(readEnvString('  Study Island Teacher  ', 'Fallback')).toBe('Study Island Teacher');
  });

  it('uses the fallback for undefined, empty and blank values', () => {
    expect(readEnvString(undefined, 'Fallback')).toBe('Fallback');
    expect(readEnvString('', 'Fallback')).toBe('Fallback');
    expect(readEnvString('   ', 'Fallback')).toBe('Fallback');
  });

  it('keeps an empty fallback for an empty value', () => {
    expect(readEnvString('', '')).toBe('');
  });
});
