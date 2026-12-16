// Questions and answers for a tool (two, or up to five when the text has them), as open-and-close rows. A question that is already an about heading is not repeated.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { aboutNumbers, keepFaq } from './keepFaq.js';

export function FaqList({ toolId }) {
  const { t } = useI18n();
  const key = (part) => `tool.${toolId}.${part}`;
  const headings = aboutNumbers((n) => t(key(`about${n}h`)) !== key(`about${n}h`)).map((n) => t(key(`about${n}h`)));
  const numbers = [1, 2, 3, 4, 5].filter((n) => n <= 2 || t(key(`faq${n}q`)) !== key(`faq${n}q`));
  const faq = keepFaq(numbers.map((n) => ({ n, q: t(key(`faq${n}q`)), a: t(key(`faq${n}a`)) })), headings);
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
