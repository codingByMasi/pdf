// Income tax sums for one person under both regimes: slabs, rebate, surcharge with marginal relief, cess, and which regime costs less.
import { CAPS, CESS, NEW_REBATE, NEW_SLABS, OLD_REBATE, OLD_SLABS, STANDARD_DEDUCTION, SURCHARGE } from './taxRules.js';

export const AGES = ['below60', 'age60to80', 'age80up'];
export const MAX_INCOME = 1e10;

// Tax on income x by slabs, with one row per slab that has income in it.
export function slabTax(x, slabs) {
  let from = 0;
  let tax = 0;
  const rows = [];
  for (const { upTo, rate } of slabs) {
    if (x <= from) break;
    const part = Math.min(x, upTo) - from;
    tax += part * rate;
    rows.push({ from, to: upTo, rate, part, tax: part * rate });
    from = upTo;
  }
  return { tax, rows };
}

function newRebate(x, tax) {
  if (x <= NEW_REBATE.limit) return Math.min(tax, NEW_REBATE.max);
  const over = x - NEW_REBATE.limit; // marginal relief: tax never more than the income above Rs 12 lakh
  return tax > over ? tax - over : 0;
}

function oldRebate(x, tax) {
  return x <= OLD_REBATE.limit ? Math.min(tax, OLD_REBATE.max) : 0;
}

const bandFor = (x, bands) => [...bands].reverse().find((b) => x > b.over) || null;

// Surcharge on tax, cut back (marginal relief) so tax plus surcharge never grows more than the income above the band's start.
function surchargeFor(x, tax, slabs, bands) {
  const band = bandFor(x, bands);
  if (!band) return { surcharge: 0, rate: 0, relief: 0 };
  const atStart = slabTax(band.over, slabs).tax;
  const startBand = bandFor(band.over, bands);
  const cap = atStart * (1 + (startBand ? startBand.rate : 0)) + (x - band.over);
  const full = tax * band.rate;
  const relief = Math.max(0, tax + full - cap);
  return { surcharge: full - relief, rate: band.rate, relief };
}

// One regime. deductions: amount taken off income before slabs (standard deduction included).
function regime(income, standard, deductions, slabs, bands, rebateFn) {
  const taxable = Math.max(0, income - standard - deductions);
  const { tax: slab, rows } = slabTax(taxable, slabs);
  const rebate = rebateFn(taxable, slab);
  const afterRebate = slab - rebate;
  const sur = surchargeFor(taxable, afterRebate, slabs, bands);
  const beforeCess = afterRebate + sur.surcharge;
  const cess = beforeCess * CESS;
  return { standard, deductions, taxable, rows, slab, rebate, surcharge: sur.surcharge, surchargeRate: sur.rate, surchargeRelief: sur.relief, cess, total: Math.round(beforeCess + cess) };
}

// Old regime deductions after their caps. d: { sec80c, sec80d, homeLoan, hra, nps, other }, each 0 or more.
export function oldDeductions(d) {
  const capped = {
    sec80c: Math.min(d.sec80c || 0, CAPS.sec80c),
    sec80d: d.sec80d || 0,
    homeLoan: Math.min(d.homeLoan || 0, CAPS.homeLoan),
    hra: d.hra || 0,
    nps: Math.min(d.nps || 0, CAPS.nps),
    other: d.other || 0,
  };
  const total = Object.values(capped).reduce((a, b) => a + b, 0);
  const cut = Object.keys(capped).filter((k) => (d[k] || 0) > capped[k]);
  return { capped, total, cut };
}

// income: yearly income in rupees. salaried: takes the standard deduction. age: one of AGES (old regime slabs only).
// Returns { ok, newR, oldR, better, saving, monthly, cut } or { ok: false, errorKey }.
export function calcIncomeTax({ income, salaried, age = 'below60', deductions = {} }) {
  if (!(income >= 0) || !Number.isFinite(income)) return { ok: false, errorKey: 'itax.bad' };
  if (income > MAX_INCOME) return { ok: false, errorKey: 'itax.range' };
  if (Object.values(deductions).some((v) => !(v >= 0) || v > MAX_INCOME)) return { ok: false, errorKey: 'itax.badDeduction' };
  const sd = (amount) => (salaried ? Math.min(amount, income) : 0);
  const old = oldDeductions(deductions);
  const newR = regime(income, sd(STANDARD_DEDUCTION.new), 0, NEW_SLABS, SURCHARGE.new, newRebate);
  const oldR = regime(income, sd(STANDARD_DEDUCTION.old), old.total, OLD_SLABS[AGES.includes(age) ? age : 'below60'], SURCHARGE.old, oldRebate);
  const better = newR.total === oldR.total ? 'same' : newR.total < oldR.total ? 'new' : 'old';
  const saving = Math.abs(newR.total - oldR.total);
  const monthly = salaried ? (income - Math.min(newR.total, oldR.total)) / 12 : null;
  return { ok: true, newR, oldR, better, saving, monthly, cut: old.cut };
}
