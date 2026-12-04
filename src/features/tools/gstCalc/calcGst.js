// GST sums. mode 'add' adds GST to a price without GST; 'remove' takes GST out of a price that already has it.
// Returns { ok, base, gst, half, total } or { ok: false, errorKey }. half is the CGST or SGST share.
export function calcGst(amount, ratePercent, mode) {
  if (!(amount > 0) || !(ratePercent >= 0) || !Number.isFinite(ratePercent)) return { ok: false, errorKey: 'gst.bad' };
  if (amount > 1e12 || ratePercent > 100) return { ok: false, errorKey: 'gst.range' };
  const base = mode === 'remove' ? amount / (1 + ratePercent / 100) : amount;
  const gst = mode === 'remove' ? amount - base : (amount * ratePercent) / 100;
  return { ok: true, base, gst, half: gst / 2, total: base + gst };
}
