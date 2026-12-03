// Turns the first pages of a scanned PDF into pictures that OCR can read.
import { config } from '../../../config.js';
import { loadPdf } from '../../../shared/lib/pdfLoad.js';
import { rasterizePdf } from '../../../shared/lib/rasterizePdf.js';

// Returns { blobs, total, used }: pictures of up to config.limits.maxOcrPages pages.
export async function pdfPagesToImages(file, onProgress) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const total = (await loadPdf(bytes)).getPageCount();
  const used = Math.min(total, config.limits.maxOcrPages);
  const pages = Array.from({ length: used }, (_, i) => i);
  const rendered = await rasterizePdf(bytes, { pages, scale: 2.5, quality: 0.92 }, onProgress);
  return { blobs: rendered.map((r) => new Blob([r.bytes], { type: 'image/jpeg' })), total, used };
}
