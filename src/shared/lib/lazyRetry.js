// Loads a screen only when it is opened. If its file fails to load (a new release went live, or the network dropped), it tries once more, then reloads the page once.
import { lazy } from 'react';

const KEY = 'reloaded-for-missing-file';

export function loadWithRetry(load, { reload = () => window.location.reload(), store = globalThis.sessionStorage } = {}) {
  return load()
    .catch(() => load())
    .then((mod) => {
      try { store?.removeItem(KEY); } catch { /* storage may be blocked */ }
      return mod;
    })
    .catch((error) => {
      let done = false;
      try { done = store?.getItem(KEY) === '1'; store?.setItem(KEY, '1'); } catch { done = true; }
      if (!done) {
        reload();
        return new Promise(() => {});
      }
      throw error;
    });
}

export const lazyRetry = (load) => lazy(() => loadWithRetry(load));
