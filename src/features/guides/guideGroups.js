// Groups the guides under headings by their tool's group, for the guides list. Labels match the home page where it makes sense.
import { findToolById } from '../../shared/lib/toolCatalog.js';
import { guides as allGuides } from './guideList.js';

// Compress gets its own heading here (on the home page it sits inside Organize), because many guides are about file size.
// The guides for named portals (marked portal: true) get their own heading, whatever their tool.
export const guideGroupList = [
  { key: 'category.compress', categories: ['compress'] },
  { key: 'guides.group.portals', portal: true },
  { key: 'category.organize', categories: ['organize'] },
  { key: 'home.group.edit', categories: ['edit', 'sign', 'protect'] },
  { key: 'guides.group.convert', categories: ['toPdf', 'toImage', 'scan', 'inspect'] },
  { key: 'category.image', categories: ['image'] },
  { key: 'guides.group.more', categories: ['docs', 'calc', 'text', 'media'] },
];

// Returns [{ key, guides }] in the order above, skipping empty groups. A guide whose group is not listed goes under "More guides".
export function groupGuides(list = allGuides) {
  const categoryOf = (g) => findToolById(g.tool)?.category;
  const fits = (group, g) => (group.portal ? Boolean(g.portal) : !g.portal && group.categories.includes(categoryOf(g)));
  const groups = guideGroupList.map((group) => ({ key: group.key, guides: list.filter((g) => fits(group, g)) }));
  groups.push({ key: 'guides.group.other', guides: list.filter((g) => !guideGroupList.some((group) => fits(group, g))) });
  return groups.filter((group) => group.guides.length > 0);
}
