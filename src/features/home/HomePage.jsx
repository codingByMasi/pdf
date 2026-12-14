// Home page: hero with privacy promise and search, then group buttons, the tools in groups, and a short about text with guides.
import { useEffect, useState } from 'react';
import { useI18n } from '../../shared/i18n/useI18n.js';
import { languages, loadLanguage } from '../../shared/i18n/languages.js';
import { usePageMeta } from '../../shared/lib/usePageMeta.js';
import { searchTools } from '../../shared/lib/searchTools.js';
import { tools } from '../../shared/lib/toolCatalog.js';
import { Icon } from '../../shared/ui/Icon.jsx';
import { TrustRow } from '../../shared/ui/TrustRow.jsx';
import { ToolSearch } from './ToolSearch.jsx';
import { PopularRow } from './PopularRow.jsx';
import { CategoryFold } from './CategoryFold.jsx';
import { ToolRows } from './ToolRows.jsx';
import { ToolCard } from './ToolCard.jsx';
import { GroupButtons, openGroup } from './GroupButtons.jsx';
import { HomeAbout } from './HomeAbout.jsx';
import { homeGroups } from './homeGroups.js';

const groups = homeGroups();

// When the address ends in #group-x (a group button, or a shared link), open that group and show it.
function useOpenGroupFromAddress() {
  useEffect(() => {
    const show = (scroll) => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      openGroup(id);
      if (scroll) document.getElementById(id)?.scrollIntoView();
    };
    show(true);
    const onHash = () => show(false);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
}

export function HomePage() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState('');
  usePageMeta({ title: t('home.seoTitle'), description: t('home.seoDesc'), path: '/' });
  useOpenGroupFromAddress();

  const searching = Boolean(query.trim());
  // The name, description and group are searched. The Hindi site also searches the English words, as people often type English.
  // English loads only once someone starts typing on a Hindi page, so the Hindi home page stays light.
  const [english, setEnglish] = useState(languages.en);
  useEffect(() => {
    if (lang !== 'en' && searching && !english) loadLanguage('en').then(setEnglish);
  }, [lang, searching, english]);
  const both = (key) => (lang === 'en' ? t(key) : `${t(key)} ${english?.[key] ?? ''}`);
  const nameOf = (tool) => both(`tool.${tool.id}.name`);
  const restOf = (tool) => `${both(`tool.${tool.id}.desc`)} ${both(`category.${tool.category}`)}`;
  const found = searching ? searchTools(tools, query, nameOf, restOf) : tools;
  return (
    <>
      <section className="home-hero">
        <span className="hero-orb orb-one" aria-hidden="true" />
        <span className="hero-orb orb-two" aria-hidden="true" />
        <div className="hero-inner">
          <p className="eyebrow">
            <span className="eyebrow-icon" aria-hidden="true"><Icon name="shield" size={18} /></span>
            {t('home.eyebrow')}
          </p>
          <h1>{t('home.heroA')} <em>{t('home.heroB')}</em></h1>
          <p className="hero-text">{t('home.subtitle')}</p>
          <p className="privacy-note"><Icon name="lock" size={18} />{t('home.privacy')}</p>
          <ToolSearch query={query} onChange={setQuery} count={found.length} />
          <TrustRow />
        </div>
      </section>
      <section id="tools" className="tools-section" aria-labelledby="tools-heading">
        <div className="section-heading">
          <div>
            <p className="kicker">{t('home.kicker', { count: tools.length, groups: groups.length })}</p>
            <h2 id="tools-heading">{t('home.allTools')}</h2>
          </div>
        </div>
        {searching ? (
          <section className="category" aria-labelledby="row-results">
            <div className="category-title"><h3 id="row-results">{t('search.count', { count: found.length })}</h3></div>
            {found.length ? (
              <ul className="tool-grid">{found.map((tool) => <li key={tool.id}><ToolCard tool={tool} /></li>)}</ul>
            ) : <p className="no-results">{t('search.none')}</p>}
          </section>
        ) : (
          <>
            <ToolRows />
            <PopularRow />
            <GroupButtons groups={groups} />
            {groups.map((group) => <CategoryFold key={group.category} group={group} />)}
          </>
        )}
      </section>
      <div className="home-more">
        <HomeAbout />
      </div>
    </>
  );
}
