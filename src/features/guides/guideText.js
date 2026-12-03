// Gives the guide words for a language, and the guide for a tool in that language.
import { guideTextEn } from './guideTextEn.js';
import { guideTextHi } from './guideTextHi.js';
import { guideMoreEn } from './guideMoreEn.js';
import { guideMoreHi } from './guideMoreHi.js';

export const guideTexts = { en: guideTextEn, hi: guideTextHi };
export const guideTextFor = (lang, slug) => (guideTexts[lang] ?? guideTextEn)[slug];

export const guideMores = { en: guideMoreEn, hi: guideMoreHi };
// Extra heading and paragraphs for a guide, or undefined when it has none.
export const guideMoreFor = (lang, slug) => (guideMores[lang] ?? guideMoreEn)[slug];
