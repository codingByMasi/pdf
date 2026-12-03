// English text for the OCR tools (Image to Text and Scanned PDF to Text) and the shared OCR labels.
const make = (rows) => Object.fromEntries(Object.entries(rows).flatMap(([id, r]) => Object.entries(r).map(([k, v]) => [`tool.${id}.${k}`, v])));
const privacy = ['Is my file uploaded?', 'No. The reading is done inside your browser by a program that comes with this site. Your file never leaves your device.'];

export const ocrTextEn = {
  'run.ocr': 'Get text',
  'ocr.langLabel': 'Language of the words',
  'ocr.langEn': 'English',
  'ocr.langHi': 'Hindi',
  'ocr.langBoth': 'English and Hindi',
  'ocr.honest': 'The first time takes longer, because the reading program has to load. Clear, straight, printed pages work best. Handwriting and blurry photos are read badly.',
  'ocr.resultLabel': 'The words found',
  'ocr.copy': 'Copy the text',
  'ocr.copied': 'Copied',
  'ocr.noneFound': 'No words were found. Try a sharper, straighter picture, or choose the other language.',
  'ocr.cutNote': 'Only the first {max} pages were read, because reading is slow. Split the PDF to read the rest.',
  ...make({
    imageToText: {
      seoTitle: 'Image to Text – Free OCR Online (English & Hindi)', seoDesc: 'Get the text out of a photo or screenshot in English or Hindi. Free OCR, no login, and your pictures never leave your device.',
      name: 'Image to Text (OCR)', desc: 'Read the words in a photo or screenshot and get them as text you can copy.',
      step1: 'Add your photo or screenshot.', step2: 'Choose the language of the words.', step3: 'Press the button, then copy the text or download it.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Why are some words wrong?', faq2a: 'The program guesses letters from the picture. Blurry, slanted, dark or handwritten pictures give more mistakes, so always read the result once before you use it.',
      about1h: 'What Image to Text does', about1p: 'Image to Text, also called OCR, looks at a picture of words and types them out for you. Use it on a photo of a page, a screenshot, a notice board or a printed form, then copy the text into a message or a document instead of typing it again.',
      about2h: 'English and Hindi', about2p: 'You can read English, Hindi or both together. Choose both for pages that mix the two, such as many forms and notices. Hindi reading is weaker than English, and small or joined letters may be wrong, so check the result with care.',
      about3h: 'Private, and honest about limits', about3p: 'The reading program runs on your device, so a photo of an ID, a bill or a letter is never uploaded. It is free software and it is not as accurate as the paid cloud services. Good light, a straight photo and clear print give the best result.',
    },
    ocrPdf: {
      seoTitle: 'Scanned PDF to Text – Free OCR (English & Hindi)', seoDesc: 'Get the text out of a scanned PDF in English or Hindi. Free OCR in your browser, no login, and your file never leaves your device.',
      name: 'Scanned PDF to Text (OCR)', desc: 'Read the words in a scanned PDF and get them as a text file.',
      step1: 'Add your scanned PDF.', step2: 'Choose the language of the words.', step3: 'Press the button, then copy the text or download it.',
      faq1q: privacy[0], faq1a: privacy[1], faq2q: 'How many pages can it read?', faq2a: 'The first 30 pages are read in one go, because reading pictures of pages is slow. For a longer PDF, use Split PDF and read it in parts.',
      about1h: 'When you need this', about1p: 'A scanned PDF only holds pictures of pages, so you cannot select or search the words. PDF to Text finds nothing in it. This tool reads the pictures and gives you the words as text, which you can copy, search or edit.',
      about2h: 'How it works and how long it takes', about2p: 'Each page is drawn as a picture, then read one by one. A page takes a few seconds on a phone or computer, so a long file can take minutes. The first run also loads the reading program, which is a few megabytes. Keep the page open until it finishes.',
      about3h: 'What to expect', about3p: 'The result is plain text, not a Word file, and tables and columns may come out in a different order. It does not make the PDF searchable. English is read better than Hindi, so read the result before you rely on it.',
    },
  }),
};
