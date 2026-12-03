// SIP (monthly investment) future value. Money is added at the start of each month and grows at a fixed yearly return.
// Returns { ok, invested, total, gain } or { ok: false, errorKey }.
export function calcSip(monthly, annualRate, years) {
  if (!(monthly > 0) || !(years > 0) || !(annualRate >= 0) || !Number.isFinite(annualRate)) return { ok: false, errorKey: 'sip.bad' };
  if (monthly > 1e9 || years > 60 || annualRate > 50) return { ok: false, errorKey: 'sip.range' };
  const n = Math.round(years * 12);
  const i = annualRate / 12 / 100;
  const total = i === 0 ? monthly * n : monthly * (((1 + i) ** n - 1) / i) * (1 + i);
  const invested = monthly * n;
  return { ok: true, invested, total, gain: total - invested };
}
