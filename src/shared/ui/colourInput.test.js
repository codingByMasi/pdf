// Tests the colour chooser: a good typed colour is sent, a bad one shows a message and is not sent, a pick fills in hex.
// @vitest-environment happy-dom
import { describe, it, expect, vi } from 'vitest';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { act } from '../lib/renderHookLite.js';
import { I18nContext } from '../i18n/i18nContext.js';
import { ColourInput } from './ColourInput.jsx';

function show(props) {
  const box = document.createElement('div');
  const root = createRoot(box);
  const render = (more) => act(() => root.render(createElement(I18nContext.Provider, { value: { t: (key) => key } }, createElement(ColourInput, { label: 'Colour', ...props, ...more }))));
  render();
  return { box, render, text: () => box.querySelector('input[type="text"]'), swatch: () => box.querySelector('input[type="color"]') };
}

// React listens for real input events, so set the value the way a browser does.
function typeInto(input, value) {
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value').set;
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

describe('ColourInput', () => {
  it('has a label for the text box and the swatch', () => {
    const view = show({ value: '#ffe4b5', onChange: () => {} });
    expect(view.box.querySelector('label').getAttribute('for')).toBe(view.text().id);
    expect(view.swatch().getAttribute('aria-label')).toBe('colour.swatch');
    expect(view.swatch().value).toBe('#ffe4b5');
  });
  it('sends a good typed colour and keeps quiet about a bad one', () => {
    const onChange = vi.fn();
    const view = show({ value: '#ffe4b5', onChange });
    typeInto(view.text(), 'rgba(255, 200, 0, 0.5)');
    expect(onChange).toHaveBeenLastCalledWith('rgba(255, 200, 0, 0.5)', { r: 255, g: 200, b: 0, a: 0.5 });
    typeInto(view.text(), 'rgba(300, 0, 0)');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(view.box.querySelector('.field-error').textContent).toBe('colour.bad');
    expect(view.text().getAttribute('aria-invalid')).toBe('true');
  });
  it('drops see-through when it is not used', () => {
    const onChange = vi.fn();
    const view = show({ value: '#ffffff', onChange, noAlpha: true });
    typeInto(view.text(), '#00ff0080');
    expect(onChange).toHaveBeenLastCalledWith('#00ff0080', { r: 0, g: 255, b: 0, a: 1 });
  });
  it('fills the text box with hex after a pick on the swatch, keeping see-through', () => {
    const onChange = vi.fn();
    const view = show({ value: '#ffffff', onChange });
    typeInto(view.swatch(), '#00ff00');
    expect(onChange).toHaveBeenLastCalledWith('#00ff00', { r: 0, g: 255, b: 0, a: 1 });
    expect(view.text().value).toBe('#00ff00');
    view.render({ value: 'rgba(0, 0, 0, 0.5)' });
    typeInto(view.swatch(), '#ff0000');
    expect(view.text().value).toBe('#ff000080');
  });
  it('shows a new colour from outside, like a tap on the picture', () => {
    const view = show({ value: '#ffffff', onChange: () => {} });
    view.render({ value: '#123456' });
    expect(view.text().value).toBe('#123456');
    expect(view.swatch().value).toBe('#123456');
  });
});
