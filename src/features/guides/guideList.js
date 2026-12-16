// The how-to guides: address and which tool each one is about. The words are in guideTextEn.js and guideTextHi.js.
import { sizeGuides } from './guideSizeList.js';
import { formGuides } from './guideFormsList.js';
import { portalGuides } from './guidePortalList.js';
// Guides that got deeper sections (guideDeepEn.js / guideDeepHi.js), and the day their words changed.
const DEEPENED_DATE = '2026-12-15';
// Guides changed again after that, with their own newer date.
const UPDATED = { 'compress-pdf-to-200kb': '2026-12-16' };
const DEEPENED = new Set(['compress-pdf-to-200kb', 'compress-pdf-to-100kb', 'compress-pdf-to-500kb', 'reduce-pdf-size-for-email', 'compress-image-to-50kb', 'compress-image-to-100kb', 'compress-image-to-200kb', 'resize-photo-for-online-forms', 'passport-photo-sheet-at-home', 'remove-location-from-photos', 'pdf-to-jpg-high-quality', 'convert-photos-to-pdf-on-phone', 'split-pdf-into-pages', 'extract-pages-from-pdf', 'delete-pages-from-pdf', 'rotate-pdf-pages', 'add-page-numbers-to-pdf', 'add-watermark-to-pdf', 'sign-pdf-without-printing', 'fill-pdf-form-online', 'scan-documents-to-pdf-with-phone', 'make-an-invoice-pdf-free', 'type-hindi-with-english-letters', 'calculate-loan-emi']);
export const guides = [
  { slug: 'merge-pdf-on-iphone', tool: 'merge' },
  { slug: 'compress-pdf-to-200kb', tool: 'compressTarget' },
  { slug: 'split-pdf-into-pages', tool: 'split' },
  { slug: 'convert-photos-to-pdf-on-phone', tool: 'jpgToPdf' },
  { slug: 'rotate-pdf-pages', tool: 'rotate' },
  { slug: 'delete-pages-from-pdf', tool: 'delete' },
  { slug: 'sign-pdf-without-printing', tool: 'sign' },
  { slug: 'fill-pdf-form-online', tool: 'formFill' },
  { slug: 'passport-photo-sheet-at-home', tool: 'photoSheet' },
  { slug: 'compress-image-to-50kb', tool: 'imageTarget' },
  { slug: 'remove-location-from-photos', tool: 'imageExif' },
  { slug: 'pdf-to-jpg-high-quality', tool: 'pdfToJpg' },
  { slug: 'add-page-numbers-to-pdf', tool: 'numberPages' },
  { slug: 'add-watermark-to-pdf', tool: 'watermark' },
  { slug: 'make-an-invoice-pdf-free', tool: 'invoiceMaker' },
  { slug: 'type-hindi-with-english-letters', tool: 'hindiTyping' },
  { slug: 'redact-private-information-in-pdf', tool: 'redact' },
  { slug: 'scan-documents-to-pdf-with-phone', tool: 'scanner' },
  { slug: 'reduce-pdf-size-for-email', tool: 'compress' },
  { slug: 'resize-photo-for-online-forms', tool: 'imageResize' },
  { slug: 'calculate-loan-emi', tool: 'emiCalc' },
  { slug: 'extract-pages-from-pdf', tool: 'extract' },
  { slug: 'upload-documents-to-government-portal', tool: 'compressTarget' },
  { slug: 'protect-privacy-before-sharing-pdf', tool: 'redact' },
  { slug: 'how-pdf-compression-works', tool: 'compress' },
  { slug: 'combine-documents-for-visa-or-loan', tool: 'merge' },
  { slug: 'are-online-pdf-tools-safe', tool: 'merge' },
  { slug: 'fix-blurry-scanned-documents', tool: 'scanner' },
  { slug: 'pdf-or-jpg-which-format-to-send', tool: 'jpgToPdf' },
  { slug: 'make-a-resume-pdf-that-gets-read', tool: 'resumeMaker' },
  { slug: 'send-large-pdf-on-whatsapp-or-email', tool: 'compress' },
  { slug: 'how-loan-emi-is-calculated', tool: 'emiCalc' },
  ...sizeGuides,
  ...formGuides,
  ...portalGuides,
].map((g) => ({ ...g, ...(DEEPENED.has(g.slug) ? { updated: DEEPENED_DATE } : {}), ...(UPDATED[g.slug] ? { updated: UPDATED[g.slug] } : {}), path: `/guides/${g.slug}` }));

export const guidesPath = '/guides';
export const findGuideByPath = (path) => guides.find((g) => g.path === path);
export const guidesForTool = (toolId) => guides.filter((g) => g.tool === toolId);
// The guides a guide points to as further reading (its own related list), skipping any slug that does not exist.
export const relatedGuides = (guide) => (guide?.related ?? []).map((slug) => guides.find((g) => g.slug === slug)).filter(Boolean);
export const GUIDE_DATE = '2026-12-03';
// The date a guide was last written or checked: its own date when it has one, otherwise the shared date.
export const guideDate = (guide) => guide?.updated ?? GUIDE_DATE;
