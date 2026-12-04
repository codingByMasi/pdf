// Tests for the FD and RD calculator.
import { describe, expect, it } from 'vitest';
import { calcFd } from './calcFd.js';

describe('calcFd', () => {
  it('works out an FD with quarterly interest', () => {
    const r = calcFd('fd', 100000, 7, 5);
    expect(r.maturity).toBeCloseTo(100000 * 1.0175 ** 20, 2);
    expect(r.invested).toBe(100000);
  });
  it('works out an RD', () => {
    const r = calcFd('rd', 5000, 7, 2);
    expect(r.invested).toBe(120000);
    expect(r.maturity).toBeGreaterThan(120000);
    expect(r.maturity).toBeLessThan(135000);
  });
  it('with no interest gives back what was put in', () => expect(calcFd('rd', 1000, 0, 1).maturity).toBeCloseTo(12000));
  it('rejects nonsense', () => {
    expect(calcFd('fd', -1, 7, 5).ok).toBe(false);
    expect(calcFd('fd', 1000, 7, 99).errorKey).toBe('fd.range');
  });
});
