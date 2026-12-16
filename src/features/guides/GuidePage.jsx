// One how-to guide: title, intro, numbered steps, tips, and a link to the tool it is about.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { usePageMeta } from '../../shared/lib/usePageMeta.js';
import { Link } from '../../shared/ui/Link.jsx';
import { Icon } from '../../shared/ui/Icon.jsx';
import { findToolById } from '../../shared/lib/toolCatalog.js';
import { ShareLine } from '../../shared/ui/ShareLine.jsx';
import { guides, guidesPath, guideDate, relatedGuides } from './guideList.js';
import { guideTextFor, guideMoreFor } from './guideText.js';
import { useGuideDeep } from './useGuideDeep.js';
import { sourcesFor } from './guideSources.js';

export function GuidePage({ guide }) {
  const { t, lang } = useI18n();
  const text = guideTextFor(lang, guide.slug);
  const more = guideMoreFor(lang, guide.slug);
  const deep = useGuideDeep(lang, guide.slug);
  const tool = findToolById(guide.tool);
  const related = relatedGuides(guide);
  const sources = sourcesFor(guide.slug);
  const same = guides.filter((x) => x.tool === guide.tool && x.slug !== guide.slug && !related.includes(x));
  usePageMeta({ title: text.title, description: text.desc, path: guide.path, image: guide.tool });
  return (
    <article className="info-page guide-page">
      <nav className="breadcrumb" aria-label={t('guides.title')}>
        <Link to="/" className="breadcrumb-link">{t('nav.homeShort')}</Link>
        <Icon name="arrow" size={16} />
        <Link to={guidesPath} className="breadcrumb-link">{t('guides.title')}</Link>
        <Icon name="arrow" size={16} />
        <span aria-current="page" className="crumb-current">{text.title}</span>
      </nav>
      <header className="info-hero">
        <p className="kicker">{t('guides.kicker')}</p>
        <h1>{text.title}</h1>
        <p className="info-lead">{text.intro}</p>
      </header>
      <div className="info-content">
        <section>
          <h2>{t('guides.stepsHeading')}</h2>
          <ol className="guide-steps">{text.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          <Link to={tool.path} className="button button-primary guide-open">{t('guides.openTool', { tool: t(`tool.${tool.id}.name`) })}</Link>
        </section>
        <section>
          <h2>{t('guides.tipsHeading')}</h2>
          <ul className="guide-tips">{text.tips.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </section>
        {more ? (
          <section>
            <h2>{more.h}</h2>
            {more.p.map((para, i) => <p key={i}>{para}</p>)}
          </section>
        ) : null}
        {[...(more?.extra ?? []), ...deep].map((sec) => (
          <section key={sec.h}>
            <h2>{sec.h}</h2>
            {sec.p.map((para, i) => <p key={i}>{para}</p>)}
            {(sec.links ?? []).map(findToolById).filter(Boolean).map((x) => (
              <p key={x.id}><Link to={x.path}>{t('guides.openTool', { tool: t(`tool.${x.id}.name`) })}</Link></p>
            ))}
          </section>
        ))}
        {sources.length ? (
          <section>
            <h2>{t('guides.sourcesHeading')}</h2>
            <ul className="guide-tips">{sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener">{x.name}</a></li>)}</ul>
          </section>
        ) : null}
        {related.length ? (
          <section>
            <h2>{t('guides.relatedHeading')}</h2>
            <ul className="guide-tips">{related.map((x) => <li key={x.slug}><Link to={x.path}>{guideTextFor(lang, x.slug).title}</Link></li>)}</ul>
          </section>
        ) : null}
        {same.length ? (
          <section>
            <h2>{t('guides.sameToolHeading')}</h2>
            <ul className="guide-tips">{same.map((x) => <li key={x.slug}><Link to={x.path}>{guideTextFor(lang, x.slug).title}</Link></li>)}</ul>
          </section>
        ) : null}
        <p className="guide-date">{t('guides.updated', { date: guideDate(guide) })}</p>
        <ShareLine title={text.title} />
      </div>
    </article>
  );
}
