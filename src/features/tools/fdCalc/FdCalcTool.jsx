// FD and RD Calculator screen: what a fixed or recurring deposit is worth when it matures.
import { useMemo } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { calcFd } from './calcFd.js';

export default function FdCalcTool() {
  const { t } = useI18n();
  const [kind, setKind] = usePref('fd.kind', 'fd');
  const [amount, setAmount] = usePref('fd.amount', '100000');
  const [rate, setRate] = usePref('fd.rate', '7');
  const [years, setYears] = usePref('fd.years', '5');
  const r = useMemo(() => calcFd(kind, Number(amount), Number(rate), Number(years)), [kind, amount, rate, years]);
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('fd.kindLabel')} value={kind} onChange={setKind} options={[{ value: 'fd', label: t('fd.fd') }, { value: 'rd', label: t('fd.rd') }]} />
      <div className="form-fields">
        <TextField label={kind === 'rd' ? t('fd.amountRd') : t('fd.amountFd')} type="number" inputMode="decimal" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <TextField label={t('fd.rate')} type="number" inputMode="decimal" min="0" step="0.05" value={rate} onChange={(e) => setRate(e.target.value)} />
        <TextField label={t('fd.years')} type="number" inputMode="decimal" min="0" step="0.5" value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t('fd.invested'), value: rupees(r.invested) }, { label: t('fd.interest'), value: rupees(r.interest) }, { label: t('fd.maturity'), value: rupees(r.maturity) }]} />
      ) : <StatusMessage title={t('error.heading')}>{t(r.errorKey)}</StatusMessage>}
      <p>{t('fd.note')}</p>
    </TextToolShell>
  );
}
