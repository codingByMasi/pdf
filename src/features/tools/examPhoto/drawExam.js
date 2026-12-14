// Draws a picture cut to the exam file's shape and pixel size, with an optional strip for name and date under a photo.
import { makeCanvas } from '../../../shared/lib/imageIO.js';

// Part of the source picture to use so it fills width x height without stretching (bias: 0 top, 0.5 middle).
export function coverCrop(srcW, srcH, width, height, bias = 0.5) {
  const scale = Math.max(width / srcW, height / srcH);
  const w = width / scale;
  const h = height / scale;
  return { sx: (srcW - w) / 2, sy: (srcH - h) * bias, sw: w, sh: h };
}

// Height of the name and date strip: about a sixth of the photo, never under 16 pixels.
export const stripHeight = (height) => Math.max(16, Math.round(height * 0.17));

export function drawExam(image, width, height, bias, label) {
  const canvas = makeCanvas(width, height);
  const context = canvas.getContext('2d');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  const strip = label ? stripHeight(height) : 0;
  const box = coverCrop(image.width, image.height, width, height - strip, bias);
  context.drawImage(image.element ?? image, box.sx, box.sy, box.sw, box.sh, 0, 0, width, height - strip);
  if (label) writeLabel(context, label, width, height, strip);
  return canvas;
}

function writeLabel(context, { name, date }, width, height, strip) {
  const lines = [name, date].filter(Boolean);
  const size = Math.floor(strip / (lines.length + 0.6));
  context.fillStyle = '#000000';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  lines.forEach((line, i) => {
    let px = size;
    context.font = `bold ${px}px sans-serif`;
    while (px > 8 && context.measureText(line).width > width * 0.94) {
      px -= 1;
      context.font = `bold ${px}px sans-serif`;
    }
    context.fillText(line, width / 2, height - strip + (strip * (i + 1)) / (lines.length + 1));
  });
}
