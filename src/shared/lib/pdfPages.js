// Builds a new PDF from chosen pages of an open PDF, in order, with optional extra turns.
import { createPdf, getPdfLib } from './pdfLoad.js';
import { yieldToUi } from './yieldToUi.js';

// pages: [{ index, rotation }] where rotation is extra degrees (0, 90, 180, 270).
// All pages are copied in ONE copyPages call, so pictures and fonts used by many pages are stored once.
// pdf-lib makes a fresh page object for every entry, so a page used twice gets two pages that share their pictures.
export async function buildPdfFromPages(source, pages, onProgress) {
  const { degrees } = await getPdfLib();
  const output = await createPdf();
  const copies = await output.copyPages(
    source,
    pages.map((page) => page.index),
  );
  for (let i = 0; i < pages.length; i += 1) {
    const { index, rotation = 0 } = pages[i];
    const turn = (source.getPage(index).getRotation().angle + rotation) % 360;
    copies[i].setRotation(degrees(((turn % 360) + 360) % 360));
    output.addPage(copies[i]);
    onProgress?.(((i + 1) / pages.length) * 100);
    if (i % 20 === 19) await yieldToUi();
  }
  return output.save();
}
