// Makes CSS smaller: removes comments and extra spaces and the last semicolon of each block. Text in quotes and url(...) is left alone.
const PIECES = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)]*\)|\/\*[\s\S]*?\*\/)/gi;

// A colon is in a declaration ("color: red") when a ; or } comes before the next {.
// Otherwise it is in a selector, where "div :first-child" needs its space (it means "inside a div"),
// or in a line like "@media (min-width: 500px)", where the space can go.
const MEDIA_LINE = /^@(media|container|page|import)\b/i;

function tidyColons(text) {
  const out = [];
  const braces = /[{;}]/g;
  let lineStart = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch !== ':') {
      out.push(ch);
      if (ch === '{' || ch === '}' || ch === ';') lineStart = out.length;
      continue;
    }
    braces.lastIndex = i + 1;
    const next = braces.exec(text);
    const inDeclaration = !next || next[0] !== '{';
    if ((inDeclaration || MEDIA_LINE.test(out.slice(lineStart).join('').trimStart())) && out[out.length - 1] === ' ') out.pop();
    out.push(':');
    while (text[i + 1] === ' ') i += 1;
  }
  return out.join('');
}

export function minifyCss(css) {
  const keep = [];
  // One pass from left to right: strings and urls are hidden so nothing can change them, comments are dropped.
  // Because it goes left to right, a "/* */" inside a string stays part of the string.
  let text = css.replace(PIECES, (m) => {
    if (m.startsWith('/*')) return '';
    keep.push(m);
    return `\u0000${keep.length - 1}\u0000`;
  });
  text = text
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
  text = tidyColons(text);
  return text.replace(/\u0000(\d+)\u0000/g, (_, i) => keep[Number(i)]);
}
