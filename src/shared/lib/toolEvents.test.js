// Tests that tool counts send only the tool id, language and outcome, skip quietly without analytics, and never throw.
import { describe, expect, it, vi } from 'vitest';
import { safeToolParams, sendToolEvent } from './toolEvents.js';

const fakeWindow = (dataLayer = []) => ({ gtag: vi.fn(), dataLayer });

describe('toolEvents', () => {
  it('sends tool_open with only the tool id and language', () => {
    const win = fakeWindow();
    expect(sendToolEvent('tool_open', { toolId: 'merge', lang: 'hi' }, win)).toBe(true);
    expect(win.gtag).toHaveBeenCalledWith('event', 'tool_open', { tool_id: 'merge', lang: 'hi' });
  });
  it('sends tool_result with only the tool id and outcome', () => {
    const win = fakeWindow();
    sendToolEvent('tool_result', { toolId: 'compress', outcome: 'error' }, win);
    expect(win.gtag).toHaveBeenCalledWith('event', 'tool_result', { tool_id: 'compress', outcome: 'error' });
  });
  it('drops file names, sizes, text and any unknown values', () => {
    const params = safeToolParams({ toolId: 'merge', lang: 'english', outcome: 'big.pdf', fileName: 'bank.pdf', size: 1234, text: 'secret' });
    expect(params).toEqual({ tool_id: 'merge' });
  });
  it('sends nothing for a tool id that is not in the tool list', () => {
    const win = fakeWindow();
    expect(sendToolEvent('tool_open', { toolId: 'my-salary.pdf', lang: 'en' }, win)).toBe(false);
    expect(sendToolEvent('tool_open', { toolId: '' }, win)).toBe(false);
    expect(win.gtag).not.toHaveBeenCalled();
  });
  it('sends nothing for any other event name', () => {
    const win = fakeWindow();
    expect(sendToolEvent('file_name', { toolId: 'merge' }, win)).toBe(false);
    expect(win.gtag).not.toHaveBeenCalled();
  });
  it('does nothing when Google Analytics is not loaded', () => {
    expect(sendToolEvent('tool_open', { toolId: 'merge', lang: 'en' }, {})).toBe(false);
    expect(sendToolEvent('tool_open', { toolId: 'merge', lang: 'en' }, undefined)).toBe(false);
  });
  it('does nothing after the visitor said no to analytics cookies', () => {
    const win = fakeWindow([['consent', 'default', { analytics_storage: 'denied' }], ['consent', 'update', { analytics_storage: 'denied' }]]);
    expect(sendToolEvent('tool_open', { toolId: 'merge', lang: 'en' }, win)).toBe(false);
    expect(win.gtag).not.toHaveBeenCalled();
  });
  it('sends again after the visitor said yes', () => {
    const win = fakeWindow([['consent', 'update', { analytics_storage: 'denied' }], ['consent', 'update', { analytics_storage: 'granted' }]]);
    expect(sendToolEvent('tool_open', { toolId: 'merge', lang: 'en' }, win)).toBe(true);
  });
  it('never throws, even when gtag breaks', () => {
    const win = { gtag: () => { throw new Error('blocked'); }, dataLayer: null };
    expect(() => sendToolEvent('tool_result', { toolId: 'merge', outcome: 'ok' }, win)).not.toThrow();
    expect(sendToolEvent('tool_result', null, fakeWindow())).toBe(false);
  });
});
