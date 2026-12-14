// English text of the exact-size guides. Each has title, desc, intro, steps, tips, and a heading with two paragraphs.
const pdfSteps = (size, typed) => ['Open the Compress PDF to Size tool.', 'Add your PDF.', `Type ${typed} in the size box. The box counts in KB.`, 'Press the button. The tool tries a light setting first and goes stronger only when it must.', `Download the file and check that its size is under ${size}. Open it once to see that the text is still easy to read.`];
const imgSteps = (size) => ['Open the Image to Exact Size tool.', 'Add your photo, signature or scan.', `Type ${size.replace(' KB', '')} in the size box. The box counts in KB.`, 'Press the button and wait a moment.', `Download the picture and check that it is under ${size}. Look at it once before you upload it.`];

export const guideSizeEn = {
  'compress-pdf-to-50kb': {
    title: 'How to compress a PDF to 50 KB',
    desc: 'Make a PDF smaller than 50 KB for strict upload limits. Free, in your browser, and your file is never uploaded.',
    intro: '50 KB is a very small limit, about the size of a short text file. It is possible for one or two simple pages, but a scan of a full colour page is usually much bigger. This guide shows how to try, and what to do if the file will not fit.',
    steps: pdfSteps('50 KB', '50'),
    tips: ['Send only the pages that are asked for. Use Extract PDF Pages first; fewer pages is the biggest help.', 'A page that is a photo will need the strongest setting, which turns it into a picture. The text can then no longer be selected.', 'If 50 KB cannot be reached, the tool shows the smallest size it managed. Then try a scan in black and white, or ask the office if 100 KB is accepted.'],
    h: 'What to do when 50 KB is too small',
    p: ['A PDF of a scanned page has a picture inside, and pictures take most of the space. For a limit as small as 50 KB, the best fix is at the start: scan at a lower quality, scan in black and white if colour is not needed, and keep to one page. A page of plain text made on a computer is already tiny and may fit with no change at all.', 'If the tool cannot get under 50 KB, do not keep pressing the button. Split the document into two files, or turn each page into a photo and shrink that with the Image to Exact Size tool. Always read the result before you upload it, because very small files lose sharpness. Your file stays in your browser and is not uploaded.'],
  },
  'compress-pdf-to-100kb': {
    title: 'How to compress a PDF to 100 KB',
    desc: 'Reduce a PDF to under 100 KB for job, scholarship and form uploads. Free, private, works on your phone.',
    intro: 'Many job and scholarship portals accept a PDF only if it is under 100 KB. A normal scan is often 1 MB or more, so it has to shrink about ten times. The Compress PDF to Size tool does this by trying stronger and stronger settings.',
    steps: pdfSteps('100 KB', '100'),
    tips: ['Scanned pictures shrink the most. A PDF that is only text has little to lose.', 'If the file is many pages, extract just the pages the form needs before you compress.', 'Check the result on a phone screen too. If the text looks blurry, scan again in better light and compress that.'],
    h: 'Why 100 KB is easier from a good scan',
    p: ['The quality of the starting file matters. A crooked, dark photo of a page has noise in it, and noise cannot be squeezed well. A flat, bright, straight scan gives a much smaller file at the same readability. If you can, use the PDF Scanner tool to crop and straighten each page first, then compress the result.', 'Colour is expensive. If the paper is black text on white, a black and white scan can be a third of the size. After compressing, open the file and zoom in on a signature, stamp or small number, because these are the first things to blur. Nothing you add here is sent to any server.'],
  },
  'compress-pdf-to-500kb': {
    title: 'How to compress a PDF to 500 KB',
    desc: 'Get a PDF under 500 KB for bank, KYC and application portals. Free and private, no upload.',
    intro: 'A limit of 500 KB is common for bank forms, KYC papers and online applications. A few pages of scans usually fit once they are compressed. The tool tries gentle settings first, so the text stays as sharp as possible.',
    steps: pdfSteps('500 KB', '500'),
    tips: ['Most files reach 500 KB with the lightest settings, so the pages stay readable.', 'If you have several documents, check the limit: some portals count each file, some count the total.', 'Keep the original. The compressed copy has softer pictures and is only for uploading.'],
    h: 'Staying readable at 500 KB',
    p: ['At 500 KB you have room for a few pages, so you do not need the harshest setting. The tool stops at the lightest setting that works, which keeps text sharp and photos clear. If your result is much smaller than 500 KB, that is fine; there is no need to make it exactly that size.', 'Before you upload, check page count and orientation, since a sideways page is a common reason a portal rejects a file. Use Rotate PDF if needed. If a portal says the file is still too big even though your tool says it is below 500 KB, remember that 1 MB is 1024 KB, and some portals use 1000 KB. Aim a little lower to be safe.'],
  },
  'compress-pdf-to-1mb': {
    title: 'How to compress a PDF to 1 MB',
    desc: 'Make a PDF smaller than 1 MB for email, visa and online forms. Type 1024 in KB. Free, private.',
    intro: 'A 1 MB limit is common for email forms, visa applications and online submissions. 1 MB is 1024 KB, so you type 1024 in the size box. Most scanned files of a few pages can reach this with light compression.',
    steps: pdfSteps('1 MB', '1024 (that is 1 MB)'),
    tips: ['For a safe margin, type 950 instead of 1024. Some websites count 1 MB as 1000 KB.', 'Text-only PDFs are already small. If yours is much bigger than 1 MB, it probably has large pictures inside.', 'If one file is still too big, split it into two parts and upload them separately where the form allows.'],
    h: 'Checking the size the way the website does',
    p: ['Your phone or computer may show the size as 1.0 MB while the website counts it as 1,048,576 bytes or as 1,000,000 bytes. When a file sits right at the limit, it can pass on one website and fail on another. A small margin avoids the problem. A result of 900 KB to 950 KB is a safe choice for a 1 MB limit.', 'If you need to send the file by email, also think about the other person. Several files of 1 MB can quickly fill a mailbox. The Merge PDF tool joins files into one, and Extract PDF Pages lets you remove pages nobody needs. Your files stay on your device while you do all this.'],
  },
  'compress-pdf-to-300kb': {
    title: 'How to compress a PDF to 300 KB',
    desc: 'Make a PDF smaller than 300 KB for exam, college and job portals. Free, works on a phone, and your file is never uploaded.',
    intro: 'A 300 KB limit is common for certificates, mark sheets, caste and income certificates, and other documents on exam and college portals. One or two scanned pages usually fit with light compression, so the text can stay sharp. The tool tries the gentlest setting that reaches your target.',
    steps: pdfSteps('300 KB', '300'),
    tips: ['Type 290 rather than 300 for a small safety margin, because some portals count sizes a little differently.', 'If the portal wants one file per document, compress each one separately instead of merging them first.', 'A colour scan of a certificate with a photo or stamp is often the largest page. Check that the stamp is still readable after compressing.'],
    h: 'Making certificates fit without losing the details',
    p: ['Certificates are full of small details that matter to the person checking them: a seal, a signature, a registration number in small print. These are the first things to blur when a file is squeezed too hard. Start from a flat, bright scan, crop away the table around the paper, and compress once to 290 KB. Then zoom in on the smallest number and check it is clear.', 'If a two page document will not fit, look at whether both pages are needed. Many portals only want the front of a mark sheet or the page with your name. Extract PDF Pages can keep just that page, which halves the size at once. Everything happens in your browser, so your certificates are not sent to any server.'],
  },
  'compress-pdf-to-2mb': {
    title: 'How to compress a PDF to 2 MB',
    desc: 'Get a PDF under 2 MB for visa, loan and university uploads. Type 2048 in KB. Free, private, and no sign up.',
    intro: 'A 2 MB limit is common for visa forms, loan applications and university portals, where you send a full set of papers in one file. 2 MB is 2048 KB. A document of ten or more scanned pages often starts at 10 MB or more, so it needs to shrink about five times, which the tool can usually do while keeping text readable.',
    steps: pdfSteps('2 MB', '2048 (that is 2 MB)'),
    tips: ['For a safe margin, type 1900 instead of 2048. Some websites count 2 MB as 2000 KB.', 'Merge all papers into one file first if the portal wants a single PDF, then compress the merged file once.', 'Rotate sideways pages and remove blank pages before compressing. It makes the file smaller and easier to read.'],
    h: 'Large document sets: order first, size last',
    p: ['When a portal asks for one PDF with many documents, the order and the look of the file matter as much as its size. Put the papers in the order the office lists them, turn every page the right way up, and remove empty backs of pages. Do the compression as the very last step, so you only squeeze the file once and the quality stays as high as possible.', 'If the merged file is still over 2 MB at a readable quality, check which pages are heavy. A single colour photo of a page can be bigger than ten pages of text. Scan that page again in black and white, or ask whether the office accepts two files. Your documents stay on your device the whole time.'],
  },
  'compress-image-to-20kb': {
    title: 'How to compress an image to 20 KB',
    desc: 'Make a signature or photo smaller than 20 KB for exam and application forms. Free, private, no upload.',
    intro: 'Signature boxes on many forms ask for a picture under 20 KB. That is very small, but a signature on white paper is simple and shrinks well. The Image to Exact Size tool lowers quality and, if needed, the pixel size until the file fits.',
    steps: imgSteps('20 KB'),
    tips: ['Sign with a black or dark blue pen on plain white paper, and take the photo in daylight. A clean picture compresses much better.', 'Crop away the empty paper around the signature first. Fewer pixels means a smaller file.', 'If the tool cannot reach 20 KB, use Resize Image to make it about 300 pixels wide, then try again.'],
    h: 'A signature that stays clear at 20 KB',
    p: ['A signature is mostly white with a few thin dark lines, so it compresses well, but a shadow or a grey background spoils this. Photograph the paper straight from above, keep the light even, and crop tight. If the form asks for a certain width and height, set the size with the Resize Image tool first, and then use this tool to get under the KB limit.', 'Look at the saved picture at full size. At 20 KB the lines may look a little rough, which is normal, but they should still be clearly readable. The result is a JPG. Keep your original photo in case the form asks for a different size later. Your picture is changed in your browser and is not sent to this site.'],
  },
  'compress-image-to-100kb': {
    title: 'How to compress an image or photo to 100 KB',
    desc: 'Make a photo smaller than 100 KB for forms, ID uploads and profiles. Free, in your browser, no upload.',
    intro: 'Many forms and ID upload pages accept a photo only under 100 KB. Photos from a modern phone are 2 to 5 MB, so they must shrink a lot. The Image to Exact Size tool does this and keeps the picture as clear as the limit allows.',
    steps: imgSteps('100 KB'),
    tips: ['Crop the photo to the face or the document first. A tighter picture gives a clearer result at the same size.', 'If the form asks for a certain size in pixels as well, set that with Resize Image before you compress.', 'JPG is the best choice for photos of people. PNG files are much bigger for the same picture.'],
    h: 'Getting the best picture from 100 KB',
    p: ['A 100 KB budget is enough for a clear passport-style photo if you start well. Use even light, a plain background and a straight view of the face. Busy backgrounds and shadows use up bytes without helping. Crop first, then resize to the pixel size the form wants, and only then reduce the KB size.', 'Follow that order every time. If you compress first and resize after, the picture can end up soft. After saving, zoom in to the eyes and edges of the face, because these show blur first. Keep your original photo safe, and do not upload the compressed copy anywhere it is not needed. Nothing is uploaded to this site.'],
  },
  'compress-image-to-200kb': {
    title: 'How to compress an image to 200 KB',
    desc: 'Reduce a photo or scan to under 200 KB for application and profile uploads. Free, private, no upload.',
    intro: 'A 200 KB limit is common for profile pictures, ID copies and document photos on application sites. This is easy to reach for most phone photos, and the picture can stay quite sharp. The tool picks the highest quality that still fits your number.',
    steps: imgSteps('200 KB'),
    tips: ['Most photos reach 200 KB with only a small loss in quality, so you rarely need to shrink the pixels.', 'Scans of documents with small print are harder. Check the text after saving.', 'Save as JPG. If the website asks for PNG, convert with the Convert Image tool after you shrink the size.'],
    h: 'Keeping text and faces sharp',
    p: ['For a face, 200 KB is generous. For a scan of a document with small letters, it may blur the print. After saving, zoom in to the smallest text on the page. If it is hard to read, make the picture smaller in pixels with Resize Image and compress again, or scan the page closer so the text is larger in the frame.', 'Check the exact rules of the website before you upload: file type, width and height, and the KB limit. Some sites reject a file that is far below the limit, so a result of 150 to 200 KB is a good aim. Your original stays on your device, and nothing is sent to this site at any step.'],
  },
};

const split = (key) => Object.fromEntries(Object.entries(guideSizeEn).map(([slug, { h, p, ...rest }]) => [slug, key === 'text' ? rest : { h, p }]));
export const guideSizeTextEn = split('text');
export const guideSizeMoreEn = split('more');
