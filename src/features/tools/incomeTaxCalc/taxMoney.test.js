// Checks the income tax money helper: Indian grouping, rounding and no "₹-0" for zero.
import { describe, expect, it } from 'vitest';
import { money, signed } from './taxMoney.js';

describe('money', () => {
  it('groups lakhs the Indian way', () => {
    expect(money(163800)).toBe('₹1,63,800');
  });
  it('shows minus zero and tiny negatives as ₹0', () => {
    expect(money(-0)).toBe('₹0');
    expect(money(-0.4)).toBe('₹0');
    expect(money(0)).toBe('₹0');
  });
  it('puts a minus before amounts taken away, but never before zero', () => {
    expect(signed(-75000)).toBe('− ₹75,000');
    expect(signed(-0.4)).toBe('₹0');
    expect(signed(-0)).toBe('₹0');
    expect(signed(12500)).toBe('₹12,500');
  });
});
