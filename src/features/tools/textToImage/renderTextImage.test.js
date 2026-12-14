// Tests the line breaking used by Text to Image (no canvas needed).
import { describe, it, expect } from 'vitest';
import { THEMES, inkFor, wrapLines } from './renderTextImage.js';

const measure = (s) => s.length * 10;

describe('wrapLines', () => {
  it('breaks at spaces', () => {
    expect(wrapLines(measure, 'aaa bbb ccc', 70)).toEqual(['aaa bbb', 'ccc']);
  });
  it('keeps empty lines and line breaks', () => {
    expect(wrapLines(measure, 'a\n\nb', 100)).toEqual(['a', '', 'b']);
  });
  it('cuts a word that is longer than the line', () => {
    expect(wrapLines(measure, 'abcdefghij', 40)).toEqual(['abcd', 'efgh', 'ij']);
  });
});

describe('inkFor', () => {
  it('picks dark text on light colours and light text on dark ones', () => {
    expect(inkFor({ r: 255, g: 228, b: 181, a: 1 })).toBe(THEMES.white.ink);
    expect(inkFor({ r: 20, g: 30, b: 60, a: 1 })).toBe(THEMES.dark.ink);
    expect(inkFor({ r: 0, g: 0, b: 0, a: 0.1 })).toBe(THEMES.white.ink);
  });
});
