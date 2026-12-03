// Tests for the SIP calculator.
import { describe, expect, it } from 'vitest';
import { calcSip } from './calcSip.js';

describe('calcSip', () => {
  it('matches a known value', () => {
    const r = calcSip(5000, 12, 10);
    expect(r.invested).toBe(600000);
    expect(r.total).toBeCloseTo(1161695, -2);
  });
  it('with no return gives back what was put in', () => expect(calcSip(1000, 0, 2).total).toBe(24000));
  it('rejects nonsense', () => {
    expect(calcSip(0, 12, 10).ok).toBe(false);
    expect(calcSip(1000, 80, 10).errorKey).toBe('sip.range');
  });
});
