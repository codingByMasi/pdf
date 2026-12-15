// Gives the guide words for a language, and the guide for a tool in that language.
import { guideTextEn } from './guideTextEn.js';
import { guideTextHi } from './guideTextHi.js';
import { guideMoreEn } from './guideMoreEn.js';
import { guideMoreHi } from './guideMoreHi.js';
import { guideLongTextEn, guideLongMoreEn } from './guideLongEn.js';
import { guideLongTextHi, guideLongMoreHi } from './guideLongHi.js';
import { guideLong2TextEn, guideLong2MoreEn } from './guideLong2En.js';
import { guideLong2TextHi, guideLong2MoreHi } from './guideLong2Hi.js';
import { guideFormsTextEn, guideFormsMoreEn } from './guideFormsEn.js';
import { guideFormsTextHi, guideFormsMoreHi } from './guideFormsHi.js';
import { guidePortalTextEn, guidePortalMoreEn } from './guidePortalEn.js';
import { guidePortalTextHi, guidePortalMoreHi } from './guidePortalHi.js';

export const guideTexts = { en: { ...guideTextEn, ...guideLongTextEn, ...guideLong2TextEn, ...guideFormsTextEn, ...guidePortalTextEn }, hi: { ...guideTextHi, ...guideLongTextHi, ...guideLong2TextHi, ...guideFormsTextHi, ...guidePortalTextHi } };
export const guideTextFor = (lang, slug) => (guideTexts[lang] ?? guideTextEn)[slug];

export const guideMores = { en: { ...guideMoreEn, ...guideLongMoreEn, ...guideLong2MoreEn, ...guideFormsMoreEn, ...guidePortalMoreEn }, hi: { ...guideMoreHi, ...guideLongMoreHi, ...guideLong2MoreHi, ...guideFormsMoreHi, ...guidePortalMoreHi } };
// Extra heading and paragraphs for a guide, or undefined when it has none.
export const guideMoreFor = (lang, slug) => (guideMores[lang] ?? guideMoreEn)[slug];
