// Tests that result figures carry their length for the CSS, and that the CSS never splits a figure.
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ResultGrid } from './ResultGrid.jsx';

describe('ResultGrid', () => {
  it('marks long figures so they get a smaller font', () => {
    const html = renderToStaticMarkup(createElement(ResultGrid, { items: [{ label: 'EMI', value: '₹10,623.52' }, { label: 'Total', value: '₹11,61,695.38' }, { label: 'Big', value: '₹10,00,00,00,000.00' }] }));
    expect(html).toContain('class="stat-value" style="--chars:10"');
    expect(html).toContain('class="stat-value stat-long" style="--chars:13"');
    expect(html).toContain('class="stat-value stat-longer"');
  });
  it('keeps a figure on one line in the CSS', () => {
    const css = readFileSync(new URL('../../../styles/text.css', import.meta.url), 'utf8');
    const rule = /\.stat dd \{[^}]*\}/.exec(css)[0];
    expect(rule).toContain('white-space: nowrap');
    expect(rule).not.toContain('overflow-wrap: anywhere');
  });
});
