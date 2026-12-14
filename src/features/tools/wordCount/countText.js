// Counts words, characters, sentences, paragraphs and reading time. Works with Hindi too.
const NOT_AN_END = '\u2024';
// Short forms whose dot does not end a sentence (Dr. Rao, Rs. 500, e.g. this).
const SHORT_FORMS = /\b(Dr|Mr|Mrs|Ms|Prof|Sr|Jr|St|Smt|Shri|Rs|vs|Fig|approx|Govt|Dept|Mt)\.(?=\s+\S)/gi;

// Hides dots that are not sentence ends: in numbers (3.5), short forms, e.g. / i.e., and initials (R. K. Gupta).
function hideFalseEnds(text) {
  return text
    .replace(/(\d)\.(?=\d)/g, `$1${NOT_AN_END}`)
    .replace(/\b(e\.g|i\.e)\./gi, (m) => m.replace(/\./g, NOT_AN_END))
    .replace(SHORT_FORMS, `$1${NOT_AN_END}`)
    .replace(/\b(No)\.(?=\s*\d)/g, `$1${NOT_AN_END}`)
    .replace(/(^|[\s(])([A-Z])\.(?=\s+[A-Z])/g, `$1$2${NOT_AN_END}`);
}

export function countText(text) {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const marked = hideFalseEnds(trimmed);
  const sentences = trimmed ? (marked.match(/[^.!?।]+[.!?।]+|[^.!?।]+$/g) ?? []).filter((s) => s.trim()).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
  const characters = [...text].length;
  const noSpaces = [...text.replace(/\s/g, '')].length;
  return { words, characters, noSpaces, sentences, paragraphs, lines: text ? text.split('\n').length : 0, readMinutes: words ? Math.max(1, Math.round(words / 200)) : 0 };
}
