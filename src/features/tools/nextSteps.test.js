// Tests for the "what next" links shown after a download.
import { describe, it, expect } from 'vitest';
import { findToolById } from '../../shared/lib/toolCatalog.js';
import { nextToolsFor } from './NextSteps.jsx';

describe('nextToolsFor', () => {
  it('offers Compress PDF first for PDF tools, then tools of the same group, at most 3', () => {
    const next = nextToolsFor(findToolById('merge'));
    expect(next.map((x) => x.id)[0]).toBe('compress');
    expect(next.length).toBe(3);
    expect(next.every((x) => x.id !== 'merge')).toBe(true);
  });
  it('does not offer a tool as its own next step', () => {
    expect(nextToolsFor(findToolById('compress')).some((x) => x.id === 'compress')).toBe(false);
  });
  it('works for tools that do not take PDF files', () => {
    expect(nextToolsFor(findToolById('wordCount')).length).toBeGreaterThan(0);
  });
});
