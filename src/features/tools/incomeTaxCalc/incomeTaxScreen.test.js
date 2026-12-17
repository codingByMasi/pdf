// Tests the Income Tax Calculator screen in a fake browser: the default answer, typing deductions, a wrong box and the rent link.
// @vitest-environment happy-dom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { I18nContext } from '../../../shared/i18n/i18nContext.js';
import { en } from '../../../shared/i18n/en.js';
import IncomeTaxCalcTool from './IncomeTaxCalcTool.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const t = (key, vars = {}) => (en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const words = { t, lang: 'en', setLang: () => {} };
let host;
let root;

async function type(labelText, value) {
  const label = [...host.querySelectorAll('label')].find((l) => l.textContent === labelText);
  const input = host.querySelector(`#${CSS.escape(label.htmlFor)}`);
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  await act(async () => {
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

beforeEach(async () => {
  localStorage.clear();
  host = document.createElement('div');
  document.body.append(host);
  root = createRoot(host);
  await act(async () => root.render(createElement(I18nContext.Provider, { value: words }, createElement(IncomeTaxCalcTool))));
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
});

describe('IncomeTaxCalcTool', () => {
  it('starts at 12 lakh salary: no tax in the new regime', () => {
    expect(host.textContent).toContain('Tax year 2026-27');
    expect(host.textContent).toContain('The new regime saves you ₹1,63,800 a year.');
    expect(host.querySelector('a[href="/rent-receipt-generator"]')).not.toBeNull();
    expect(host.textContent).not.toContain('₹-0');
  });

  it('deductions can make the old regime cheaper, and caps are named', async () => {
    await type(en['itax.income'], '15,00,000');
    await type(en['itax.sec80c'], '2,00,000');
    await type(en['itax.sec80d'], '25000');
    await type(en['itax.homeLoan'], '200000');
    await type(en['itax.hra'], '200000');
    await type(en['itax.nps'], '50000');
    expect(host.textContent).toContain('The old regime saves you ₹16,900 a year.');
    expect(host.textContent).toContain('Only the allowed limit is counted for: 80C investments in ₹.');
  });

  it('a word in a box names the box', async () => {
    await type(en['itax.income'], 'ten lakh');
    expect(host.textContent).toContain(`“${en['itax.income']}” must be a number`);
  });

  it('does not keep the income on the device', async () => {
    await type(en['itax.income'], '987654');
    expect(JSON.stringify({ ...localStorage })).not.toContain('987654');
  });
});
