// FD and RD Calculator screen: what a fixed or recurring deposit is worth when it matures.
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
import { calcFd } from './calcFd.js';

export default function FdCalcTool() {
  const { t } = useI18n();
  const [kind, setKind] = usePref('fd.kind', 'fd');
  const [amount, setAmount] = usePref('fd.amount', '100000');
  const [rate, setRate] = usePref('fd.rate', '7');
  const [years, setYears] = usePref('fd.years', '5');
  const r = useMemo(() => {
    const check = checkInputs([{ label: kind === 'rd' ? t('fd.amountRd') : t('fd.amountFd'), text: amount }, { label: t('fd.rate'), text: rate, rule: 'zeroUp' }, { label: t('fd.years'), text: years }]);
    return check.ok ? calcFd(kind, ...check.values) : check;
  }, [kind, amount, rate, years, t]);
  return (
    <TextToolShell>
      <ChoiceGroup chips legend={t('fd.kindLabel')} value={kind} onChange={setKind} options={[{ value: 'fd', label: t('fd.fd') }, { value: 'rd', label: t('fd.rd') }]} />
      <div className="form-fields">
        <AmountField label={kind === 'rd' ? t('fd.amountRd') : t('fd.amountFd')} value={amount} onChange={(e) => setAmount(e.target.value)} />
        <AmountField label={t('fd.rate')} value={rate} onChange={(e) => setRate(e.target.value)} />
        <AmountField label={t('fd.years')} value={years} onChange={(e) => setYears(e.target.value)} />
      </div>
      {r.ok ? (
        <ResultGrid items={[{ label: t('fd.invested'), value: rupees(r.invested) }, { label: t('fd.interest'), value: rupees(r.interest) }, { label: t('fd.maturity'), value: rupees(r.maturity) }]} />
      ) : <InputError>{t(r.errorKey, r.vars)}</InputError>}
      <p>{t('fd.note')}</p>
    </TextToolShell>
  );
}
