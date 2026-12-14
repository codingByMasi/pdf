// Tests for the crop maths used by the exam photo tool.
import { describe, it, expect } from 'vitest';
import { coverCrop, stripHeight } from './drawExam.js';

describe('coverCrop', () => {
  it('cuts the sides of a wide picture for a tall photo, from the middle', () => {
    const c = coverCrop(2000, 1000, 200, 230, 0.25);
    expect(c.sh).toBe(1000);
    expect(c.sw).toBeCloseTo(869.57, 1);
    expect(c.sx).toBeCloseTo((2000 - c.sw) / 2, 5);
    expect(c.sy).toBe(0);
  });
  it('keeps more of the top of a tall picture for photos', () => {
    const c = coverCrop(1000, 3000, 200, 230, 0.25);
    expect(c.sw).toBe(1000);
    expect(c.sy).toBeCloseTo((3000 - 1150) * 0.25, 5);
  });
  it('gives the name strip at least 16 pixels', () => {
    expect(stripHeight(60)).toBe(16);
    expect(stripHeight(230)).toBe(39);
  });
});
