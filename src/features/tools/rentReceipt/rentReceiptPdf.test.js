// Tests that rent receipts are made three to a page, in English and Hindi, with no missing letters.
import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { loadTestFont } from '../../../shared/lib/testFonts.js';
import { tFor } from '../docKit/tFor.js';
import { planReceipts } from './rentMonths.js';
import { receiptLine, rentReceiptPdf } from './rentReceiptPdf.js';

const data = { tenant: 'Ravi Kumar', landlord: 'आशा शर्मा', address: 'Flat 12, Shanti Nagar\nMira Road, Thane', mode: 'cash', pan: 'abcde1234f', accent: '#1d4ed8' };
const plan = planReceipts({ startY: 2026, startM: 4, count: 12, day: 5, rent: '15,000', newRent: '', changeAt: null, pan: data.pan });

describe('rentReceiptPdf', () => {
  it('puts 12 months on 4 pages with no missing letters', async () => {
    const { bytes, replaced } = await rentReceiptPdf(data, plan.months, await tFor('en'), { loadBytes: loadTestFont });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBe(4);
    expect(replaced).toBe(0);
  });
  it('works in Hindi for one month', async () => {
    const { bytes, replaced } = await rentReceiptPdf({ ...data, mode: 'upi' }, plan.months.slice(0, 1), await tFor('hi'), { loadBytes: loadTestFont });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBe(1);
    expect(replaced).toBe(0);
  });
  it('writes the amount, words, month and address in one sentence', async () => {
    const line = receiptLine(data, plan.months[0], await tFor('en'));
    expect(line).toContain('₹15,000');
    expect(line).toContain('Rupees Fifteen Thousand Only');
    expect(line).toContain('April 2026');
    expect(line).toContain('Flat 12, Shanti Nagar, Mira Road, Thane');
    expect(line).toContain('in cash');
  });
});
