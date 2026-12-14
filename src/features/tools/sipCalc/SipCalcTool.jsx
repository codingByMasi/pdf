// SIP Calculator screen: what a monthly investment can grow to at a chosen yearly return.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { InputError } from '../../../shared/ui/InputError.jsx';
import { AmountField } from '../calcKit/AmountField.jsx';
import { checkInputs } from '../calcKit/checkInputs.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcSip } from './calcSip.js';

export default function SipCalcTool() {
  const { t } = useI18n();
  const [monthly, setMonthly] = usePref('sip.monthly', '5000');
  const [rate, setRate] = usePref('sip.rate', '12');
  const [years, setYears] = usePref('sip.years', '10');
  const r = useMemo(() => {
    const check = checkInputs([{ label: t('sip.monthly'), text: monthly }, { label: t('sip.rate'), text: rate, rule: 'zeroUp' }, { label: t('sip.years'), text: years }]);
    return check.ok ? calcSip(...check.values) : check;
  }, [monthly, rate, years, t]);
  return (
    <TextToolShell>
      <div className="form-fields">
        <AmountField label={t('sip.monthly')} value={monthly} onChange={(e) => setMonthly(e.target.value)} />
        <AmountField label={t('sip.rate')} value={rate} onChange={(e) => setRate(e.target.value)} />
        <AmountField label={t('sip.years')} value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t('sip.invested'), value: rupees(r.invested) }, { label: t('sip.gain'), value: rupees(r.gain) }, { label: t('sip.total'), value: rupees(r.total) }]} />
      ) : <InputError>{t(r.errorKey, r.vars)}</InputError>}
      <p>{t('sip.note')}</p>
    </TextToolShell>
  );
}
