// Deeper English sections for some guides (worked examples, mistakes, limits).
export const guideDeepBEn = {
  'compress-image-to-200kb': [
    {
      h: 'A worked example: a certificate photo to 200 KB',
      p: [
        'Say you have a phone photo of a one-page certificate that is about 3.5 MB and 4000 × 3000 pixels (these numbers are only an example). Open Image to Exact Size (KB), add the photo and type 200. The tool first tries the full pixel size at high quality. If that is too big, it lowers the quality step by step. Only when even its lowest quality is still too big does it make the picture smaller in pixels too.',
        'When it finishes, a short note tells you the new size and that it is under 200 KB. If it could not get there, the note says so and shows the smallest size it reached. The download is a JPG whose name ends in -small, so you can tell it apart from the original. Open it, zoom in on the smallest printed line, and only upload it if that line is easy to read.',
      ],
    },
    {
      h: 'Keep control of the pixel size',
      p: [
        'Because the tool shrinks the pixels only as a last step, you can choose the pixel size yourself. For a full document page, a width of about 1600 to 2000 pixels is often enough to read normal print, and a profile picture needs far less. Set that first with Resize Image, then run Image to Exact Size. The tool then keeps your pixels and only lowers the quality, as long as its lowest quality fits.',
        'This matters when a site asks for both a pixel size and a KB limit. If the tool had to shrink the pixels, your exact width and height are gone. To check, add the result back into any picture tool on this site: the line above the options shows its width, height and file size. If the pixels changed, resize to a smaller width first and compress the original again.',
      ],
    },
    {
      h: 'Mistakes that get a 200 KB upload refused',
      p: [
        'The size box counts 1 KB as 1024 bytes, so typing 200 aims for 204,800 bytes. Some websites count 1 KB as 1000 bytes, and to them a file of 203,000 bytes is over 200 KB. If an upload is refused even though the tool said it fits, run it again with 190 or 195. The result is always a JPG, and any see-through parts of a PNG become white.',
        'Do not compress a copy that was already compressed. Start again from the original each time, because every JPG save loses a little more detail. On an iPhone, downloads usually go to the Downloads folder in the Files app, and on Android to the Downloads folder; the file details there show the size. If the tool says the picture is too big for the browser, resize it first.',
      ],
    },
  ],
  'resize-photo-for-online-forms': [
    {
      h: 'Worked example: 200 × 230 pixels without a stretched face',
      p: [
        'Take an example form that wants 200 × 230 pixels and a phone photo of 3000 × 4000 pixels. The shapes do not match: 200 ÷ 230 is about 0.87, while 3000 ÷ 4000 is 0.75. If you type 200 and 230 into Exact width and height, the face is pulled wider. So crop first. In Crop Image, choose the free shape and cut the photo to about 3000 × 3450 pixels, for example by trimming about 14 percent from the top and bottom together.',
        'Now open Resize Image, choose By width and type 200. The tool keeps the shape, so the height comes out as 230, and it shows the new size in pixels before you press the button. The saved file name ends in -200x230, which is an easy way to check it later. If the form also has a KB limit, run the result through Image to Exact Size (KB) as the very last step.',
      ],
    },
    {
      h: 'Which of the four resize choices to use',
      p: [
        'By percent makes the whole picture larger or smaller, from 1 to 400 percent. By width and By height let you type one side and work out the other, so the shape never changes. Exact width and height sets both sides and will stretch the picture if the shape does not match, so use it only after cropping. PNG and WebP pictures keep their format, and every other kind is saved as JPG.',
        'The tool has no DPI or centimetre box. If a form gives the size in centimetres at a stated DPI, work out the pixels yourself: for example, 3.5 cm at 300 DPI is 3.5 ÷ 2.54 × 300, which is about 413 pixels. Also, making a small photo bigger does not add detail. A 150-pixel picture enlarged to 600 pixels looks soft, so always start from the original photo, not a copy saved from a chat.',
      ],
    },
    {
      h: 'Checking the result and fixing common problems',
      p: [
        'Add the saved photo back into Resize Image. The line above the options shows its width, height and file size, so you can compare them with the form before you upload. Width is the number across and height the number down, and mixing them up is a common reason a form refuses a photo. A signature usually has its own size rule, so resize it as a separate picture.',
        'If the photo looks blurry, you probably enlarged it or saved it several times, so go back to the original. If the tool says the picture could not be read, the file may be damaged, or it may be a type such as HEIC that only some browsers can open; save it as JPG first. On a phone the download usually lands in Downloads, and from there you can pick it in the upload box of the form.',
      ],
    },
  ],
  'passport-photo-sheet-at-home': [
    {
      h: 'How the tool cuts your photo',
      p: [
        'This tool does not let you move or zoom the photo. It cuts it to the chosen shape by itself: it takes the middle from side to side, and from top to bottom it keeps more of the top, where a head usually is. If your face is off to one side or small in the frame, crop the photo first with Crop Image. Its 3:4 shape is close to 35 × 45 mm, and its square shape suits 51 × 51 mm.',
        'Each photo on the sheet is made at 300 dots per inch. A 35 × 45 mm photo needs about 413 × 531 pixels, and 51 × 51 mm needs about 602 × 602 pixels. If your cropped photo is smaller than that, it is enlarged and prints soft. A picture saved from a chat app, or a screenshot, is often too small, so use the original photo from the camera.',
      ],
    },
    {
      h: 'How many photos fit on each paper',
      p: [
        'The tool fills the whole sheet, and there is no box to choose fewer copies. On 4 × 6 inch photo paper you get 6 photos of 35 × 45 mm, 8 of 30 × 40 mm, 10 of 25 × 35 mm, or 2 of 51 × 51 mm. On A4 you get 30, 36, 50 or 15 of the same sizes, and on Letter 28, 36, 50 or 15. These counts come from the layout the tool uses, with a small gap and margin.',
        'To fit more photos, the tool sometimes turns the sheet sideways, for example for 30 × 40 mm on 4 × 6 paper. If your printer prints it the wrong way, choose landscape in the print window, but keep the size at 100 percent. Each photo has a thin grey line around it to guide your scissors. Only these four photo sizes are offered; if an office asks for another size, this tool cannot make it.',
      ],
    },
    {
      h: 'A worked example, and what to do if it fails',
      p: [
        'Say an office wants 8 photos of 35 × 45 mm (an example only). A 4 × 6 sheet holds 6, so you would need two prints, while one A4 sheet holds 30. If a shop prints 4 × 6 cheaply, two prints may still cost less than A4 photo paper at home, so compare before you choose. The download is a one-page PDF named after the size, such as photos-35x45.pdf.',
        'If the tool says the photo could not be read, the browser cannot open that file. HEIC photos from an iPhone open only in some browsers, such as Safari, so save the photo as JPG if needed. On most phones you can print the PDF from the share or menu button of the app that opens it. Before you print on costly photo paper, print one test sheet on plain paper to check the layout.',
      ],
    },
  ],
  'remove-location-from-photos': [
    {
      h: 'Read the check before you clean',
      p: [
        'When you add a JPG photo, the tool first shows what it found inside: whether a GPS place is saved, the camera or phone name, and the date it was taken. This is a quick way to see if a photo is risky before you send it. The check only reads JPG files. For a PNG or WebP picture it may say that no hidden data was found, even if the file has some.',
        'That does not matter for the clean copy, because the tool does not just delete a few fields. It draws the picture again on a blank canvas and saves that, so none of the old hidden data is carried over, including any small preview copy. PNG and WebP pictures keep their format, and other types are saved as JPG at high quality, so the file size may change a little.',
      ],
    },
    {
      h: 'A worked example, with a check afterwards',
      p: [
        'Say you want to sell a bicycle and took a photo of it outside your home (an example). Add the photo, and the tool may say that a GPS place is saved, with your phone model and the date. Press the button and download the clean copy. Its name is the old name with -clean added, so you can tell the two apart in your Downloads or Files app.',
        'Now add the clean copy back into the same tool. The check should now say that no hidden photo data was found. Share only that copy. One thing people forget is that the file name itself can give things away, such as a date or a name you typed, so rename it before you send it if that matters. The tool takes one photo at a time, so repeat this for each picture.',
      ],
    },
    {
      h: 'What this tool cannot hide',
      p: [
        'It removes data hidden inside the file, not what can be seen in the picture. A house number, a street sign, a school badge, a car number plate or a letter lying on the table can show where you are just as clearly as GPS. Use Blur or Hide Parts of a Picture to cover those spots first, and then run the photo through this tool as the last step.',
        'It also cannot change a photo that you have already posted, and it works only on pictures. A PDF can carry your name as its author, and Edit PDF Info can show and remove that. If your browser cannot open a photo, for example a HEIC file outside Safari, the tool says that it could not be read; save the photo as JPG first and try again.',
      ],
    },
  ],
  'pdf-to-jpg-high-quality': [
    {
      h: 'What Normal and Sharp mean in pixels',
      p: [
        'The tool has one choice that sets the quality: the picture size. Normal draws each page at 1.5 times its PDF size and Sharp at 2.5 times. For an A4 page that is about 893 × 1263 pixels for Normal and about 1489 × 2105 pixels for Sharp, roughly 108 and 180 dots per inch. JPG pictures are saved at a fixed high quality, so there is no separate quality slider.',
        'Sharp is fine for screens, chats and slides, but it is less than the 300 dots per inch that is often used for print, so a printed page picture may look a little soft. Very large pages, such as posters or plans, are capped at 4096 pixels on the longest side and about 16 million pixels in total, so they come out smaller than you might expect.',
      ],
    },
    {
      h: 'A worked example: one page for a slide',
      p: [
        'Say you need page 3 of a 12-page report as a picture for a slide (an example). Converting all 12 pages works, but it makes a bigger zip and takes longer. Instead, use Extract PDF Pages to save page 3 as its own PDF, then open PDF to JPG, choose Sharp and press the button. Inside the zip you will find one picture named page-1.jpg.',
        'The result is always a zip file, even for one page. On an iPhone, tap the zip in the Files app and it unpacks into a folder. On Android, open it in the Files app and choose to extract it. The pictures are named page-01, page-02 and so on, with extra zeros when needed, so they stay in the right order when you sort them by name.',
      ],
    },
    {
      h: 'When to use a different tool, and common problems',
      p: [
        'If you only want a photo that sits inside the PDF, Extract Images from PDF is often better: it saves the pictures stored in the file at their own pixel size, without the page around them. If small text must stay crisp, PDF to PNG uses the same sizes without the slight blur that JPG adds around letters, though its files are bigger. If you need text you can copy, try PDF to Text.',
        'A PDF with a password cannot be opened, and this site cannot remove the password. A file with more than 100 pages is refused, so cut it with Split PDF and convert the parts. On a phone, Sharp on many pages can be slow, because every page is drawn inside the browser; convert in smaller parts if the progress bar seems stuck. See-through areas become white.',
      ],
    },
  ],
  'convert-photos-to-pdf-on-phone': [
    {
      h: 'Choosing between the two page sizes',
      p: [
        'The tool offers two page choices. Same size as the photo makes each page exactly as big as its picture, with no border, so pages can differ in size and a big phone photo makes a very large page. A4 page with a small border fits each photo on an A4 page with a thin white edge, and wide photos get a sideways A4 page. For forms and printing, A4 is usually the safer choice.',
        'Most photos go into the PDF as they are, without being compressed. Only photos that the phone stored sideways, and WebP or HEIC pictures, are redrawn as JPG first. So the PDF is about as big as all the photos added together: six photos of about 3 MB each make a PDF of roughly 18 MB (an example). If you need a small file, plan to shrink it afterwards.',
      ],
    },
    {
      h: 'A worked example: a four-page agreement',
      p: [
        'Say you photographed a four-page agreement (an example). Open JPG to PDF and choose all four photos at once. Your gallery may hand them over in a different order than you tapped them, so look at the list and use the arrows or drag to put page 1 first. You can add up to 50 pictures, each up to 100 MB. Choose A4 and press the button.',
        'The download is always named images.pdf, so rename it to something clear, such as agreement, before you send it. On an iPhone it is usually in the Downloads folder of the Files app, where a long press lets you rename it; on Android it is in Downloads. Open it and scroll through every page to check the order, that no page is missing and that the text can be read.',
      ],
    },
    {
      h: 'What to do if it fails or the file is too big',
      p: [
        'If the tool says a photo could not be read, remove that one and add it again as a JPG. iPhone photos are often HEIC; if the browser cannot open them, use Safari, or set the camera to save JPG under Settings, Camera, Formats, Most Compatible. If you have more than 50 photos, make two PDFs and join them with Merge PDF.',
        'If the PDF is over a size limit, Compress PDF to Size can shrink it to a number you type. For a single page under a very small limit, it can be easier to shrink the photo with Image to Exact Size (KB) first and then make the PDF. To add a page later, make a PDF of the new photo and join it with Merge PDF, and use Organize PDF to change the order.',
      ],
    },
  ],
};
