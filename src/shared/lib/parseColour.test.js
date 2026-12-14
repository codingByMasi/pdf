// Tests the colour reader: hex, rgb(), rgba(), names, and text that is not a colour.
import { describe, it, expect } from 'vitest';
import { colourToCss, colourToHex, parseColour } from './parseColour.js';

describe('parseColour', () => {
  it('reads every hex length, with or without #, any case', () => {
    expect(parseColour('#FFE4B5')).toEqual({ r: 255, g: 228, b: 181, a: 1 });
    expect(parseColour('ffe4b5')).toEqual({ r: 255, g: 228, b: 181, a: 1 });
    expect(parseColour('#f00')).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColour('#F008')).toEqual({ r: 255, g: 0, b: 0, a: 0.533 });
    expect(parseColour('  #00000080 ')).toEqual({ r: 0, g: 0, b: 0, a: 0.502 });
  });
  it('reads rgb() and rgba() with spaces, percents and a slash', () => {
    expect(parseColour('rgb(255, 200, 0)')).toEqual({ r: 255, g: 200, b: 0, a: 1 });
    expect(parseColour('RGBA( 255 , 200 , 0 , 0.5 )')).toEqual({ r: 255, g: 200, b: 0, a: 0.5 });
    expect(parseColour('rgba(255,200,0,50%)')).toEqual({ r: 255, g: 200, b: 0, a: 0.5 });
    expect(parseColour('rgba(255,200,0,.25)')).toEqual({ r: 255, g: 200, b: 0, a: 0.25 });
    expect(parseColour('rgb(255 200 0 / 0.4)')).toEqual({ r: 255, g: 200, b: 0, a: 0.4 });
    expect(parseColour('rgb(100%, 0%, 50%)')).toEqual({ r: 255, g: 0, b: 128, a: 1 });
  });
  it('reads common names', () => {
    expect(parseColour('White')).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseColour('light blue')).toEqual({ r: 173, g: 216, b: 230, a: 1 });
    expect(parseColour('transparent').a).toBe(0);
  });
  it('says no to text that is not a colour', () => {
    for (const bad of ['', '   ', '#12', '#12345', '#ggg', 'rgb(256, 0, 0)', 'rgb(1, 2)', 'rgba(1, 2, 3, 2)', 'rgba(1, 2, 3, 150%)', 'rgb(-1, 0, 0)', 'blurple', null, 42]) {
      expect(parseColour(bad), String(bad)).toBe(null);
    }
  });
  it('writes colours back as hex or rgba', () => {
    expect(colourToHex({ r: 255, g: 228, b: 181 })).toBe('#ffe4b5');
    expect(colourToCss({ r: 255, g: 228, b: 181, a: 1 })).toBe('#ffe4b5');
    expect(colourToCss({ r: 255, g: 200, b: 0, a: 0.5 })).toBe('rgba(255, 200, 0, 0.5)');
  });
});
