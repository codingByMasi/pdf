// Which questions to show under a tool: a question is left out when the same words are already a heading in the about text above it.
const plain = (text) => String(text).normalize('NFC').toLowerCase().replace(/[\s?？!.।:]+/g, ' ').trim();

// faq: [{ n, q, a }], headings: the about-section headings of the same page.
export function keepFaq(faq, headings) {
  const seen = new Set(headings.map(plain));
  return faq.filter((item) => !seen.has(plain(item.q)));
}

// The about-section numbers a tool has (1 to 7). has(n) says whether heading n exists.
export const aboutNumbers = (has) => [1, 2, 3, 4, 5, 6, 7].filter(has);
