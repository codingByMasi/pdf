// Reads the number boxes of a calculator and, when one is wrong, says which box and what is wrong with it.
import { readAmount } from '../../../shared/lib/parseAmount.js';

// boxes: [{ label, text, rule }] where rule is 'positive' (more than 0), 'zeroUp' (0 or more) or 'any'.
// Returns { ok: true, values } or { ok: false, errorKey, vars: { box } } for the first box with a problem.
export function checkInputs(boxes) {
  const values = [];
  for (const { label, text, rule = 'positive' } of boxes) {
    const read = readAmount(text);
    const fail = (errorKey) => ({ ok: false, errorKey, vars: { box: label } });
    if (read.empty) return fail('calc.empty');
    if (read.bad) return fail('calc.notNumber');
    if (rule === 'positive' && !(read.value > 0)) return fail('calc.positive');
    if (rule === 'zeroUp' && read.value < 0) return fail('calc.notNegative');
    values.push(read.value);
  }
  return { ok: true, values };
}
