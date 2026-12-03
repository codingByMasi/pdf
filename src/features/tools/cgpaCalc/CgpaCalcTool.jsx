// CGPA to Percentage screen: change a CGPA into a percentage (or back) with the rule your board or university uses.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcCgpa } from './calcCgpa.js';

export default function CgpaCalcTool() {
  const { t } = useI18n();
  const [mode, setMode] = usePref('cgpa.mode', 'toPercent');
  const [method, setMethod] = usePref('cgpa.method', 'cbse');
  const [value, setValue] = usePref('cgpa.value', '8.4');
  const r = useMemo(() => calcCgpa(Number(value), method, mode), [value, method, mode]);
  const toPercent = mode === 'toPercent';
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('cgpa.modeLabel')} value={mode} onChange={setMode} options={[{ value: 'toPercent', label: t('cgpa.toPercent') }, { value: 'toCgpa', label: t('cgpa.toCgpa') }]} />
      <ChoiceGroup chips legend={t('cgpa.methodLabel')} value={method} onChange={setMethod} options={[{ value: 'cbse', label: t('cgpa.cbse') }, { value: 'ten', label: t('cgpa.ten') }, { value: 'mu', label: t('cgpa.mu') }]} />
      <div className="form-fields">
        <TextField label={t(toPercent ? 'cgpa.cgpaField' : 'cgpa.percentField')} type="number" inputMode="decimal" min="0" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t(toPercent ? 'cgpa.percentResult' : 'cgpa.cgpaResult'), value: toPercent ? `${r.result}%` : String(r.result) }]} />
      ) : <StatusMessage title={t('error.heading')}>{t(r.errorKey)}</StatusMessage>}
      <p>{t('cgpa.note')}</p>
    </TextToolShell>
  );
}
