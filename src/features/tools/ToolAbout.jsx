// Longer written explanation under a tool: what it does, when to use it, and its honest limits.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { aboutNumbers } from './keepFaq.js';

export function ToolAbout({ toolId }) {
  const { t } = useI18n();
  if (t(`tool.${toolId}.about1h`) === `tool.${toolId}.about1h`) return null;
  return (
    <section className="about-section" aria-labelledby="about-heading">
      <h2 id="about-heading" className="visually-hidden">{t('tool.aboutTitle')}</h2>
      {aboutNumbers((n) => t(`tool.${toolId}.about${n}h`) !== `tool.${toolId}.about${n}h`).map((n) => (
        <div key={n} className="about-block">
          <h3>{t(`tool.${toolId}.about${n}h`)}</h3>
          <p>{t(`tool.${toolId}.about${n}p`)}</p>
        </div>
      ))}
    </section>
  );
}
