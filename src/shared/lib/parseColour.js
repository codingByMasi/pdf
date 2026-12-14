// Reads a colour typed as hex (#RGB, #RGBA, #RRGGBB, #RRGGBBAA), rgb()/rgba() or a common name, and gives back { r, g, b, a }.
const NAMES = {
  white: 'ffffff', black: '000000', red: 'ff0000', green: '008000', blue: '0000ff', yellow: 'ffff00',
  orange: 'ffa500', pink: 'ffc0cb', purple: '800080', grey: '808080', gray: '808080', brown: 'a52a2a',
  cream: 'fffdd0', navy: '000080', teal: '008080', maroon: '800000', gold: 'ffd700', silver: 'c0c0c0',
  beige: 'f5f5dc', ivory: 'fffff0', lavender: 'e6e6fa', skyblue: '87ceeb', lightblue: 'add8e6',
  lightgreen: '90ee90', lightgrey: 'd3d3d3', lightgray: 'd3d3d3', lightyellow: 'ffffe0', transparent: '00000000',
};

const byte = (text) => parseInt(text, 16);

function fromHex(hex) {
  if (!/^[0-9a-f]+$/.test(hex) || ![3, 4, 6, 8].includes(hex.length)) return null;
  const full = hex.length <= 4 ? [...hex].map((c) => c + c).join('') : hex;
  const a = full.length === 8 ? byte(full.slice(6, 8)) / 255 : 1;
  return { r: byte(full.slice(0, 2)), g: byte(full.slice(2, 4)), b: byte(full.slice(4, 6)), a: Math.round(a * 1000) / 1000 };
}

const NUMBER = '([+]?\\d*\\.?\\d+)';
const RGB = new RegExp(`^rgba?\\(${NUMBER}(%?)[,\\s]+${NUMBER}(%?)[,\\s]+${NUMBER}(%?)(?:[,\\s/]+${NUMBER}(%?))?\\)$`);

function channel(value, percent) {
  const n = percent ? (Number(value) / 100) * 255 : Number(value);
  return n >= 0 && n <= 255 ? Math.round(n) : null;
}

function fromRgb(text) {
  const m = text.match(RGB);
  if (!m) return null;
  const [r, g, b] = [channel(m[1], m[2]), channel(m[3], m[4]), channel(m[5], m[6])];
  if (r === null || g === null || b === null) return null;
  let a = 1;
  if (m[7] !== undefined) {
    a = m[8] ? Number(m[7]) / 100 : Number(m[7]);
    if (!(a >= 0 && a <= 1)) return null;
  }
  return { r, g, b, a: Math.round(a * 1000) / 1000 };
}

// Returns { r, g, b (0-255), a (0-1) } or null when the text is not a colour we understand.
export function parseColour(input) {
  if (typeof input !== 'string') return null;
  const text = input.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!text) return null;
  if (text.startsWith('rgb')) return fromRgb(text.replace(/\s*([(),/])\s*/g, '$1'));
  const name = text.replace(/ /g, '');
  if (NAMES[name]) return fromHex(NAMES[name]);
  return fromHex(name.replace(/^#/, ''));
}

const two = (n) => n.toString(16).padStart(2, '0');

// '#rrggbb' (no alpha), for the native colour swatch.
export const colourToHex = ({ r, g, b }) => `#${two(r)}${two(g)}${two(b)}`;

// Text for a canvas fillStyle or a CSS background.
export const colourToCss = ({ r, g, b, a = 1 }) => (a >= 1 ? colourToHex({ r, g, b }) : `rgba(${r}, ${g}, ${b}, ${a})`);
