// Reads ?exam=bank&file=signature from the page address, so a guide can open the tool with the right size chosen.
import { presetById } from './examPresets.js';

export function startChoice(search = typeof window === 'undefined' ? '' : window.location.search) {
  const params = new URLSearchParams(search);
  const preset = presetById(params.get('exam') ?? '');
  if (!preset) return { exam: 'bank', item: 'photo' };
  const item = preset.items.find((i) => i.id === params.get('file')) ?? preset.items[0];
  return { exam: preset.id, item: item.id };
}
