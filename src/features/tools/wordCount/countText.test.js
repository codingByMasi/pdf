// Tests for the word counter.
import { describe, expect, it } from 'vitest';
import { countText } from './countText.js';

describe('countText', () => {
  it('counts English', () => {
    const c = countText('Hello world. How are you?\n\nSecond paragraph!');
    expect(c).toMatchObject({ words: 7, sentences: 3, paragraphs: 2 });
  });
  it('counts Hindi words and full stops', () => {
    expect(countText('मेरा नाम आशा है। आप कैसे हैं।')).toMatchObject({ words: 7, sentences: 2 });
  });
  it('does not end a sentence at a decimal point or a short form like Dr. or e.g.', () => {
    expect(countText("Hello world. This is Asha's test! Is it 3.5 words? मैं ठीक हूँ।").sentences).toBe(4);
    expect(countText('Dr. Rao met Mr. Shah, e.g. at 5.30 pm and paid Rs. 1,250.50 to R. K. Gupta. Then they left.').sentences).toBe(2);
    expect(countText('Wait... what? Yes!').sentences).toBe(3);
  });
  it('counts nothing for empty text', () => {
    expect(countText('')).toMatchObject({ words: 0, characters: 0, sentences: 0, readMinutes: 0 });
  });
  it('counts emoji as one character', () => expect(countText('a😀').characters).toBe(2));
});
