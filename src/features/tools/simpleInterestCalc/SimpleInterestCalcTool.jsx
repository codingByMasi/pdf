// Simple Interest Calculator screen: interest worked on the starting amount only.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { InputError } from '../../../shared/ui/InputError.jsx';
import { AmountField } from '../calcKit/AmountField.jsx';
import { checkInputs } from '../calcKit/checkInputs.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcSimple } from './calcSimple.js';

export default function SimpleInterestCalcTool() {
  const { t } = useI18n();
  const [amount, setAmount] = usePref('simple.amount', '100000');
  const [rate, setRate] = usePref('simple.rate', '8');
  const [years, setYears] = usePref('simple.years', '5');
  const r = useMemo(() => {
    const check = checkInputs([{ label: t('simple.amount'), text: amount }, { label: t('simple.rate'), text: rate, rule: 'zeroUp' }, { label: t('simple.years'), text: years }]);
    return check.ok ? calcSimple(...check.values) : check;
  }, [amount, rate, years, t]);
  return (
    <TextToolShell>
      <div className="form-fields">
        <AmountField label={t('simple.amount')} value={amount} onChange={(e) => setAmount(e.target.value)} />
        <AmountField label={t('simple.rate')} value={rate} onChange={(e) => setRate(e.target.value)} />
        <AmountField label={t('simple.years')} value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t('simple.interest'), value: rupees(r.interest) }, { label: t('simple.total'), value: rupees(r.total) }]} />
      ) : <InputError>{t(r.errorKey, r.vars)}</InputError>}
      <p>{t('simple.note')}</p>
    </TextToolShell>
  );
}
