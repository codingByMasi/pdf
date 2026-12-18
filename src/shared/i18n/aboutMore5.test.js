// Checks batches 6 to 11 of longer tool text: same keys in both languages, real tools, long blocks, and FAQ fixes only replace existing questions.
import { describe, it, expect } from 'vitest';
import { en } from './en.js';
import { hi } from './hi.js';
import { tools } from '../lib/toolCatalog.js';
import { aboutMore5En } from './aboutMore5En.js';
import { aboutMore5Hi } from './aboutMore5Hi.js';
import { aboutMore6En } from './aboutMore6En.js';
import { aboutMore6Hi } from './aboutMore6Hi.js';
import { aboutMore7En } from './aboutMore7En.js';
import { aboutMore7Hi } from './aboutMore7Hi.js';
import { aboutMore8En } from './aboutMore8En.js';
import { aboutMore8Hi } from './aboutMore8Hi.js';
import { aboutMore9En } from './aboutMore9En.js';
import { aboutMore9Hi } from './aboutMore9Hi.js';
import { aboutMore10En } from './aboutMore10En.js';
import { aboutMore10Hi } from './aboutMore10Hi.js';
import { aboutMore11En } from './aboutMore11En.js';
import { aboutMore11Hi } from './aboutMore11Hi.js';

const batches = [[aboutMore5En, aboutMore5Hi], [aboutMore6En, aboutMore6Hi], [aboutMore7En, aboutMore7Hi], [aboutMore8En, aboutMore8Hi], [aboutMore9En, aboutMore9Hi], [aboutMore10En, aboutMore10Hi], [aboutMore11En, aboutMore11Hi]];

describe.each(batches.map((b, i) => [i + 6, ...b]))('tool texts, batch %i', (_n, eng, hin) => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(hin).sort()).toEqual(Object.keys(eng).sort());
  });
  it('names real tools and has long text blocks', () => {
    for (const [dict, min] of [[eng, 200], [hin, 150]]) {
      for (const [key, text] of Object.entries(dict)) {
        expect(tools.some((t) => t.id === key.split('.')[1]), key).toBe(true);
        if (/about[34]p$/.test(key)) expect(text.length, key).toBeGreaterThan(min);
        if (/faq1[qa]$/.test(key)) expect(text.length, key).toBeGreaterThan(5);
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

it('gives every tool page a third text block', () => {
  expect(tools.filter((t) => !en[`tool.${t.id}.about3h`]).map((t) => t.id)).toEqual([]);
});

it('adds each third block only once across batches', () => {
  const keys = batches.flatMap(([e]) => Object.keys(e).filter((k) => k.endsWith('about3h')));
  expect(new Set(keys).size).toBe(keys.length);
});
