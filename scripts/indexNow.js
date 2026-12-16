// After a live deploy build: tells Bing and other IndexNow search engines about every page, so new and changed pages are crawled sooner.
import { pathToFileURL } from 'node:url';
import { config } from '../src/config.js';
import { indexedRoutes } from './routes.js';
import { languages, urlFor } from './seoShared.js';

export function indexNowBody(routes, siteUrl, key) {
  const site = { siteUrl };
  return {
    host: new URL(siteUrl).host,
    key,
    keyLocation: `${siteUrl}/${key}.txt`,
    urlList: routes.flatMap((route) => languages.map((lang) => urlFor(site, lang, route.path))),
  };
}

// Only Cloudflare's build of the main branch sends, so test builds and builds on a computer never do.
export const shouldSend = (env, key) => Boolean(key) && env.CF_PAGES === '1' && env.CF_PAGES_BRANCH === 'main';

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!shouldSend(process.env, config.indexNowKey)) {
    console.log('IndexNow: skipped (not the live build)');
  } else {
    const body = indexNowBody(indexedRoutes(), config.siteUrl, config.indexNowKey);
    try {
      const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15000),
      });
      console.log(`IndexNow: sent ${body.urlList.length} addresses, answer ${res.status}`);
    } catch {
      // A failed notice must never stop the deploy.
      console.log('IndexNow: could not send this time');
    }
  }
}
