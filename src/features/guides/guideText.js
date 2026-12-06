// Gives the guide words for a language, and the guide for a tool in that language.
import { guideTextEn } from './guideTextEn.js';
import { guideTextHi } from './guideTextHi.js';
import { guideMoreEn } from './guideMoreEn.js';
import { guideMoreHi } from './guideMoreHi.js';
import { guideLongTextEn, guideLongMoreEn } from './guideLongEn.js';
import { guideLongTextHi, guideLongMoreHi } from './guideLongHi.js';

export const guideTexts = { en: { ...guideTextEn, ...guideLongTextEn }, hi: { ...guideTextHi, ...guideLongTextHi } };
export const guideTextFor = (lang, slug) => (guideTexts[lang] ?? guideTextEn)[slug];

export const guideMores = { en: { ...guideMoreEn, ...guideLongMoreEn }, hi: { ...guideMoreHi, ...guideLongMoreHi } };
// Extra heading and paragraphs for a guide, or undefined when it has none.
export const guideMoreFor = (lang, slug) => (guideMores[lang] ?? guideMoreEn)[slug];
