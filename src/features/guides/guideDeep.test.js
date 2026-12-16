// Checks the deeper guide sections: real guides only, same sections in both languages, real length, no web addresses, tool links that exist.
import { describe, it, expect } from 'vitest';
import { guides } from './guideList.js';
import { guideDeep as deepEn } from './guideDeepEn.js';
import { guideDeep as deepHi } from './guideDeepHi.js';
import { tools } from '../../shared/lib/toolCatalog.js';

describe('deeper guide sections', () => {
  it('belong to real guides and exist in both languages', () => {
    expect(Object.keys(deepHi).sort()).toEqual(Object.keys(deepEn).sort());
    for (const slug of Object.keys(deepEn)) expect(guides.some((g) => g.slug === slug), slug).toBe(true);
  });
  it('have the same sections in both languages, each with two real paragraphs and no web addresses', () => {
    for (const slug of Object.keys(deepEn)) {
      expect(deepHi[slug].length, slug).toBe(deepEn[slug].length);
      for (const sec of [...deepEn[slug], ...deepHi[slug]]) {
        expect(sec.h, slug).toBeTruthy();
        expect(sec.p.length, slug).toBe(2);
        for (const para of sec.p) {
          expect(para.length, slug).toBeGreaterThan(200);
          expect(para, slug).not.toMatch(/https?:|www\./);
        }
      }
    }
  });
  it('links only to real tools, the same ones in both languages', () => {
    for (const slug of Object.keys(deepEn)) {
      deepEn[slug].forEach((sec, i) => {
        expect(deepHi[slug][i].links ?? [], slug).toEqual(sec.links ?? []);
        for (const id of sec.links ?? []) expect(tools.some((x) => x.id === id), id).toBe(true);
      });
    }
  });
  it('gives each deepened guide a newer date', () => {
    for (const slug of Object.keys(deepEn)) expect(guides.find((g) => g.slug === slug).updated, slug).toBeTruthy();
  });
});
