import { describe, expect, it } from 'vitest';
import { titleForRoute } from './pageTitle';

describe('titleForRoute', () => {
  it('distinguishes logged-in Today from the landing page', () => {
    expect(titleForRoute('/', true)).toBe('Today · SmartSched');
    expect(titleForRoute('/', false)).toBe('SmartSched');
  });

  it('returns the expected tab title for every named route and fallback', () => {
    expect(titleForRoute('/planner', true)).toBe('Planner · SmartSched');
    expect(titleForRoute('/schedule', true)).toBe('Tasks · SmartSched');
    expect(titleForRoute('/reflection', true)).toBe('Reflect · SmartSched');
    expect(titleForRoute('/profile', true)).toBe('Profile · SmartSched');
    expect(titleForRoute('/survey', true)).toBe('Survey · SmartSched');
    expect(titleForRoute('/consent', true)).toBe('Testing agreement · SmartSched');
    expect(titleForRoute('/how-to-try', false)).toBe('How to try it · SmartSched');
    expect(titleForRoute('/auth', false)).toBe('Log in · SmartSched');
    expect(titleForRoute('/reset-password', false)).toBe('Reset password · SmartSched');
    expect(titleForRoute('/unknown', true)).toBe('SmartSched');
  });
});
