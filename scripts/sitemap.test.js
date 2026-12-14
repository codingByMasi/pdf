// Checks that the sitemap uses a page's own date when it has one, and the build date otherwise.
import { describe, it, expect } from 'vitest';
import { buildSitemap } from './sitemap.js';

describe('buildSitemap', () => {
  it('uses the page date for guides and the build date for other pages', () => {
    const xml = buildSitemap([{ path: '/guides/a', lastmod: '2026-12-03' }, { path: '/merge-pdf' }], 'https://example.com', '2026-12-14');
    expect(xml).toContain('<loc>https://example.com/guides/a</loc>\n    <lastmod>2026-12-03</lastmod>');
    expect(xml).toContain('<loc>https://example.com/merge-pdf</loc>\n    <lastmod>2026-12-14</lastmod>');
  });
});
