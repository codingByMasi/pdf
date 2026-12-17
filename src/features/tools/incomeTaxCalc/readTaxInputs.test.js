// Checks how the income tax boxes are read: commas, empty deduction boxes, and clear messages for words.
import { expect, it } from 'vitest';
import { readTaxInputs } from './readTaxInputs.js';

const label = (k) => k;
const base = { income: '', sec80c: '', sec80d: '', hra: '', homeLoan: '', nps: '', other: '' };

it('reads Indian commas and treats empty deductions as zero', () => {
  const r = readTaxInputs({ ...base, income: '15,00,000', sec80c: '1,50,000' }, label);
  expect(r).toEqual({ ok: true, income: 1500000, deductions: { sec80c: 150000, sec80d: 0, hra: 0, homeLoan: 0, nps: 0, other: 0 } });
});

it('an empty income box is a quiet hint, not an error', () => {
  expect(readTaxInputs(base, label)).toMatchObject({ ok: false, empty: true });
});

it('names the box that has words or a minus', () => {
  expect(readTaxInputs({ ...base, income: '10 lakh' }, label)).toMatchObject({ ok: false, errorKey: 'calc.notNumber', vars: { box: 'income' } });
  expect(readTaxInputs({ ...base, income: '900000', nps: 'abc' }, label).vars.box).toBe('nps');
  expect(readTaxInputs({ ...base, income: '900000', hra: '-5' }, label).errorKey).toBe('calc.notNegative');
});
