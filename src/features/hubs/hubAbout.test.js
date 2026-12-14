// Checks that every tool group page has its longer text in both languages.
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
