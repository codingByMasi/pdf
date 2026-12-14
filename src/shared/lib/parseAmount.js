// Reads a number typed with Indian or western commas, spaces and ₹ ("5,00,000", "50,000", "₹ 1,25,000.75").
const PLAIN = /^\d+(\.\d*)?$|^\.\d+$/;
const WESTERN = /^\d{1,3}(,\d{3})+(\.\d*)?$/;
const INDIAN = /^\d{1,2}(,\d{2})*,\d{3}(\.\d*)?$/;
const MINUS = /^[-−]/;

// Returns { value, empty, bad }: value is the number, or null when the box is empty (empty) or holds anything else (bad).
export function readAmount(text) {
  let s = String(text ?? '').replace(/[\s  ]+/g, '');
  if (s === '') return { value: null, empty: true, bad: false };
  let sign = 1;
  const takeSign = () => {
    if (MINUS.test(s)) {
      sign = -1;
      s = s.slice(1);
    } else if (s.startsWith('+')) s = s.slice(1);
  };
  takeSign();
  const before = s;
  s = s.replace(/^(₹|rs\.?|inr)/i, '').replace(/\/-$/, '');
  if (s !== before && sign === 1) takeSign();
  if (!(PLAIN.test(s) || WESTERN.test(s) || INDIAN.test(s))) return { value: null, empty: false, bad: true };
  return { value: sign * Number(s.replace(/,/g, '')), empty: false, bad: false };
}

// The number, or NaN when the box is empty or not a number.
export function parseAmount(text) {
  return readAmount(text).value ?? NaN;
}
