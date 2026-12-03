// CGPA to percentage and back. Methods: CBSE (x 9.5), plain scale of 10 (x 10), Mumbai University (7.1 x CGPA + 11).
const METHODS = {
  cbse: { to: (c) => c * 9.5, from: (p) => p / 9.5 },
  ten: { to: (c) => c * 10, from: (p) => p / 10 },
  mu: { to: (c) => 7.1 * c + 11, from: (p) => (p - 11) / 7.1 },
};

export const CGPA_METHODS = Object.keys(METHODS);

// mode "toPercent": value is a CGPA (0-10). mode "toCgpa": value is a percentage (0-100). Returns { ok, result } or { ok: false, errorKey }.
export function calcCgpa(value, method, mode) {
  const m = METHODS[method];
  const max = mode === 'toPercent' ? 10 : 100;
  if (!m || !Number.isFinite(value) || value <= 0 || value > max) return { ok: false, errorKey: mode === 'toPercent' ? 'cgpa.badCgpa' : 'cgpa.badPercent' };
  const result = mode === 'toPercent' ? m.to(value) : m.from(value);
  if (result < 0 || result > (mode === 'toPercent' ? 100 : 10)) return { ok: false, errorKey: 'cgpa.outOfRange' };
  return { ok: true, result: Math.round(result * 100) / 100 };
}
