// Home page only: the three 2-tool groups are shown inside a bigger group, so the list is shorter. Hub pages, addresses and breadcrumbs keep the real groups.
import { categories, tools as allTools } from '../../shared/lib/toolCatalog.js';

// Small group -> the group it is shown inside on the home page.
export const foldedInto = { sign: 'edit', toImage: 'toPdf', compress: 'organize' };

// Words for a group that holds a small group too (home.group.<category>); other groups use category.<category>.
export const groupLabelKey = (category) => (Object.values(foldedInto).includes(category) ? `home.group.${category}` : `category.${category}`);

// The home groups in catalog order: [{ category, categories, labelKey, tools }]. category is the id used in #group-<category>.
export function homeGroups(list = allTools) {
  return categories
    .filter((category) => !foldedInto[category])
    .map((category) => {
      const members = [category, ...Object.keys(foldedInto).filter((small) => foldedInto[small] === category)];
      return { category, categories: members, labelKey: groupLabelKey(category), tools: list.filter((tool) => members.includes(tool.category)) };
    })
    .filter((group) => group.tools.length > 0);
}

// The home group a real category is shown in.
export const homeGroupOf = (category) => foldedInto[category] ?? category;
