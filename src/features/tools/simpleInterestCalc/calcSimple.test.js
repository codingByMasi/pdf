// Tests for the simple interest calculator.
import { describe, expect, it } from 'vitest';
import { calcSimple } from './calcSimple.js';

describe('calcSimple', () => {
  it('matches a known value', () => {
    const r = calcSimple(100000, 8, 5);
    expect(r.interest).toBe(40000);
    expect(r.total).toBe(140000);
  });
  it('rejects nonsense', () => {
    expect(calcSimple(0, 8, 5).ok).toBe(false);
    expect(calcSimple(1000, 8, 500).errorKey).toBe('simple.range');
  });
});
