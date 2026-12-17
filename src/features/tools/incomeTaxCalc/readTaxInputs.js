// Reads the income tax boxes: income must be a number; each deduction box may be empty (0) but not hold words.
import { readAmount } from '../../../shared/lib/parseAmount.js';

export const DEDUCTIONS = ['sec80c', 'sec80d', 'hra', 'homeLoan', 'nps', 'other'];

// f: { income, sec80c, ... } as typed. label(key): the box's label for messages.
// Returns { ok: true, income, deductions } or a problem { ok: false, empty?, errorKey, vars }.
export function readTaxInputs(f, label) {
  const income = readAmount(f.income);
  if (income.empty) return { ok: false, empty: true, errorKey: 'calc.empty', vars: { box: label('income') } };
  if (income.bad) return { ok: false, errorKey: 'calc.notNumber', vars: { box: label('income') } };
  if (income.value < 0) return { ok: false, errorKey: 'calc.notNegative', vars: { box: label('income') } };
  const deductions = {};
  for (const key of DEDUCTIONS) {
    const read = readAmount(f[key]);
    if (read.bad) return { ok: false, errorKey: 'calc.notNumber', vars: { box: label(key) } };
    if (!read.empty && read.value < 0) return { ok: false, errorKey: 'calc.notNegative', vars: { box: label(key) } };
    deductions[key] = read.empty ? 0 : read.value;
  }
  return { ok: true, income: income.value, deductions };
}
