// Tests for the GST calculator.
import { describe, expect, it } from 'vitest';
import { calcGst } from './calcGst.js';

describe('calcGst', () => {
  it('adds GST', () => {
    const r = calcGst(1000, 18, 'add');
    expect(r.gst).toBeCloseTo(180);
    expect(r.total).toBeCloseTo(1180);
    expect(r.half).toBeCloseTo(90);
  });
  it('removes GST', () => {
    const r = calcGst(1180, 18, 'remove');
    expect(r.base).toBeCloseTo(1000);
    expect(r.gst).toBeCloseTo(180);
    expect(r.total).toBeCloseTo(1180);
  });
  it('rejects nonsense', () => {
    expect(calcGst(0, 18, 'add').ok).toBe(false);
    expect(calcGst(100, 500, 'add').errorKey).toBe('gst.range');
  });
});
