// Tests the Markdown reader with English and Hindi text.
import { describe, it, expect } from 'vitest';
import { markdownToBlocks, printableBlocks } from './markdownBlocks.js';

const kinds = (md) => markdownToBlocks(md).blocks.map((b) => b.kind);

describe('markdownToBlocks', () => {
  it('reads headings, paragraphs, lists and rules', () => {
    expect(kinds('# Title\n\nSome text\nmore text\n\n- one\n- two\n\n1. a\n\n---')).toEqual(['heading', 'para', 'item', 'item', 'item', 'rule']);
  });
  it('joins lines of one paragraph and keeps bold', () => {
    const [block] = markdownToBlocks('Hello **world**\nagain').blocks;
    expect(block.runs).toEqual([{ text: 'Hello ', bold: false }, { text: 'world', bold: true }, { text: ' again', bold: false }]);
  });
  it('reads code blocks, quotes and tables', () => {
    const { blocks } = markdownToBlocks('```\nx = 1\n```\n\n> quoted\n\n| a | b |\n|---|---|\n| 1 | 2 |');
    expect(blocks[0]).toEqual({ kind: 'pre', text: 'x = 1' });
    expect(blocks[1].quote).toBe(true);
    expect(blocks[2].rows).toEqual([['a', 'b'], ['1', '2']]);
  });
  it('keeps link addresses for the PDF, counts pictures and handles Hindi', () => {
    const { blocks, skippedImages } = markdownToBlocks('## नमस्ते\n\n[site](https://a.b) ![pic](x.png)');
    expect(blocks[0].runs[0].text).toBe('नमस्ते');
    expect(blocks[1].runs[0]).toEqual({ text: 'site', bold: false, href: 'https://a.b' });
    expect(printableBlocks(blocks)[1].runs.map((r) => r.text).join('')).toContain('site (https://a.b)');
    expect(skippedImages).toBe(1);
  });
  it('marks italic and inline code', () => {
    const [block] = markdownToBlocks('a *one* _two_ `x * y` **b *c***').blocks;
    expect(block.runs).toEqual([
      { text: 'a ', bold: false },
      { text: 'one', bold: false, italic: true },
      { text: ' ', bold: false },
      { text: 'two', bold: false, italic: true },
      { text: ' ', bold: false },
      { text: 'x * y', bold: false, code: true },
      { text: ' ', bold: false },
      { text: 'b ', bold: true },
      { text: 'c', bold: true, italic: true },
    ]);
  });
  it('leaves snake_case words, lone stars and escaped marks alone', () => {
    const text = (md) => markdownToBlocks(md).blocks[0].runs;
    expect(text('my_file_name and 2 * 3 * 4')).toEqual([{ text: 'my_file_name and 2 * 3 * 4', bold: false }]);
    expect(text('\\*not italic\\*')).toEqual([{ text: '*not italic*', bold: false }]);
  });
  it('only makes web, mail links clickable; other links stay text', () => {
    const runs = markdownToBlocks('[a](mailto:x@y.z) [b](javascript:alert(1)) [c](http://e.f)').blocks[0].runs;
    expect(runs.find((r) => r.text === 'a').href).toBe('mailto:x@y.z');
    expect(runs.find((r) => r.text === 'c').href).toBe('http://e.f');
    expect(runs.some((r) => r.href?.startsWith('javascript'))).toBe(false);
    expect(runs.map((r) => r.text).join('')).toContain('b (javascript:alert(1');
  });
  it('indents nested list items', () => {
    expect(markdownToBlocks('- a\n  - b').blocks[1].depth).toBe(1);
  });
});
