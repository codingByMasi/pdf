// The upload size guides for named Indian portals: slug, tool and related guides. Words are in guidePortalEn.js and guidePortalHi.js.
// Every limit in these guides comes from the portal's own site or an Indian embassy's site. All pages below were read on 2026-12-15.
// upsc: https://upsconline.nic.in/caf/assets/PDF/Instructions%20for%20uploading%20documents-new-2.pdf
// nsp: https://scholarships.gov.in/public/schemeGuidelines/DEPDFAQ.pdf and https://scholarships.gov.in/public/FAQ/FAQ_MOMA.pdf
// aadhaar: https://uidai.gov.in/images/doc_update/en/Commonly_Asked_Questions.pdf and https://uidai.gov.in/te/updating-data-on-aadhaar
// income tax: https://www.incometax.gov.in/iec/foportal/help/respond-to-e-proceedings-faq and https://www.incometax.gov.in/iec/foportal/help/respond-to-e-proceedings
// passport abroad: https://www.indembassybern.gov.in/docs/1764255613SOP%20for%20Applicant%20Portal%20GPSP2.0.pdf, https://www.eoiprague.gov.in/content/SOP_applicant_portal.docx.pdf
//   and https://www.eoibogota.gov.in/content/Guidelines-for-uploading-of-ICAO-photograph-signature-and-Documents-which-are-mandatory-at-applicants-level_1.pdf
// Not written: DigiLocker, EPFO and Passport Seva inside India, because we found no upload limits on their own pages.
const CHECKED = '2026-12-15';
const GOV = 'upload-documents-to-government-portal';

export const portalGuides = [
  { slug: 'upsc-online-application-file-sizes', tool: 'examPhoto', related: ['upsc-photo-signature-size', GOV, 'compress-pdf-to-300kb'] },
  { slug: 'nsp-scholarship-documents-under-200kb', tool: 'compressTarget', related: [GOV, 'compress-image-to-200kb'] },
  { slug: 'myaadhaar-document-upload-under-2mb', tool: 'imageTarget', related: [GOV, 'convert-photos-to-pdf-on-phone'] },
  { slug: 'income-tax-e-proceedings-attachments-under-5mb', tool: 'compressTarget', related: [GOV, 'split-pdf-into-pages'] },
  { slug: 'passport-seva-abroad-documents-under-1mb', tool: 'compressTarget', related: [GOV, 'combine-documents-for-visa-or-loan'] },
].map((g) => ({ ...g, portal: true, updated: CHECKED }));
