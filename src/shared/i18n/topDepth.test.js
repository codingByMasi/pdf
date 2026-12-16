// Checks the deeper text on the most searched tool pages: same keys in both languages, real tools, long blocks, nothing overwritten.
import { describe, it, expect } from 'vitest';
import { en } from './en.js';
import { hi } from './hi.js';
import { tools } from '../lib/toolCatalog.js';
import { topDepthAEn } from './topDepthAEn.js';
import { topDepthAHi } from './topDepthAHi.js';
import { topDepthBEn } from './topDepthBEn.js';
import { topDepthBHi } from './topDepthBHi.js';
import { topDepthCEn } from './topDepthCEn.js';
import { topDepthCHi } from './topDepthCHi.js';

const parts = [['A', topDepthAEn, topDepthAHi], ['B', topDepthBEn, topDepthBHi], ['C', topDepthCEn, topDepthCHi]];

describe.each(parts)('top page depth, part %s', (_n, eng, hin) => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(hin).sort()).toEqual(Object.keys(eng).sort());
  });
  it('names real tools and has long text blocks', () => {
    for (const [dict, min] of [[eng, 200], [hin, 150]]) {
      for (const [key, text] of Object.entries(dict)) {
        expect(tools.some((t) => t.id === key.split('.')[1]), key).toBe(true);
        expect(key, key).toMatch(/\.(about[67][hp]|faq[34][qa])$/);
        if (/about[67]p$/.test(key)) expect(text.length, key).toBeGreaterThan(min);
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

it('covers 25 tools, each with two new sections and two new questions', () => {
  const ids = new Set(parts.flatMap(([, e]) => Object.keys(e).map((k) => k.split('.')[1])));
  expect(ids.size).toBe(25);
  for (const id of ids) {
    for (const n of [6, 7]) expect(en[`tool.${id}.about${n}h`], id).toBeTruthy();
  }
});

it('adds each block only once across parts', () => {
  const keys = parts.flatMap(([, e]) => Object.keys(e));
  expect(new Set(keys).size).toBe(keys.length);
});
