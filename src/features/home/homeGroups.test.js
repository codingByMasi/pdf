// Tests for the home page grouping: small groups are shown inside bigger ones, every tool still shows once.
import { describe, it, expect } from 'vitest';
import { categories, tools } from '../../shared/lib/toolCatalog.js';
import { en } from '../../shared/i18n/en.js';
import { foldedInto, homeGroupOf, homeGroups } from './homeGroups.js';

describe('homeGroups', () => {
  const groups = homeGroups();
  it('shows every tool exactly once', () => {
    const shown = groups.flatMap((g) => g.tools.map((t) => t.id));
    expect(shown.sort()).toEqual(tools.map((t) => t.id).sort());
  });
  it('folds the small groups into a bigger one', () => {
    expect(groups.map((g) => g.category)).not.toContain('sign');
    expect(groups.find((g) => g.category === 'edit').categories).toEqual(['edit', 'sign']);
    expect(groups.find((g) => g.category === 'toPdf').categories).toEqual(['toPdf', 'toImage']);
    expect(groups.find((g) => g.category === 'organize').categories).toEqual(['organize', 'compress']);
    expect(groups).toHaveLength(categories.length - Object.keys(foldedInto).length);
    expect(homeGroupOf('compress')).toBe('organize');
    expect(homeGroupOf('image')).toBe('image');
  });
  it('has words for every group label', () => {
    for (const g of groups) expect(en[g.labelKey], g.labelKey).toBeTruthy();
  });
  it('keeps catalog order inside a group', () => {
    const edit = groups.find((g) => g.category === 'edit').tools;
    expect(edit.map((t) => t.id)).toEqual(tools.filter((t) => ['edit', 'sign'].includes(t.category)).map((t) => t.id));
  });
});
