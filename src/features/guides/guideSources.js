// Official pages each form and portal guide is based on, shown as "Official sources" so readers can check the rules themselves.
// Each page below was opened on 2026-12-15. Add a source only after reading the page on the official site.
export const guideSources = {
  'us-passport-photo-size': [{ name: 'U.S. Department of State: Passport Photos', url: 'https://travel.state.gov/en/passports/apply/help/photos.html' }],
  'bank-exam-photo-signature-size': [{ name: 'IBPS (Institute of Banking Personnel Selection)', url: 'https://www.ibps.in/' }],
  'neet-photo-signature-size': [{ name: 'National Testing Agency: NEET (UG)', url: 'https://nta.gov.in/exams/neet' }],
  'jee-main-photo-signature-size': [{ name: 'National Testing Agency: JEE (Main)', url: 'https://nta.gov.in/exams/jee' }],
  'ssc-photo-signature-size': [{ name: 'Staff Selection Commission', url: 'https://ssc.gov.in/' }],
  'upsc-photo-signature-size': [{ name: 'Union Public Service Commission', url: 'https://upsc.gov.in/' }],
  'upsc-online-application-file-sizes': [
    { name: 'UPSC: instructions for uploading documents (PDF)', url: 'https://upsconline.nic.in/caf/assets/PDF/Instructions%20for%20uploading%20documents-new-2.pdf' },
    { name: 'Union Public Service Commission', url: 'https://upsc.gov.in/' },
  ],
  'nsp-scholarship-documents-under-200kb': [{ name: 'National Scholarship Portal: FAQ (PDF)', url: 'https://scholarships.gov.in/public/FAQ/FAQ_MOMA.pdf' }],
  'myaadhaar-document-upload-under-2mb': [{ name: 'UIDAI: commonly asked questions (PDF)', url: 'https://uidai.gov.in/images/doc_update/en/Commonly_Asked_Questions.pdf' }],
  'income-tax-e-proceedings-attachments-under-5mb': [{ name: 'Income Tax Department: e-Proceedings FAQ', url: 'https://www.incometax.gov.in/iec/foportal/help/respond-to-e-proceedings-faq' }],
  'passport-seva-abroad-documents-under-1mb': [{ name: 'Embassy of India, Bern: applicant portal guide (PDF)', url: 'https://www.indembassybern.gov.in/docs/1764255613SOP%20for%20Applicant%20Portal%20GPSP2.0.pdf' }],
};

export const sourcesFor = (slug) => guideSources[slug] ?? [];
