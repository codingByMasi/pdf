// Tests reading a typed colour: hex with or without #, short hex, and rgb().
import { describe, expect, it } from 'vitest';
import { colourToHex } from './colourText.js';

describe('colourToHex', () => {
  it('reads hex with or without #, short or long, in any case', () => {
    expect(colourToHex('#1D4ED8')).toBe('#1d4ed8');
    expect(colourToHex('FF0000')).toBe('#ff0000');
    expect(colourToHex(' #f00 ')).toBe('#ff0000');
    expect(colourToHex('0f0')).toBe('#00ff00');
  });
  it('reads rgb() and rgba() with commas or spaces', () => {
    expect(colourToHex('rgb(255, 0, 0)')).toBe('#ff0000');
    expect(colourToHex('RGB(29 78 216)')).toBe('#1d4ed8');
    expect(colourToHex('rgba(0, 128, 255, 0.5)')).toBe('#0080ff');
    expect(colourToHex('rgb(100%, 0%, 50%)')).toBe('#ff0080');
  });
  it('says no to anything else', () => {
    for (const bad of ['', 'red', '#ff00', '#gg0000', 'rgb(300, 0, 0)', 'rgb(1, 2)', null, undefined]) expect(colourToHex(bad)).toBeNull();
  });
});
