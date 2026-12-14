// Checks that each language loads on request, and that English is the fallback once loaded.
import { describe, it, expect } from 'vitest';
import { fallbackLanguage, hasLanguage, languages, loadLanguage } from './languages.js';

describe('languages', () => {
  it('knows English and Hindi only', () => {
    expect(hasLanguage('en')).toBe(true);
    expect(hasLanguage('hi')).toBe(true);
    expect(hasLanguage('fr')).toBe(false);
  });
  it('loads a language when asked and keeps it', async () => {
    const hi = await loadLanguage('hi');
    expect(hi['nav.guides']).toBeTruthy();
    expect(languages.hi).toBe(hi);
  });
  it('gives English as the fallback once English has loaded', async () => {
    const en = await loadLanguage('en');
    expect(fallbackLanguage()).toBe(en);
  });
});
