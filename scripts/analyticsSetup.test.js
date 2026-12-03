// Tests for the analytics build step: id check, start-up file, page tag and security rule change.
import { describe, expect, it } from 'vitest';
import { addAnalyticsSources, addAnalyticsTags, analyticsHeaders, buildInitScript, isValidMeasurementId } from './analyticsSetup.js';

describe('analyticsSetup', () => {
  it('checks the measurement id', () => {
    expect(isValidMeasurementId('G-7K1TK7NL4M')).toBe(true);
    expect(isValidMeasurementId('')).toBe(false);
    expect(isValidMeasurementId('UA-123')).toBe(false);
  });
  it('turns analytics cookies off by default for EEA, UK and Switzerland only, and keeps ad settings for the ad consent message', () => {
    const js = buildInitScript('G-7K1TK7NL4M');
    expect(js).toContain('"NL"');
    expect(js).toContain('"GB"');
    expect(js).toContain('"CH"');
    expect(js.match(/consent', 'default'/g)).toHaveLength(1);
    expect(js).toContain('allow_google_signals: false');
    expect(js).toContain('"G-7K1TK7NL4M"');
  });
  it('adds the tag once, before the end of the head', () => {
    const html = '<html><head><title>x</title></head><body></body></html>';
    const once = addAnalyticsTags(html, 'G-7K1TK7NL4M');
    expect(once).toContain('gtag/js?id=G-7K1TK7NL4M');
    expect(once).toContain('/ga-init.js');
    expect(addAnalyticsTags(once, 'G-7K1TK7NL4M')).toBe(once);
  });
  it('opens only the needed security rules and keeps the others', () => {
    const out = addAnalyticsSources("default-src 'self'; script-src 'self'; frame-ancestors 'none'");
    expect(out).toContain("script-src 'self' https://www.googletagmanager.com");
    expect(out).toContain("frame-ancestors 'none'");
    expect(analyticsHeaders("/*\n  Content-Security-Policy: script-src 'self'\n  X-Frame-Options: DENY\n")).toContain('X-Frame-Options: DENY');
  });
});
