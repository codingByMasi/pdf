// Whole-rupee amounts for the income tax screen, with Indian grouping (₹1,23,456).
import { rupees } from '../calcKit/formatMoney.js';

export const money = (n) => rupees(Math.round(n)).replace(/\.00$/, '');

// A step amount that can be taken away: "− ₹50,000". Rounds first, so a tiny minus never shows as "− ₹0".
export const signed = (n) => {
  const whole = Math.round(n);
  return whole < 0 ? `− ${money(-whole)}` : money(whole);
};
