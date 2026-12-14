// GST Calculator screen: add GST to a price or take it out, with the CGST and SGST split.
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
import { GST_RATES, calcGst } from './calcGst.js';

const RATES = GST_RATES;

export default function GstCalcTool() {
  const { t } = useI18n();
  const [amount, setAmount] = usePref('gst.amount', '1000');
  const [rate, setRate] = usePref('gst.rate', '18');
  const [mode, setMode] = usePref('gst.mode', 'add');
  const r = useMemo(() => {
    const check = checkInputs([{ label: t('gst.amount'), text: amount }, { label: t('gst.rate'), text: rate, rule: 'zeroUp' }]);
    return check.ok ? calcGst(...check.values, mode) : check;
  }, [amount, rate, mode, t]);
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('gst.modeLabel')} value={mode} onChange={setMode} options={[{ value: 'add', label: t('gst.add') }, { value: 'remove', label: t('gst.remove') }]} />
      <div className="form-fields">
        <AmountField label={t('gst.amount')} value={amount} onChange={(e) => setAmount(e.target.value)} />
        <AmountField label={t('gst.rate')} value={rate} onChange={(e) => setRate(e.target.value)} />
      </div>
      <ChoiceGroup chips legend={t('gst.quick')} value={RATES.includes(rate) ? rate : ''} onChange={setRate} options={RATES.map((v) => ({ value: v, label: `${v}%` }))} />
      {r.ok ? (
        <ResultGrid items={[{ label: t('gst.base'), value: rupees(r.base) }, { label: t('gst.gst'), value: rupees(r.gst) }, { label: t('gst.half'), value: rupees(r.half) }, { label: t('gst.total'), value: rupees(r.total) }]} />
      ) : <InputError>{t(r.errorKey, r.vars)}</InputError>}
      <p>{t('gst.note')}</p>
    </TextToolShell>
  );
}
