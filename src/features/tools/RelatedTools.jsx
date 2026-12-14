// "Related tools" block at the bottom of a tool page: every guide for this tool, up to 4 tools of the same group, and the group page.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { Link } from '../../shared/ui/Link.jsx';
import { tools } from '../../shared/lib/toolCatalog.js';
import { ToolCard } from '../home/ToolCard.jsx';
import { hubForCategory } from '../hubs/hubList.js';
import { guidesForTool } from '../guides/guideList.js';
import { guideTextFor } from '../guides/guideText.js';

function GuideLinks({ toolId }) {
  const { t, lang } = useI18n();
  const list = guidesForTool(toolId);
  if (!list.length) return null;
  if (list.length === 1) {
    return <p className="related-guide"><Link to={list[0].path}>{t('guides.forTool', { title: guideTextFor(lang, list[0].slug).title })}</Link></p>;
  }
  return (
    <div className="related-guides">
      <h2>{t('related.guides')}</h2>
      <ul className="related-guide-list">
        {list.map((g) => <li key={g.slug}><Link to={g.path}>{guideTextFor(lang, g.slug).title}</Link></li>)}
      </ul>
    </div>
  );
}

export function RelatedTools({ tool }) {
  const { t } = useI18n();
  const others = tools.filter((x) => x.category === tool.category && x.id !== tool.id).slice(0, 4);
  const hub = hubForCategory(tool.category);
  return (
    <section className="related-section" aria-labelledby="related-heading">
      <GuideLinks toolId={tool.id} />
      {others.length ? (
        <>
          <h2 id="related-heading">{t('related.heading')}</h2>
          <ul className="tool-grid">{others.map((x) => <li key={x.id}><ToolCard tool={x} /></li>)}</ul>
        </>
      ) : null}
      <p className="related-hub"><Link to={hub.path}>{t('related.hub', { category: t(`category.${tool.category}`) })}</Link></p>
    </section>
  );
}
