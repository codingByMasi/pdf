// Fixed deposit (FD) and recurring deposit (RD) maturity. Banks in India add FD interest every 3 months, RD too.
// kind 'fd': one lump sum. kind 'rd': the same amount every month, each month's deposit earns for its remaining months.
// Returns { ok, invested, maturity, interest } or { ok: false, errorKey }.
export function calcFd(kind, amount, annualRate, years) {
  if (!(amount > 0) || !(years > 0) || !(annualRate >= 0) || !Number.isFinite(annualRate)) return { ok: false, errorKey: 'fd.bad' };
  if (amount > 1e12 || years > 50 || annualRate > 50) return { ok: false, errorKey: 'fd.range' };
  const q = annualRate / 400;
  if (kind === 'rd') {
    const months = Math.round(years * 12);
    let maturity = 0;
    for (let m = 1; m <= months; m += 1) maturity += amount * (1 + q) ** ((months - m + 1) / 3);
    const invested = amount * months;
    return { ok: true, invested, maturity, interest: maturity - invested };
  }
  const maturity = amount * (1 + q) ** (4 * years);
  return { ok: true, invested: amount, maturity, interest: maturity - amount };
}
