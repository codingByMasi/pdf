// Reads a colour typed as text (#1d4ed8, 1d4ed8, #f00, rgb(29, 78, 216)) and gives a full #rrggbb hex, or null.
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
const RGB = /^rgba?\(\s*([\d.]+%?)\s*[,\s]\s*([\d.]+%?)\s*[,\s]\s*([\d.]+%?)\s*(?:[,/]\s*[\d.]+%?\s*)?\)$/i;

function channel(part) {
  const value = part.endsWith('%') ? (parseFloat(part) / 100) * 255 : parseFloat(part);
  if (!Number.isFinite(value) || value < 0 || value > 255) return null;
  return Math.round(value);
}

export function colourToHex(text) {
  const value = String(text ?? '').trim();
  const hex = HEX.exec(value);
  if (hex) {
    const digits = hex[1].length === 3 ? [...hex[1]].map((d) => d + d).join('') : hex[1];
    return `#${digits.toLowerCase()}`;
  }
  const rgb = RGB.exec(value);
  if (!rgb) return null;
  const parts = rgb.slice(1, 4).map(channel);
  if (parts.some((p) => p === null)) return null;
  return `#${parts.map((p) => p.toString(16).padStart(2, '0')).join('')}`;
}
