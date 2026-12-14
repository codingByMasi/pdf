// Percentage Calculator screen: four common percentage questions with a plain-words answer.
import { useMemo, useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { InputError } from '../../../shared/ui/InputError.jsx';
import { AmountField } from '../calcKit/AmountField.jsx';
import { parseAmount } from '../../../shared/lib/parseAmount.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { MODES, calcPercent, tidy } from './calcPercent.js';

export default function PercentCalcTool() {
  const { t } = useI18n();
  const [mode, setMode] = usePref('pct.mode', 'of');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const r = useMemo(() => (a !== '' && b !== '' ? calcPercent(mode, parseAmount(a), parseAmount(b)) : null), [mode, a, b]);
  const answer = !r?.ok ? [] : mode === 'plusMinus'
    ? [{ label: t('pct.plus'), value: tidy(r.value) }, { label: t('pct.minus'), value: tidy(r.minus) }]
    : [{ label: t(`pct.result.${mode}`), value: mode === 'of' ? tidy(r.value) : `${tidy(r.value)}%` }];
  return (
    <TextToolShell>
      <ChoiceGroup legend={t('pct.mode')} value={mode} onChange={setMode} options={MODES.map((v) => ({ value: v, label: t(`pct.q.${v}`) }))} />
      <div className="form-fields">
        <AmountField label={t(`pct.a.${mode}`)} value={a} onChange={(e) => setA(e.target.value)} />
        <AmountField label={t(`pct.b.${mode}`)} value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      {r && !r.ok ? <InputError>{t(r.errorKey ?? 'pct.bad')}</InputError> : null}
      {answer.length ? <ResultGrid items={answer} /> : null}
    </TextToolShell>
  );
}
