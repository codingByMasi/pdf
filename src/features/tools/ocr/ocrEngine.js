// Reads the words in pictures with tesseract.js. The engine and language files are served from our own site (/ocr), nothing is downloaded from elsewhere.
const BASE = '/ocr';

export const OCR_LANGS = { en: 'eng', hi: 'hin', both: 'eng+hin' };

// Options that point tesseract.js at our own files.
export function ocrPaths(origin = '') {
  return { workerPath: `${origin}${BASE}/worker.min.js`, corePath: `${origin}${BASE}/core`, langPath: `${origin}${BASE}/lang`, workerBlobURL: false, gzip: true };
}

// Joins the text of all pages into one string, with a page line between pages when there are several.
export function joinPages(pages, pageLine) {
  const cleaned = pages.map((page) => page.replace(/\r\n/g, '\n').trim());
  if (cleaned.length === 1) return cleaned[0];
  return cleaned.map((page, i) => `${pageLine(i + 1)}\n\n${page}`).join('\n\n\n');
}

// Runs OCR on a list of picture blobs. onProgress gets 0-100 across all pictures. Returns one text per picture.
export async function recognizeImages(blobs, langKey, onProgress) {
  const { createWorker } = await import('tesseract.js');
  let current = 0;
  const worker = await createWorker(OCR_LANGS[langKey] ?? 'eng', 1, {
    ...ocrPaths(window.location.origin),
    logger: (m) => {
      if (m.status === 'recognizing text') onProgress?.(((current + m.progress) / blobs.length) * 100);
    },
  });
  try {
    const texts = [];
    for (current = 0; current < blobs.length; current += 1) {
      const { data } = await worker.recognize(blobs[current]);
      texts.push(data.text ?? '');
      onProgress?.(((current + 1) / blobs.length) * 100);
    }
    return texts;
  } finally {
    await worker.terminate();
  }
}
