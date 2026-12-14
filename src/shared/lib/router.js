// Tiny page router: reads the address bar and changes pages without reloading. Hindi pages live under /hi.
import { useSyncExternalStore } from 'react';

const listeners = new Set();
const HINDI = '/hi';

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener('popstate', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('popstate', callback);
  };
}

// Splits an address into its language and the page path: "/hi/merge-pdf" gives { lang: 'hi', path: '/merge-pdf' }.
export function splitPath(raw) {
  const clean = raw.replace(/\/+$/, '') || '/';
  if (clean === HINDI || clean.startsWith(`${HINDI}/`)) return { lang: 'hi', path: clean.slice(HINDI.length) || '/' };
  return { lang: 'en', path: clean };
}

// Gives the real address of a page path in a language: ("hi", "/") becomes "/hi", ("hi", "/#tools") becomes "/hi#tools".
export function localize(lang, path) {
  if (lang !== 'hi') return path;
  const [page, hash] = path.split('#');
  return (page === '/' ? HINDI : `${HINDI}${page}`) + (hash ? `#${hash}` : '');
}

const rawPath = () => window.location.pathname;
const currentPath = () => splitPath(rawPath()).path;

// After a page change: go to the #part of the address once the new page is drawn, or to the top.
function scrollAfterChange(hash) {
  if (!hash) {
    window.scrollTo(0, 0);
    return;
  }
  requestAnimationFrame(() => {
    const target = document.getElementById(hash);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  });
}

// raw: the real address (already with /hi when needed). It may end in #part, like "/#tools".
export function navigate(raw) {
  const hash = raw.split('#')[1] ?? '';
  if (raw === rawPath() + window.location.hash && !hash) return;
  if (raw !== rawPath() + window.location.hash) window.history.pushState({}, '', raw);
  listeners.forEach((callback) => callback());
  scrollAfterChange(hash);
}

// Changes the address to another language without adding a history entry.
export function switchAddressLanguage(lang) {
  const next = localize(lang, currentPath());
  if (next !== rawPath()) window.history.replaceState({}, '', next + window.location.search + window.location.hash);
}

export const languageFromAddress = () => splitPath(rawPath()).lang;

export function useRoute() {
  return useSyncExternalStore(subscribe, currentPath, () => '/');
}
