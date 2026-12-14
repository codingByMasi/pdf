// Invoice sums: each line, the subtotal, GST split into CGST and SGST, and the total. Rounds to paise.
import { readAmount } from '../../../shared/lib/parseAmount.js';

const paise = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
// A box read as a number ("5,00,000" works). Empty boxes count as 0; findInvoiceProblem catches boxes that are not numbers.
const num = (v) => readAmount(v).value ?? 0;

// items: [{ desc, qty, rate }] as text or numbers. gstRate: percent (0 for none).
export function computeInvoice(items, gstRate = 0) {
  const lines = items
    .map((i) => {
      const qty = num(i.qty);
      const rate = num(i.rate);
      return { desc: String(i.desc ?? '').trim(), qty, rate, amount: paise(qty * rate) };
    })
    .filter((l) => l.desc || l.amount);
  const subtotal = paise(lines.reduce((a, l) => a + l.amount, 0));
  const percent = Math.max(0, Math.min(100, num(gstRate)));
  const gst = paise((subtotal * percent) / 100);
  const cgst = paise(gst / 2);
  return { lines, subtotal, percent, gst, cgst, sgst: paise(gst - cgst), total: paise(subtotal + gst) };
}

// The first box that holds something that is not a number: { row (1 = first item, 0 = the GST box), field } or null.
export function findInvoiceProblem(items, gstRate) {
  for (let i = 0; i < items.length; i += 1) {
    for (const field of ['qty', 'rate']) if (readAmount(items[i][field]).bad) return { row: i + 1, field };
  }
  return readAmount(gstRate).bad ? { row: 0, field: 'gst' } : null;
}
