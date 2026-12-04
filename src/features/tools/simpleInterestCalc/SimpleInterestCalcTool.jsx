// Simple Interest Calculator screen: interest worked on the starting amount only.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcSimple } from './calcSimple.js';

export default function SimpleInterestCalcTool() {
  const { t } = useI18n();
  const [amount, setAmount] = usePref('simple.amount', '100000');
  const [rate, setRate] = usePref('simple.rate', '8');
  const [years, setYears] = usePref('simple.years', '5');
  const r = useMemo(() => calcSimple(Number(amount), Number(rate), Number(years)), [amount, rate, years]);
  return (
    <TextToolShell>
      <div className="form-fields">
        <TextField label={t('simple.amount')} type="number" inputMode="decimal" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <TextField label={t('simple.rate')} type="number" inputMode="decimal" min="0" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
        <TextField label={t('simple.years')} type="number" inputMode="decimal" min="0" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t('simple.interest'), value: rupees(r.interest) }, { label: t('simple.total'), value: rupees(r.total) }]} />
      ) : <StatusMessage title={t('error.heading')}>{t(r.errorKey)}</StatusMessage>}
      <p>{t('simple.note')}</p>
    </TextToolShell>
  );
}
