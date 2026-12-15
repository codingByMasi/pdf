// Checks that every official source belongs to a real guide and points to a secure address.
import { describe, expect, it } from 'vitest';
import { guideSources } from './guideSources.js';
import { guides } from './guideList.js';

describe('guide sources', () => {
  it('only names guides that exist', () => {
    const slugs = new Set(guides.map((g) => g.slug));
    for (const slug of Object.keys(guideSources)) expect(slugs.has(slug)).toBe(true);
  });
  it('uses https addresses with a name', () => {
    for (const list of Object.values(guideSources)) for (const s of list) {
      expect(s.url.startsWith('https://')).toBe(true);
      expect(s.name.length).toBeGreaterThan(3);
    }
  });
});
