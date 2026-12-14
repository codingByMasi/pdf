// Loads the deeper sections of a guide in the page language, after the page shows, so other pages do not carry this text.
import { useEffect, useState } from 'react';

const loaders = { en: () => import('./guideDeepEn.js'), hi: () => import('./guideDeepHi.js') };

export function useGuideDeep(lang, slug) {
  const [deep, setDeep] = useState([]);
  useEffect(() => {
    let live = true;
    setDeep([]);
    (loaders[lang] ?? loaders.en)()
      .then((m) => { if (live) setDeep(m.guideDeep[slug] ?? []); })
      .catch(() => {});
    return () => { live = false; };
  }, [lang, slug]);
  return deep;
}
