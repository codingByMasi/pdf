// Date Calculator screen: days between two dates, or a date plus or minus some days, months or years.
import { useMemo, useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { InputError } from '../../../shared/ui/InputError.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { parseDate, todayText, weekday } from '../calcKit/dates.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { diffDates, shiftDate } from './dateDiff.js';

export default function DateDiffTool() {
  const { t } = useI18n();
  const [mode, setMode] = usePref('datediff.mode', 'between');
  const [a, setA] = useState(todayText);
  const [b, setB] = useState(todayText);
  const [amount, setAmount] = useState({ years: '0', months: '0', days: '30' });
  const set = (key) => (e) => setAmount((now) => ({ ...now, [key]: e.target.value }));
  const fromLabel = mode === 'between' ? t('datediff.from') : t('datediff.start');
  // A date box left empty gets a quiet hint, not an error.
  const emptyBox = !a.trim() ? fromLabel : mode === 'between' && !b.trim() ? t('datediff.to') : null;
  const diff = useMemo(() => (mode === 'between' && !emptyBox ? diffDates(a, b) : null), [mode, a, b, emptyBox]);
  const shifted = useMemo(() => (mode === 'between' || emptyBox ? null : shiftDate(a, amount, mode === 'add' ? 1 : -1)), [mode, a, amount, emptyBox]);
  const result = diff ?? shifted;
  const day = shifted?.ok ? weekday(parseDate(shifted.text)) : null;
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('datediff.mode')} value={mode} onChange={setMode} options={['between', 'add', 'subtract'].map((v) => ({ value: v, label: t(`datediff.${v}`) }))} />
      <div className="form-fields">
        <TextField label={fromLabel} type="date" value={a} onChange={(e) => setA(e.target.value)} />
        {mode === 'between' ? <TextField label={t('datediff.to')} type="date" value={b} onChange={(e) => setB(e.target.value)} /> : null}
      </div>
      {mode === 'between' ? null : (
        <div className="form-fields">
          {['years', 'months', 'days'].map((k) => <TextField key={k} label={t(`datediff.${k}`)} type="number" inputMode="numeric" min="0" value={amount[k]} onChange={set(k)} />)}
        </div>
      )}
      {emptyBox ? <p className="field-hint" role="status">{t('calc.fillIn', { box: emptyBox })}</p> : null}
      {result && !result.ok ? <InputError>{t(result.errorKey)}</InputError> : null}
      {diff?.ok ? (
        <ResultGrid items={[
          { label: t('datediff.gap'), value: t('age.ymd', { years: diff.years, months: diff.months, days: diff.days }) },
          { label: t('datediff.totalDays'), value: diff.totalDays },
          { label: t('datediff.weeks'), value: t('datediff.weeksText', { weeks: diff.totalWeeks, days: diff.weeksRest }) },
          { label: t('datediff.inclusive'), value: diff.inclusiveDays },
        ]} />
      ) : null}
      {shifted?.ok ? <ResultGrid items={[{ label: t('datediff.newDate'), value: shifted.text }, { label: t('age.weekday'), value: t(`weekday.${day}`) }]} /> : null}
    </TextToolShell>
  );
}
