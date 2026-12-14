// Tests for the invoice sums.
import { describe, expect, it } from 'vitest';
import { computeInvoice, findInvoiceProblem } from './invoiceMath.js';

describe('computeInvoice', () => {
  it('adds lines and GST', () => {
    const r = computeInvoice([{ desc: 'Pen', qty: '10', rate: '12.5' }, { desc: 'Book', qty: 2, rate: 100 }], 18);
    expect(r).toMatchObject({ subtotal: 325, gst: 58.5, cgst: 29.25, sgst: 29.25, total: 383.5 });
    expect(r.lines).toHaveLength(2);
  });
  it('skips empty rows and works with no GST', () => {
    const r = computeInvoice([{ desc: '', qty: '', rate: '' }, { desc: 'Work', qty: 1, rate: 500 }], 0);
    expect(r.lines).toHaveLength(1);
    expect(r.total).toBe(500);
  });
  it('keeps CGST plus SGST equal to GST', () => {
    const r = computeInvoice([{ desc: 'x', qty: 1, rate: 0.03 }], 5);
    expect(r.cgst + r.sgst).toBeCloseTo(r.gst, 6);
  });
  it('reads amounts typed with commas, Indian or western', () => {
    const r = computeInvoice([{ desc: 'Work', qty: '1', rate: '50,000' }, { desc: 'Big job', qty: '2', rate: '5,00,000' }, { desc: 'Extra', qty: '1', rate: '1,25,000.75' }], '18');
    expect(r.subtotal).toBe(1175000.75);
    expect(r.lines.map((l) => l.rate)).toEqual([50000, 500000, 125000.75]);
  });
  it('points to a box that is not a number instead of using 0', () => {
    expect(findInvoiceProblem([{ desc: 'Pen', qty: '2', rate: '12,50,0' }], '18')).toEqual({ row: 1, field: 'rate' });
    expect(findInvoiceProblem([{ desc: 'Pen', qty: 'two', rate: '10' }], '18')).toEqual({ row: 1, field: 'qty' });
    expect(findInvoiceProblem([{ desc: 'Pen', qty: '2', rate: '10' }], '1 8%')).toEqual({ row: 0, field: 'gst' });
    expect(findInvoiceProblem([{ desc: 'Pen', qty: '2', rate: '5,00,000' }, { desc: '', qty: '1', rate: '' }], '')).toBeNull();
  });
});
