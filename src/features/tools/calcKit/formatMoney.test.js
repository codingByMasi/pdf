// Checks the shared rupee formatter: Indian grouping and no "-0.00" for amounts that round to zero.
import { describe, expect, it } from 'vitest';
import { rupees } from './formatMoney.js';

describe('rupees', () => {
  it('groups lakhs the Indian way', () => {
    expect(rupees(1234567.5)).toBe('₹12,34,567.50');
  });
  it('shows minus zero and tiny negatives as ₹0.00', () => {
    expect(rupees(-0)).toBe('₹0.00');
    expect(rupees(-0.001)).toBe('₹0.00');
  });
  it('keeps real negative amounts', () => {
    expect(rupees(-12.5)).toBe('₹-12.50');
  });
});
