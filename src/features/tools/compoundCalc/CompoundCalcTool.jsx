// Compound Interest Calculator screen: what an amount grows to when interest is added to the amount again and again.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcCompound } from './calcCompound.js';

export default function CompoundCalcTool() {
  const { t } = useI18n();
  const [amount, setAmount] = usePref('compound.amount', '100000');
  const [rate, setRate] = usePref('compound.rate', '8');
  const [years, setYears] = usePref('compound.years', '5');
  const [times, setTimes] = usePref('compound.times', '1');
  const r = useMemo(() => calcCompound(Number(amount), Number(rate), Number(years), Number(times)), [amount, rate, years, times]);
  return (
    <TextToolShell>
      <div className="form-fields">
        <TextField label={t('compound.amount')} type="number" inputMode="decimal" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <TextField label={t('compound.rate')} type="number" inputMode="decimal" min="0" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
        <TextField label={t('compound.years')} type="number" inputMode="decimal" min="0" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      <ChoiceGroup chips legend={t('compound.timesLabel')} value={times} onChange={setTimes} options={[{ value: '1', label: t('compound.yearly') }, { value: '2', label: t('compound.half') }, { value: '4', label: t('compound.quarter') }, { value: '12', label: t('compound.monthly') }]} />
      {r.ok ? (
        <ResultGrid items={[{ label: t('compound.interest'), value: rupees(r.interest) }, { label: t('compound.total'), value: rupees(r.amount) }]} />
      ) : <StatusMessage title={t('error.heading')}>{t(r.errorKey)}</StatusMessage>}
      <p>{t('compound.note')}</p>
    </TextToolShell>
  );
}
