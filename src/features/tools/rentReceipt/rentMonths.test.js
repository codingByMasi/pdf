// Tests the rent receipt months, dates, rent changes and the checks on typed boxes.
import { describe, expect, it } from 'vitest';
import { cleanPan, needsStamp, overPanLimit, panLooksRight, planReceipts, rentMonths, yearStart } from './rentMonths.js';

const base = { startY: 2026, startM: 4, count: 12, day: 5, rent: '15,000', newRent: '', changeAt: null, pan: '' };

describe('rentMonths', () => {
  it('runs April to March across the new year', () => {
    const list = rentMonths({ startY: 2026, startM: 4, count: 12, day: 1 });
    expect(list[0]).toMatchObject({ no: 1, y: 2026, m: 4, d: 1 });
    expect(list[11]).toMatchObject({ no: 12, y: 2027, m: 3 });
  });
  it('cuts the day back in short months', () => {
    const list = rentMonths({ startY: 2027, startM: 1, count: 3, day: 31 });
    expect(list.map((r) => r.d)).toEqual([31, 28, 31]);
  });
  it('keeps the count between 1 and 12', () => {
    expect(rentMonths({ startY: 2026, startM: 4, count: 40, day: 1 })).toHaveLength(12);
    expect(rentMonths({ startY: 2026, startM: 4, count: 0, day: 1 })).toHaveLength(1);
  });
});

describe('planReceipts', () => {
  it('reads Indian commas and adds the year', () => {
    const plan = planReceipts(base);
    expect(plan.problem).toBeNull();
    expect(plan.total).toBe(180000);
  });
  it('uses the new rent from the month it changed', () => {
    const plan = planReceipts({ ...base, newRent: '16500', changeAt: 7 });
    expect(plan.months[6].rent).toBe(15000);
    expect(plan.months[7].rent).toBe(16500);
    expect(plan.total).toBe(15000 * 7 + 16500 * 5);
  });
  it('names the box that is wrong', () => {
    expect(planReceipts({ ...base, rent: 'fifteen' }).problem).toBe('rentBad');
    expect(planReceipts({ ...base, rent: '' }).problem).toBe('rentZero');
    expect(planReceipts({ ...base, newRent: 'abc', changeAt: 3 }).problem).toBe('newRentBad');
    expect(planReceipts({ ...base, pan: 'ABCDE123' }).problem).toBe('panBad');
    expect(planReceipts({ ...base, pan: 'abcde 1234 f' }).problem).toBeNull();
  });
});

describe('small checks', () => {
  it('cleans and checks a PAN', () => {
    expect(cleanPan(' abcde1234f ')).toBe('ABCDE1234F');
    expect(panLooksRight('ABCDE1234F')).toBe(true);
    expect(panLooksRight('ABCD1234F')).toBe(false);
  });
  it('asks for a stamp only for cash above 5,000', () => {
    expect(needsStamp('cash', 5001)).toBe(true);
    expect(needsStamp('cash', 5000)).toBe(false);
    expect(needsStamp('upi', 20000)).toBe(false);
  });
  it('spots rent above 1 lakh a year', () => {
    expect(overPanLimit([{ rent: 9000 }])).toBe(true);
    expect(overPanLimit([{ rent: 8000 }, { rent: 8000 }])).toBe(false);
  });
  it('finds the financial year start', () => {
    expect(yearStart({ y: 2026, m: 12 })).toEqual({ y: 2026, m: 4 });
    expect(yearStart({ y: 2027, m: 2 })).toEqual({ y: 2026, m: 4 });
  });
});
