// Tests for buildPdfFromPages: page order, turns, and shared pictures copied once (no file bloat).
import { describe, expect, it } from 'vitest';
import { createPdf, getPdfLib, loadPdf } from './pdfLoad.js';
import { buildPdfFromPages } from './pdfPages.js';

// A 5-page PDF where every page uses one big shared resource; page widths 301..305 tell the pages apart.
async function sharedResourcePdf() {
  const { PDFName } = await getPdfLib();
  const doc = await createPdf();
  const filler = new Uint8Array(60000);
  for (let i = 0; i < filler.length; i += 1) filler[i] = 48 + ((i * 7919) % 10);
  const shared = doc.context.register(
    doc.context.stream(filler, { Type: 'XObject', Subtype: 'Form', BBox: [0, 0, 10, 10] }),
  );
  for (let i = 0; i < 5; i += 1) {
    const page = doc.addPage([301 + i, 400]);
    page.node.setXObject(PDFName.of('Shared'), shared);
    page.drawText(`P${i + 1}`, { x: 20, y: 300, size: 20 });
  }
  return doc.save({ useObjectStreams: false });
}

const widths = (doc) => doc.getPages().map((page) => Math.round(page.getWidth()));

describe('buildPdfFromPages', () => {
  it('keeps the file about the same size when reversing, turning or deleting pages', async () => {
    const input = await sharedResourcePdf();
    const source = await loadPdf(input);
    const jobs = {
      reverse: [4, 3, 2, 1, 0].map((index) => ({ index })),
      rotate: [0, 1, 2, 3, 4].map((index) => ({ index, rotation: 90 })),
      remove: [0, 2, 3, 4].map((index) => ({ index })),
    };
    for (const pages of Object.values(jobs)) {
      const out = await buildPdfFromPages(source, pages);
      expect(out.length).toBeLessThan(input.length * 1.3);
    }
    const reversed = await loadPdf(await buildPdfFromPages(source, jobs.reverse));
    expect(widths(reversed)).toEqual([305, 304, 303, 302, 301]);
    const turned = await loadPdf(await buildPdfFromPages(source, jobs.rotate));
    expect(turned.getPages().map((page) => page.getRotation().angle)).toEqual([90, 90, 90, 90, 90]);
  });

  it('gives a page used twice its own page, with its own turn, but shares its pictures', async () => {
    const input = await sharedResourcePdf();
    const source = await loadPdf(input);
    const out = await buildPdfFromPages(source, [{ index: 0 }, { index: 1 }, { index: 1, rotation: 180 }, { index: 2 }]);
    expect(out.length).toBeLessThan(input.length * 1.3);
    const doc = await loadPdf(out);
    expect(widths(doc)).toEqual([301, 302, 302, 303]);
    expect(doc.getPage(1).ref).not.toBe(doc.getPage(2).ref);
    expect(doc.getPage(1).getRotation().angle).toBe(0);
    expect(doc.getPage(2).getRotation().angle).toBe(180);
  });
});
