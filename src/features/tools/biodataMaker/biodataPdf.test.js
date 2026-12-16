// Tests that the biodata PDF is one page with a name only, with every box full, with a photo and in Hindi.
import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { loadTestFont } from '../../../shared/lib/testFonts.js';
import { tinyJpg, tinyPng } from '../../../shared/lib/testImages.js';
import { tFor } from '../docKit/tFor.js';
import { ALL_FIELDS, blankForm } from './biodataFields.js';
import { biodataPdf } from './biodataPdf.js';

const accent = '#b91c1c';
const pages = async (bytes) => (await PDFDocument.load(bytes)).getPageCount();
// Every box filled to its longest allowed length, the worst case for fitting on one page.
const longest = () => {
  const form = blankForm();
  for (const f of ALL_FIELDS) {
    if (f.kind === 'choice') form[f.key] = f.options[0];
    else if (f.kind === 'date') form[f.key] = '1996-03-12';
    else form[f.key] = 'Word '.repeat(Math.ceil(f.max / 5)).slice(0, f.max).trim();
  }
  return { ...form, heading: 'Shree Ganeshaya Namah '.repeat(3).slice(0, 60), accent };
};

describe('biodataPdf', () => {
  it('makes one page with only a name', async () => {
    const out = await biodataPdf({ ...blankForm(), name: 'Asha Verma', accent }, null, await tFor('en'), { loadBytes: loadTestFont });
    expect(await pages(out.bytes)).toBe(1);
    expect(out.replaced).toBe(0);
    expect(out.fits).toBe(true);
  });
  it('fits every box at its longest on one page, with a photo', async () => {
    const out = await biodataPdf(longest(), { bytes: tinyJpg, type: 'jpg' }, await tFor('en'), { loadBytes: loadTestFont });
    expect(await pages(out.bytes)).toBe(1);
    expect(out.fits).toBe(true);
    expect(out.replaced).toBe(0);
  });
  it('writes Hindi labels and Hindi text with no missing letters', async () => {
    const data = { ...blankForm(), name: 'रवि कुमार शर्मा', dob: '1995-11-02', birthPlace: 'वाराणसी', education: 'एम.ए. (हिन्दी)', father: 'श्री राम शर्मा', manglik: 'no', familyType: 'joint', phone: '98xxxxxx10 (पिता)', accent };
    const out = await biodataPdf(data, { bytes: tinyPng, type: 'png' }, await tFor('hi'), { loadBytes: loadTestFont });
    expect(await pages(out.bytes)).toBe(1);
    expect(out.replaced).toBe(0);
    expect(out.fits).toBe(true);
  });
  it('fits every box at its longest in Hindi too', async () => {
    const out = await biodataPdf(longest(), { bytes: tinyJpg, type: 'jpg' }, await tFor('hi'), { loadBytes: loadTestFont });
    expect(await pages(out.bytes)).toBe(1);
    expect(out.fits).toBe(true);
  });
});
