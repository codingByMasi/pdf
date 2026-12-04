// Simple interest: I = P x r x t / 100. Returns { ok, interest, total } or { ok: false, errorKey }.
export function calcSimple(principal, annualRate, years) {
  if (!(principal > 0) || !(years > 0) || !(annualRate >= 0) || !Number.isFinite(annualRate)) return { ok: false, errorKey: 'simple.bad' };
  if (principal > 1e12 || years > 100 || annualRate > 100) return { ok: false, errorKey: 'simple.range' };
  const interest = (principal * annualRate * years) / 100;
  return { ok: true, interest, total: principal + interest };
}
