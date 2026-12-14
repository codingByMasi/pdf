// Finds the best JPG quality that lands a file between a smallest and a biggest size, at a fixed pixel size.
// encode(scale, quality) -> Promise<Blob|{size}>. If grow, the pixel size may be raised (up to 3 times) to reach the smallest size.
// Returns { blob, scale, status }: 'ok', 'small' (still under the smallest size) or 'big' (still over the biggest size).
const GROW = [1, 1.25, 1.5, 2, 2.5, 3];

export async function fitRange(encode, minBytes, maxBytes, grow = false, onProgress) {
  const scales = grow ? GROW : [1];
  let last = null;
  for (let s = 0; s < scales.length; s += 1) {
    const scale = scales[s];
    onProgress?.(((s + 1) / scales.length) * 100);
    const top = await encode(scale, 1);
    if (top.size < minBytes) {
      last = { blob: top, scale, status: 'small' };
      continue;
    }
    if (top.size <= maxBytes) return { blob: top, scale, status: 'ok' };
    const found = await searchQuality(encode, scale, maxBytes);
    if (!found) return { blob: last?.blob ?? top, scale, status: 'big' };
    return { blob: found, scale, status: found.size >= minBytes ? 'ok' : 'small' };
  }
  return last;
}

// Highest quality whose file is no bigger than maxBytes, or null if even low quality is too big.
async function searchQuality(encode, scale, maxBytes) {
  let low = 0.2;
  let high = 1;
  let best = await encode(scale, low);
  if (best.size > maxBytes) return null;
  for (let i = 0; i < 8; i += 1) {
    const mid = (low + high) / 2;
    const blob = await encode(scale, mid);
    if (blob.size <= maxBytes) {
      best = blob;
      low = mid;
    } else high = mid;
  }
  return best;
}
