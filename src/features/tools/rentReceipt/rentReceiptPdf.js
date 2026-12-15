// Draws the rent receipts PDF: three receipts on each A4 page, one per month, with the amount in words and a signature line.
import { SOFT, buildDoc, hexToRgb } from '../docKit/buildDoc.js';
import { rupeeWords } from '../numberWords/rupeeWords.js';
import { rupees } from '../calcKit/formatMoney.js';
import { cleanPan, needsStamp } from './rentMonths.js';

const PER_PAGE = 3;
const GAP = 14;
const LINE = [0.8, 0.82, 0.86];
const money = (n) => rupees(n).replace(/\.00$/, '');
const dmy = (r) => `${String(r.d).padStart(2, '0')}-${String(r.m).padStart(2, '0')}-${r.y}`;
const oneLine = (text) => String(text ?? '').split('\n').map((s) => s.trim()).filter(Boolean).join(', ');

// The sentence on one receipt, in the chosen language.
export function receiptLine(data, r, t) {
  const words = rupeeWords(r.rent.toFixed(2));
  return t('rent.pdfLine', {
    tenant: data.tenant.trim(),
    amount: money(r.rent),
    words: words.ok ? (t('lang.code') === 'hi' ? words.hi : words.en) : '',
    mode: t(`rent.pdfMode.${data.mode}`),
    address: oneLine(data.address),
    month: `${t(`cal.m.${r.m}`)} ${r.y}`,
  });
}

// data: { tenant, landlord, address, mode, pan, accent }, months: [{ no, y, m, d, rent }] from planReceipts.
export async function rentReceiptPdf(data, months, t, { loadBytes } = {}) {
  const accent = hexToRgb(data.accent);
  const pan = cleanPan(data.pan);
  const lines = months.map((r) => receiptLine(data, r, t));
  const labels = [t('rent.pdfTitle'), t('rent.pdfNo'), t('rent.pdfDate'), t('rent.pdfLandlord'), t('rent.pdfPan'), t('rent.pdfSign'), t('rent.pdfStamp')];
  return buildDoc([...lines, ...labels, data.landlord], (c) => {
    const slotH = (c.height - 2 * c.margin - GAP * (PER_PAGE - 1)) / PER_PAGE;
    const x = c.margin + 16;
    const w = c.contentWidth - 32;
    months.forEach((r, i) => {
      if (i > 0 && i % PER_PAGE === 0) c.newPage();
      const top = c.height - c.margin - (i % PER_PAGE) * (slotH + GAP);
      const bottom = top - slotH;
      c.box(c.margin, bottom, c.contentWidth, slotH, { stroke: LINE });
      c.box(c.margin, top - 4, c.contentWidth, 4, { fill: accent });
      c.textAt(t('rent.pdfTitle'), { x, y: top - 16, size: 16, face: 'bold', color: accent, width: w / 2 });
      c.textAt(`${t('rent.pdfNo')} ${r.no}`, { x: x + w / 2, y: top - 16, size: 10, color: SOFT, width: w / 2, align: 'right' });
      c.textAt(`${t('rent.pdfDate')}: ${dmy(r)}`, { x: x + w / 2, y: top - 30, size: 10, color: SOFT, width: w / 2, align: 'right' });
      c.line(x, top - 50, x + w, top - 50, { color: LINE });
      c.textAt(lines[i], { x, y: top - 60, size: 10.5, width: w, lineHeight: 1.5, maxLines: 6 });
      const signX = x + w - 170;
      c.line(signX, bottom + 40, x + w, bottom + 40, { color: SOFT });
      c.textAt(t('rent.pdfSign'), { x: signX, y: bottom + 36, size: 9, color: SOFT, width: 170, align: 'center' });
      if (needsStamp(data.mode, r.rent)) {
        c.box(signX - 62, bottom + 18, 48, 56, { stroke: SOFT });
        c.textAt(t('rent.pdfStamp'), { x: signX - 60, y: bottom + 60, size: 7, color: SOFT, width: 44, align: 'center', maxLines: 3 });
      }
      const leftW = w - 250;
      c.textAt(`${t('rent.pdfLandlord')}: ${data.landlord.trim()}`, { x, y: bottom + 62, size: 10, width: leftW, maxLines: 2 });
      if (pan) c.textAt(`${t('rent.pdfPan')}: ${pan}`, { x, y: bottom + 34, size: 10, width: leftW });
    });
  }, { margin: 36, loadBytes });
}
