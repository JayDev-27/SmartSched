import { afterEach, describe, expect, it, vi } from 'vitest';
import { readLeftBlocks, saveLeftBlocks } from './leftBlocks';

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubLocalStorage() {
  const storage = new Map<string, string>();

  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => {
      storage.set(key, value);
    },
  });

  return storage;
}

describe('leftBlocks', () => {
  it('saves a set of IDs and reads them back', () => {
    stubLocalStorage();

    const ids = new Set(['block-1', 'block-2', 'block-3']);

    saveLeftBlocks(ids);

    expect(readLeftBlocks()).toEqual(ids);
  });

  it('returns an empty set when nothing is saved', () => {
    stubLocalStorage();

    expect(readLeftBlocks()).toEqual(new Set());
  });

  it('returns an empty set when stored data is invalid JSON', () => {
    const storage = stubLocalStorage();

    storage.set('smartsched.leftMissedBlocks', 'invalid-json');

    expect(readLeftBlocks()).toEqual(new Set());
  });

  it('does not throw when localStorage getItem throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('Storage unavailable');
      },
      setItem: () => {},
    });

    expect(() => readLeftBlocks()).not.toThrow();
    expect(readLeftBlocks()).toEqual(new Set());
  });

  it('does not throw when localStorage setItem throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => null,
      setItem: () => {
        throw new Error('Storage unavailable');
      },
    });

    expect(() => saveLeftBlocks(new Set(['block-1']))).not.toThrow();
  });
});
