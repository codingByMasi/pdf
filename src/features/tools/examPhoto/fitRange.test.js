// Tests for fitRange with a fake encoder whose size grows with quality and with pixel scale.
import { describe, it, expect } from 'vitest';
import { fitRange } from './fitRange.js';

const fake = (perPixel) => async (scale, quality) => ({ size: Math.round(perPixel * scale * scale * (0.2 + quality)) });

describe('fitRange', () => {
  it('keeps best quality when it already fits', async () => {
    const r = await fitRange(fake(30_000), 20_000, 50_000);
    expect(r.status).toBe('ok');
    expect(r.blob.size).toBe(36_000);
  });
  it('lowers quality to get under the biggest size, and stays above the smallest', async () => {
    const r = await fitRange(fake(100_000), 20_000, 50_000);
    expect(r.status).toBe('ok');
    expect(r.blob.size).toBeLessThanOrEqual(50_000);
    expect(r.blob.size).toBeGreaterThan(45_000);
  });
  it('raises the pixel size when allowed and the file is too small', async () => {
    const r = await fitRange(fake(5_000), 10_000, 20_000, true);
    expect(r.status).toBe('ok');
    expect(r.scale).toBeGreaterThan(1);
    expect(r.blob.size).toBeGreaterThanOrEqual(10_000);
  });
  it('says small when pixels may not grow', async () => {
    const r = await fitRange(fake(5_000), 10_000, 20_000, false);
    expect(r.status).toBe('small');
    expect(r.scale).toBe(1);
  });
  it('says big when even low quality is too big', async () => {
    const r = await fitRange(fake(1_000_000), 10_000, 20_000);
    expect(r.status).toBe('big');
  });
});
