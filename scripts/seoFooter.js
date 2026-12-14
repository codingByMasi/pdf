// The header menu and the footer page links as plain HTML. The footer page links (About, Privacy, Terms and more) as plain HTML, so crawlers that do not run scripts, like Google's advert check, can find them.
import { pages } from '../src/features/pages/pageList.js';
import { addressFor } from '../src/shared/lib/pageTitle.js';
import { escapeHtml as h } from './seoShared.js';

// The main menu (Home, Guides, About, Contact) at the top of every ready-made page, so crawlers that do not run scripts see the same menu as visitors.
export function headerLinks(text, lang) {
  const items = [{ path: '/', label: text['nav.homeShort'] }, { path: '/guides', label: text['nav.guides'] }, ...pages.filter((p) => p.id === 'about' || p.id === 'contact').map((p) => ({ path: p.path, label: text[`${p.id}.title`] }))];
  const links = items.map((i) => `<a href="${h(addressFor(lang, i.path))}">${h(i.label)}</a>`).join(' ');
  return `<header><nav aria-label="${h(text['nav.mainLabel'])}">${links}</nav></header>`;
}

export function footerLinks(text, lang) {
  const items = [{ path: '/guides', label: text['guides.title'] }, ...pages.map((p) => ({ path: p.path, label: text[`${p.id}.title`] }))];
  const links = items.map((i) => `<a href="${h(addressFor(lang, i.path))}">${h(i.label)}</a>`).join(' ');
  return `<nav aria-label="${h(text['nav.footerLabel'])}">${links}</nav>`;
}
