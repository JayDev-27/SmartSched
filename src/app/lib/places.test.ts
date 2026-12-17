import { describe, expect, it } from 'vitest';
import { BUILT_IN_PLACES, allPlaces, pairKey, placeLabel, placePairs } from './places';

describe('placeLabel', () => {
  it('capitalises the first letter', () => {
    expect(placeLabel('campus')).toBe('Campus');
  });
});

describe('pairKey', () => {
  it('gives the same key whichever order the two places come in', () => {
    expect(pairKey('work', 'campus')).toBe('campus|work');
    expect(pairKey('campus', 'work')).toBe('campus|work');
  });
});

describe('allPlaces', () => {
  it('is just the four built-in places for null or undefined', () => {
    expect(allPlaces(null)).toEqual(BUILT_IN_PLACES);
    expect(allPlaces(undefined)).toEqual(['home', 'campus', 'work', 'gym']);
  });

  it("puts the built-in places before the user's own", () => {
    expect(allPlaces({ places: ['library'], minutes: {} })).toEqual(['home', 'campus', 'work', 'gym', 'library']);
  });
});

describe('placePairs', () => {
  it('returns every pair once, in order', () => {
    expect(placePairs(['a', 'b', 'c'])).toEqual([
      ['a', 'b'],
      ['a', 'c'],
      ['b', 'c'],
    ]);
  });

  it('is empty when there are fewer than two places', () => {
    expect(placePairs(['a'])).toEqual([]);
    expect(placePairs([])).toEqual([]);
  });
});
