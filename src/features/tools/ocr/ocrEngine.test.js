// Tests the small helpers of the OCR engine (the recognition itself needs a real browser).
import { describe, it, expect } from 'vitest';
import { joinPages, ocrPaths, OCR_LANGS } from './ocrEngine.js';

describe('ocrEngine', () => {
  it('points every file at our own site', () => {
    const p = ocrPaths('https://example.com');
    expect(p.workerPath).toBe('https://example.com/ocr/worker.min.js');
    expect(p.corePath).toBe('https://example.com/ocr/core');
    expect(p.langPath).toBe('https://example.com/ocr/lang');
  });
  it('knows English, Hindi and both', () => {
    expect(OCR_LANGS).toEqual({ en: 'eng', hi: 'hin', both: 'eng+hin' });
  });
  it('returns a single page without a page line', () => {
    expect(joinPages([' hello \n'], (n) => `Page ${n}`)).toBe('hello');
  });
  it('adds page lines for many pages', () => {
    expect(joinPages(['a', 'b'], (n) => `Page ${n}`)).toBe('Page 1\n\na\n\n\nPage 2\n\nb');
  });
});
