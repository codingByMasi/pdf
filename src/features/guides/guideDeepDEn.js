// Deeper English sections for some guides (worked examples, mistakes, limits).
export const guideDeepDEn = {
  'sign-pdf-without-printing': [
    {
      h: 'A worked example: signing a two-page letter on a phone',
      p: [
        'Say you have a two-page letter that needs your signature on page 2 and today\'s date beside it. Add the PDF, choose "Draw it", sign in the box and press "Use this signature". Go to page 2 and press "Place signature". The signature appears in the middle of the page at about a quarter of the page width, so drag it onto the line and use the size slider to make it fit.',
        'For the date, press "Add text", then change the sample words in the panel to the date and drag it next to the signature. The arrow buttons move the selected item in small steps, which is easier than dragging with a finger. Zoom in to check that nothing sits on top of printed words. If a page needs a second signature, go to that page and press "Place signature" again. Undo takes back the last change.',
      ],
    },
    {
      h: 'Common mistakes with signature pictures',
      p: [
        'An uploaded JPG photo keeps the paper around your signature, so it can show as a white or grey box that hides the line under it. The Sign PDF tool does not remove that background. Run the photo through Signature from a Photo first: it makes a PNG with a see-through background, and you then add it here with "Upload a picture". A PNG that already has a clear background is placed as it is.',
        'A typed signature uses a handwriting-style font from your own device, so it can look different on another phone or computer, and the name box takes up to 40 letters. Ink can be black or blue. Another common slip is to forget "Use this signature" before pressing "Place signature". If the PDF is also a fillable form, fill the boxes first with PDF Form Filler and sign the saved file after that.',
      ],
    },
    {
      h: 'Check the signed file before you send it',
      p: [
        'The new file has the same name with "-signed" at the end. On an iPhone, open the Files app, go to Downloads and tap the file to preview it. On Android, open it from the Chrome downloads list or the Files app. Zoom in on every page that needed a signature, and check that the signature is on the right page, not too small and not over any printed text. If something is wrong, go back, fix it and download again.',
        'The signature becomes part of the page, so it cannot be dragged in a normal PDF viewer. But the picture is still inside the file, and a tool like Extract Images from PDF can take it out, so send the file only to the person who needs it. A PDF locked with an opening password will not load here, and this site cannot remove passwords. If an office asks for a certificate-based digital signature, this tool cannot make one.',
      ],
    },
  ],
  'fill-pdf-form-online': [
    {
      h: 'Matching the field list to the form',
      p: [
        'This tool does not show the form as a picture. It shows a list of boxes, each with the name stored inside the PDF and its page number. Some forms use clear names like "Full name", but many use names like "Text12" or "fill_3". For example, a 3-page form might show 24 boxes with names that tell you little. Keep the form open in your phone viewer or in PDF Reader in another tab, and work through it page by page.',
        'When a name is unclear, type a short test word such as X, download, and look where it appeared. Then go back and type the real answer. Tick boxes appear as tick boxes, lists appear as drop-down choices and round option buttons appear as a group of choices. A greyed-out box is locked by the form maker and cannot be changed here. Once you pick a round option, this tool cannot set it back to no choice, so pick with care.',
      ],
    },
    {
      h: 'Letters and answers the form cannot take',
      p: [
        'Most forms can only show English letters, numbers and simple signs. If an answer has Hindi letters or a special sign the form cannot show, the save stops with a message instead of making a broken file. Some signs, like the rupee symbol, may cause this, so write Rs instead. For answers in Hindi, use Edit PDF and type on top of the page, because that tool can add Hindi text in its own font.',
        'The box on the page does not grow. A long address typed into a short box may be shrunk or cut off by the form, so check long answers in the downloaded file. The tool also does not check what you type: a date written in the wrong order or a missing digit will be saved as it is. If you fill the same name, address and phone again and again, Saved Details for Forms can keep them on your device so you can copy them quickly.',
      ],
    },
    {
      h: 'Save, check, then lock',
      p: [
        'Download first without locking. The file name ends with "-filled". On an iPhone, open it from Downloads in the Files app. On Android, open it from the Chrome downloads list or the Files app. Read every answer, including tick boxes on later pages. If you find a mistake, add the filled file again: your answers are read back into the list, so you only need to fix the wrong box.',
        'Lock the fields only when everything is right, and keep the unlocked copy as well. A locked form has no boxes left, so this tool cannot open it for changes; you would have to start again from the unlocked copy or the blank form. If the form also needs your signature, sign the filled file with Sign PDF as the last step. If the tool says the PDF has no boxes, it is a printed page saved as PDF, so use Edit PDF instead.',
      ],
    },
  ],
  'scan-documents-to-pdf-with-phone': [
    {
      h: 'A worked example: four pages in one PDF',
      p: [
        'Say you need a copy of a 4-page agreement. Press "Take a photo" to open the back camera, take page 1, then press it again for each page. You can also choose several photos from your gallery at once. Each photo becomes one page. Pick a page from the list to edit it: turn it left or right and pull the crop sliders in from each edge until only the paper is left. Then check that the pages are in the right order in the file list.',
        'Next choose "Look of the pages". The choice applies to all pages, so pick the one that suits most of them. Then choose an A4 page with a small border, or the same size as the photo. On A4, a photo that is wider than it is tall goes on a sideways page. Press "Make PDF". The file is always called scan.pdf, so rename it to something you will find later, for example the date and the name of the document.',
      ],
    },
    {
      h: 'Which look to choose, and what it cannot fix',
      p: [
        '"Black and white" is chosen at first. It makes the paper whiter and the writing darker, which suits printed text and dark pen. It can wash out light pencil, pale stamps and coloured logos, and it is a poor choice for photo ID cards. "Grey" keeps soft shades and works for mixed pages. "Colour" keeps the photo as taken and usually makes the biggest file, so use it only when colour matters, like a coloured stamp.',
        'The crop sliders cut straight edges only. The tool does not find the page edges by itself and cannot straighten a page that was photographed at an angle, so a slanted photo stays slanted. Take the photo again from straight above instead. Each photo is made smaller to at most 2200 pixels on its longest side and saved as a JPG, which is clear for normal print but can soften very tiny writing. Fill the frame with the paper to keep small text sharp.',
      ],
    },
    {
      h: 'Phone tips and what to do when it fails',
      p: [
        'On an iPhone, photos saved in the HEIC format may not open in every browser. If a photo is refused, take it again with "Take a photo", or set the camera to Most Compatible in the iPhone camera settings. On an iPhone the PDF goes to Downloads in the Files app. On Android it is in the Chrome downloads list or the Downloads folder. Open it once and swipe through every page before you send it.',
        'A long scan on an older phone can be slow, so for many pages it can help to scan a few pages at a time and join the PDFs with Merge PDF. If the file is too big to send, try Compress PDF or Compress PDF to Size, and pick "Grey" or "Black and white" next time. This scanner does not read the words. If you need the text, Scanned PDF to Text (OCR) can read a scanned PDF and give you a text file.',
      ],
    },
  ],
  'make-an-invoice-pdf-free': [
    {
      h: 'A worked example with made-up numbers',
      p: [
        'Say a freelance designer bills a shop for three items: a logo at quantity 1 and rate 8,000; social media posts at quantity 2 and rate 1,500; and printing at quantity 100 and rate 12.50. The lines come to 8,000, 3,000 and 1,250, so the subtotal is 12,250. With a tax rate of 18, the tax line is 2,205 and the total is 14,455. The PDF also writes the total in words, in English or Hindi.',
        'You can type amounts with Indian or western commas, like 5,00,000, and with Rs, a rupee sign or /- at the end. Sums are rounded to paise. If a box holds something that is not a number, like 1.5k or 1500 per hour, the tool shows a message naming that box instead of counting it as zero. The make button stays grey until there is a business name, a customer name and at least one item with a description and a rate above zero.',
      ],
    },
    {
      h: 'What the PDF shows and what it leaves out',
      p: [
        'The invoice has one tax rate for the whole bill, printed as one line such as "Tax 18%". It does not print a split into CGST and SGST, it has no IGST line, no HSN or SAC column, no different rate for each item, no discount line and no logo. Amounts are in rupees only, and you can add up to 40 items. The tax ID boxes are plain text, printed as you type them, and the tool does not check them.',
        'If your customer needs to see the CGST and SGST split, work it out with the GST Calculator and write it in the notes box, or ask your accountant which invoice format you must use. The notes box is also the place for bank details, a payment due date or a thank-you line. If you want to send a short covering letter with the bill, Letter Maker (English and Hindi) can make one as a separate PDF.',
      ],
    },
    {
      h: 'Numbering, keeping and sending invoices',
      p: [
        'The invoice number does not go up by itself, so type the next number each time and keep a simple list of numbers used. The PDF shows the number exactly as typed, but the file name keeps only letters, numbers, hyphens and underscores. For example, INV/2026/07 is printed as it is, while the file is named invoice-INV202607.pdf. The tax rate you used is remembered in this browser; your business details are not, so keep them in a note to paste.',
        'If you change any box after making the PDF, the old download button goes away and you must make it again, so you cannot send a file that does not match the form. Before sending, open the PDF, check the customer name and add up the totals once with a calculator. On a phone, share it from Downloads in the Files app on an iPhone, or from the Chrome downloads list on Android. Nothing is stored on this site, so keep every PDF you send.',
      ],
    },
  ],
  'type-hindi-with-english-letters': [
    {
      h: 'Why your phone keyboard can spoil the Hindi',
      p: [
        'In this tool a capital letter is a different letter, not just a bigger one. Phone keyboards often make the first letter of a sentence capital by themselves, and then the word changes. Namaste with a capital N gives णमस्ते, Tum gives टुम, and Ram gives ड़म because capital R is the ड़ sound. If the first word of a line looks wrong, check whether its first letter became capital.',
        'The simple fix is to turn off automatic capitals while you type Hindi. On an iPhone this is the Auto-Capitalization switch in the keyboard settings. On Android keyboards such as Gboard it is under text correction in the keyboard settings. Autocorrect can also change words like hai into English words, so turn it off too, or check each word before you copy. You can turn both back on when you are done.',
      ],
    },
    {
      h: 'A worked sentence, sound by sound',
      p: [
        'Say you want मैं हिंदी में बात करता हूँ। Type: maiM hiMdee meM baat karataa hoo~ and a full stop. Capital M gives the dot above the letter, so maiM gives मैं and meM gives में. The ~ sign gives the moon dot, so hoo~ gives हूँ. A full stop at the end becomes । while the full stop option is on, which it is at first. A number like 2.5 is not changed.',
        'Two letters with no vowel between them are joined. That is why kartaa gives कर्ता, while karataa gives करता. In the same way, kya gives क्य and kyaa gives क्या. Typing n for a nasal sound does not work: hoon gives हून, so use ~ or M instead. If you want Hindi numbers like २५, tick the Hindi numbers option. Both options are remembered in this browser for next time.',
      ],
    },
    {
      h: 'Spellings the simple rules get wrong',
      p: [
        'The letters gy always give ज्ञ, which is right for gyaan but wrong for a word like योग्य: yogya gives योज्ञ. Type a capital G to keep ग separate, so yoGya gives योग्य. The ऋ sound has no rule, so krishna gives क्रिश्न and not the usual spelling. For words like these, fix the letter by hand after you paste, or copy the right word from somewhere and put it inside curly brackets so it stays as it is.',
        'English words in a Hindi sentence also need curly brackets: {PDF} faail gives PDF फ़ाइल. Other handy letters are f for फ़, z for ज़, q for क़ and x for क्स. When the text is ready, copy it, or download it as a text file called hindi.txt. To build speed, practise with the Typing Speed Test (English and Hindi) on this site.',
      ],
    },
  ],
  'calculate-loan-emi': [
    {
      h: 'A worked example: one loan, two lengths',
      p: [
        'Take a made-up loan of 5,00,000 rupees at 10 percent a year. Over 5 years, the EMI is about 10,624 rupees, the total interest about 1,37,411 and the total paid about 6,37,411. Now change the time to 7 years. The EMI drops to about 8,301, which is about 2,323 less each month, but the total interest grows to about 1,97,250. That is about 59,839 more interest for the smaller monthly payment.',
        'The rate matters too. Keep 5 years but make the rate 11 percent instead of 10: the EMI becomes about 10,871 and the total interest about 1,52,273, roughly 14,862 more. So when two lenders offer different rates or lengths, type each offer in and compare the total to pay, not just the EMI. You can type the amount with commas, like 5,00,000, and choose the time in years or months.',
      ],
    },
    {
      h: 'Reading the year-by-year table',
      p: [
        'Below the results is a table with four columns: Year, Loan paid, Interest paid and Still owed. In the 5-year example above, year 1 pays about 81,134 of the loan and about 46,348 in interest, leaving about 4,18,866 still owed. In year 2 the loan part rises to about 89,630 and the interest falls to about 37,852. Each year more of the same EMI goes to the loan and less to interest.',
        'A "year" here means each 12 months from your first EMI, not January to December, so it will not match a financial-year statement from your bank row for row. If the time in months is not a whole number of years, the last row is a short year. A useful check: after a year of payments, compare the Still owed number with your loan statement. A big gap can mean fees, a different rate or a rate change.',
      ],
    },
    {
      h: 'What this calculator does not cover',
      p: [
        'It assumes one fixed rate for the whole loan. It does not show what happens when a floating rate changes, when you pay extra to close the loan early, or when there is a break before the first EMI. It also leaves out processing fees and insurance. It works from 0 percent up to 100 percent and up to 100 years. At 0 percent the EMI is simply the amount divided by the months, but such offers may still carry fees.',
        'Some lenders quote a flat rate, where interest is worked out on the full amount for the whole time. That costs more than the same rate on a reducing balance, which is what this calculator uses. To estimate a flat-rate offer, use the Simple Interest Calculator. For example, 5,00,000 at 10 percent flat for 5 years gives 2,50,000 interest, against about 1,37,411 here. Ask the lender which method they use.',
      ],
    },
  ],
};
