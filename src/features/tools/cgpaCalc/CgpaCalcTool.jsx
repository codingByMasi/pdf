// CGPA to Percentage screen: change a CGPA into a percentage (or back) with the rule your board or university uses.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { AmountField } from '../calcKit/AmountField.jsx';
import { CalcProblem } from '../calcKit/CalcProblem.jsx';
import { parseAmount } from '../../../shared/lib/parseAmount.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcCgpa } from './calcCgpa.js';

export default function CgpaCalcTool() {
  const { t } = useI18n();
  const [mode, setMode] = usePref('cgpa.mode', 'toPercent');
  const [method, setMethod] = usePref('cgpa.method', 'cbse');
  const [value, setValue] = usePref('cgpa.value', '8.4');
  const toPercent = mode === 'toPercent';
  const fieldLabel = t(toPercent ? 'cgpa.cgpaField' : 'cgpa.percentField');
  const r = useMemo(() => (value.trim() ? calcCgpa(parseAmount(value), method, mode) : { ok: false, empty: true, vars: { box: fieldLabel } }), [value, method, mode, fieldLabel]);
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('cgpa.modeLabel')} value={mode} onChange={setMode} options={[{ value: 'toPercent', label: t('cgpa.toPercent') }, { value: 'toCgpa', label: t('cgpa.toCgpa') }]} />
      <ChoiceGroup chips legend={t('cgpa.methodLabel')} value={method} onChange={setMethod} options={[{ value: 'cbse', label: t('cgpa.cbse') }, { value: 'ten', label: t('cgpa.ten') }, { value: 'mu', label: t('cgpa.mu') }]} />
      <div className="form-fields">
        <AmountField label={fieldLabel} value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t(toPercent ? 'cgpa.percentResult' : 'cgpa.cgpaResult'), value: toPercent ? `${r.result}%` : String(r.result) }]} />
      ) : <CalcProblem problem={r} />}
      <p>{t('cgpa.note')}</p>
    </TextToolShell>
  );
}
