// GST Calculator screen: add GST to a price or take it out, with the CGST and SGST split.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcGst } from './calcGst.js';

const RATES = ['5', '12', '18', '28'];

export default function GstCalcTool() {
  const { t } = useI18n();
  const [amount, setAmount] = usePref('gst.amount', '1000');
  const [rate, setRate] = usePref('gst.rate', '18');
  const [mode, setMode] = usePref('gst.mode', 'add');
  const r = useMemo(() => calcGst(Number(amount), Number(rate), mode), [amount, rate, mode]);
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('gst.modeLabel')} value={mode} onChange={setMode} options={[{ value: 'add', label: t('gst.add') }, { value: 'remove', label: t('gst.remove') }]} />
      <div className="form-fields">
        <TextField label={t('gst.amount')} type="number" inputMode="decimal" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <TextField label={t('gst.rate')} type="number" inputMode="decimal" min="0" step="0.5" value={rate} onChange={(e) => setRate(e.target.value)} />
      </div>
      <ChoiceGroup chips legend={t('gst.quick')} value={RATES.includes(rate) ? rate : ''} onChange={setRate} options={RATES.map((v) => ({ value: v, label: `${v}%` }))} />
      {r.ok ? (
        <ResultGrid items={[{ label: t('gst.base'), value: rupees(r.base) }, { label: t('gst.gst'), value: rupees(r.gst) }, { label: t('gst.half'), value: rupees(r.half) }, { label: t('gst.total'), value: rupees(r.total) }]} />
      ) : <StatusMessage title={t('error.heading')}>{t(r.errorKey)}</StatusMessage>}
      <p>{t('gst.note')}</p>
    </TextToolShell>
  );
}
