// Deeper English sections for some guides (worked examples, mistakes, limits).
export const guideDeepCEn = {
  'split-pdf-into-pages': [
    { h: 'A worked example: one long scan, three uses', p: [
      'Say you have a hypothetical 12-page scan of about 6 MB. Pages 1 to 4 are a form, 5 to 9 are statements and 10 to 12 are ID copies. If you choose "Every page as its own file", you get one zip with twelve PDFs named page-01.pdf to page-12.pdf. The numbers start with a zero so the files sort in the right order on your phone or computer.',
      'If you want three separate parts instead, note that the other option keeps only the pages you type and saves them together as one PDF. So run the tool three times: type 1-4 and download, then 5-9 and download, then 10-12. Each download gets -pages added to its name, so rename each file straight away, for example form, statements and ID, before the next one arrives with a similar name.',
    ] },
    { h: 'Mistakes that give you the wrong pages', p: [
      'The order you type does not change the order of the result. Typing 9, 2 gives a file with page 2 first and then page 9, and a page typed twice is kept only once. A range must go from low to high, so 5-3 is refused with a message. If you need the pages in a new order, split first and then move them with Organize PDF.',
      'Another common slip is counting from the number printed on the page. As soon as the file opens, the tool tells you how many pages it has, so compare that with what you expect. If you type a page past the end, a message shows the real page count. Spaces do not matter, so 1 - 3 works like 1-3, but words such as "to" or letters are not understood.',
    ] },
    { h: 'Opening the zip on a phone, and when another tool fits better', p: [
      'On an iPhone, the zip goes to the Downloads folder in the Files app. Tap it once and Files makes a folder with the page PDFs inside. On Android, open the Files app, go to Downloads and tap the zip to extract it. If your phone cannot open zip files, use the option that keeps only the pages you pick, and save the pages you need one file at a time.',
      'If your goal is to send a big file in parts under an email or upload limit, Split PDF by Size fits better, because it picks the cut points for you. If the document has bookmarks, or blank pages between sections, Split PDF by Bookmarks or Blank Pages can cut there in one go. A file with a password cannot be opened here, so remove the password first.',
    ] },
  ],
  'extract-pages-from-pdf': [
    { h: 'Worked example: three pages from a long report', p: [
      'Imagine a hypothetical 40-page report of about 8 MB, and you need only the summary on page 2 and the tables on pages 15 and 16. Open Extract PDF Pages and wait for the page pictures. Type 2, 15-16 in the box and press "Choose these pages". Those three pictures become ticked, and the line below says 3 pages will be saved. Then press "Save selected pages".',
      'The new file has -extract added to its name, so you can tell it apart from the original in your Downloads. It is often much smaller, but not always: if the pages you keep use large pictures or fonts, those still have to come along. Check the size before you send it, and if it is still too big for where it is going, run it through Compress PDF.',
    ] },
    { h: 'Ticking and typing together', p: [
      'You can mix both ways of choosing. Type a range to tick many pages at once, then tap single pictures to add or take away one page. Be careful: pressing "Choose these pages" again replaces all ticks with only what is in the box, so tap extra pages after you type, not before. "Select all pages" and "Clear choice" help when you want to start again.',
      'However you tick them, the pages are saved in their original order, from first to last. Ticking page 16 before page 2 does not put 16 first. If the save button stays grey, no page is ticked yet, or the page pictures are still loading. Large scans can take a while to show every picture, especially on older phones, so give it a moment.',
    ] },
    { h: 'Limits, and the right tool for bigger jobs', p: [
      'This tool draws a small picture of every page so you can see what you are taking. Because of that, it does not accept a PDF with more than 150 pages, and you will see a message asking you to split it first. In that case use Split PDF and its option to keep only the pages you pick. It has no picture step and saves the pages you type straight from the large file.',
      'Extracting keeps whole pages only. It cannot take one paragraph or one photo off a page. To cut away the edges of a page, use Crop PDF. To save the pictures inside a PDF as image files, use Extract Images from PDF. Files with a password are refused until the password is removed, and files above 100 MB are too big for this site.',
    ] },
  ],
  'delete-pages-from-pdf': [
    { h: 'Worked example: cleaning up a scanned bundle', p: [
      'Suppose a hypothetical 15-page scan has an empty back side after every page, so pages 2, 4, 6 and so on up to 14 are blank, and page 13 is the wrong document. Type 2, 4, 6, 8, 10, 12, 13, 14 in the box and press "Choose these pages". The pictures of those pages turn dim to show they will go, and the line below says 8 pages will be removed.',
      'Before you press the button, look through the dim pictures once more. A page that looks blank in a small picture may hold a faint signature or stamp. The result is saved with -edited added to its name. For files with many empty pages, Remove Blank Pages can find them for you, but open its result and check it in the same way, because faint marks are easy to miss.',
    ] },
    { h: 'What the tool will not let you do', p: [
      'You cannot remove every page, because a PDF needs at least one. If you tick them all, the button stays off and a message asks you to keep one. Files with more than 150 pages are also refused here, because the tool draws a picture of each page. For a very long file, use Split PDF and its option to keep only the pages you pick, and type the pages you want to keep instead.',
      'Deleting removes pages from the new file you download, but the original file on your phone or computer is not touched. So if you deleted pages to get rid of private details, the original with those pages still exists. Delete or move the original yourself if it must not be shared by mistake, for example from a shared folder or an old chat.',
    ] },
    { h: 'Checking the result on a phone', p: [
      'On an iPhone, open the new file from the Downloads folder in the Files app and swipe through it. On Android, open it from Downloads, or from the message Chrome shows when the download ends. Count the pages: the new count should be the old count minus the pages you ticked. If it is off by one, you probably counted from a printed page number, not the place of the page in the file.',
      'If the downloaded file will not open, try once more with a fresh copy of the original, because a download that stopped halfway can be broken. If the tool says the file has a password or cannot be opened, the problem is in the source PDF. Repair PDF may rescue a damaged file, but it cannot fix every file, and a password must be removed first.',
    ] },
  ],
  'rotate-pdf-pages': [
    { h: 'Worked example: a scan with two sideways pages', p: [
      'Take a hypothetical 6-page scan where pages 3 and 5 came out lying on their side. Wait for the page pictures, then press the round arrow under page 3 and under page 5 once each, in the direction that makes them upright. The picture turns on screen, so you can see the result before saving. When every page looks upright, press "Save rotated PDF" and download.',
      'If the whole file is sideways, use the buttons that turn all pages left or right instead of tapping each page. Turns add up: two presses of the same arrow make a half turn, and four presses bring the page back to where it started. The save button stays off until at least one page is turned differently from the original, so you never save a file with no change.',
    ] },
    { h: 'What turning a page cannot fix', p: [
      'Pages turn only in quarter turns. A photo of a paper that is a little tilted will stay a little tilted, because this tool does not straighten small angles. For phone photos of papers, the PDF Scanner tool lets you crop and turn each photo before it becomes a page, which usually gives a neater result than trying to fix the PDF afterwards.',
      'Rotating saves a turn setting for each page. It does not redraw the page, which is why quality and file size stay almost the same. If a page already had a turn saved inside it, your turn is added on top. If one app still shows a page the wrong way, open the new file in a second app before you rotate again, or you may turn it too far.',
    ] },
    { h: 'Long files, and doing more than turning', p: [
      'Rotate PDF draws a picture of every page, so it accepts files with up to 150 pages. For a longer file, cut it into parts with Split PDF, rotate the part that needs it, and join the parts again with Merge PDF. Name the parts in order, such as part 1 and part 2, so they go back together the right way.',
      'If you also need to reorder or remove pages, Organize PDF does turning, moving and removing in one place, so you save only once. On a phone the page pictures are small, so zoom in or turn the phone sideways to see which way the text runs before you tap. The finished file has -rotated added to its name, which helps you avoid sending the old copy.',
    ] },
  ],
  'add-page-numbers-to-pdf': [
    { h: 'What the numbers look like', p: [
      'The tool writes small numbers in dark grey, about the size of normal body text, a short distance in from the edge of the page. You choose top or bottom, and left, middle or right. The style is a plain number, or a number with the last number after it, shown like 3 / 10. It does not write the word Page, and the size and colour cannot be changed.',
      'You can also choose the kind of digits: normal 1, 2, 3, Hindi digits, or small Roman numerals like i, ii, iii, which are often used for the front pages of a report. If you need a line of text next to the number, such as a title, Add Header and Footer to PDF is the better choice. Your choices are remembered on this device for next time.',
    ] },
    { h: 'Worked example: a cover page and a file that continues', p: [
      'Say you have a hypothetical 21-page report with a cover. Tick "Do not number the first page" and leave the start at 1. The cover stays clean, the second page shows 1 and the last page shows 20. With the 1 / 10 style, the pages show 1 / 20 up to 20 / 20, because the cover is left out of the count.',
      'Now say a 20-page file with no cover is the second part of a set, and the first part ended at page 35. Set the start number to 36, and the pages run from 36 to 55. The 1 / 10 style then shows 36 / 55 on the first page, which is the last number, not a page count. For a set of files, merging them first and numbering once is simpler and avoids gaps.',
    ] },
    { h: 'Keeping numbers off your text', p: [
      'Many scans and forms have printed text right at the bottom edge, and a number placed there may sit on top of it. After you download, zoom in on two or three pages, including the last one. If the number touches text, run the tool again on the original file with the number at the top or on the other side. Do not number a file that is already numbered, or each page gets two numbers.',
      'If your pages have no free space near the edges, Margins and Borders for PDF can add white space around each page first, and then you number that result. Sideways pages are handled, so a turned page still gets its number along the edge you read it from. A PDF with a password cannot be numbered until the password is removed.',
    ] },
  ],
  'add-watermark-to-pdf': [
    { h: 'What you can and cannot choose here', p: [
      'In this tool you type the words, up to 40 letters, and it does the rest. The words are written once on every page in light, see-through grey, slanted from the lower left to the upper right, and sized to stretch across most of the page. There is no setting for colour, size, angle or which pages, so short words come out large and longer words come out smaller.',
      'If you need a coloured mark, a mark on the first page only, or a mark in a corner, Stamp PDF has those choices. If you want small text at the edge of every page, such as a name and date, Date, Time and Name Stamp or Add Header and Footer to PDF fit better. Both English and Hindi words work in the Watermark PDF tool.',
    ] },
    { h: 'Worked example: marking an ID copy', p: [
      'Say you must share a hypothetical 2-page PDF with the front and back of an ID card for a rental form. Type something short and clear, such as For rental form only, with the month and year. That is under 40 letters and fits well across each page. Download it, then open the file and zoom in on the important details to check that they can still be read through the grey words.',
      'If the words sit right on the one detail the reader needs, try a shorter or longer wording, because that moves where the letters fall, or use Stamp PDF in a corner instead. Do not watermark the same file twice to make the mark darker, as you only get two layers of words. The tool remembers your last words on this device, so on a shared computer, clear the box when you finish.',
    ] },
    { h: 'Question marks, failed files and how strong the mark is', p: [
      'The watermark fonts cover English letters and Hindi. If you type a sign they cannot draw, such as an emoji or a letter from another script, it is replaced with a question mark, and a note after saving tells you how many were replaced. Retype the words with plain letters and check the result again before you share it.',
      'A file with a password is refused until the password is removed, and a file that cannot be opened may be damaged, where Repair PDF may help. The watermark is real text placed on top of each page, so it adds little to the file size, but someone with editing software could remove it. Flatten PDF can turn every page into a picture, which makes the mark harder to lift, though the text can then no longer be selected and the file may grow.',
    ] },
  ],
};
