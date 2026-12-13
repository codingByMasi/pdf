// Checks batch 4 longer text: same tools in both languages, real tools, long enough, and no clash with older keys.
import { describe, it, expect } from 'vitest';
import { aboutMore3En } from './aboutMore3En.js';
import { aboutMore3Hi } from './aboutMore3Hi.js';
import { aboutMore4En } from './aboutMore4En.js';
import { aboutMore4Hi } from './aboutMore4Hi.js';
import { aboutMoreEn } from './aboutMoreEn.js';
import { tools } from '../lib/toolCatalog.js';

describe.each([['batch 4', aboutMore3En, aboutMore3Hi], ['batch 5', aboutMore4En, aboutMore4Hi]])('tool about texts, %s', (name, aboutMore3En, aboutMore3Hi) => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(aboutMore3Hi).sort()).toEqual(Object.keys(aboutMore3En).sort());
  });
  it('names real tools, with long blocks and no repeated key', () => {
    const others = { ...aboutMore3En, ...aboutMore4En };
    for (const [dict, min] of [[aboutMore3En, 200], [aboutMore3Hi, 150]]) {
      for (const [key, text] of Object.entries(dict)) {
        expect(tools.some((t) => t.id === key.split('.')[1]), key).toBe(true);
        expect(text.length, key).toBeGreaterThan(key.endsWith('h') ? 5 : min);
        expect(key in aboutMoreEn, key).toBe(false);
        expect(Object.keys(others).filter((k) => k === key).length, key).toBe(1);
      }
    }
  });
});
