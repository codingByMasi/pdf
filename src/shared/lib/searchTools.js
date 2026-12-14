// Finds tools for what a person typed: each word found scores a point (more in the tool name), everyday words count too, best first.
import { synonyms } from './searchSynonyms.js';

// Words that say nothing about the job. Ignored, unless they are all the person typed.
const filler = new Set(['a', 'an', 'the', 'to', 'my', 'of', 'in', 'on', 'for', 'and', 'with', 'into', 'from', 'how', 'i', 'me', 'free', 'online', 'tool', 'tools', 'please', 'make', 'ko', 'se', 'में', 'को', 'से', 'का', 'की', 'के', 'करें']);
// Words that fit almost every tool. They help the order, but alone they do not keep a tool when better words were typed.
const common = new Set(['pdf', 'pdfs', 'file', 'files', 'document', 'documents', 'page', 'pages', 'फ़ाइल', 'फाइल']);

const clean = (text) => String(text).normalize('NFC').toLowerCase();
const split = (text) => clean(text).split(/[\s.,;:!?()"'/\\\-–—&+|।]+/).filter(Boolean);
const synonymMap = new Map(Object.entries(synonyms).map(([word, list]) => [clean(word), list.map(clean)]));

// The forms a typed word can take: itself, without a plural "s", and its everyday meanings.
function formsOf(word) {
  const base = word.length > 3 && word.endsWith('s') ? [word, word.slice(0, -1)] : [word];
  return [...new Set(base.flatMap((w) => [w, ...(synonymMap.get(w) ?? [])]))];
}

// How well a typed word fits a list of tool words: 2 for a whole word, 1 for the start of one ("comp" finds compress), 0 for none.
// A typed word may also start with a long tool word ("signature" finds sign).
function fit(toolWords, forms) {
  let best = 0;
  for (const f of forms) {
    for (const w of toolWords) {
      if (w === f) return 2;
      if (w.startsWith(f) || (w.length >= 4 && f.startsWith(w))) best = 1;
    }
  }
  return best;
}
const firstHit = (toolWords, forms) => toolWords.findIndex((w) => fit([w], forms) > 0);

// nameOf(tool) gives the tool name, textOf(tool) any other words (description, group, other language). Both may hold many words.
// Points per typed word: 3 or 4 when it is in the name, 1 or 2 when only in the other words. Bonus when the name has the words in the typed order.
export function searchTools(list, query, nameOf, textOf = () => '') {
  const typed = split(query);
  if (!typed.length) return list;
  const meaningful = typed.filter((w) => !filler.has(w));
  const words = (meaningful.length ? meaningful : typed).map((w) => ({ forms: formsOf(w), common: common.has(w) }));
  const strongTyped = words.some((w) => !w.common);
  return list
    .map((tool, index) => {
      const name = split(nameOf(tool));
      const rest = split(textOf(tool));
      let score = 0;
      let strong = false;
      const places = [];
      for (const word of words) {
        const inName = fit(name, word.forms);
        const inRest = inName ? 0 : fit(rest, word.forms);
        if (!inName && !inRest) continue;
        score += inName ? inName + 2 : inRest;
        if (inName) places.push(firstHit(name, word.forms));
        if (!word.common) strong = true;
      }
      if (places.length > 1 && places.every((p, i) => i === 0 || p > places[i - 1])) score += 1;
      return { tool, index, score: strongTyped && !strong ? 0 : score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((row) => row.tool);
}
