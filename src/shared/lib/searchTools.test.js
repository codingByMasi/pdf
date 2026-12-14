// Tests for searchTools: scoring, everyday words, common words and Hindi.
import { describe, it, expect } from 'vitest';
import { searchTools } from './searchTools.js';
import { tools } from './toolCatalog.js';
import { en } from '../i18n/en.js';
import { hi } from '../i18n/hi.js';

const list = [{ id: 'a', t: 'Merge PDF Join files' }, { id: 'b', t: 'Split PDF Cut pages' }, { id: 'c', t: 'PDF जोड़ें' }];
const textOf = (tool) => tool.t;
const ids = (found) => found.map((x) => x.id);

// The real tool list, as the home page searches it (name, then description, group and the Hindi name).
const nameOf = (tool) => en[`tool.${tool.id}.name`];
const restOf = (tool) => `${en[`tool.${tool.id}.desc`]} ${en[`category.${tool.category}`]} ${hi[`tool.${tool.id}.name`]}`;
const find = (query) => ids(searchTools(tools, query, nameOf, restOf));

describe('searchTools', () => {
  it('returns everything for an empty search', () => {
    expect(searchTools(list, '   ', textOf)).toBe(list);
  });
  it('matches any letter case', () => {
    expect(ids(searchTools(list, 'MERGE', textOf))).toEqual(['a']);
  });
  it('keeps a tool when any good word matches, but not for "pdf" alone', () => {
    expect(ids(searchTools(list, 'pdf cut', textOf))).toEqual(['b']);
    expect(searchTools(list, 'pdf nothing', textOf)).toEqual([]);
    expect(ids(searchTools(list, 'pdf', textOf))).toEqual(['a', 'b', 'c']);
  });
  it('finds a tool from the start of a word', () => {
    expect(ids(searchTools(list, 'mer', textOf))).toEqual(['a']);
  });
  it('works with Hindi words', () => {
    expect(ids(searchTools(list, 'जोड़ें', textOf))).toEqual(['c']);
  });
  it('puts the best match first', () => {
    expect(find('merge pdf')[0]).toBe('merge');
    expect(find('split pdf by size')[0]).toBe('splitSize');
  });
});

describe('searchTools with everyday words', () => {
  it('"reduce pdf size" finds Compress PDF first', () => {
    expect(find('reduce pdf size')[0]).toBe('compress');
  });
  it('"combine pdf" finds Merge PDF', () => {
    expect(find('combine pdf')[0]).toBe('merge');
  });
  it('"shrink photo" finds a picture compress tool first', () => {
    expect(['imageCompress', 'imageTarget']).toContain(find('shrink photo')[0]);
  });
  it('understands a few more everyday words', () => {
    expect(find('cut pdf')[0]).toBe('split');
    expect(find('turn pdf')).toContain('rotate');
    expect(find('pdf signature')[0]).toBe('sign');
    expect(find('jpeg to pdf')).toContain('jpgToPdf');
    expect(find('word to pdf')[0]).toBe('docxToPdf');
    expect(find('photos to pdf')).toContain('jpgToPdf');
  });
  it('drops tools that only match "pdf" when other words were typed', () => {
    const found = find('reduce pdf size');
    expect(found).not.toContain('merge');
    expect(found).not.toContain('rotate');
  });
  it('understands a few Hindi words', () => {
    expect(find('पीडीएफ छोटा')).toContain('compress');
    expect(find('फोटो छोटा')).toContain('imageCompress');
    expect(find('हस्ताक्षर')[0]).toBe('sign');
  });
});

describe('searchTools order', () => {
  it('prefers a whole word and the typed word order', () => {
    expect(find('word to pdf')[0]).toBe('docxToPdf');
    expect(find('pdf to jpg')[0]).toBe('pdfToJpg');
    expect(find('jpg to pdf')[0]).toBe('jpgToPdf');
    expect(find('convert to pdf')[0]).toBe('jpgToPdf');
  });
});
