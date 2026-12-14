// Paints a colour behind every page. The page itself is placed on top, so its words stay as they were.
import { rgb } from 'pdf-lib';
import { createPdf, loadPdf } from '../../../shared/lib/pdfLoad.js';
import { drawEmbedded, embedOrEmpty } from '../../../shared/lib/embedPage.js';
import { yieldToUi } from '../../../shared/lib/yieldToUi.js';

export const BACKGROUNDS = {
  cream: [0.99, 0.96, 0.86],
  yellow: [1, 0.98, 0.7],
  blue: [0.87, 0.93, 1],
  green: [0.88, 0.97, 0.89],
  grey: [0.92, 0.92, 0.92],
  pink: [1, 0.9, 0.93],
};

const unit = (n, top) => (Number.isFinite(n) && n >= 0 && n <= top ? n / top : null);

// name: one of BACKGROUNDS, or 'custom' with custom = { r, g, b (0-255), a (0-1) }. The alpha is used as opacity.
export function pickColour(name, custom) {
  if (name !== 'custom') return BACKGROUNDS[name] ? { colour: BACKGROUNDS[name], opacity: 1 } : null;
  const parts = [unit(custom?.r, 255), unit(custom?.g, 255), unit(custom?.b, 255), unit(custom?.a ?? 1, 1)];
  return parts.includes(null) ? null : { colour: parts.slice(0, 3), opacity: parts[3] };
}

export async function addBackground(bytes, name, onProgress, custom) {
  const chosen = pickColour(name, custom);
  if (!chosen) throw Object.assign(new Error('bad colour'), { errorKey: 'error.generic' });
  const source = await loadPdf(bytes);
  const output = await createPdf();
  const pages = source.getPages();
  for (let i = 0; i < pages.length; i += 1) {
    const embedded = await embedOrEmpty(output, pages[i]);
    const sheet = output.addPage([embedded.width, embedded.height]);
    sheet.drawRectangle({ x: 0, y: 0, width: embedded.width, height: embedded.height, color: rgb(...chosen.colour), opacity: chosen.opacity });
    drawEmbedded(sheet, embedded, { x: 0, y: 0 });
    onProgress?.(((i + 1) / pages.length) * 100);
    if (i % 5 === 4) await yieldToUi();
  }
  return output.save();
}
