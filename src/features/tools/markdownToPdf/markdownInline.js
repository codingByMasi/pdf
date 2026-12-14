// Reads the marks inside one Markdown line: **bold**, *italic* / _italic_, `code` and [links](https://...).
const LINK = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/;
const ESCAPABLE = '\\`*_[]()#+-.!|>~';
const SAFE_LINK = /^(https?:\/\/[^\s<>"]+|mailto:[^\s<>"]+)$/i;
const isWordChar = (ch) => Boolean(ch) && /[\p{L}\p{N}]/u.test(ch);

export const isSafeLink = (url) => SAFE_LINK.test(url);

// Finds where a *, _, ** or __ mark that opens at "from" closes, or -1.
function findClose(text, from, mark) {
  for (let j = from; j <= text.length - mark.length; j += 1) {
    if (text[j] === '\\') {
      j += 1;
      continue;
    }
    if (text[j] === '`') {
      const end = text.indexOf('`', j + 1);
      if (end > 0) j = end;
      continue;
    }
    if (text.startsWith(mark, j) && !/\s/.test(text[j - 1])) {
      if (mark.length === 2) while (text[j + 2] === mark[0]) j += 1; // "***" closes with its last two stars
      const after = text[j + mark.length];
      if (mark.length === 1 && (text[j + 1] === mark || text[j - 1] === mark)) continue;
      if (mark[0] === '_' && isWordChar(after)) continue;
      return j;
    }
  }
  return -1;
}

function parse(text, style, out) {
  let buf = '';
  const flush = () => {
    if (buf) out.push({ ...style, text: buf });
    buf = '';
  };
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '\\' && ESCAPABLE.includes(text[i + 1] ?? '')) {
      buf += text[i + 1];
      i += 1;
      continue;
    }
    if (ch === '`') {
      const end = text.indexOf('`', i + 1);
      if (end > i + 1) {
        flush();
        out.push({ ...style, code: true, text: text.slice(i + 1, end) });
        i = end;
        continue;
      }
    }
    if (ch === '[') {
      const m = LINK.exec(text.slice(i));
      if (m) {
        flush();
        if (isSafeLink(m[2])) parse(m[1], { ...style, href: m[2] }, out);
        else parse(`${m[1]} (${m[2]})`, style, out);
        i += m[0].length - 1;
        continue;
      }
    }
    if (ch === '*' || ch === '_') {
      const mark = text[i + 1] === ch ? ch + ch : ch;
      const opensWord = !(ch === '_' && isWordChar(text[i - 1]));
      const next = text[i + mark.length];
      const close = opensWord && next && !/\s/.test(next) ? findClose(text, i + mark.length + 1, mark) : -1;
      if (close > 0) {
        flush();
        const inner = mark.length === 2 ? { bold: true } : { italic: true };
        parse(text.slice(i + mark.length, close), { ...style, ...inner }, out);
        i = close + mark.length - 1;
        continue;
      }
    }
    buf += ch;
  }
  flush();
}

// Joins neighbouring pieces with the same look, and drops flags that are off, so runs stay small.
function tidy(runs) {
  const out = [];
  for (const run of runs) {
    const clean = { text: run.text, bold: Boolean(run.bold) };
    if (run.italic) clean.italic = true;
    if (run.code) clean.code = true;
    if (run.href) clean.href = run.href;
    const last = out.at(-1);
    const same = last && ['bold', 'italic', 'code', 'href'].every((k) => last[k] === clean[k]);
    if (same) last.text += clean.text;
    else out.push(clean);
  }
  return out;
}

// Returns runs [{ text, bold, italic?, code?, href? }]. Pictures become their alt text.
export function inlineRuns(text) {
  const out = [];
  parse(text.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1'), { bold: false }, out);
  const runs = tidy(out);
  return runs.length ? runs : [{ text: '', bold: false }];
}
