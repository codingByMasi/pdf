// Checks batch 11 of longer tool text: same keys in both languages, real tools, long blocks, nothing overwritten.
import { describe, it, expect } from 'vitest';
import { en } from './en.js';
import { hi } from './hi.js';
import { tools } from '../lib/toolCatalog.js';
import { aboutDeepAEn } from './aboutDeepAEn.js';
import { aboutDeepAHi } from './aboutDeepAHi.js';
import { aboutDeepBEn } from './aboutDeepBEn.js';
import { aboutDeepBHi } from './aboutDeepBHi.js';
import { aboutDeepCEn } from './aboutDeepCEn.js';
import { aboutDeepCHi } from './aboutDeepCHi.js';
import { aboutDeepDEn } from './aboutDeepDEn.js';
import { aboutDeepDHi } from './aboutDeepDHi.js';

const parts = [['A', aboutDeepAEn, aboutDeepAHi], ['B', aboutDeepBEn, aboutDeepBHi], ['C', aboutDeepCEn, aboutDeepCHi], ['D', aboutDeepDEn, aboutDeepDHi]];

describe.each(parts)('tool texts, batch 11 part %s', (_n, eng, hin) => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(hin).sort()).toEqual(Object.keys(eng).sort());
  });
  it('names real tools and has long text blocks', () => {
    for (const [dict, min] of [[eng, 200], [hin, 150]]) {
      for (const [key, text] of Object.entries(dict)) {
        expect(tools.some((t) => t.id === key.split('.')[1]), key).toBe(true);
        expect(key, key).toMatch(/\.about[45][hp]$/);
        if (key.endsWith('p')) expect(text.length, key).toBeGreaterThan(min);
      }
    }
  });
  it('is what the site shows', () => {
    for (const key of Object.keys(eng)) {
      expect(en[key], key).toBe(eng[key]);
      expect(hi[key], key).toBe(hin[key]);
    }
  });
});

it('adds each block only once across parts', () => {
  const keys = parts.flatMap(([, e]) => Object.keys(e));
  expect(new Set(keys).size).toBe(keys.length);
});
