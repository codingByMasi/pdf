// Tests for keepFaq, and a check on the real text: no tool page shows the same question twice.
import { describe, it, expect } from 'vitest';
import { tools } from '../../shared/lib/toolCatalog.js';
import { en } from '../../shared/i18n/en.js';
import { hi } from '../../shared/i18n/hi.js';
import { aboutNumbers, keepFaq } from './keepFaq.js';

const faqOf = (dict, id) => [1, 2, 3, 4, 5].filter((n) => n <= 2 || dict[`tool.${id}.faq${n}q`]).map((n) => ({ n, q: dict[`tool.${id}.faq${n}q`], a: dict[`tool.${id}.faq${n}a`] }));
const headingsOf = (dict, id) => aboutNumbers((n) => Boolean(dict[`tool.${id}.about${n}h`])).map((n) => dict[`tool.${id}.about${n}h`]);

describe('keepFaq', () => {
  it('drops a question that is already a heading, ignoring case and the question mark', () => {
    const faq = [{ n: 1, q: 'How much smaller will it get?' }, { n: 2, q: 'Is it free?' }];
    expect(keepFaq(faq, ['how much smaller will it get', 'Other'])).toEqual([faq[1]]);
    expect(keepFaq(faq, [])).toEqual(faq);
  });
  it.each([['en', en], ['hi', hi]])('hides the repeated question on Compress PDF (%s)', (lang, dict) => {
    const shown = keepFaq(faqOf(dict, 'compress'), headingsOf(dict, 'compress'));
    expect(shown.map((x) => x.n)).toEqual([1]);
  });
  it('reads about sections 1 to 7, skipping gaps', () => {
    expect(aboutNumbers((n) => n !== 5)).toEqual([1, 2, 3, 4, 6, 7]);
  });
  it.each([['en', en], ['hi', hi]])('leaves no repeated question on any tool page (%s)', (lang, dict) => {
    for (const tool of tools) {
      const headings = headingsOf(dict, tool.id).map((h) => h.toLowerCase());
      for (const item of keepFaq(faqOf(dict, tool.id), headingsOf(dict, tool.id))) {
        expect(headings, `${lang} ${tool.id}`).not.toContain(item.q.toLowerCase());
      }
    }
  });
});
