// Income Tax Calculator screen: yearly income and old regime deductions in, tax under both regimes and the cheaper one out.
import { useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { usePref } from '../../../shared/lib/usePref.js';
import { ChoiceGroup } from '../../../shared/ui/ChoiceGroup.jsx';
import { Link } from '../../../shared/ui/Link.jsx';
import { StatusMessage } from '../../../shared/ui/StatusMessage.jsx';
import { AmountField } from '../calcKit/AmountField.jsx';
import { CalcProblem } from '../calcKit/CalcProblem.jsx';
import { ResultGrid } from '../calcKit/ResultGrid.jsx';
import { TextToolShell } from '../textKit/TextToolShell.jsx';
import { AGES, calcIncomeTax } from './calcIncomeTax.js';
import { DEDUCTIONS, readTaxInputs } from './readTaxInputs.js';
import { SlabTable, TaxSteps } from './TaxTables.jsx';
import { money } from './taxMoney.js';
import { TAX_YEAR } from './taxRules.js';

const EMPTY = { income: '1200000', sec80c: '', sec80d: '', hra: '', homeLoan: '', nps: '', other: '' };

export default function IncomeTaxCalcTool() {
  const { t } = useI18n();
  // Income and deductions are not remembered on the device; only the two simple choices are.
  const [form, setForm] = useState(EMPTY);
  const [salaried, setSalaried] = usePref('itax.salaried', true);
  const [age, setAge] = usePref('itax.age', 'below60');
  const set = (k) => (e) => setForm((was) => ({ ...was, [k]: e.target.value }));
  const label = (k) => t(`itax.${k}`);
  const read = readTaxInputs(form, label);
  const r = read.ok ? calcIncomeTax({ income: read.income, salaried: Boolean(salaried), age, deductions: read.deductions }) : read;
  const verdict = r.ok ? (r.better === 'same' ? t('itax.same') : t(`itax.better.${r.better}`, { amount: money(r.saving) })) : '';
  return (
    <TextToolShell>
      <p className="field-hint">{t('itax.year', { year: TAX_YEAR })}</p>
      <AmountField label={label('income')} hint={t('itax.incomeHint')} value={form.income} onChange={set('income')} maxLength={16} />
      <label className="choice"><input type="checkbox" checked={Boolean(salaried)} onChange={(e) => setSalaried(e.target.checked)} /><span>{t('itax.salaried')}</span></label>
      <ChoiceGroup chips legend={t('itax.age')} value={AGES.includes(age) ? age : 'below60'} onChange={setAge} options={AGES.map((v) => ({ value: v, label: t(`itax.age.${v}`) }))} />
      <p className="field-label">{t('itax.oldHeading')}</p>
      <p className="field-hint">{t('itax.oldHint')}</p>
      <div className="form-fields">
        {DEDUCTIONS.map((k) => <AmountField key={k} label={label(k)} hint={t(`itax.${k}Hint`)} value={form[k]} onChange={set(k)} maxLength={16} />)}
      </div>
      <p className="field-hint"><Link to="/rent-receipt-generator">{t('itax.rentLink')}</Link></p>
      {r.ok ? (
        <>
          <ResultGrid items={[
            { label: t('itax.newTax'), value: money(r.newR.total) },
            { label: t('itax.oldTax'), value: money(r.oldR.total) },
            { label: t('itax.saving'), value: money(r.saving) },
            ...(r.monthly != null ? [{ label: t('itax.monthly'), value: money(r.monthly) }] : []),
          ]} />
          <p aria-live="polite"><strong>{verdict}</strong></p>
          {r.cut.length ? <StatusMessage kind="info">{t('itax.capped', { boxes: r.cut.map((k) => label(k)).join(', ') })}</StatusMessage> : null}
          <TaxSteps r={r} />
          <SlabTable title={t('itax.slabsNew')} rows={r.newR.rows} />
          <SlabTable title={t('itax.slabsOld')} rows={r.oldR.rows} />
          {r.monthly != null ? <p className="field-hint">{t('itax.monthlyNote')}</p> : null}
          <p className="field-hint">{t('itax.note')}</p>
        </>
      ) : <CalcProblem problem={r} />}
    </TextToolShell>
  );
}
