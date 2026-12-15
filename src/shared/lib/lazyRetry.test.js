// Tests that a screen file that fails to load is tried again, then the page reloads once and only once.
import { describe, expect, it, vi } from 'vitest';
import { loadWithRetry } from './lazyRetry.js';

const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) }; };

describe('loadWithRetry', () => {
  it('gives the screen when the second try works', async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error('net')).mockResolvedValue({ default: 'Screen' });
    await expect(loadWithRetry(load, { store: memory(), reload: vi.fn() })).resolves.toEqual({ default: 'Screen' });
    expect(load).toHaveBeenCalledTimes(2);
  });
  it('reloads the page once when both tries fail', async () => {
    const reload = vi.fn();
    const store = memory();
    loadWithRetry(() => Promise.reject(new Error('gone')), { store, reload });
    await new Promise((r) => setTimeout(r, 0));
    expect(reload).toHaveBeenCalledTimes(1);
    await expect(loadWithRetry(() => Promise.reject(new Error('gone')), { store, reload })).rejects.toThrow('gone');
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
