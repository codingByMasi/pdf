// Questions and answers for a tool, as open-and-close rows with a plus or minus. A question that is already an about heading is not repeated.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { aboutNumbers, keepFaq } from './keepFaq.js';

export function FaqList({ toolId }) {
  const { t } = useI18n();
  const key = (part) => `tool.${toolId}.${part}`;
  const headings = aboutNumbers((n) => t(key(`about${n}h`)) !== key(`about${n}h`)).map((n) => t(key(`about${n}h`)));
  const faq = keepFaq([1, 2].map((n) => ({ n, q: t(key(`faq${n}q`)), a: t(key(`faq${n}a`)) })), headings);
  if (!faq.length) return null;
  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div>
        <h2 id="faq-heading">{t('tool.faq')}</h2>
      </div>
      <div className="faqs">
        {faq.map(({ n, q, a }) => (
          <details key={n} className="faq-item">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
