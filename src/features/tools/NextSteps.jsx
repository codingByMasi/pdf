// Shown after a file is ready: a few links to what people often do next, so they do not have to go back and search.
import { useI18n } from '../../shared/i18n/useI18n.js';
import { Link } from '../../shared/ui/Link.jsx';
import { findToolById, tools } from '../../shared/lib/toolCatalog.js';

// Up to 3 tools: Compress PDF first for PDF tools (the most common next step), then others of the same group.
export function nextToolsFor(tool) {
  const first = tool.kind === 'pdf' && tool.id !== 'compress' ? [findToolById('compress')] : [];
  const same = tools.filter((x) => x.category === tool.category && x.id !== tool.id);
  return [...first, ...same].filter(Boolean).slice(0, 3);
}

export function NextSteps({ tool }) {
  const { t } = useI18n();
  const next = nextToolsFor(tool);
  if (!next.length) return null;
  return (
    <section className="next-steps" aria-labelledby="next-heading">
      <h3 id="next-heading">{t('next.heading')}</h3>
      <ul>{next.map((x) => <li key={x.id}><Link to={x.path} className="next-link">{t(`tool.${x.id}.name`)}</Link></li>)}</ul>
    </section>
  );
}
