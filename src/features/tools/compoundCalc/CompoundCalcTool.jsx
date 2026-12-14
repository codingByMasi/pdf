// Compound Interest Calculator screen: what an amount grows to when interest is added to the amount again and again.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { InputError } from '../../../shared/ui/InputError.jsx';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { AmountField } from '../calcKit/AmountField.jsx';
import { checkInputs } from '../calcKit/checkInputs.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcCompound } from './calcCompound.js';

export default function CompoundCalcTool() {
  const { t } = useI18n();
  const [amount, setAmount] = usePref('compound.amount', '100000');
  const [rate, setRate] = usePref('compound.rate', '8');
  const [years, setYears] = usePref('compound.years', '5');
  const [times, setTimes] = usePref('compound.times', '1');
  const r = useMemo(() => {
    const check = checkInputs([{ label: t('compound.amount'), text: amount }, { label: t('compound.rate'), text: rate, rule: 'zeroUp' }, { label: t('compound.years'), text: years }]);
    return check.ok ? calcCompound(...check.values, Number(times)) : check;
  }, [amount, rate, years, times, t]);
  return (
    <TextToolShell>
      <div className="form-fields">
        <AmountField label={t('compound.amount')} value={amount} onChange={(e) => setAmount(e.target.value)} />
        <AmountField label={t('compound.rate')} value={rate} onChange={(e) => setRate(e.target.value)} />
        <AmountField label={t('compound.years')} value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      <ChoiceGroup chips legend={t('compound.timesLabel')} value={times} onChange={setTimes} options={[{ value: '1', label: t('compound.yearly') }, { value: '2', label: t('compound.half') }, { value: '4', label: t('compound.quarter') }, { value: '12', label: t('compound.monthly') }]} />
      {r.ok ? (
        <ResultGrid items={[{ label: t('compound.interest'), value: rupees(r.interest) }, { label: t('compound.total'), value: rupees(r.amount) }]} />
      ) : <InputError>{t(r.errorKey, r.vars)}</InputError>}
      <p>{t('compound.note')}</p>
    </TextToolShell>
  );
}
