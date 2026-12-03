// Checks every tool "about" text has all three headings and paragraphs, in both languages.
import { describe, it, expect } from 'vitest';
import { aboutEn } from './aboutEn.js';
import { aboutHi } from './aboutHi.js';
import { tools } from '../lib/toolCatalog.js';

describe('tool about texts', () => {
  const ids = [...new Set(Object.keys(aboutEn).map((k) => k.match(/^tool\.(\w+)\.about/)?.[1]).filter(Boolean))];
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
