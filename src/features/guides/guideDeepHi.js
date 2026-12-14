// Deeper sections for the shorter guides (Hindi): worked examples, common mistakes and limits. Loaded only on guide pages. Each guide: a list of { h, p: [two paragraphs] }.
import { guideDeepAHi } from './guideDeepAHi.js';
import { guideDeepBHi } from './guideDeepBHi.js';
import { guideDeepCHi } from './guideDeepCHi.js';
import { guideDeepDHi } from './guideDeepDHi.js';

export const guideDeep = { ...guideDeepAHi, ...guideDeepBHi, ...guideDeepCHi, ...guideDeepDHi };
