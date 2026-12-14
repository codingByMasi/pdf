// Deeper sections for the shorter guides (English): worked examples, common mistakes and limits. Loaded only on guide pages. Each guide: a list of { h, p: [two paragraphs] }.
import { guideDeepAEn } from './guideDeepAEn.js';
import { guideDeepBEn } from './guideDeepBEn.js';
import { guideDeepCEn } from './guideDeepCEn.js';
import { guideDeepDEn } from './guideDeepDEn.js';

export const guideDeep = { ...guideDeepAEn, ...guideDeepBEn, ...guideDeepCEn, ...guideDeepDEn };
