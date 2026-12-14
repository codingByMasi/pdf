// Tests that a timetable page is made with Hindi notes, and that every day name is drawn in full.
import { describe, expect, it, vi } from 'vitest';
import { PDFDocument, PDFPage } from 'pdf-lib';
import { loadTestFont } from '../../../shared/lib/testFonts.js';
import { tFor } from '../docKit/tFor.js';
import { timetablePdf } from './timetablePdf.js';

describe('timetablePdf', () => {
  it.each(['en', 'hi'])('makes one landscape page in %s', async (lang) => {
    const cells = Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (__, p) => (p % 2 ? 'गणित' : `Maths ${r}`)));
    const { bytes, replaced } = await timetablePdf({ title: 'कक्षा 5', days: 6, periods: 8, cells, times: ['9:00', '9:45'], accent: '#1d4ed8' }, await tFor(lang), { loadBytes: loadTestFont });
    expect((await PDFDocument.load(bytes)).getPageCount()).toBe(1);
    expect(replaced).toBe(0);
  });

  it.each(['en', 'hi'])('draws every day name in full in %s (no cut letters)', async (lang) => {
    const t = await tFor(lang);
    const drawn = [];
    const spy = vi.spyOn(PDFPage.prototype, 'drawText').mockImplementation(function record(text) {
      drawn.push(text);
    });
    try {
      const cells = Array.from({ length: 6 }, () => Array(6).fill(''));
      await timetablePdf({ title: 'T', days: 6, periods: 6, cells, times: [], accent: '#1d4ed8' }, t, { loadBytes: loadTestFont });
    } finally {
      spy.mockRestore();
    }
    for (let r = 0; r < 6; r += 1) expect(drawn).toContain(t(`cal.dFull.${(r + 1) % 7}`));
  });
});
