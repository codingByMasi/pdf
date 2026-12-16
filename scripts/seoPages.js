// Builds the search-engine version of each page: title, description, structured data and plain text content.
import { groupByCategory, tools } from '../src/shared/lib/toolCatalog.js';
import { pageTitle } from '../src/shared/lib/pageTitle.js';
import { guides, guidesPath, guideDate, relatedGuides } from '../src/features/guides/guideList.js';
import { guideTexts, guideMoreFor } from '../src/features/guides/guideText.js';
import { guideDeep as guideDeepEn } from '../src/features/guides/guideDeepEn.js';
import { guideDeep as guideDeepHi } from '../src/features/guides/guideDeepHi.js';
import { hubs, hubForCategory } from '../src/features/hubs/hubList.js';
import { groupGuides } from '../src/features/guides/guideGroups.js';
import { sourcesFor } from '../src/features/guides/guideSources.js';
import { aboutNumbers, keepFaq } from '../src/features/tools/keepFaq.js';
import { escapeHtml as h, fill, urlFor } from './seoShared.js';
import { guideGraph, homeGraph, listGraph, toolGraph } from './seoSchema.js';

const guideDeep = { en: guideDeepEn, hi: guideDeepHi };
const list = (items) => `<ul>${items.join('')}</ul>`;

