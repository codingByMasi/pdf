// Tests that the Markdown preview shows italic, code, bigger headings and safe links, and keeps scripts as text.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { markdownToBlocks } from '../markdownToPdf/markdownBlocks.js';
import { MarkdownView } from './MarkdownView.jsx';

const html = (md) => renderToStaticMarkup(createElement(MarkdownView, { blocks: markdownToBlocks(md).blocks }));

describe('MarkdownView', () => {
  it('shows italic as <em> and inline code as <code>', () => {
    const out = html('a *b* _c_ `d`');
    expect(out).toContain('<em>b</em>');
    expect(out).toContain('<em>c</em>');
    expect(out).toContain('<code>d</code>');
  });
  it('gives each heading level its own size class', () => {
    expect(html('# A\n\n## B')).toMatch(/<h3 class="md-h1">.*<\/h3><h4 class="md-h2">/);
  });
  it('makes safe links clickable in a new tab and keeps unsafe ones as text', () => {
    const out = html('[site](https://a.b) [bad](javascript:alert(1))');
    expect(out).toContain('<a href="https://a.b" target="_blank" rel="noopener noreferrer">site</a>');
    expect(out).not.toContain('href="javascript');
  });
  it('shows a script tag as plain text', () => {
    const out = html('<script>alert(1)</script> *x*');
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
  });
});
