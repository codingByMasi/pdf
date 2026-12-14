// Tests colour conversion, matching colours and the gradient line.
import { describe, it, expect } from 'vitest';
import { gradientCss, hexToHsl, hslToHex, makePalettes } from './colours.js';

describe('colours', () => {
  it('goes between hex and HSL', () => {
    expect(hexToHsl('#ff0000')).toEqual({ h: 0, s: 100, l: 50 });
    expect(hslToHex({ h: 120, s: 100, l: 50 })).toBe('#00ff00');
    expect(hslToHex(hexToHsl('#ff8000'))).toBe('#ff8000');
    expect(hexToHsl('nope')).toBeNull();
  });
  it('finds the opposite colour and three-colour sets', () => {
    const p = makePalettes('#ff0000');
    expect(p.complementary[1]).toBe('#00ffff');
    expect(p.triadic).toEqual(['#ff0000', '#00ff00', '#0000ff']);
    expect(p.shades).toHaveLength(6);
  });
  it('keeps the base colour exactly in its own palettes (no rounding drift)', () => {
    for (const base of ['#1d4ed8', '#3a7bd5', '#123456']) {
      const p = makePalettes(base);
      expect(p.complementary[0]).toBe(base);
      expect(p.analogous[1]).toBe(base);
      expect(p.triadic[0]).toBe(base);
    }
  });
  it('accepts a colour typed without # or as rgb()', () => {
    expect(makePalettes('FF0000').complementary).toEqual(['#ff0000', '#00ffff']);
    expect(makePalettes('rgb(255,0,0)').triadic).toEqual(['#ff0000', '#00ff00', '#0000ff']);
    expect(makePalettes('#f00').complementary[0]).toBe('#ff0000');
  });
  it('writes the gradient', () => {
    expect(gradientCss(90.4, ['#fff', '#000'])).toBe('background: linear-gradient(90deg, #fff, #000);');
  });
});
