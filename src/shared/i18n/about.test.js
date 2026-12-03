// Checks every tool "about" text has all three headings and paragraphs, in both languages.
import { describe, it, expect } from 'vitest';
import { aboutEn as aboutEn1 } from './aboutEn.js';
import { aboutHi as aboutHi1 } from './aboutHi.js';
import { aboutEn2 } from './aboutEn2.js';
import { aboutHi2 } from './aboutHi2.js';
import { aboutEn3 } from './aboutEn3.js';
import { aboutHi3 } from './aboutHi3.js';
import { tools } from '../lib/toolCatalog.js';

describe('tool about texts', () => {
  const aboutEn = { ...aboutEn1, ...aboutEn2 };
  const aboutHi = { ...aboutHi1, ...aboutHi2 };
  const ids = [...new Set(Object.keys(aboutEn).map((k) => k.match(/^tool\.(\w+)\.about/)?.[1]).filter(Boolean))];
  it('has the same keys in both languages', () => {
    expect(Object.keys(aboutHi).sort()).toEqual(Object.keys(aboutEn).sort());
  });
  it('only name real tools', () => {
    for (const id of ids) expect(tools.some((t) => t.id === id), id).toBe(true);
  });
  it('are complete and long enough in both languages', () => {
    for (const dict of [aboutEn, aboutHi]) {
      for (const id of ids) {
        for (const n of [1, 2, 3]) {
          expect(dict[`tool.${id}.about${n}h`], `${id} h${n}`).toBeTruthy();
          expect(dict[`tool.${id}.about${n}p`].length, `${id} p${n}`).toBeGreaterThan(150);
        }
      }
    }
  });
});

describe('tool about texts, batch 3', () => {
  const ids = Object.keys(aboutEn3).filter((k) => k.endsWith('.about1p')).map((k) => k.split('.')[1]);
  it('cover the remaining tools, in both languages, with two long paragraphs each', () => {
    expect(ids.length).toBe(93);
    for (const id of ids) {
      expect(tools.some((t) => t.id === id), id).toBe(true);
      for (const [dict, min] of [[aboutEn3, 90], [aboutHi3, 70]]) {
        for (const n of [1, 2]) {
          expect(dict[`tool.${id}.about${n}h`], `${id} h${n}`).toBeTruthy();
          expect(dict[`tool.${id}.about${n}p`].length, `${id} p${n}`).toBeGreaterThan(min);
        }
      }
    }
  });
  it('does not repeat a tool that already has text', () => {
    const earlier = new Set([...Object.keys(aboutEn1), ...Object.keys(aboutEn2)]);
    for (const k of Object.keys(aboutEn3)) expect(earlier.has(k), k).toBe(false);
  });
});
