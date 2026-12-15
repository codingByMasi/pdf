// Rent Receipt Generator screen: tenant, landlord, address, rent and months, then one PDF with a receipt for each month.
import { useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { InputError } from '../../../shared/ui/InputError.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { TextField } from '../../../shared/ui/TextField.jsx';
import { AmountField } from '../calcKit/AmountField.jsx';
import { rupees } from '../calcKit/formatMoney.js';
import { DocShell } from '../docKit/DocShell.jsx';
import { useDocStyle } from '../docKit/DocStyle.jsx';
import { tFor } from '../docKit/tFor.js';
import { MAX_MONTHS, needsStamp, overPanLimit, planReceipts, yearStart } from './rentMonths.js';
import { rentReceiptPdf } from './rentReceiptPdf.js';
import { SelectField } from './SelectField.jsx';

const MODES = ['upi', 'bank', 'cash', 'cheque'];
const money = (n) => rupees(n).replace(/\.00$/, '');
const now = new Date();
const start = yearStart({ y: now.getFullYear(), m: now.getMonth() + 1 });
const range = (from, n) => Array.from({ length: n }, (_, i) => from + i);

export default function RentReceiptTool() {
  const { t } = useI18n();
  const style = useDocStyle();
  const [mode, setMode] = usePref('rent.mode', 'upi');
  const [f, setF] = useState({ tenant: '', landlord: '', address: '', rent: '', pan: '', newRent: '', startY: String(start.y), startM: String(start.m), count: '12', day: '1', changeAt: '6' });
  const [changed, setChanged] = useState(false);
  const set = (k) => (e) => setF((was) => ({ ...was, [k]: typeof e === 'string' ? e : e.target.value }));
  const count = Number(f.count);
  const changeAt = changed && count > 1 ? Math.min(Number(f.changeAt), count - 1) : null;
  const plan = planReceipts({ ...f, changeAt });
  const ready = !plan.problem && f.tenant.trim() && f.landlord.trim() && f.address.trim();
  const make = async () => {
    const out = await rentReceiptPdf({ ...f, mode, accent: style.accent }, plan.months, await tFor(style.docLang));
    return { ...out, fileName: `rent-receipts-${f.startY}-${String(f.startM).padStart(2, '0')}.pdf` };
  };
  const monthName = (r) => `${t(`cal.m.${r.m}`)} ${r.y}`;
  const stamp = plan.months.some((r) => needsStamp(mode, r.rent));
  const showSums = !plan.problem && plan.total > 0;
  // An empty rent box only keeps the button off; a box with something wrong in it gets a message naming it.
  const quietEmpty = (plan.problem === 'rentZero' && !f.rent.trim()) || (plan.problem === 'newRentZero' && !f.newRent.trim());
  const shownProblem = plan.problem && !quietEmpty ? plan.problem : null;
  return (
    <DocShell toolId="rentReceipt" make={make} formKey={JSON.stringify([f, mode, changed, style.docLang, style.accent])} canRun={Boolean(ready)}>
      {style.controls}
      <div className="form-fields">
        <TextField label={t('rent.tenant')} value={f.tenant} onChange={set('tenant')} maxLength={80} autoComplete="name" />
        <TextField label={t('rent.landlord')} value={f.landlord} onChange={set('landlord')} maxLength={80} />
      </div>
      <TextField label={t('rent.address')} hint={t('rent.addressHint')} value={f.address} onChange={set('address')} multiline rows={3} maxLength={220} />
      <div className="form-fields">
        <AmountField label={t('rent.rent')} hint={t('rent.rentHint')} value={f.rent} onChange={set('rent')} maxLength={14} />
        <TextField label={t('rent.pan')} hint={t('rent.panHint')} value={f.pan} onChange={set('pan')} maxLength={12} autoCapitalize="characters" autoComplete="off" spellCheck="false" />
      </div>
      <div className="form-fields">
        <SelectField label={t('rent.startMonth')} value={f.startM} onChange={set('startM')} options={range(1, 12).map((m) => ({ value: String(m), label: t(`cal.m.${m}`) }))} />
        <SelectField label={t('rent.startYear')} value={f.startY} onChange={set('startY')} options={range(now.getFullYear() - 3, 5).map((y) => ({ value: String(y), label: String(y) }))} />
        <SelectField label={t('rent.count')} value={f.count} onChange={set('count')} options={range(1, MAX_MONTHS).map((n) => ({ value: String(n), label: String(n) }))} />
        <SelectField label={t('rent.day')} hint={t('rent.dayHint')} value={f.day} onChange={set('day')} options={range(1, 31).map((d) => ({ value: String(d), label: String(d) }))} />
      </div>
      <ChoiceGroup chips legend={t('rent.mode')} value={mode} onChange={setMode} options={MODES.map((v) => ({ value: v, label: t(`rent.mode.${v}`) }))} />
      {count > 1 ? <label className="choice"><input type="checkbox" checked={changed} onChange={(e) => setChanged(e.target.checked)} /><span>{t('rent.changed')}</span></label> : null}
      {changeAt != null ? (
        <div className="form-fields">
          <AmountField label={t('rent.newRent')} value={f.newRent} onChange={set('newRent')} maxLength={14} />
          <SelectField label={t('rent.changeAt')} value={String(changeAt)} onChange={set('changeAt')} options={plan.months.slice(1).map((r, i) => ({ value: String(i + 1), label: monthName(r) }))} />
        </div>
      ) : null}
      {shownProblem ? <InputError>{t(`rent.problem.${shownProblem}`)}</InputError> : null}
      {showSums ? <p className="field-hint">{t('rent.sum', { count: plan.months.length, first: monthName(plan.months[0]), last: monthName(plan.months[plan.months.length - 1]), total: money(plan.total) })}</p> : null}
      {showSums && stamp ? <StatusMessage kind="info">{t('rent.stampNote')}</StatusMessage> : null}
      {showSums && !f.pan.trim() && overPanLimit(plan.months) ? <StatusMessage kind="info">{t('rent.panNote')}</StatusMessage> : null}
    </DocShell>
  );
}
