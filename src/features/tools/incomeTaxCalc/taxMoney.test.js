// Checks the income tax money helper: Indian grouping, rounding and no "₹-0" for zero.
import { describe, expect, it } from 'vitest';
import { money } from './taxMoney.js';

describe('money', () => {
  it('groups lakhs the Indian way', () => {
    expect(money(163800)).toBe('₹1,63,800');
  });
  it('shows minus zero and tiny negatives as ₹0', () => {
    expect(money(-0)).toBe('₹0');
    expect(money(-0.4)).toBe('₹0');
    expect(money(0)).toBe('₹0');
  });
});
