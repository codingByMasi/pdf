// Whole-rupee amounts for the income tax screen, with Indian grouping (₹1,23,456).
import { rupees } from '../calcKit/formatMoney.js';

export const money = (n) => rupees(Math.round(n)).replace(/\.00$/, '');
