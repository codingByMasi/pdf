// Tests for reading the chosen exam and file from the page address.
import { describe, it, expect } from 'vitest';
import { startChoice } from './startChoice.js';

describe('startChoice', () => {
  it('starts on the bank photo', () => expect(startChoice('')).toEqual({ exam: 'bank', item: 'photo' }));
  it('reads exam and file', () => expect(startChoice('?exam=bank&file=signature')).toEqual({ exam: 'bank', item: 'signature' }));
  it('uses the first file of the exam when the file is unknown', () => expect(startChoice('?exam=ssc&file=photo')).toEqual({ exam: 'ssc', item: 'signature' }));
  it('ignores unknown exams', () => expect(startChoice('?exam=nope')).toEqual({ exam: 'bank', item: 'photo' }));
});
