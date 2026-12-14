// One home group of tools as a tap-to-open row. The tool links stay in the page, so search engines still see them.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { Link } from '../../shared/ui/Link.jsx';
import { hubForCategory } from '../hubs/hubList.js';
import { ToolCard } from './ToolCard.jsx';

// group: one entry of homeGroups(): it may hold a small group too, so it links to each real group page.
export function CategoryFold({ group }) {
  const { t } = useI18n();
  return (
    <details className="category fold" id={`group-${group.category}`}>
      <summary className="fold-summary">
        <span className="fold-title">{t(group.labelKey)}</span>
        <span className="count-badge">{group.tools.length}</span>
      </summary>
      <ul className="tool-grid">
        {group.tools.map((tool) => <li key={tool.id}><ToolCard tool={tool} /></li>)}
      </ul>
      {group.categories.map((category) => (
        <p key={category} className="fold-hub"><Link to={hubForCategory(category).path}>{t('related.hub', { category: t(`category.${category}`) })}</Link></p>
      ))}
    </details>
  );
}
