// A row of buttons, one per home group with its tool count. Each is a plain #group-x link, so it works without scripts too.
import { useI18n } from '../../shared/i18n/useI18n.js';

// Opens the group's fold before the browser jumps to it.
export function openGroup(id) {
  const fold = document.getElementById(id);
  if (fold && fold.tagName === 'DETAILS') fold.open = true;
}

export function GroupButtons({ groups }) {
  const { t } = useI18n();
  return (
    <nav className="group-buttons" aria-label={t('home.groupsLabel')}>
      <ul>
        {groups.map((group) => (
          <li key={group.category}>
            <a href={`#group-${group.category}`} onClick={() => openGroup(`group-${group.category}`)}>
              {t('home.groupButton', { group: t(group.labelKey), count: group.tools.length })}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
