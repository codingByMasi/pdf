// Tests that empty boxes are left out, dates read naturally and fixed answers print in the PDF language.
import { describe, expect, it } from 'vitest';
import { tFor } from '../docKit/tFor.js';
import { blankForm, filledSections, formatDate } from './biodataFields.js';

describe('biodataFields', () => {
  it('leaves out empty boxes and empty sections, and keeps the name out of the rows', async () => {
    const t = await tFor('en');
    const out = filledSections({ ...blankForm(), name: 'Asha', height: ' 5 ft 4 in ', phone: '98xxxxxx10' }, t);
    expect(out.map((s) => s.id)).toEqual(['personal', 'contact']);
    expect(out[0].rows).toEqual([{ key: 'height', label: 'Height', value: '5 ft 4 in' }]);
  });
  it('writes the date of birth as day, month name and year', async () => {
    expect(formatDate('1996-03-12', await tFor('en'))).toBe('12 March 1996');
    expect(formatDate('1996-03-12', await tFor('hi'))).toBe('12 मार्च 1996');
    expect(formatDate('12/03/1996', await tFor('en'))).toBe('12/03/1996');
  });
  it('prints choices in the PDF language and ignores unknown ones', async () => {
    const hi = filledSections({ ...blankForm(), manglik: 'unsure', familyType: 'joint' }, await tFor('hi'));
    expect(hi[0].rows[0].value).toBe('पता नहीं');
    expect(hi[1].rows[0].value).toBe('संयुक्त परिवार');
    expect(filledSections({ ...blankForm(), manglik: 'maybe' }, await tFor('en'))).toEqual([]);
  });
});
