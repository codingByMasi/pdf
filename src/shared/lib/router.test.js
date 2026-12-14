// Tests for the address helpers of the tiny router (language prefix and #parts).
import { describe, it, expect } from 'vitest';
import { localize, splitPath } from './router.js';

describe('router addresses', () => {
  it('puts /hi in front, keeping a #part at the end', () => {
    expect(localize('hi', '/')).toBe('/hi');
    expect(localize('hi', '/merge-pdf')).toBe('/hi/merge-pdf');
    expect(localize('hi', '/#tools')).toBe('/hi#tools');
    expect(localize('en', '/#tools')).toBe('/#tools');
  });
  it('reads the language and page from an address', () => {
    expect(splitPath('/hi')).toEqual({ lang: 'hi', path: '/' });
    expect(splitPath('/hi/merge-pdf/')).toEqual({ lang: 'hi', path: '/merge-pdf' });
    expect(splitPath('/')).toEqual({ lang: 'en', path: '/' });
  });
});
