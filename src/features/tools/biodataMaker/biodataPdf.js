// Draws the biodata as one A4 page: a border, the heading, the name, an optional photo at the top right and labelled sections.
import { INK, SOFT, buildDoc, hexToRgb } from '../docKit/buildDoc.js';
import { filledSections } from './biodataFields.js';

// The text is made a little smaller, step by step, until everything fits on one page.
const SIZES = [11, 10.5, 10, 9.5, 9, 8.5, 8, 7.5];
const LH = 1.4;
const PHOTO_W = 112;
const PHOTO_H = 144;
const FRAME = 22;

// Every piece of text the PDF can show (used to load the Hindi font only when needed).
export function biodataTexts(data, t) {
  const sections = filledSections(data, t);
  return [data.heading, data.name, t('bio.pdfHeading'), ...sections.flatMap((s) => [s.title, ...s.rows.flatMap((r) => [r.label, r.value])])];
}

// Walks through the page from the top. Draws only when draw is true. Returns the lowest point used.
function flow(c, { size, top, sections, name, photo, accent, draw }) {
  const left = c.margin;
  const right = c.width - c.margin;
  const labelW = Math.min(150, (right - left) * 0.34);
  const edgeAt = (y) => (photo && y > photo.bottom - 4 ? photo.left - 14 : right);
  let y = top;
  const text = (value, opts) => {
    const used = c.measure(value, { size: opts.size, face: opts.face, width: opts.width, lineHeight: LH }).lines.length * opts.size * LH;
    if (draw) c.textAt(value, { ...opts, lineHeight: LH });
    return used;
  };
  y -= text(name, { x: left, y, size: size + 7, face: 'bold', color: INK, width: edgeAt(y) - left });
  for (const section of sections) {
    y -= size * 1.1;
    y -= text(section.title, { x: left, y, size: size + 1.5, face: 'bold', color: accent, width: edgeAt(y) - left });
    if (draw) c.line(left, y - 2, edgeAt(y), y - 2, { color: accent, thickness: 0.9 });
    y -= size * 0.7;
    for (const row of section.rows) {
      const valueX = left + labelW + 10;
      const valueW = edgeAt(y) - valueX;
      const h = Math.max(
        text(row.label, { x: left, y, size, face: 'bold', color: SOFT, width: labelW - 8 }),
        text(row.value, { x: valueX, y, size, color: INK, width: valueW }),
      );
      if (draw) c.textAt(':', { x: left + labelW - 4, y, size, color: SOFT, width: 8 });
      y -= h + size * 0.35;
    }
  }
  return y;
}

// Returns { bytes, replaced, size, fits }. data: the form plus accent. photo: { bytes, type: 'jpg' | 'png' } or null. t: words in the PDF language.
export async function biodataPdf(data, photo, t, { loadBytes } = {}) {
  const accent = hexToRgb(data.accent);
  const sections = filledSections(data, t);
  const heading = String(data.heading ?? '').trim() || t('bio.pdfHeading');
  const name = String(data.name ?? '').trim();
  const info = {};
  const out = await buildDoc(biodataTexts(data, t), async (c) => {
    c.box(FRAME, FRAME, c.width - 2 * FRAME, c.height - 2 * FRAME, { stroke: accent, thickness: 1.6 });
    c.box(FRAME + 5, FRAME + 5, c.width - 2 * FRAME - 10, c.height - 2 * FRAME - 10, { stroke: accent, thickness: 0.5 });
    const right = c.width - c.margin;
    let top = c.height - c.margin;
    top -= c.textAt(heading, { x: c.margin, y: top, size: 20, face: 'bold', color: accent, width: right - c.margin, align: 'center', maxLines: 2 });
    top -= 14;
    let box = null;
    if (photo) {
      const image = photo.type === 'png' ? await c.doc.embedPng(photo.bytes) : await c.doc.embedJpg(photo.bytes);
      const scale = Math.min(PHOTO_W / image.width, PHOTO_H / image.height);
      const w = image.width * scale;
      const h = image.height * scale;
      box = { left: right - w, bottom: top - h };
      c.page.drawImage(image, { x: box.left, y: box.bottom, width: w, height: h });
      c.box(box.left, box.bottom, w, h, { stroke: SOFT, thickness: 0.6 });
    }
    const floor = c.margin;
    const size = SIZES.find((s) => flow(c, { size: s, top, sections, name, photo: box, accent, draw: false }) >= floor) ?? SIZES[SIZES.length - 1];
    const bottom = flow(c, { size, top, sections, name, photo: box, accent, draw: true });
    Object.assign(info, { size, fits: bottom >= floor });
  }, { margin: 48, loadBytes });
  // size: the text size used. fits: false only if even the smallest size ran past the bottom margin.
  return { ...out, ...info };
}
