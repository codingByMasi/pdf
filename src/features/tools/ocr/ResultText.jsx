// Shows the text found by OCR in a box you can edit, with a copy button.
import { useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { Button } from '../../../shared/ui/Button.jsx';

export function ResultText({ text }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="ocr-result">
      <label htmlFor="ocr-text" className="field-label">{t('ocr.resultLabel')}</label>
      <textarea id="ocr-text" className="ocr-text" readOnly rows={12} value={text} />
      <Button variant="secondary" onClick={copy}>{t(copied ? 'ocr.copied' : 'ocr.copy')}</Button>
    </div>
  );
}
