// SIP Calculator screen: what a monthly investment can grow to at a chosen yearly return.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcSip } from './calcSip.js';

export default function SipCalcTool() {
  const { t } = useI18n();
  const [monthly, setMonthly] = usePref('sip.monthly', '5000');
  const [rate, setRate] = usePref('sip.rate', '12');
  const [years, setYears] = usePref('sip.years', '10');
  const r = useMemo(() => calcSip(Number(monthly), Number(rate), Number(years)), [monthly, rate, years]);
  return (
    <TextToolShell>
      <div className="form-fields">
        <TextField label={t('sip.monthly')} type="number" inputMode="decimal" min="0" value={monthly} onChange={(e) => setMonthly(e.target.value)} />
        <TextField label={t('sip.rate')} type="number" inputMode="decimal" min="0" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
        <TextField label={t('sip.years')} type="number" inputMode="decimal" min="1" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t('sip.invested'), value: rupees(r.invested) }, { label: t('sip.gain'), value: rupees(r.gain) }, { label: t('sip.total'), value: rupees(r.total) }]} />
      ) : <StatusMessage title={t('error.heading')}>{t(r.errorKey)}</StatusMessage>}
      <p>{t('sip.note')}</p>
    </TextToolShell>
  );
}
