// Checks the IndexNow notice: right host and key file, every page in both languages, and it only sends from Cloudflare's main build.
import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { config } from '../src/config.js';
import { allRoutes } from './routes.js';
import { indexNowBody, shouldSend } from './indexNow.js';

describe('IndexNow', () => {
  const body = indexNowBody(allRoutes(), 'https://pdfshortener.com', 'abc');
  it('names the host and key file', () => {
    expect(body.host).toBe('pdfshortener.com');
    expect(body.keyLocation).toBe('https://pdfshortener.com/abc.txt');
  });
  it('lists every page in both languages', () => {
    expect(body.urlList.length).toBe(allRoutes().length * 2);
    expect(body.urlList).toContain('https://pdfshortener.com/hi/merge-pdf');
  });
  it('only sends from the live Cloudflare build', () => {
    expect(shouldSend({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main' }, 'k')).toBe(true);
    expect(shouldSend({ CF_PAGES: '1', CF_PAGES_BRANCH: 'design-fixes' }, 'k')).toBe(false);
    expect(shouldSend({}, 'k')).toBe(false);
    expect(shouldSend({ CF_PAGES: '1', CF_PAGES_BRANCH: 'main' }, '')).toBe(false);
  });
  it('has its key file in public with the same text', () => {
    const file = `public/${config.indexNowKey}.txt`;
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, 'utf8')).toBe(config.indexNowKey);
  });
});
