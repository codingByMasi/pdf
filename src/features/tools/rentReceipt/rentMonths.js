// Rent receipt sums: which months get a receipt, the date and rent on each, the total, and checks on what was typed.
import { readAmount } from '../../../shared/lib/parseAmount.js';
import { daysInMonth } from '../calcKit/dates.js';

// A receipt for cash above this many rupees carries one rupee of stamp duty (Indian Stamp Act, Schedule I, Article 53).
export const STAMP_LIMIT = 5000;
// Rent above this many rupees in a tax year: the employee gives the landlord's PAN to the employer.
export const PAN_LIMIT = 100000;
export const MAX_MONTHS = 12;

const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
export const cleanPan = (text) => String(text ?? '').toUpperCase().replace(/\s+/g, '');
export const panLooksRight = (text) => PAN.test(cleanPan(text));

// The April that starts the Indian financial year holding this date ({ y, m }).
export function yearStart(today) {
  return { y: today.m >= 4 ? today.y : today.y - 1, m: 4 };
}

// One receipt per month from the start month: [{ no, y, m, d, rent }]. The day is cut back in short months (31 becomes 30 in June).
// rentFor(index) gives the rent of the receipt at that place (0 = first).
export function rentMonths({ startY, startM, count, day }, rentFor = () => 0) {
  const n = Math.max(1, Math.min(MAX_MONTHS, Math.floor(Number(count)) || 1));
  const wanted = Math.max(1, Math.min(31, Math.floor(Number(day)) || 1));
  return Array.from({ length: n }, (_, i) => {
    const total = Number(startY) * 12 + (Number(startM) - 1) + i;
    const y = Math.floor(total / 12);
    const m = (total % 12) + 1;
    return { no: i + 1, y, m, d: Math.min(wanted, daysInMonth(y, m)), rent: rentFor(i) };
  });
}

// Reads the rent boxes. changeAt: the receipt place where the new rent starts (null when the rent stayed the same).
// Returns { months, total, problem }; problem is a key part ('rentBad', 'rentZero', 'newRentBad', 'newRentZero', 'panBad') or null.
export function planReceipts({ startY, startM, count, day, rent, newRent, changeAt, pan }) {
  const first = readAmount(rent);
  const second = changeAt == null ? null : readAmount(newRent);
  let problem = null;
  if (first.bad) problem = 'rentBad';
  else if (!(first.value > 0)) problem = 'rentZero';
  else if (second && second.bad) problem = 'newRentBad';
  else if (second && !(second.value > 0)) problem = 'newRentZero';
  else if (cleanPan(pan) && !panLooksRight(pan)) problem = 'panBad';
  const rentFor = (i) => (second && i >= changeAt ? second.value ?? 0 : first.value ?? 0);
  const months = rentMonths({ startY, startM, count, day }, rentFor);
  const total = Math.round(months.reduce((a, r) => a + r.rent, 0) * 100) / 100;
  return { months, total, problem };
}

// Whether a receipt needs a box for a revenue stamp: rent paid in cash above the stamp limit.
export const needsStamp = (mode, rent) => mode === 'cash' && rent > STAMP_LIMIT;

// Whether the rent reaches the PAN limit: these receipts together, or a full year at the highest monthly rent.
export const overPanLimit = (months) => months.reduce((a, r) => a + r.rent, 0) > PAN_LIMIT || Math.max(0, ...months.map((r) => r.rent)) * 12 > PAN_LIMIT;
