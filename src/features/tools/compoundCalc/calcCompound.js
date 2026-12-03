// Compound interest: A = P (1 + r/n)^(n t). Returns { ok, amount, interest } or { ok: false, errorKey }.
export function calcCompound(principal, annualRate, years, timesPerYear) {
  if (!(principal > 0) || !(years > 0) || !(annualRate >= 0) || !Number.isFinite(annualRate) || !(timesPerYear >= 1)) return { ok: false, errorKey: 'compound.bad' };
  if (principal > 1e12 || years > 100 || annualRate > 100) return { ok: false, errorKey: 'compound.range' };
  const amount = principal * (1 + annualRate / 100 / timesPerYear) ** (timesPerYear * years);
  return { ok: true, amount, interest: amount - principal };
}
