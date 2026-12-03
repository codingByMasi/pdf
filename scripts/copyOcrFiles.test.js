// Checks that every text-recognition file the tool needs is really in node_modules and gets copied.
import { describe, expect, it } from 'vitest';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { OCR_FILES, copyOcrFiles } from './copyOcrFiles.js';

describe('copyOcrFiles', () => {
  it('lists the worker, three engine builds and two languages', () => {
    expect(OCR_FILES.map(([, to]) => to)).toEqual(expect.arrayContaining(['worker.min.js', 'lang/eng.traineddata.gz', 'lang/hin.traineddata.gz']));
    expect(OCR_FILES.filter(([, to]) => to.startsWith('core/')).length).toBe(3);
  });
  it('finds every source file in node_modules', () => {
    for (const [from] of OCR_FILES) expect(existsSync(join(process.cwd(), 'node_modules', from)), from).toBe(true);
  });
  it('copies into public/ocr of the base folder', () => {
    const base = mkdtempSync(join(tmpdir(), 'ocr-'));
    try {
      // Reuse the real node_modules through a link-free copy of just the listed files.
      for (const [from] of OCR_FILES) {
        const target = join(base, 'node_modules', from);
        
        mkdirSync(join(target, '..'), { recursive: true });
        copyFileSync(join(process.cwd(), 'node_modules', from), target);
      }
      expect(copyOcrFiles(base)).toBe(OCR_FILES.length);
      expect(readFileSync(join(base, 'public', 'ocr', 'lang', 'hin.traineddata.gz')).length).toBeGreaterThan(1000);
    } finally {
      rmSync(base, { recursive: true, force: true });
    }
  }, 30000);
});
