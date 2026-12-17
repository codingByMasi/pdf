// The two tables under the income tax answer: each regime step by step, and the tax in each slab.
import { useI18n } from '../../../shared/i18n/useI18n.js';
import { money } from './taxMoney.js';

const pct = (rate) => `${Math.round(rate * 100)}%`;

export function TaxSteps({ r }) {
  const { t } = useI18n();
  const lines = [
    ['itax.row.standard', -r.newR.standard, -r.oldR.standard],
    ['itax.row.deductions', 0, -r.oldR.deductions],
    ['itax.row.taxable', r.newR.taxable, r.oldR.taxable],
    ['itax.row.slab', r.newR.slab, r.oldR.slab],
    ['itax.row.rebate', -r.newR.rebate, -r.oldR.rebate],
    ['itax.row.surcharge', r.newR.surcharge, r.oldR.surcharge],
    ['itax.row.cess', r.newR.cess, r.oldR.cess],
    ['itax.row.total', r.newR.total, r.oldR.total],
  ];
  const show = (n) => (n < 0 ? `− ${money(-n)}` : money(n));
  return (
    <div className="data-table" tabIndex={0} role="region" aria-label={t('itax.stepsTable')}>
      <table>
        <thead><tr><th>{t('itax.step')}</th><th>{t('itax.newRegime')}</th><th>{t('itax.oldRegime')}</th></tr></thead>
        <tbody>
          {lines.map(([key, a, b]) => (
            <tr key={key}><td>{t(key)}</td><td>{show(a)}</td><td>{show(b)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// rows from slabTax: { from, to, rate, part, tax }.
export function SlabTable({ title, rows }) {
  const { t } = useI18n();
  if (!rows.length) return null;
  const range = (row) => (row.to === Infinity ? t('itax.above', { from: money(row.from) }) : `${money(row.from)} – ${money(row.to)}`);
  return (
    <>
      <p className="field-label">{title}</p>
      <div className="data-table" tabIndex={0} role="region" aria-label={title}>
        <table>
          <thead><tr><th>{t('itax.slab')}</th><th>{t('itax.rate')}</th><th>{t('itax.slabTax')}</th></tr></thead>
          <tbody>
            {rows.map((row) => <tr key={row.from}><td>{range(row)}</td><td>{pct(row.rate)}</td><td>{money(row.tax)}</td></tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}
