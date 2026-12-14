// Checks that only the www address is sent to the main site, with the page path kept.
import { describe, it, expect } from 'vitest';
import { mainSiteUrl } from './hostRedirect.js';

const site = 'https://pdfshortener.com';

describe('mainSiteUrl', () => {
  it('moves www to the main address and keeps path, query and anchor', () => {
    expect(mainSiteUrl('https://www.pdfshortener.com/hi/merge-pdf?x=1#top', site)).toBe('https://pdfshortener.com/hi/merge-pdf?x=1#top');
    expect(mainSiteUrl('http://www.pdfshortener.com/', site)).toBe('https://pdfshortener.com/');
  });
  it('leaves the main site, previews and local testing alone', () => {
    expect(mainSiteUrl('https://pdfshortener.com/merge-pdf', site)).toBeNull();
    expect(mainSiteUrl('https://abc.pdf-73d.pages.dev/', site)).toBeNull();
    expect(mainSiteUrl('http://localhost:5173/', site)).toBeNull();
  });
});
