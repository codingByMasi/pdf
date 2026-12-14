// Ready sizes for Indian exam forms: pixel size, KB range and photo shape per file. Taken from exam notices, checked Dec 2026; the notice of each exam always wins.
// grow: the notice gives a preferred or smallest pixel size, so pixels may be raised to reach the smallest KB.
export const EXAM_CHECKED = 'December 2026';

export const examPresets = [
  {
    id: 'bank',
    items: [
      { id: 'photo', w: 200, h: 230, minKb: 20, maxKb: 50, grow: true },
      { id: 'signature', w: 140, h: 60, minKb: 10, maxKb: 20, grow: true },
      { id: 'thumb', w: 240, h: 240, minKb: 20, maxKb: 50, grow: true },
      { id: 'declaration', w: 800, h: 400, minKb: 50, maxKb: 100, grow: true },
    ],
  },
  {
    id: 'neet',
    items: [
      { id: 'photo', w: 413, h: 531, minKb: 10, maxKb: 200, grow: true },
      { id: 'postcard', w: 1200, h: 1800, minKb: 10, maxKb: 200, grow: true },
      { id: 'signature', w: 413, h: 177, minKb: 4, maxKb: 30, grow: true },
    ],
  },
  {
    id: 'jee',
    items: [
      { id: 'photo', w: 413, h: 531, minKb: 10, maxKb: 200, grow: true },
      { id: 'signature', w: 413, h: 177, minKb: 10, maxKb: 100, grow: true },
    ],
  },
  { id: 'upsc', items: [{ id: 'photo', w: 420, h: 540, minKb: 20, maxKb: 200, grow: false }] },
  { id: 'ssc', items: [{ id: 'signature', w: 472, h: 236, minKb: 10, maxKb: 20, grow: true }] },
  { id: 'rrb', items: [{ id: 'signature', w: 140, h: 60, minKb: 30, maxKb: 49, grow: true }] },
];

export const presetById = (id) => examPresets.find((p) => p.id === id);

// The chosen exam and file, or a custom one from typed numbers. Returns null when the typed numbers cannot work.
export function pickSpec(examId, itemId, custom) {
  if (examId !== 'custom') {
    const preset = presetById(examId) ?? examPresets[0];
    return preset.items.find((i) => i.id === itemId) ?? preset.items[0];
  }
  const [w, h, minKb, maxKb] = [custom.w, custom.h, custom.minKb, custom.maxKb].map(Number);
  const ok = [w, h].every((n) => Number.isInteger(n) && n >= 20 && n <= 4000) && minKb >= 0 && maxKb >= 2 && maxKb > minKb;
  return ok ? { id: 'custom', w, h, minKb, maxKb, grow: false } : null;
}

// Photos keep more of the top of the picture, where the head is; other files are cut from the middle.
export const topBias = (itemId) => (itemId === 'photo' || itemId === 'postcard' || itemId === 'custom' ? 0.25 : 0.5);
