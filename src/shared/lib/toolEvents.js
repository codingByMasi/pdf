// Counts tool use in Google Analytics: only the tool id, the page language and ok or error. Never file names, contents, sizes or typed text.
import { findToolById } from './toolCatalog.js';

const OUTCOMES = ['ok', 'error'];

// True when the visitor's last cookie choice turned analytics off. Region defaults are handled by Google's consent mode itself.
function analyticsRefused(dataLayer) {
  if (!Array.isArray(dataLayer)) return false;
  for (let i = dataLayer.length - 1; i >= 0; i -= 1) {
    const entry = dataLayer[i];
    if (entry && entry[0] === 'consent' && entry[1] === 'update' && entry[2] && 'analytics_storage' in entry[2]) {
      return entry[2].analytics_storage !== 'granted';
    }
  }
  return false;
}

// Keeps only the allowed values. Anything else is dropped, so nothing personal can slip through.
export function safeToolParams(values) {
  const { toolId, lang, outcome } = values || {};
  if (typeof toolId !== 'string' || !findToolById(toolId)) return null;
  const params = { tool_id: toolId };
  if (typeof lang === 'string' && /^[a-z]{2}$/.test(lang)) params.lang = lang;
  if (OUTCOMES.includes(outcome)) params.outcome = outcome;
  return params;
}

// Sends one event if Google Analytics is loaded and allowed. Does nothing otherwise, and never throws.
export function sendToolEvent(name, values, win = typeof window === 'undefined' ? undefined : window) {
  try {
    if (name !== 'tool_open' && name !== 'tool_result') return false;
    if (!win || typeof win.gtag !== 'function' || analyticsRefused(win.dataLayer)) return false;
    const params = safeToolParams(values);
    if (!params) return false;
    win.gtag('event', name, params);
    return true;
  } catch {
    return false;
  }
}

export const trackToolOpen = (toolId, lang) => sendToolEvent('tool_open', { toolId, lang });
export const trackToolResult = (toolId, outcome) => sendToolEvent('tool_result', { toolId, outcome });
