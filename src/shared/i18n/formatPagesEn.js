// English text for the format pages (PNG, JPEG, WebP, HEIC to PDF). They share the JPG to PDF screen but have their own words.
const make = (rows) => Object.fromEntries(Object.entries(rows).flatMap(([id, r]) => Object.entries(r).map(([k, v]) => [`tool.${id}.${k}`, v])));
const privacy = ['Is my file uploaded?', 'No. Everything happens inside your browser. Your file never leaves your device.'];

export const formatPagesEn = make({
  pngToPdf: {
    seoTitle: 'PNG to PDF – Convert PNG Images Free', seoDesc: 'Turn PNG pictures and screenshots into one PDF in your browser. Free, no login, no watermark, and your files never leave your device.',
    name: 'PNG to PDF', desc: 'Turn PNG pictures and screenshots into a PDF. Several files become one document.',
    step1: 'Add your PNG files.', step2: 'Put them in the order you want.', step3: 'Press the button and download the PDF.',
    faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Does the PDF keep transparent areas?', faq2a: 'Yes. A PNG with a see-through background keeps it inside the PDF, and the page shows white behind it in most viewers.',
    about1h: 'When PNG to PDF is useful', about1p: 'PNG is the usual format for screenshots, logos, charts and scanned forms saved from an app. Sending ten loose PNG files is awkward, and many offices and portals only accept a PDF. This tool puts each PNG on its own page, in the order you choose, so you send one tidy file.',
    about2h: 'Quality and file size', about2p: 'A PNG is stored without losing detail, so text and thin lines stay sharp in the PDF. The price is size: a full-screen PNG can be several megabytes. If the PDF is too big for an email or a form, run it through Compress PDF or Compress PDF to Size afterwards.',
    about3h: 'Page size and privacy', about3p: 'You can let each page match its picture, or place every picture on an A4 page with a margin. The files are read and joined inside your browser, so screenshots with private details are never uploaded to this site. Very large images may be slow on an old phone.',
  },
  jpegToPdf: {
    seoTitle: 'JPEG to PDF – Convert JPEG Photos Free', seoDesc: 'Turn JPEG photos into one PDF on your phone or computer. Free, no login, no watermark, and your files never leave your device.',
    name: 'JPEG to PDF', desc: 'Turn JPEG photos into a PDF. Choose the order and the page size.',
    step1: 'Add your JPEG photos.', step2: 'Put them in the order you want.', step3: 'Press the button and download the PDF.',
    faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Is JPEG the same as JPG?', faq2a: 'Yes. JPEG and JPG are the same picture format. Only the file ending is different, and this tool accepts both.',
    about1h: 'Photos in, one PDF out', about1p: 'Phone cameras save photos as JPEG, and forms, banks and job sites often ask for a single PDF instead of several photos. Add your photos, put them in order, and each one becomes a page. It works the same on iPhone, Android and computers, with no app to install.',
    about2h: 'Sideways photos are fixed', about2p: 'Phones often store a photo sideways and add a small note saying how to turn it. Some programs ignore that note, so the page comes out turned. This tool reads the note and puts the photo the right way up before it makes the PDF, so you do not have to rotate pages afterwards.',
    about3h: 'Getting a smaller file', about3p: 'Photos from a new phone are large, so a PDF of ten photos can be tens of megabytes. If a portal rejects the file, compress the PDF afterwards, or use Compress PDF to Size and type the limit, such as 200 KB. Your photos stay on your device the whole time.',
  },
  webpToPdf: {
    seoTitle: 'WebP to PDF – Convert WebP Images Free', seoDesc: 'Turn WebP pictures from websites into a PDF in your browser. Free, no login, and your files never leave your device.',
    name: 'WebP to PDF', desc: 'Turn WebP pictures saved from websites into a PDF.',
    step1: 'Add your WebP files.', step2: 'Put them in the order you want.', step3: 'Press the button and download the PDF.',
    faq1q: privacy[0], faq1a: privacy[1], faq2q: 'My browser cannot open the WebP. What now?', faq2a: 'Very old browsers cannot read WebP. Open this page in a recent Chrome, Edge, Firefox or Safari, or save the picture as JPG or PNG first.',
    about1h: 'What is a WebP file?', about1p: 'WebP is a picture format made by Google that websites use because it makes small files. When you save a picture from a website, you often get a .webp file that many forms and offices do not accept. Converting it to PDF gives you a file that opens everywhere.',
    about2h: 'How the conversion works', about2p: 'Your browser opens the WebP and the tool saves it into the PDF as a high-quality JPG on a white background. Any see-through parts become white. Because the browser does the decoding, a recent browser is needed, and nothing is sent to a server.',
    about3h: 'Tips', about3p: 'If you saved many pictures from one web page, add them all at once and arrange the order. For a document-sized result, choose the A4 page option. If you need to keep the pictures as editable images instead, use the Convert Image tool to turn WebP into PNG or JPG.',
  },
  heicToPdf: {
    seoTitle: 'HEIC to PDF – Convert iPhone Photos Free', seoDesc: 'Turn iPhone HEIC photos into a PDF in Safari, right in your browser. Free, no login, and your files never leave your device.',
    name: 'HEIC to PDF', desc: 'Turn iPhone HEIC photos into a PDF. Works in browsers that can open HEIC, such as Safari.',
    step1: 'Add your HEIC photos.', step2: 'Put them in the order you want.', step3: 'Press the button and download the PDF.',
    faq1q: privacy[0], faq1a: privacy[1], faq2q: 'Why does it say my browser cannot open HEIC?', faq2a: 'Only some browsers can open HEIC pictures, mainly Safari on iPhone, iPad and Mac. In other browsers, open the page in Safari or change the photo to JPG first.',
    about1h: 'Why iPhone photos are HEIC', about1p: 'Newer iPhones save photos as HEIC to keep files small. Many websites, forms and Windows or Android programs cannot read HEIC, which is why uploads fail. Putting the photo into a PDF gives you a file that opens on every device.',
    about2h: 'An honest limit', about2p: 'This tool uses the HEIC decoder that is built into your browser, because the free decoders that run on any browser have licence terms that this site cannot use. That means it works in Safari, and often not in Chrome or Firefox on Windows. If it does not open your photo, you will see a clear message.',
    about3h: 'A simple way around it', about3p: 'On an iPhone you can also change the setting under Settings, then Camera, then Formats, to Most Compatible, which saves new photos as JPG. For photos you already have, open this page in Safari. Your pictures are converted on your device and never uploaded.',
  },
});
