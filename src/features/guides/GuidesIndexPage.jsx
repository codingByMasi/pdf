// The list of all how-to guides, under headings by the kind of job.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { usePageMeta } from '../../shared/lib/usePageMeta.js';
import { Link } from '../../shared/ui/Link.jsx';
import { guidesPath } from './guideList.js';
import { groupGuides } from './guideGroups.js';
import { guideTextFor } from './guideText.js';

const groups = groupGuides();

export function GuidesIndexPage() {
  const { t, lang } = useI18n();
  usePageMeta({ title: t('guides.seoTitle'), description: t('guides.seoDesc'), path: guidesPath });
  return (
    <article className="info-page">
      <header className="info-hero">
        <p className="kicker">{t('guides.kicker')}</p>
        <h1>{t('guides.title')}</h1>
        <p className="info-lead">{t('guides.intro')}</p>
      </header>
      {groups.map((group, i) => (
        <section key={group.key} className="guide-group" aria-labelledby={`guide-group-${i}`}>
          <h2 id={`guide-group-${i}`} className="guide-group-title">{t(group.key)}</h2>
          <ul className="guide-list">
            {group.guides.map((g) => {
              const text = guideTextFor(lang, g.slug);
              return (
                <li key={g.slug}>
                  <Link to={g.path} className="guide-card">
                    <span className="guide-card-title">{text.title}</span>
                    <span className="guide-card-desc">{text.desc}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </article>
  );
}
