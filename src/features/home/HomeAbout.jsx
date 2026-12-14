// Short "About this site" text and a row of popular guides, at the end of the home page.
import { config } from '../../config.js';
import { useI18n } from '../../shared/i18n/useI18n.js';
import { Link } from '../../shared/ui/Link.jsx';
import { guides, guidesPath } from '../guides/guideList.js';
import { guideTextFor } from '../guides/guideText.js';

export const popularGuideSlugs = [
  'compress-pdf-to-200kb',
  'merge-pdf-on-iphone',
  'convert-photos-to-pdf-on-phone',
  'sign-pdf-without-printing',
  'compress-image-to-50kb',
  'upload-documents-to-government-portal',
];

export function HomeAbout() {
  const { t, lang } = useI18n();
  const list = popularGuideSlugs.map((slug) => guides.find((g) => g.slug === slug)).filter(Boolean);
  return (
    <>
      <section className="home-about" aria-labelledby="home-about-heading">
        <h2 id="home-about-heading">{t('home.aboutTitle')}</h2>
        <p>{t('home.aboutText1', { site: config.siteName })}</p>
        <p>{t('home.aboutText2')}</p>
      </section>
      <section className="home-guides" aria-labelledby="home-guides-heading">
        <h2 id="home-guides-heading">{t('home.guidesTitle')}</h2>
        <ul className="home-guide-list">
          {list.map((g) => (
            <li key={g.slug}><Link to={g.path} className="home-guide-link">{guideTextFor(lang, g.slug).title}</Link></li>
          ))}
        </ul>
        <p className="home-guides-all"><Link to={guidesPath}>{t('home.guidesAll')}</Link></p>
      </section>
    </>
  );
}
