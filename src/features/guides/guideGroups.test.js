// Tests for the guide headings: every guide shows once, and every heading has words in both languages.
import { describe, it, expect } from 'vitest';
import { en } from '../../shared/i18n/en.js';
import { hi } from '../../shared/i18n/hi.js';
import { guides } from './guideList.js';
import { groupGuides } from './guideGroups.js';

describe('groupGuides', () => {
  const groups = groupGuides();
  it('keeps every guide exactly once', () => {
    expect(groups.flatMap((g) => g.guides.map((x) => x.slug)).sort()).toEqual(guides.map((g) => g.slug).sort());
  });
  it('puts size guides under Compress and has words for each heading', () => {
    expect(groups[0].key).toBe('category.compress');
    expect(groups[0].guides.map((g) => g.slug)).toContain('compress-pdf-to-200kb');
    for (const g of groups) {
      expect(en[g.key], g.key).toBeTruthy();
      expect(hi[g.key], g.key).toBeTruthy();
    }
  });
});
