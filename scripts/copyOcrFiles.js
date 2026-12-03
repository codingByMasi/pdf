// Before dev or build: copies the text-recognition (OCR) engine and language files from node_modules into public/ocr, so they are served from our own address. Not committed to git.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// [from, to] pairs, paths relative to node_modules and to public/ocr.
export const OCR_FILES = [
  ['tesseract.js/dist/worker.min.js', 'worker.min.js'],
  ['tesseract.js-core/tesseract-core-lstm.wasm.js', 'core/tesseract-core-lstm.wasm.js'],
  ['tesseract.js-core/tesseract-core-simd-lstm.wasm.js', 'core/tesseract-core-simd-lstm.wasm.js'],
  ['tesseract.js-core/tesseract-core-relaxedsimd-lstm.wasm.js', 'core/tesseract-core-relaxedsimd-lstm.wasm.js'],
  ['@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', 'lang/eng.traineddata.gz'],
  ['@tesseract.js-data/hin/4.0.0_best_int/hin.traineddata.gz', 'lang/hin.traineddata.gz'],
];

export function copyOcrFiles(base = root) {
  for (const [from, to] of OCR_FILES) {
    const source = join(base, 'node_modules', from);
    const target = join(base, 'public', 'ocr', to);
    if (!existsSync(source)) throw new Error(`Missing ${from}. Run npm install first.`);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(source, target);
  }
  return OCR_FILES.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`Copied ${copyOcrFiles()} text-recognition files to public/ocr`);
}
