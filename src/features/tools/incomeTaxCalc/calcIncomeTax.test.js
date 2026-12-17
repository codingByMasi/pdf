// Checks the income tax sums against cases worked out by hand for tax year 2026-27.
import { describe, expect, it } from 'vitest';
import { calcIncomeTax, oldDeductions, slabTax } from './calcIncomeTax.js';
import { NEW_SLABS } from './taxRules.js';

const salaried = (income, more = {}) => calcIncomeTax({ income, salaried: true, ...more });
const other = (income, more = {}) => calcIncomeTax({ income, salaried: false, ...more });

describe('salaried, no other deductions (hand-worked)', () => {
  // [gross income, new regime total, old regime total]
  const cases = [
    [0, 0, 0],
    [700000, 0, 44200], // new: 6,25,000 taxable, Rs 11,250 fully rebated. old: 6,50,000 -> 12,500 + 30,000 = 42,500 + 4% cess
    [1200000, 0, 163800], // new: 11,25,000 -> 52,500, rebated. old: 11,50,000 -> 1,12,500 + 45,000 = 1,57,500 + cess
    [1210000, 0, 166920], // new: 11,35,000, still under 12 lakh. old: 11,60,000 -> 1,60,500 + cess
    [1500000, 97500, 257400], // new: 14,25,000 -> 60,000 + 33,750 = 93,750 + cess. old: 14,50,000 -> 2,47,500 + cess
    [2500000, 319800, 569400], // new: 24,25,000 -> 3,00,000 + 7,500. old: 24,50,000 -> 1,12,500 + 4,35,000
    [6000000, 1552980, 1827540], // 10% surcharge, no relief needed. new: 13,57,500 + 1,35,750 + cess. old: 15,97,500 + 1,59,750 + cess
  ];
  it.each(cases)('income %i', (income, newTotal, oldTotal) => {
    const r = salaried(income);
    expect(r.ok).toBe(true);
    expect(r.newR.total).toBe(newTotal);
    expect(r.oldR.total).toBe(oldTotal);
  });

  it('worked examples on the page: 10, 15 and 25 lakh', () => {
    const ten = salaried(1000000); // new: 9,25,000 -> 32,500, rebated. old: 9,50,000 -> 12,500 + 90,000 = 1,02,500 + cess
    expect([ten.newR.total, ten.oldR.total, ten.better, ten.saving]).toEqual([0, 106600, 'new', 106600]);
    const fifteen = salaried(1500000);
    expect([fifteen.better, fifteen.saving]).toEqual(['new', 159900]);
    const twentyFive = salaried(2500000);
    expect([twentyFive.better, twentyFive.saving]).toEqual(['new', 249600]);
  });

  it('works out monthly pay after tax from the regime that costs less', () => {
    expect(salaried(1500000).monthly).toBeCloseTo((1500000 - 97500) / 12, 6);
    expect(other(1500000).monthly).toBe(null);
  });
});

describe('not salaried (no standard deduction)', () => {
  it('cases at the same incomes', () => {
    expect(other(700000).newR.total).toBe(0);
    expect(other(700000).oldR.total).toBe(54600); // 7,00,000 -> 12,500 + 40,000 = 52,500 + cess 2,100
    expect(other(1200000).newR.total).toBe(0); // exactly 12 lakh: 60,000 fully rebated
    expect(other(1210000).newR.total).toBe(10400); // marginal relief: 61,500 cut to 10,000 + cess 400
    expect(other(1500000).newR.total).toBe(109200); // 60,000 + 45,000 = 1,05,000 + cess
    expect(other(2500000).newR.total).toBe(343200); // 3,00,000 + 30,000 + cess
  });

  it('marginal relief ends near Rs 12,70,588', () => {
    expect(other(1270000).newR.rebate).toBeGreaterThan(0);
    expect(other(1271000).newR.rebate).toBe(0);
  });
});

describe('rebates, ages and surcharge relief', () => {
  it('old regime rebate up to Rs 5 lakh, none above', () => {
    expect(other(500000).oldR.total).toBe(0);
    expect(other(510000).oldR.total).toBe(15080); // 14,500 + cess, no marginal relief in the old regime
  });

  it('senior slabs in the old regime', () => {
    expect(other(500000, { age: 'age60to80' }).oldR.slab).toBe(10000);
    expect(other(800000, { age: 'age60to80' }).oldR.total).toBe(72800); // 70,000 + cess
    expect(other(800000, { age: 'age80up' }).oldR.total).toBe(62400); // 60,000 + cess
    expect(other(800000, { age: 'age80up' }).newR.total).toBe(0); // age does not change the new regime
  });

  it('surcharge marginal relief just above Rs 50 lakh (new regime)', () => {
    const r = other(5010000).newR; // slab 10,83,000 + 10% would be 11,91,300; cap is 10,80,000 + 10,000
    expect(r.slab).toBe(1083000);
    expect(r.surcharge).toBeCloseTo(7000, 6);
    expect(r.total).toBe(1133600);
  });

  it('surcharge relief just above Rs 1 crore uses the 10% total at Rs 1 crore', () => {
    const r = other(10010000).oldR; // slab at 1 crore 28,12,500 x 1.10 = 30,93,750; cap 31,03,750
    expect(r.slab + r.surcharge).toBeCloseTo(3103750, 6);
  });

  it('top surcharge rates differ: 25% new, 37% old', () => {
    expect(other(6e7).newR.surchargeRate).toBe(0.25);
    expect(other(6e7).oldR.surchargeRate).toBe(0.37);
  });
});

describe('old regime deductions', () => {
  it('caps 80C, NPS and home loan interest and lists what was cut', () => {
    const d = oldDeductions({ sec80c: 200000, nps: 60000, homeLoan: 250000, sec80d: 25000, hra: 120000, other: 2500 });
    expect(d.total).toBe(150000 + 50000 + 200000 + 25000 + 120000 + 2500);
    expect(d.cut).toEqual(['sec80c', 'homeLoan', 'nps']);
  });

  it('can make the old regime cheaper', () => {
    const r = salaried(1500000, { deductions: { sec80c: 150000, sec80d: 25000, homeLoan: 200000, hra: 200000, nps: 50000 } });
    // old taxable 15,00,000 - 50,000 - 6,25,000 = 8,25,000 -> 12,500 + 65,000 = 77,500 + cess = 80,600
    expect(r.oldR.total).toBe(80600);
    expect(r.better).toBe('old');
    expect(r.saving).toBe(97500 - 80600);
  });

  it('never goes below zero', () => {
    expect(other(100000, { deductions: { other: 500000 } }).oldR.taxable).toBe(0);
  });
});

describe('inputs', () => {
  it('standard deduction is never more than the income', () => {
    expect(salaried(40000).newR.standard).toBe(40000);
  });
  it('rejects bad numbers', () => {
    expect(calcIncomeTax({ income: -1 }).ok).toBe(false);
    expect(calcIncomeTax({ income: NaN }).ok).toBe(false);
    expect(calcIncomeTax({ income: 2e10 }).errorKey).toBe('itax.range');
    expect(calcIncomeTax({ income: 100, deductions: { other: -5 } }).errorKey).toBe('itax.badDeduction');
  });
  it('slab rows add up', () => {
    const { tax, rows } = slabTax(1700000, NEW_SLABS);
    expect(tax).toBe(140000);
    expect(rows.reduce((a, r) => a + r.tax, 0)).toBe(tax);
    expect(rows).toHaveLength(5);
  });
});
