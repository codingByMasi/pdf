// Tests for the exam presets: sensible numbers, and custom sizes that are checked before use.
import { describe, it, expect } from 'vitest';
import { examPresets, pickSpec, topBias } from './examPresets.js';

describe('examPresets', () => {
  it('has sensible sizes for every file', () => {
    for (const p of examPresets) {
      for (const i of p.items) {
        expect(i.w * i.h, `${p.id} ${i.id}`).toBeGreaterThan(5000);
        expect(i.maxKb, `${p.id} ${i.id}`).toBeGreaterThan(i.minKb);
      }
    }
  });
  it('uses the bank form sizes from the notices', () => {
    expect(pickSpec('bank', 'photo')).toMatchObject({ w: 200, h: 230, minKb: 20, maxKb: 50 });
    expect(pickSpec('bank', 'declaration')).toMatchObject({ w: 800, h: 400, minKb: 50, maxKb: 100 });
  });
  it('falls back to the first file of an exam', () => {
    expect(pickSpec('ssc', 'photo').id).toBe('signature');
  });
  it('checks custom numbers', () => {
    expect(pickSpec('custom', '', { w: '300', h: '400', minKb: '10', maxKb: '50' })).toMatchObject({ w: 300, h: 400 });
    expect(pickSpec('custom', '', { w: '300', h: '', minKb: '10', maxKb: '50' })).toBeNull();
    expect(pickSpec('custom', '', { w: '300', h: '400', minKb: '60', maxKb: '50' })).toBeNull();
  });
  it('keeps the head in photos', () => {
    expect(topBias('photo')).toBeLessThan(topBias('signature'));
  });
});
