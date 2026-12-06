// Gives the guide words for a language, and the guide for a tool in that language.
import { guideTextEn } from './guideTextEn.js';
import { guideTextHi } from './guideTextHi.js';
import { guideMoreEn } from './guideMoreEn.js';
import { guideMoreHi } from './guideMoreHi.js';
import { guideLongTextEn, guideLongMoreEn } from './guideLongEn.js';
import { guideLongTextHi, guideLongMoreHi } from './guideLongHi.js';
import { guideLong2TextEn, guideLong2MoreEn } from './guideLong2En.js';
import { guideLong2TextHi, guideLong2MoreHi } from './guideLong2Hi.js';

export const guideTexts = { en: { ...guideTextEn, ...guideLongTextEn, ...guideLong2TextEn }, hi: { ...guideTextHi, ...guideLongTextHi, ...guideLong2TextHi } };
export const guideTextFor = (lang, slug) => (guideTexts[lang] ?? guideTextEn)[slug];

export const guideMores = { en: { ...guideMoreEn, ...guideLongMoreEn, ...guideLong2MoreEn }, hi: { ...guideMoreHi, ...guideLongMoreHi, ...guideLong2MoreHi } };
// Extra heading and paragraphs for a guide, or undefined when it has none.
export const guideMoreFor = (lang, slug) => (guideMores[lang] ?? guideMoreEn)[slug];
