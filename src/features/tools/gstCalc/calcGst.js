// GST sums. mode 'add' adds GST to a price without GST; 'remove' takes GST out of a price that already has it.
// Main GST rates since 22 September 2025 (GST Council, 56th meeting, PIB release of 3 Sept 2025): 5% and 18%,
// and a special 40% for a few items. 12% and 28% are gone for most goods. Other rates (0.25%, 3%) are typed in the box.
export const GST_RATES = ['5', '18', '40'];

// Returns { ok, base, gst, half, total } or { ok: false, errorKey }. half is the CGST or SGST share.
export function calcGst(amount, ratePercent, mode) {
  if (!(amount > 0) || !(ratePercent >= 0) || !Number.isFinite(ratePercent)) return { ok: false, errorKey: 'gst.bad' };
  if (amount > 1e12 || ratePercent > 100) return { ok: false, errorKey: 'gst.range' };
  const base = mode === 'remove' ? amount / (1 + ratePercent / 100) : amount;
  const gst = mode === 'remove' ? amount - base : (amount * ratePercent) / 100;
  return { ok: true, base, gst, half: gst / 2, total: base + gst };
}
