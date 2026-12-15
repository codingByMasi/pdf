// Checks the upload size guides for named portals: same shape in both languages, real tools and links, real length, and a place in the sitemap and the guides list.
import { describe, it, expect } from 'vitest';
import { portalGuides } from './guidePortalList.js';
import { guidePortalEn } from './guidePortalEn.js';
import { guidePortalHi } from './guidePortalHi.js';
import { guides, relatedGuides } from './guideList.js';
import { groupGuides } from './guideGroups.js';
import { tools } from '../../shared/lib/toolCatalog.js';
import { allRoutes } from '../../../scripts/routes.js';

const words = (g) => [g.title, g.intro, ...g.steps, ...g.tips, g.h, ...g.p, ...g.extra.flatMap((e) => [e.h, ...e.p])].join(' ').split(/\s+/).filter(Boolean).length;
const allText = (g) => JSON.stringify(g);

describe('portal guides', () => {
  const slugs = portalGuides.map((g) => g.slug);

  it('has words in both languages for every portal guide, and no others', () => {
    expect(Object.keys(guidePortalEn).sort()).toEqual([...slugs].sort());
    expect(Object.keys(guidePortalHi).sort()).toEqual([...slugs].sort());
  });

  it('keeps the same number of steps, tips, paragraphs and sections in Hindi', () => {
    for (const slug of slugs) {
      const [a, b] = [guidePortalEn[slug], guidePortalHi[slug]];
      expect(b.steps.length, slug).toBe(a.steps.length);
      expect(b.tips.length, slug).toBe(a.tips.length);
      expect(b.p.length, slug).toBe(a.p.length);
      expect(b.extra.length, slug).toBe(a.extra.length);
      b.extra.forEach((sec, i) => expect(sec.p.length, slug).toBe(a.extra[i].p.length));
    }
  });

  it('points to real tools and to related guides that exist', () => {
    for (const g of portalGuides) {
      expect(tools.some((t) => t.id === g.tool), g.slug).toBe(true);
      expect(g.related.length, g.slug).toBeGreaterThan(0);
      expect(relatedGuides(guides.find((x) => x.slug === g.slug)).length, g.slug).toBe(g.related.length);
      expect(g.related, g.slug).toContain('upload-documents-to-government-portal');
    }
  });

  it('gives each guide real depth in both languages', () => {
    for (const slug of slugs) {
      expect(words(guidePortalEn[slug]), slug).toBeGreaterThanOrEqual(700);
      expect(words(guidePortalHi[slug]), slug).toBeGreaterThanOrEqual(700);
    }
  });

  it('uses no long dashes and no web addresses, and Hindi is in Devanagari', () => {
    for (const slug of slugs) {
      for (const text of [allText(guidePortalEn[slug]), allText(guidePortalHi[slug])]) {
        expect(text, slug).not.toMatch(/[—–]/);
        expect(text, slug).not.toMatch(/https?:|www\./);
      }
      expect(guidePortalHi[slug].intro, slug).toMatch(/[ऀ-ॿ]/);
    }
  });

  it('shows the guides under their own heading, with a date, and in the sitemap', () => {
    const group = groupGuides().find((x) => x.key === 'guides.group.portals');
    expect(group.guides.map((g) => g.slug).sort()).toEqual([...slugs].sort());
    const paths = allRoutes().map((r) => r.path);
    for (const g of portalGuides) {
      expect(paths, g.slug).toContain(`/guides/${g.slug}`);
      expect(g.updated, g.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
