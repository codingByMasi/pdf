// Sends visitors on the www address (or any other copy of the site) to the main address, keeping the page, query and anchor.
import { config } from '../../config.js';

// Returns the address to move to, or null when the visitor is already on the main site or on a test or preview address.
export function mainSiteUrl(href, siteUrl = config.siteUrl) {
  const here = new URL(href);
  const main = new URL(siteUrl);
  if (here.hostname !== `www.${main.hostname}`) return null;
  return `${main.origin}${here.pathname}${here.search}${here.hash}`;
}

export function moveToMainSite() {
  if (typeof window === 'undefined') return false;
  const target = mainSiteUrl(window.location.href);
  if (!target) return false;
  window.location.replace(target);
  return true;
}