// text: the language file (en or hi). Returns { title, description, body, jsonLd, image }.
export function describeRoute(route, text, config, lang = 'en') {
  const vars = { site: config.siteName, email: config.contactEmail };
  const t = (key, extra = {}) => fill(text[key], { ...vars, ...extra });
  const href = (path) => urlFor({ siteUrl: '' }, lang, path) || '/';
  const link = (path, label) => `<a href="${href(path)}">${h(label)}</a>`;
  const url = urlFor(config, lang, route.path);
  const base = { siteName: config.siteName, siteUrl: config.siteUrl, url, lang, home: { name: t('nav.homeShort'), url: urlFor(config, lang, '/') } };
  const out = (title, description, body, jsonLd = null, image = 'default') => ({ title: pageTitle(title, config.siteName), description, body, jsonLd, image });

  if (route.kind === 'home') {
    const body =
      `<h1>${h(t('home.title'))}</h1><p>${h(t('home.subtitle'))}</p><p>${h(t('home.privacy'))}</p>` +
      groupByCategory(tools)
        .map(({ category, tools: group }) => `<h2>${link(hubForCategory(category).path, t(`category.${category}`))}</h2>${list(group.map((tool) => `<li>${link(tool.path, t(`tool.${tool.id}.name`))} - ${h(t(`tool.${tool.id}.desc`))}</li>`))}`)
        .join('') +
      `<h2>${h(t('guides.title'))}</h2>${list(guides.map((g) => `<li>${link(g.path, guideTexts[lang][g.slug].title)}</li>`))}` +
      `<h2>${h(t('home.aboutTitle'))}</h2><p>${h(t('home.aboutText1'))}</p><p>${h(t('home.aboutText2'))}</p>`;
    return out(t('home.seoTitle'), t('home.seoDesc'), body, homeGraph(base));
  }
  if (route.kind === 'tool') {
    const p = `tool.${route.id}.`;
    const tool = tools.find((x) => x.id === route.id);
    const steps = [1, 2, 3].map((n) => t(`${p}step${n}`));
    const aboutNs = text[`${p}about1h`] ? aboutNumbers((n) => Boolean(text[`${p}about${n}h`])) : [];
    // A question that is already an about heading is left out here and in the structured data, as on the page itself.
    const faqNs = [1, 2, 3, 4, 5].filter((n) => n <= 2 || text[`${p}faq${n}q`]);
    const faq = keepFaq(faqNs.map((n) => ({ q: t(`${p}faq${n}q`), a: t(`${p}faq${n}a`) })), aboutNs.map((n) => t(`${p}about${n}h`)));
    const toolGuides = guides.filter((g) => g.tool === route.id);
    const about = aboutNs.map((n) => `<h3>${h(t(`${p}about${n}h`))}</h3><p>${h(t(`${p}about${n}p`))}</p>`).join('');
    const same = tools.filter((x) => x.category === tool.category && x.id !== tool.id).slice(0, 4);
    const body =
      `<nav aria-label="breadcrumb">${link('/', t('nav.homeShort'))} › ${link(hubForCategory(tool.category).path, t(`category.${tool.category}`))}</nav>` +
      `<h1>${h(t(`${p}name`))}</h1><p>${h(t(`${p}desc`))}</p>` +
      `<h2>${h(t('tool.howTo'))}</h2><ol>${steps.map((s) => `<li>${h(s)}</li>`).join('')}</ol>` +
      about +
      `<h2>${h(t('tool.faq'))}</h2>${faq.map(({ q, a }) => `<h3>${h(q)}</h3><p>${h(a)}</p>`).join('')}` +
      (toolGuides.length ? list(toolGuides.map((g) => `<li>${link(g.path, t('guides.forTool', { title: guideTexts[lang][g.slug].title }))}</li>`)) : '') +
      `<h2>${h(t('related.heading'))}</h2>${list(same.map((x) => `<li>${link(x.path, t(`tool.${x.id}.name`))}</li>`))}` +
      `<p>${link(hubForCategory(tool.category).path, t('related.hub', { category: t(`category.${tool.category}`) }))}</p>`;
    return out(t(`${p}seoTitle`), t(`${p}seoDesc`), body, toolGraph({ ...base, name: t(`${p}name`), description: t(`${p}seoDesc`), parents: [{ name: t(`category.${tool.category}`), url: urlFor(config, lang, hubForCategory(tool.category).path) }] }, steps, faq), route.id);
  }
  if (route.kind === 'hub') {
    const hub = hubs.find((x) => x.category === route.id);
    const name = t(`category.${route.id}`);
    const group = tools.filter((x) => x.category === route.id);
    const body = `<h1>${h(t(`hub.${route.id}.seoTitle`))}</h1><p>${h(t(`hub.${route.id}.intro`))}</p>${list(group.map((x) => `<li>${link(x.path, t(`tool.${x.id}.name`))} - ${h(t(`tool.${x.id}.desc`))}</li>`))}${[1, 2, 3, 4].filter((n) => n < 3 || text[`hub.${route.id}.about${n}h`]).map((n) => `<h2>${h(t(`hub.${route.id}.about${n}h`))}</h2><p>${h(t(`hub.${route.id}.about${n}p`))}</p>`).join('')}<p>${h(t('hub.privacy'))}</p>`;
    return out(t(`hub.${route.id}.seoTitle`), t(`hub.${route.id}.seoDesc`), body, listGraph({ ...base, url: urlFor(config, lang, hub.path), name, description: t(`hub.${route.id}.seoDesc`), parents: [], items: group.map((x) => ({ name: t(`tool.${x.id}.name`), url: urlFor(config, lang, x.path) })) }));
  }
  if (route.kind === 'guides') {
    const groups = groupGuides().map((group) => `<h2>${h(t(group.key))}</h2>${list(group.guides.map((g) => `<li>${link(g.path, guideTexts[lang][g.slug].title)} - ${h(guideTexts[lang][g.slug].desc)}</li>`))}`);
    const body = `<h1>${h(t('guides.title'))}</h1><p>${h(t('guides.intro'))}</p>${groups.join('')}`;
    return out(t('guides.seoTitle'), t('guides.seoDesc'), body, listGraph({ ...base, name: t('guides.title'), description: t('guides.seoDesc'), parents: [] }));
  }
  if (route.kind === 'guide') {
    const g = guideTexts[lang][route.id];
    const more = guideMoreFor(lang, route.id);
    const tool = tools.find((x) => x.id === route.tool);
    const related = relatedGuides(guides.find((x) => x.slug === route.id));
    const same = guides.filter((x) => x.tool === route.tool && x.slug !== route.id && !related.includes(x));
    const parents = [{ name: t('guides.title'), url: urlFor(config, lang, guidesPath) }];
    const body =
      `<nav aria-label="breadcrumb">${link('/', t('nav.homeShort'))} › ${link(guidesPath, t('guides.title'))}</nav>` +
      `<h1>${h(g.title)}</h1><p>${h(g.intro)}</p><h2>${h(t('guides.stepsHeading'))}</h2><ol>${g.steps.map((s) => `<li>${h(s)}</li>`).join('')}</ol>` +
      `<p>${link(tool.path, t('guides.openTool', { tool: t(`tool.${tool.id}.name`) }))}</p><h2>${h(t('guides.tipsHeading'))}</h2>${list(g.tips.map((s) => `<li>${h(s)}</li>`))}${more ? `<h2>${h(more.h)}</h2>${more.p.map((x) => `<p>${h(x)}</p>`).join('')}` : ''}${[...(more?.extra ?? []), ...((guideDeep[lang] ?? guideDeepEn)[route.id] ?? [])].map((e) => `<h2>${h(e.h)}</h2>${e.p.map((x) => `<p>${h(x)}</p>`).join('')}${(e.links ?? []).map((id) => tools.find((x) => x.id === id)).filter(Boolean).map((x) => `<p>${link(x.path, t('guides.openTool', { tool: t(`tool.${x.id}.name`) }))}</p>`).join('')}`).join('')}` +
      (sourcesFor(route.id).length ? `<h2>${h(t('guides.sourcesHeading'))}</h2>${list(sourcesFor(route.id).map((x) => `<li><a href="${h(x.url)}" rel="noopener">${h(x.name)}</a></li>`))}` : '') +
      (related.length ? `<h2>${h(t('guides.relatedHeading'))}</h2>${list(related.map((x) => `<li>${link(x.path, guideTexts[lang][x.slug].title)}</li>`))}` : '') +
      (same.length ? `<h2>${h(t('guides.sameToolHeading'))}</h2>${list(same.map((x) => `<li>${link(x.path, guideTexts[lang][x.slug].title)}</li>`))}` : '');
    return out(g.title, g.desc, body, guideGraph({ ...base, name: g.title, description: g.desc, parents }, g.steps, guideDate(guides.find((x) => x.slug === route.id))), route.tool);
  }
  const p = `${route.id}.`;
  const sections = Array.from({ length: route.sections }, (_, i) => `<h2>${h(t(`${p}s${i + 1}.h`))}</h2><p>${h(t(`${p}s${i + 1}.p`))}</p>`);
  // The contact page must show the real address in plain HTML, for crawlers that do not run scripts.
  const mail = route.id === 'contact' ? `<p>${h(t('contact.s1.h'))}: <a href="mailto:${h(config.contactEmail)}">${h(config.contactEmail)}</a></p>` : '';
  return { ...out(t(`${p}seoTitle`), t(`${p}seoDesc`), `<h1>${h(t(`${p}title`))}</h1><p>${h(t(`${p}intro`))}</p>${sections.join('')}${mail}`), noindex: Boolean(route.noindex) };
}

// Page shown for unknown addresses. Hidden from search engines.
export function describeNotFound(en) {
  return { title: en['notfound.title'], description: en['notfound.text'], jsonLd: null, noindex: true, image: 'default', body: `<h1>${h(en['notfound.title'])}</h1><p>${h(en['notfound.text'])}</p>` };
}
