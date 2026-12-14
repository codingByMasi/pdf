// Tests the page background: ready colours, a typed colour with see-through, and a bad colour.
import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { loadPdf } from '../../../shared/lib/pdfLoad.js';
import { addBackground, pickColour } from './addBackground.js';

async function twoPages() {
  const doc = await PDFDocument.create();
  doc.addPage([200, 300]);
  doc.addPage([300, 200]);
  return doc.save();
}

describe('addBackground', () => {
  it('turns a ready or typed colour into pdf numbers', () => {
    expect(pickColour('cream', null)).toEqual({ colour: [0.99, 0.96, 0.86], opacity: 1 });
    expect(pickColour('custom', { r: 255, g: 0, b: 51, a: 0.5 })).toEqual({ colour: [1, 0, 0.2], opacity: 0.5 });
    expect(pickColour('custom', { r: 0, g: 0, b: 0 }).opacity).toBe(1);
    expect(pickColour('custom', { r: 300, g: 0, b: 0, a: 1 })).toBe(null);
    expect(pickColour('custom', undefined)).toBe(null);
    expect(pickColour('nope')).toBe(null);
  });
  it('keeps every page and its size with a typed see-through colour', async () => {
    const out = await loadPdf(await addBackground(await twoPages(), 'custom', null, { r: 255, g: 200, b: 0, a: 0.5 }));
    expect(out.getPages().map((p) => [p.getWidth(), p.getHeight()])).toEqual([[200, 300], [300, 200]]);
  });
  it('refuses a colour it does not know', async () => {
    await expect(addBackground(await twoPages(), 'custom', null, { r: 'x' })).rejects.toThrow('bad colour');
  });
});
