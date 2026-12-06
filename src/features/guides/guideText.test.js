// Checks that both languages have the same guides, with the same number of steps and tips.
import { describe, it, expect } from 'vitest';
import { guides } from './guideList.js';
import { guideTexts, guideMores } from './guideText.js';
import { tools } from '../../shared/lib/toolCatalog.js';

const guideTextEn = guideTexts.en;
const guideTextHi = guideTexts.hi;
const guideMoreEn = guideMores.en;
const guideMoreHi = guideMores.hi;

describe('guides', () => {
  it('has words in both languages for every guide', () => {
    expect(Object.keys(guideTextEn).sort()).toEqual(guides.map((g) => g.slug).sort());
    expect(Object.keys(guideTextHi).sort()).toEqual(Object.keys(guideTextEn).sort());
  });
  it('keeps the same number of steps and tips in Hindi', () => {
    for (const slug of Object.keys(guideTextEn)) {
      expect(guideTextHi[slug].steps.length, slug).toBe(guideTextEn[slug].steps.length);
      expect(guideTextHi[slug].tips.length, slug).toBe(guideTextEn[slug].tips.length);
      expect(guideTextHi[slug].desc.length, slug).toBeGreaterThanOrEqual(40);
      expect(guideTextHi[slug].desc.length, slug).toBeLessThanOrEqual(160);
      expect(guideTextEn[slug].desc.length, slug).toBeGreaterThanOrEqual(40);
      expect(guideTextEn[slug].desc.length, slug).toBeLessThanOrEqual(160);
    }
  });
  it('points every guide to a real tool', () => {
    for (const g of guides) expect(tools.some((t) => t.id === g.tool), g.slug).toBe(true);
  });
  it('has the extra text for every guide, in both languages, with two long paragraphs', () => {
    for (const slug of Object.keys(guideTextEn)) {
      for (const more of [guideMoreEn, guideMoreHi]) {
        expect(more[slug]?.h, slug).toBeTruthy();
        expect(more[slug].p.length, slug).toBe(2);
        for (const para of more[slug].p) expect(para.length, slug).toBeGreaterThan(200);
      }
    }
  });
  it('keeps the long guides in step: same extra sections in both languages, each with real length', () => {
    for (const slug of Object.keys(guideMoreEn)) {
      const a = guideMoreEn[slug].extra ?? [];
      const b = guideMoreHi[slug].extra ?? [];
      expect(b.length, slug).toBe(a.length);
      for (const sec of [...a, ...b]) for (const para of sec.p) expect(para.length, slug).toBeGreaterThan(100);
    }
  });
});
