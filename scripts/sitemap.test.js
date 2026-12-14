// Checks that the sitemap uses a page's own date when it has one, and the build date otherwise.
import { describe, it, expect } from 'vitest';
import { buildSitemap } from './sitemap.js';
import { allRoutes, PAGES_DATE } from './routes.js';
import { headerLinks } from './seoFooter.js';
import { en } from '../src/shared/i18n/en.js';

describe('buildSitemap', () => {
  it('uses the page date for guides and the build date for other pages', () => {
    const xml = buildSitemap([{ path: '/guides/a', lastmod: '2026-12-03' }, { path: '/merge-pdf' }], 'https://example.com', '2026-12-14');
    expect(xml).toContain('<loc>https://example.com/guides/a</loc>\n    <lastmod>2026-12-03</lastmod>');
    expect(xml).toContain('<loc>https://example.com/merge-pdf</loc>\n    <lastmod>2026-12-14</lastmod>');
  });
  it('gives every page a fixed date, not the build date', () => {
    for (const route of allRoutes()) expect(route.lastmod, route.path).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(allRoutes().find((r) => r.path === '/merge-pdf').lastmod).toBe(PAGES_DATE);
  });
  it('writes the main menu as plain links for crawlers', () => {
    const html = headerLinks(en, 'hi');
    expect(html).toContain('href="/hi"');
    expect(html).toContain('href="/hi/guides"');
    expect(html).toContain('href="/hi/about"');
  });
});
