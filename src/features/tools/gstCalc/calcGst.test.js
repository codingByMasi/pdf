// Tests for the GST calculator.
import { describe, expect, it } from 'vitest';
import { GST_RATES, calcGst } from './calcGst.js';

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
  it('offers the rates in use since 22 September 2025 and works for the 40% rate', () => {
    expect(GST_RATES).toEqual(['5', '18', '40']);
    expect(calcGst(1000, 40, 'add')).toMatchObject({ ok: true, gst: 400, total: 1400 });
    expect(calcGst(1030, 3, 'remove').base).toBeCloseTo(1000);
  });
});
