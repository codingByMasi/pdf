// The languages. Each one loads only when a page needs it, so an English page never downloads Hindi and a Hindi page never downloads English.
export const languages = {};

const loaders = {
  en: () => import('./en.js').then((module) => module.en),
  hi: () => import('./hi.js').then((module) => module.hi),
};

export const hasLanguage = (code) => code in loaders;

// English words, used only if a key is missing in another language. Empty until English has loaded (a test keeps both files complete).
export const fallbackLanguage = () => languages.en ?? {};

export async function loadLanguage(code) {
  if (!languages[code] && loaders[code]) languages[code] = await loaders[code]();
  return languages[code];
}
