// After the build: when a Google Analytics id is set, adds the visit counter to every built page and opens the security rules just enough for it. Does nothing without an id.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { config } from '../src/config.js';

export const ANALYTICS_SOURCES = {
  'script-src': ['https://www.googletagmanager.com'],
  'connect-src': ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://*.googletagmanager.com'],
  'img-src': ['https://*.google-analytics.com', 'https://*.googletagmanager.com'],
};
// Countries where analytics cookies stay off by default (EEA, UK, Switzerland).
export const CONSENT_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH'];

export const isValidMeasurementId = (id) => /^G-[A-Z0-9]{6,12}$/.test(String(id));

// The small start-up file. It sits on our own address because the security rules block inline scripts.
export function buildInitScript(id) {
  return `window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', region: ${JSON.stringify(CONSENT_REGIONS)} });
gtag('js', new Date());
gtag('config', ${JSON.stringify(id)}, { allow_google_signals: false, allow_ad_personalization_signals: false });
`;
}

export function addAnalyticsSources(csp) {
  const rules = csp.split(';').map((r) => r.trim()).filter(Boolean);
  return rules.map((rule) => {
    const [name, ...values] = rule.split(/\s+/);
    const extra = ANALYTICS_SOURCES[name];
    return extra ? [name, ...values, ...extra.filter((e) => !values.includes(e))].join(' ') : rule;
  }).join('; ');
}

export function analyticsHeaders(text) {
  return text.replace(/(Content-Security-Policy:\s*)([^\n]+)/, (_, label, csp) => `${label}${addAnalyticsSources(csp)}`);
}

export function addAnalyticsTags(html, id) {
  if (html.includes('googletagmanager.com/gtag/js')) return html;
  const tags = `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script src="/ga-init.js"></script>`;
  return html.replace('</head>', `    ${tags}\n  </head>`);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'assets' ? [] : htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
  const id = config.analytics?.measurementId;
  if (!id) {
    console.log('No analytics id: no visit counter');
  } else if (!isValidMeasurementId(id)) {
    throw new Error('config.analytics.measurementId looks wrong (it looks like G-ABCD123456).');
  } else {
    writeFileSync(join(dist, 'ga-init.js'), buildInitScript(id));
    const pages = htmlFiles(dist);
    for (const file of pages) writeFileSync(file, addAnalyticsTags(readFileSync(file, 'utf8'), id));
    const headers = join(dist, '_headers');
    writeFileSync(headers, analyticsHeaders(readFileSync(headers, 'utf8')));
    console.log(`Analytics on: added the visit counter to ${pages.length} pages and opened the security rules for it`);
  }
}
