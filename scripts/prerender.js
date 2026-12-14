// After the build: writes one ready-made page per address and language, so search engines see the real text.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from '../src/config.js';
import { en } from '../src/shared/i18n/en.js';
import { hi } from '../src/shared/i18n/hi.js';
import { allRoutes } from './routes.js';
import { applyToTemplate } from './seoHead.js';
import { describeNotFound, describeRoute } from './seoPages.js';
import { footerLinks, headerLinks } from './seoFooter.js';
import { fileFor, languages } from './seoShared.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const texts = { en, hi };

// The words of each language are a separate file. Each page asks for its own language's file at once, so it loads alongside the app.
const assets = readdirSync(join(dist, 'assets'));
const wordsFile = Object.fromEntries(languages.map((lang) => [lang, assets.find((name) => new RegExp(`^${lang}-[\\w-]+\\.js$`).test(name))]));
const preloadWords = (html, lang) =>
  wordsFile[lang] ? html.replace('</head>', `  <link rel="modulepreload" crossorigin href="/assets/${wordsFile[lang]}">\n  </head>`) : html;

for (const lang of languages) {
  for (const route of allRoutes()) {
    // "/merge-pdf" becomes merge-pdf.html and "/hi/merge-pdf" becomes hi/merge-pdf.html. Cloudflare Pages serves them without ".html".
    const file = fileFor(lang, route.path);
    mkdirSync(dirname(join(dist, file)), { recursive: true });
    const info = describeRoute(route, texts[lang], config, lang);
    writeFileSync(join(dist, file), preloadWords(applyToTemplate(template, { ...info, body: headerLinks(texts[lang], lang) + info.body + footerLinks(texts[lang], lang) }, route, config, lang), lang));
  }
}
// Cloudflare Pages sends this file, with a real "not found" status, for unknown addresses.
writeFileSync(join(dist, '404.html'), preloadWords(applyToTemplate(template, (({ ...i }) => ({ ...i, body: i.body + footerLinks(en, 'en') }))(describeNotFound(en)), { path: '/404' }, config), 'en'));
console.log(`Prerendered ${allRoutes().length * languages.length} pages (English and Hindi) and 404.html`);
