// Tests reading amounts typed with Indian or western commas, spaces and the rupee sign.
import { describe, expect, it } from 'vitest';
import { parseAmount, readAmount } from './parseAmount.js';

describe('parseAmount', () => {
  it('reads Indian and western grouping', () => {
    expect(parseAmount('5,00,000')).toBe(500000);
    expect(parseAmount('50,000')).toBe(50000);
    expect(parseAmount('1,25,000.75')).toBe(125000.75);
    expect(parseAmount('1,00,00,000')).toBe(10000000);
    expect(parseAmount('1,000,000.5')).toBe(1000000.5);
    expect(parseAmount('500000')).toBe(500000);
  });
  it('allows spaces, the rupee sign, Rs and a trailing /-', () => {
    expect(parseAmount(' 5 00 000 ')).toBe(500000);
    expect(parseAmount('₹ 1,25,000.75')).toBe(125000.75);
    expect(parseAmount('Rs. 2,500')).toBe(2500);
    expect(parseAmount('5000/-')).toBe(5000);
    expect(parseAmount('.5')).toBe(0.5);
  });
  it('keeps a minus sign so each tool can decide', () => {
    expect(parseAmount('-5')).toBe(-5);
    expect(parseAmount('−1,500')).toBe(-1500);
    expect(parseAmount('₹-200')).toBe(-200);
  });
  it('says no to anything else, and tells empty from wrong', () => {
    for (const bad of ['12abc', '1,2,3', '5,0000', '1.2.3', '1e5', 'abc', '5,00,00', ',500', '--5']) {
      expect(Number.isNaN(parseAmount(bad))).toBe(true);
      expect(readAmount(bad)).toEqual({ value: null, empty: false, bad: true });
    }
    expect(readAmount('  ')).toEqual({ value: null, empty: true, bad: false });
    expect(Number.isNaN(parseAmount(''))).toBe(true);
    expect(readAmount(42)).toEqual({ value: 42, empty: false, bad: false });
  });
});
