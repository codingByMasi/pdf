// Site-wide settings: the site name, file limits, and the ads on/off switch.
export const config = {
  siteName: 'PDF Shortener',
  // CHANGE THESE two when you have your real web address and email.
  siteUrl: 'https://pdfshortener.com',
  contactEmail: 'pdfshortener@gmail.com',
  defaultLang: 'en',
  // Keep enabled false until Google approves the site. Then set publisherId (ca-pub-...) and the slot ids, and see docs/12-adsense.md.
  ads: { enabled: false, publisherId: 'ca-pub-6973524994504204', slots: { footer: '' } },
  // Google Analytics 4 visit counter. Empty id means no counter. Never receives file contents. See docs/11-seo-growth.md.
  analytics: { measurementId: 'G-7K1TK7NL4M' },
  // Paste the code each search engine gives you (just the code, not the whole tag) to prove you own the site. Empty means no tag.
  seo: { googleVerification: '', bingVerification: '' },
  // IndexNow key (public on purpose; public/<key>.txt holds the same text). Bing, Yandex and others use it to hear about new pages after each live deploy. Empty turns it off.
  indexNowKey: '69467b1b5abb068e43c54b4570dc2487',
  limits: {
    maxFileMB: 100,
    maxFiles: 50,
    maxThumbPages: 150,
    maxImagePages: 100,
    maxOcrPages: 30,
  },
};
