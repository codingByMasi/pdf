// Prepares the biodata photo in the browser: turns phone photos the right way up and makes a small JPG for the PDF.
import { canvasToFile, drawImage, loadImage } from '../../../shared/lib/imageIO.js';
import { validateFile } from '../../../shared/lib/validateFile.js';
import { prepareImage } from '../jpgToPdf/prepareImage.js';

const MAX_SIDE = 800;
const MAX_BYTES = 30 * 1024 * 1024;

const fail = (errorKey) => Object.assign(new Error(errorKey), { errorKey });

// Returns { bytes, type: 'jpg', url } where url is a preview to show on the page (revoke it when the photo is removed).
export async function preparePhoto(file) {
  const check = validateFile(file, { kind: 'image', maxBytes: MAX_BYTES });
  if (!check.ok) throw fail(check.errorKey);
  const upright = await prepareImage(file);
  const image = await loadImage(new Blob([upright.bytes], { type: upright.type === 'png' ? 'image/png' : 'image/jpeg' }));
  try {
    const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
    const canvas = drawImage(image, image.width * scale, image.height * scale, '#ffffff');
    const { blob } = await canvasToFile(canvas, 'jpg', 0.86);
    return { bytes: new Uint8Array(await blob.arrayBuffer()), type: 'jpg', url: URL.createObjectURL(blob) };
  } finally {
    URL.revokeObjectURL(image.url);
  }
}
