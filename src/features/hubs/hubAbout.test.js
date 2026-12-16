// Checks that every tool group page has its longer text in both languages, including the third and fourth blocks.
import { describe, it, expect } from 'vitest';
import { hubs } from './hubList.js';
import { en } from '../../shared/i18n/en.js';
import { hi } from '../../shared/i18n/hi.js';

describe('hub about text', () => {
  it('has two headings and two long paragraphs for every group in both languages', () => {
    for (const { category } of hubs) {
      for (const [name, text] of [['en', en], ['hi', hi]]) {
        for (const n of [1, 2]) {
          expect(text[`hub.${category}.about${n}h`], `${name} ${category} h${n}`).toBeTruthy();
          expect(text[`hub.${category}.about${n}p`].length, `${name} ${category} p${n}`).toBeGreaterThan(120);
        }
      }
    }
  });
});

describe('third hub text block', () => {
  it('is in both languages for the same groups, and long', () => {
    const withThird = hubs.filter(({ category }) => en[`hub.${category}.about3h`]).map((x) => x.category);
    expect(withThird.length).toBeGreaterThanOrEqual(8);
    for (const category of withThird) {
      for (const [name, text] of [['en', en], ['hi', hi]]) {
        expect(text[`hub.${category}.about3h`], `${name} ${category}`).toBeTruthy();
        expect(text[`hub.${category}.about3p`].length, `${name} ${category}`).toBeGreaterThan(300);
      }
    }
  });
});

describe('fourth hub text block', () => {
  it('is in both languages for the six thinnest groups, long, and only where a third block exists', () => {
    const withFourth = hubs.filter(({ category }) => en[`hub.${category}.about4h`]).map((x) => x.category);
    expect(withFourth.sort()).toEqual(['compress', 'media', 'protect', 'scan', 'sign', 'toImage']);
    for (const category of withFourth) {
      expect(en[`hub.${category}.about3h`], category).toBeTruthy();
      for (const [name, text] of [['en', en], ['hi', hi]]) {
        expect(text[`hub.${category}.about4h`], `${name} ${category}`).toBeTruthy();
        expect(text[`hub.${category}.about4p`].length, `${name} ${category}`).toBeGreaterThan(300);
      }
    }
  });
});
