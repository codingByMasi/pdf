// The plain text pages: About, Privacy, Terms, Contact. "sections" is how many text blocks each has; "noindex" keeps a page out of search results and the sitemap.
export const pages = [
  { id: 'about', path: '/about', sections: 7 },
  { id: 'privacy', path: '/privacy', sections: 13 },
  { id: 'terms', path: '/terms', sections: 9 },
  { id: 'licences', path: '/licences', sections: 5, noindex: true },
  { id: 'help', path: '/help', sections: 8 },
  { id: 'contact', path: '/contact', sections: 5 },
];

export function findPageByPath(path) {
  return pages.find((page) => page.path === path);
}
