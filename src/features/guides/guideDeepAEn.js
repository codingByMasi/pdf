// Deeper English sections for some guides (worked examples, mistakes, limits).
export const guideDeepAEn = {
  'compress-pdf-to-200kb': [
    { h: 'Photos to a PDF under 50 or 100 KB', links: ['jpgToPdf', 'compressTarget'], p: [
      'Many forms want a certificate, an ID card or a mark sheet as a PDF under 50 or 100 KB, and often all you have is a photo of it on your phone. Do it in two steps. First open JPG to PDF, add the photo (or two photos, for the front and back of a card), choose A4 and make the PDF. A phone photo keeps far more detail than a form needs, so this first PDF is often well over the limit. That is fine; the next step fixes it.',
      'Then open Compress PDF to Size, add the new PDF, keep the unit on KB and type 100, or 50 if the form is strict. One clear page usually gets there while staying easy to read. At 50 KB small print can turn soft, so zoom in on the result before you upload it. If the photo shows a lot of table or floor around the paper, crop it with the PDF Scanner first, because less picture means a smaller file. Both tools run in your browser, so the photo is never uploaded.',
    ] },
    { h: 'A worked example: a 3-page scan to 200 KB', p: [
      'Say you have a 3-page scan of about 2.4 MB and a form that wants 200 KB. You add the file, leave the unit on KB and type 200. The tool first shrinks only the photos inside the PDF, so the longest side of each one is at most 2000 pixels, and checks the size. If that is not enough, it tries again at 1400 pixels and a lower quality. In this made-up case, the second try might land near 400 KB, which is still too big.',
      'So the tool moves on to its last three steps, which redraw each whole page as a picture, each step a little less sharp than the one before. It stops at the first result under 200 KB, so you get the sharpest file that fits, not the smallest one possible. If even the last step stays above 200 KB, you still get the smallest file it made, and a message tells you its size so you know how far off you are.',
    ] },
    { h: 'How to tell which kind of result you got', p: [
      'There are two kinds of result. If the first two steps were enough, the pages are still normal PDF pages, and any text that could be selected before can still be selected. If a page-picture step was needed, every page is now a photo of itself. A quick test is to press and hold on a word in your PDF viewer. If you cannot select it, the file was turned into pictures.',
      'Picture pages are fine for most uploads, because the person at the other end only looks at them. They matter if someone needs to copy text, such as a reference number. If your PDF has form boxes that you filled in, run it through Flatten PDF first, so your answers become part of the page, and then compress. Always open the result and check that every answer and signature is still there.',
    ] },
    { h: 'Typing the number and checking the size on a phone', p: [
      'The tool counts 1 KB as 1024 bytes, and the smallest number it accepts is 10 KB. You can switch the unit to MB for bigger limits, so 1.5 with MB chosen means about 1536 KB. If the form only says 200 KB and you are not sure how it counts, type 190. It costs very little quality and leaves a margin for the different ways websites count sizes.',
      'The new file has -smaller added to its name, so it is easy to tell apart from the original. On an iPhone, Safari usually saves downloads to the Downloads folder in the Files app; press and hold the file and choose Get Info to see its size. On Android, Chrome saves to the Downloads folder, and the Files app shows the size in the file details. Upload the new copy, not the original.',
    ] },
  ],
  'compress-pdf-to-100kb': [
    { h: 'What usually fits in 100 KB', p: [
      'A 100 KB limit suits one or two pages: a single certificate, a mark sheet, an ID card copy or a short letter. Think of it as a budget per page. With one page you have the whole 100 KB, with two pages about 50 KB each, and with four pages only about 25 KB each, which is very little for a readable scan of a full page. If a form asks for several documents, check whether it wants a separate file for each one.',
      'Pages made on a computer, such as a typed letter saved as PDF, often fit with no change at all, and the tool then tells you the file is already small enough. A photo of a page taken with a phone is the hard case, because each photo can be several megabytes. A colour page with a stamp, a photo and a signature needs more of the budget than a page of plain printed text.',
    ] },
    { h: 'A worked example: one certificate from 900 KB', p: [
      'Imagine a one-page certificate, scanned to a PDF of about 900 KB. You type 100 and press the button. The two gentle steps shrink the photo inside the page, and for a single page this may be enough, so the page stays as sharp as the limit allows. If you get a result like 85 KB, you are done. There is no gain in pushing it lower, because the form only checks that the file is under the limit.',
      'Now imagine the same certificate as a two-page file, with the blank back side scanned by mistake. The tool now has to fit two pictures into the same budget and may need to turn the pages into softer pictures. Removing the blank page with Delete pages first halves the work, and the result is sharper. Look for empty pages, copies and cover sheets before you compress to a small number like 100 KB.',
    ] },
    { h: 'When 100 KB will not fit', p: [
      'If the tool says the smallest it can make is still above 100 KB, pressing the button again gives the same result, because its steps are fixed. Change the file instead. Send fewer pages, or scan the paper again with the PDF Scanner, crop close to the paper edges and choose its black and white option for printed text. Then run the new file through Compress PDF to Size again.',
      'For a single page there is one more route: save the page as a picture with PDF to JPG, shrink the picture with Image to Exact Size (KB), and turn it back into a PDF with JPG to PDF. This gives you finer control over the size of one page. Check first whether the form accepts a picture file directly, which may be simpler. Never upload a file that you have not opened and read at least once.',
    ] },
  ],
  'compress-pdf-to-500kb': [
    { h: 'Which documents fit 500 KB well', p: [
      'A 500 KB limit leaves room for a short set of pages: a few pages of a bank statement, an address proof with both sides, or a filled form with a photo page. As a rough budget, five scanned pages get about 100 KB each, which is often enough for clear printed text with the gentle steps. Ten pages get about 50 KB each, which may push the tool to the steps that turn pages into pictures.',
      'A statement downloaded from a website as a PDF is a different case. It is made of real text, so it may already be well under 500 KB, and the tool will leave it unchanged and say so. If such a file is big, it usually has a large logo or picture inside, or many pages. Compressing may help a little, but taking out the pages you do not need with Extract PDF Pages often helps more.',
    ] },
    { h: 'A worked example: six scanned pages at 3.1 MB', p: [
      'Suppose you have six phone scans joined into one PDF of about 3.1 MB. You type 500. The first step limits each photo inside to 2000 pixels on its longest side at good quality. Phone photos are often larger than that, so this step alone can save a lot. If the result is, say, 700 KB, the second step tries 1400 pixels at a lower quality, which may bring it to around 400 KB. The tool stops there.',
      'Stopping early matters. Because the file was finished in a gentle step, the pages keep everything the original had, such as text that can be selected on pages made by a computer. If you had typed 100 instead, the same file would have needed the page-picture steps and would look softer. So type the real limit, not a much smaller number to be safe. A margin of about 20 KB is plenty.',
    ] },
    { h: 'When the file is long or still too big', p: [
      'The steps that turn pages into pictures work on files of up to 100 pages. If a longer PDF needs those steps, the tool stops with a message asking you to split it first. For a big set of papers, use Split PDF to make parts that each make sense on their own, such as one file per document, and compress each part. Check whether the form allows several uploads.',
      'If the result is still above 500 KB, look at what takes the space. Colour photos, dark backgrounds and patterned paper are heavy, and so are extra pages. Open the file in Organize PDF to see all pages as small pictures at once, so you can spot copies or blank pages and remove them. Before you upload, also check that no page is sideways or missing.',
    ] },
  ],
  'reduce-pdf-size-for-email': [
    { h: 'Which of the three levels to pick', p: [
      'Compress PDF has three levels. Good picture quality shrinks the photos inside the file to at most 2000 pixels on the longest side and saves them at good quality. Smallest file goes down to 1400 pixels at a lower quality. Both keep the text as real text. Strongest turns every page into a picture, which gives the smallest file, but the text can no longer be selected or searched.',
      'For a report that someone will read on a screen, start with Good picture quality. For scans that only need to be readable, Smallest file is usually fine. Keep Strongest for when the other two are not enough. The tool remembers the level you used last on this device, so check the choice before you press the button, especially if you used Strongest for a different file before.',
    ] },
    { h: 'A worked example: a 28 MB report with photos', p: [
      'Imagine a 40-page report of about 28 MB, full of large photos, that you want to email. With Good picture quality, each photo is scaled down and saved again, and the tool then shows the old and the new size. In this made-up case the file might drop to around 8 MB, with the photos still looking fine on a screen. You can then attach it, or try Smallest file if you need it even smaller.',
      'If the same report were mostly text and drawn charts with few photos, the result could be almost the same size. That is not a fault. The first two levels only shrink photos stored as JPG inside the file, and leave text and other kinds of pictures as they are. Strongest may still help in that case. If no level makes the file smaller, the tool says so and gives you back the original.',
    ] },
    { h: 'Email limits are tighter than they look', p: [
      'When you send a mail, the attachment is usually encoded in a way that makes it about one third bigger on the way. So a file that shows as just under a limit on your phone may still be refused. Leave a clear gap: if a mail service names a limit, aim for about three quarters of it or less. When you attach several files, the limit usually counts all of them together.',
      'Compress PDF works on one file at a time. For several attachments, compress each one and add up the sizes, or join them with Merge PDF first and compress the joined file to send one tidy attachment. If you need to reach an exact number instead of just making the file smaller, use Compress PDF to Size, where you type the limit and the tool picks the setting.',
    ] },
  ],
  'compress-image-to-50kb': [
    { h: 'A worked example: a phone photo to 50 KB', p: [
      'Say your phone photo is about 3.2 MB and 4000 by 3000 pixels, and the form wants it under 50 KB. The tool first keeps all the pixels and looks for the highest JPG quality that fits, testing values from high to fairly low. A photo that large will not fit even at low quality, so the tool then makes the picture smaller step by step: 85 percent of its width, then 70, 55 and so on.',
      'At each size it tests the quality again, and it stops at the first size where the picture fits, using the highest quality that still fits. In this made-up case it might stop at about 30 percent of the width, around 1200 by 900 pixels. The smallest size it tries is one fifth of the width. If even that is too big, you get the smallest file it made and a message that it is still above your number.',
    ] },
    { h: 'Signatures and common mistakes at 50 KB', p: [
      'A signature on white paper is easier than a face photo, because most of it is plain white. Crop close around the signature with Crop Image first, so little empty paper is left, then compress. If your signature is a PNG with a see-through background, the result will have a white background, because a JPG cannot be see-through. Check that this suits the form.',
      'Do not take a screenshot of your photo to make it smaller. A screenshot adds the status bar and borders, and its size depends on your screen, not on the photo. Renaming a file from .png to .jpg does not change what is inside it either. Give the tool your original photo, because every extra round of saving loses a little detail that cannot be brought back.',
    ] },
    { h: 'Checking pixels and hidden details afterwards', p: [
      'Because the tool may make the picture smaller in pixels to reach 50 KB, the result may no longer match a form that asks for an exact pixel size. If the form gives both a pixel size and a KB limit, set the pixels first with Resize Image, then use this tool. When the photo is already small in pixels, the tool can often reach the limit by lowering quality alone, so the pixel size stays as you set it.',
      'The new file is a fresh JPG drawn by your browser, so it does not carry hidden camera details, such as the place where the photo was taken. The photo in your gallery is not changed. On an iPhone, the download usually goes to the Downloads folder in the Files app, not to Photos, so choose it from Files when the form asks for a file. On Android, look in Downloads.',
    ] },
  ],
  'compress-image-to-100kb': [
    { h: 'What kind of picture suits 100 KB', p: [
      'A 100 KB budget is roomy for a face photo but tight for a photo of a full document. A face needs smooth shapes to look right, while a document needs sharp small letters, which need many more pixels. An ID card fits well because the card is small. A full A4 page photographed for upload may lose its small print at 100 KB, so a PDF may suit that page better if the form allows one.',
      'If you must send a full page as a picture, crop away the table around the paper first, because every pixel of background costs space and adds nothing. Turn the photo upright with Rotate and Flip Image before you compress, since a sideways page is hard to read and may be refused. Then compress once, from the best copy you have, rather than many times in a row.',
    ] },
    { h: 'A worked example: the front of an ID card', p: [
      'Imagine a photo of the front of an ID card, taken on a phone, of about 2.1 MB. First crop it to the card edges with Crop Image. The card now fills the picture, and the file is already smaller. Then open Image to Exact Size (KB), type 100 and press the button. The tool keeps the full pixel size if a good quality fits, and only makes the picture smaller in pixels if it has to.',
      'Each run of the tool handles one picture, so if the form wants the front and the back, do them one after the other and check both. If the form wants both sides in one file, a simple way is to make a two-page PDF with JPG to PDF and then shrink it with Compress PDF to Size. Read what file types the form accepts before you choose a route.',
    ] },
    { h: 'How the size is counted and what to check', p: [
      'The tool counts 100 KB as 102,400 bytes. Your phone or the website may count sizes in another way, so a file that is just under 100 KB here may show as 102 KB somewhere else. If a form refuses a file that the tool says is under 100 KB, run it again with 95. The tool accepts any number from 2 KB upward, and the result is always saved as a JPG.',
      'After you download, zoom in on the name, the numbers and the photo on the card. These are the parts a reviewer reads, and they blur first. If they are hard to read, try a closer crop rather than a higher number, since the limit is fixed. Keep the original photo, and delete extra copies from your Downloads folder after the upload, because they hold your ID details.',
    ] },
  ],
};
