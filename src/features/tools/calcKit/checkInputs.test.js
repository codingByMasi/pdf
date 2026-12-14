// Tests that calculator boxes are read with commas and that a problem names the box.
import { describe, expect, it } from 'vitest';
import { checkInputs } from './checkInputs.js';

const boxes = (amount, rate, years) => [
  { label: 'Amount', text: amount, rule: 'positive' },
  { label: 'Rate', text: rate, rule: 'zeroUp' },
  { label: 'Years', text: years, rule: 'positive' },
];

describe('checkInputs', () => {
  it('reads every box, commas and all', () => {
    expect(checkInputs(boxes('5,00,000', '8.5', '1.5'))).toEqual({ ok: true, values: [500000, 8.5, 1.5] });
  });
  it('names the box that is empty, not a number, below zero or zero', () => {
    expect(checkInputs(boxes('', '8', '5'))).toEqual({ ok: false, empty: true, errorKey: 'calc.empty', vars: { box: 'Amount' } });
    expect(checkInputs(boxes('5,0000', '8', '5'))).toEqual({ ok: false, errorKey: 'calc.notNumber', vars: { box: 'Amount' } });
    expect(checkInputs(boxes('1000', '-5', '5'))).toEqual({ ok: false, errorKey: 'calc.notNegative', vars: { box: 'Rate' } });
    expect(checkInputs(boxes('1000', '8', '-3'))).toEqual({ ok: false, errorKey: 'calc.positive', vars: { box: 'Years' } });
    expect(checkInputs(boxes('1000', '8', '0'))).toEqual({ ok: false, errorKey: 'calc.positive', vars: { box: 'Years' } });
  });
  it('marks only an empty box as empty, so the page shows a hint and not an error', () => {
    expect(checkInputs(boxes('1000', '', '5')).empty).toBe(true);
    expect(checkInputs(boxes('1000', '  ', '5')).empty).toBe(true);
    expect(checkInputs(boxes('abc', '8', '5')).empty).toBeUndefined();
    expect(checkInputs(boxes('0', '8', '5')).empty).toBeUndefined();
  });
  it('lets a box allow any number', () => {
    expect(checkInputs([{ label: 'Change', text: '-12.5', rule: 'any' }])).toEqual({ ok: true, values: [-12.5] });
  });
});
