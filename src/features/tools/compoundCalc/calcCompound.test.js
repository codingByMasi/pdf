// Tests for the compound interest calculator.
import { describe, expect, it } from 'vitest';
import { calcCompound } from './calcCompound.js';

describe('calcCompound', () => {
  it('matches a known value', () => expect(calcCompound(100000, 10, 5, 1).amount).toBeCloseTo(161051, 0));
  it('grows faster when compounded monthly', () => {
    expect(calcCompound(100000, 10, 5, 12).amount).toBeGreaterThan(calcCompound(100000, 10, 5, 1).amount);
  });
  it('rejects nonsense', () => {
    expect(calcCompound(-5, 10, 5, 1).ok).toBe(false);
    expect(calcCompound(1000, 500, 5, 1).errorKey).toBe('compound.range');
  });
});
