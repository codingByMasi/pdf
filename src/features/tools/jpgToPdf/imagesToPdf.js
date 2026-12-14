// Puts pictures into a new PDF, one per page, either page-sized to the picture or on A4.
import { createPdf } from '../../../shared/lib/pdfLoad.js';
import { yieldToUi } from '../../../shared/lib/yieldToUi.js';

const SIZES = { a4: { width: 595.28, height: 841.89 }, letter: { width: 612, height: 792 } };
const MARGIN = 24;
const MAX_PAGE = 14400;

function pageFor(image, pageMode, margin) {
  const A4 = SIZES[pageMode];
  if (A4) {
    const landscape = image.width > image.height;
    const page = landscape ? { width: A4.height, height: A4.width } : A4;
    const scale = Math.min((page.width - 2 * margin) / image.width, (page.height - 2 * margin) / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    return { page, x: (page.width - width) / 2, y: (page.height - height) / 2, width, height };
  }
  const shrink = Math.min(1, MAX_PAGE / (Math.max(image.width, image.height) * 0.75));
  const width = image.width * 0.75 * shrink;
  const height = image.height * 0.75 * shrink;
  return { page: { width: width + 2 * margin, height: height + 2 * margin }, x: margin, y: margin, width, height };
}

// pdf-lib reads a picture from the start of its buffer, so a view into a bigger buffer is copied first.
function ownBytes(bytes) {
  if (bytes instanceof ArrayBuffer) return new Uint8Array(bytes);
  return bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength ? bytes : bytes.slice();
}

// images: [{ bytes, type: 'jpg' | 'png' }]. Returns the PDF as a Uint8Array.
export async function imagesToPdf(images, { pageMode = 'fit', margin } = {}, onProgress) {
  const edge = Number.isFinite(margin) ? Math.max(0, margin) : pageMode === 'fit' ? 0 : MARGIN;
  const doc = await createPdf();
  for (let i = 0; i < images.length; i += 1) {
    let embedded;
    try {
      const bytes = ownBytes(images[i].bytes);
      embedded = images[i].type === 'png' ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
    } catch {
      throw Object.assign(new Error('bad image'), { errorKey: 'error.imageBad' });
    }
    const place = pageFor(embedded, pageMode, edge);
    const page = doc.addPage([place.page.width, place.page.height]);
    page.drawImage(embedded, { x: place.x, y: place.y, width: place.width, height: place.height });
    onProgress?.(((i + 1) / images.length) * 100);
    await yieldToUi();
  }
  return doc.save();
}
