// Tests that a document maker hides the old "Your file is ready" download as soon as the form changes.
// @vitest-environment happy-dom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it } from 'vitest';
import { I18nContext } from '../../../shared/i18n/i18nContext.js';
import { DocShell } from './DocShell.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const words = { t: (key) => key, lang: 'en', setLang: () => {} };

describe('DocShell', () => {
  it('shows the download only for the form it was made from', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    const make = async () => ({ bytes: new Uint8Array([37, 80, 68, 70]), fileName: 'invoice-1.pdf' });
    const show = (formKey) => act(async () => root.render(createElement(I18nContext.Provider, { value: words }, createElement(DocShell, { toolId: 'invoiceMaker', make, formKey }))));
    await show('rate=100');
    await act(async () => host.querySelector('button').click());
    expect(host.querySelector('a[download]')).not.toBeNull();
    await show('rate=200');
    expect(host.querySelector('a[download]')).toBeNull();
    await act(async () => host.querySelector('button').click());
    expect(host.querySelector('a[download]')).not.toBeNull();
    await act(async () => root.unmount());
  });
});
