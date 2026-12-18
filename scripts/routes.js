// The day the words of the tool, group and text pages last changed. Change it by hand when those words change, so search engines can trust the sitemap dates. Guides carry their own dates.
export const PAGES_DATE = '2026-12-18';
// Pages that changed after PAGES_DATE, by kind and id. A new tool also adds a line to the home page and its group page.
export const NEWER_DATES = { 'tool:incomeTaxCalc': '2026-12-17', 'home:home': '2026-12-17', 'hub:calc': '2026-12-17' };

// List of every page address (home, tools, group pages, guides, text pages), used by sitemap and prerender.
import { tools } from '../src/shared/lib/toolCatalog.js';
import { pages } from '../src/features/pages/pageList.js';
import { guides, guidesPath, guideDate } from '../src/features/guides/guideList.js';
import { hubs } from '../src/features/hubs/hubList.js';

// Pages that search engines may list: every route except those marked noindex.
export const indexedRoutes = () => allRoutes().filter((route) => !route.noindex);

export function allRoutes() {
  return withDate([
    { kind: 'home', id: 'home', path: '/' },
    ...tools.map((tool) => ({ kind: 'tool', id: tool.id, path: tool.path })),
    ...hubs.map((hub) => ({ kind: 'hub', id: hub.category, path: hub.path })),
    { kind: 'guides', id: 'guides', path: guidesPath },
    ...guides.map((guide) => ({ kind: 'guide', id: guide.slug, path: guide.path, tool: guide.tool, lastmod: guideDate(guide) })),
    ...pages.map((page) => ({ kind: 'page', id: page.id, path: page.path, sections: page.sections, noindex: page.noindex })),
  ]);
}

const withDate = (routes) => routes.map((route) => ({ ...route, lastmod: route.lastmod ?? NEWER_DATES[`${route.kind}:${route.id}`] ?? PAGES_DATE }));
