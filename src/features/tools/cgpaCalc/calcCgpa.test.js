// Tests for the CGPA to percentage calculator.
import { describe, expect, it } from 'vitest';
import { calcCgpa } from './calcCgpa.js';

describe('calcCgpa', () => {
  it('uses the CBSE x 9.5 rule', () => expect(calcCgpa(8.4, 'cbse', 'toPercent').result).toBe(79.8));
  it('uses the plain x 10 rule', () => expect(calcCgpa(7.5, 'ten', 'toPercent').result).toBe(75));
  it('uses the Mumbai University rule', () => expect(calcCgpa(8, 'mu', 'toPercent').result).toBe(67.8));
  it('goes back from percentage', () => expect(calcCgpa(76, 'cbse', 'toCgpa').result).toBe(8));
  it('rejects values out of range', () => {
    expect(calcCgpa(11, 'cbse', 'toPercent').ok).toBe(false);
    expect(calcCgpa(0, 'cbse', 'toPercent').ok).toBe(false);
    expect(calcCgpa(120, 'cbse', 'toCgpa').ok).toBe(false);
    expect(calcCgpa(5, 'mu', 'toCgpa').errorKey).toBe('cgpa.outOfRange');
  });
});
