# Changelog
## SEO: shorter titles and fuller text on five thin tool pages
- Page titles now keep the "| PDF Shortener" ending only when the whole title is 60 letters or fewer (was 70), so Google stops cutting them. Twelve long English titles were shortened (Marriage Biodata Maker, Income Tax Calculator, Rent Receipt Generator, Exam Photo Resizer and eight form-size guides). The title test now caps English titles at 60.
- Two more text blocks (English and Hindi) for Stamp PDF, PDF Booklet Maker, PDF Pages per Sheet, Resize PDF Pages and Header and Footer (aboutMore11En/Hi.js).
- Sitemap date for text-changed pages moved to 2026-12-18.

## Fix: zero amounts no longer show as "₹-0"
- The shared rupee formatter (calcKit/formatMoney.js) now shows an amount that rounds to zero from below as ₹0.00, not ₹-0.00. On the Income Tax Calculator the old regime "Other deductions" and "Rebate" rows showed "₹-0" when they were zero. The same fix covers the GST, EMI, SIP, FD, compound and simple interest calculators, the invoice maker and rent receipts. Tests added.
- The Income Tax Calculator's step table now rounds an amount before it adds a minus sign, so a tiny negative shows as ₹0 and not "− ₹0" (taxMoney.js signed). Tests added.

## New tool: Income Tax Calculator, old vs new regime (2026-27)
- New page /income-tax-calculator (English and Hindi) in Calculators: yearly income, salary tick (standard deduction ₹75,000 new, ₹50,000 old), age group for the old regime slabs, and old regime deductions (80C capped at ₹1,50,000, health insurance, HRA exemption, home loan interest capped at ₹2,00,000, own NPS capped at ₹50,000, others). Shows tax in both regimes, which saves more and by how much, monthly pay after tax for a salary, a step-by-step table and the tax in each slab. Links to the Rent Receipt Generator beside the HRA box.
- Rebate up to ₹60,000 for taxable income up to ₹12 lakh with marginal relief above it (new regime) and up to ₹12,500 up to ₹5 lakh (old regime); surcharge 10/15/25% (and 37% old regime above ₹5 crore) with marginal relief; 4% cess. Every figure is in one file, taxRules.js, with the official text it comes from (Income-tax Act, 2025 sections 19, 22, 123, 124, 156, 202; Finance Act, 2026; incometaxindia.gov.in tax rates), checked 17 Dec 2026.
- Income and deduction boxes are not saved on the device; only the salary tick and the age choice are.
- Sitemap: the new page, the home page and the Calculators group page carry 2026-12-17; other pages keep 2026-12-16.

## Fuller text on the most searched pages, thin group pages and Contact; Licences hidden from search
- 25 tool pages that get the most search visits (from Search Console's crawled but not indexed list and the top impressions) get two new sections, a worked example and common mistakes, plus two more questions, in English and Hindi (topDepthA/B/C). Every figure was checked against the tool's own code, for example the number to words output and the age calculator dates. Tool pages can now show up to seven about sections.
- Eight group pages with the least text get one more block: a fourth for audio and video, compress, PDF to image, sign, protect and scan, and a third for calculators and convert to PDF (hubAbout4En/Hi).
- Contact page: when to expect a reply and what we cannot help with, in English and Hindi. It does not name anyone.
- The Licences page now has noindex, no canonical, and is left out of the sitemap and IndexNow, since it is a list of code licences and not useful in search. Sitemap checked after the build: 446 addresses, each an indexable page whose canonical is its own address, no www addresses and no redirects.
- PAGES_DATE moved to 2026-12-16 so the sitemap shows the new words.
## New tool: Marriage Biodata Maker, and a sharper 200 KB guide
- New page /marriage-biodata-maker (English and Hindi) in Ready documents: personal, family and contact details, all optional except the name, with an optional photo (JPG, PNG, WebP or HEIC, turned upright and made small in the browser) and an optional heading. One A4 page with a double border; empty boxes are left out, and the text gets smaller step by step so long answers still fit on one page. Labels in English or Hindi. Religion, community, gotra and manglik are optional like everything else.
- Tool pages can now show up to five questions (only this tool has more than two so far), on the page and in the search engine copy.
- The "compress PDF to 200 KB" guide has a new title and description that match what people search for, a new section on turning a photo into a PDF under 50 or 100 KB (JPG to PDF, then Compress PDF to Size, with links to both) and a newer date in the sitemap.
## Official sources on exam and portal guides
- The 11 exam photo and portal upload guides now end with links to the official pages their sizes come from, in English and Hindi.
## Tool page text matches what the tools really do
- Fixed 81 sentences in English and Hindi where a tool page, FAQ or guide promised something the tool does not do, or gave a wrong limit.
## New tool: Rent Receipt Generator
- New page /rent-receipt-generator (English and Hindi) in Ready documents: one PDF with a receipt for each month (1 to 12), three to an A4 page, numbered and dated on the day rent was paid, amount in figures and words, payment mode, landlord PAN (checked as 5 letters, 4 digits, 1 letter) and a signature line. A rent change partway (new rent from a chosen month) is supported.
- Cash rent above ₹5,000 adds a revenue stamp box; rent above ₹1,00,000 a year with no PAN shows a calm note. Facts checked in Dec 2026: ₹1 stamp duty on receipts above ₹5,000 (Indian Stamp Act, Schedule I, Article 53); landlord PAN above ₹1,00,000 rent a year and Form No. 124 replacing Form 12BB (Income-tax Rules, 2026); 50% HRA cities now eight (KPMG note on the 2026 Rules).
- A note under the tool asks people to make receipts only for rent really paid. Share pictures made with a Python helper because the Playwright browser could not be downloaded in the build box.
## Tools no longer stuck on Opening the tool
- The offline copy no longer downloads the whole site (about 13 MB, 700 files) after every release. It keeps only the files a visitor actually uses.
- A tool file that fails to load is tried again, then the page reloads once, instead of waiting forever.
- The plain search engine copy of each page stays fully hidden while the page loads, so no unstyled links or headings show.
## Old result cleared when a setting changes
- On every tool that uses the shared work area, changing a setting after a result is made now clears that result. Before, the old file stayed on screen with its Download button, so someone who switched from Photo to Signature on the exam photo tool could download the photo by mistake.
## Count which tools are used, never file contents
- Google Analytics now gets two events: tool_open when a tool page is shown, and tool_result when a tool finishes a job (ok or error). Only the tool id, the language and the outcome are sent; never file names, file contents, sizes or typed text (src/shared/lib/toolEvents.js).
- Events follow the same cookie choice as page visits. Privacy page updated in English and Hindi.
- Not covered yet: calculators and live text tools (no finish step), and the Save buttons of text, QR and barcode tools.
## Guides for UPSC, JEE Main and RRB, and upload limits on named portals
- Three photo and signature guides: UPSC, JEE Main and RRB, in English and Hindi (guideFormsList.js), with sizes from the official notices read in Dec 2026 (UPSC upload instructions and CSE 2026 notice, NTA JEE Main 2026 bulletin, RRB CEN 09/2025). Where a notice is unclear (UPSC's "350 to 500 pixels" does not say which side), the guide says so.
- Five guides for named portals with limits from their own pages (guidePortalList.js lists each source and the day it was read): UPSC online application, National Scholarship Portal, myAadhaar document update, Income Tax e-Proceedings, and Passport Seva at Indian missions abroad. New group on the guides page: "Upload limits on Indian portals". Guide pages get a "Read next" list.
- Fixed the JEE note in the exam photo tool: the bulletin gives KB ranges, not centimetre sizes.
- Honest limits: DigiLocker, EPFO and Passport Seva in India were left out because their own pages give no limits. Hindi not checked by a native speaker.
## Fuller and corrected text on short tool and group pages
- 59 tool pages that had the least text get one or two new blocks each (worked examples, common mistakes, limits), in English and Hindi (src/shared/i18n/aboutDeepA–D). Every tool page now has more than 300 words in its ready-made copy.
- 8 group pages with the least text (sound and video, compress, sign, PDF to image, protect, scan, ready documents, inspect) get a third block (hubAbout3En/Hi). The group page and its ready-made copy show it when it exists.
- Fixed text that said things the tools do not do, checked against each tool's code: watermark, organize, image compress, PDF to text, poster, remove blank pages, page numbers, page borders, flatten, CSV to PDF, compress to size, image to exact size, form filler, PDF to PNG, PDF info, crop, zip to PDF, extract attachments, scanner, metadata cleaner, extract images, attach, text to PDF, repair, redact and QR maker.
- The scan and inspect group pages said there is no text reading from scans. There is (Image to Text and Scanned PDF to Text), and they now point to it.
- Honest limits: Hindi not checked by a native speaker.
## Exam Photo and Signature Resizer (new tool)
- New tool at /exam-photo-signature-resizer (English and Hindi). Pick an exam and a file, add a picture, and get a JPG at the exact pixel size and inside the KB range. It cuts the picture to the right shape without stretching (photos keep more of the top, where the head is).
- Ready sizes (src/features/tools/examPhoto/examPresets.js), checked Dec 2026: bank exams in the common IBPS notice format (photo 200 × 230, 20–50 KB; signature 140 × 60, 10–20 KB; left thumb 240 × 240, 20–50 KB; declaration 800 × 400, 50–100 KB), NEET UG (photos 10–200 KB, signature 4–30 KB), JEE Main (photo 3.5 × 4.5 cm, 10–200 KB; signature 3.5 × 1.5 cm, 10–100 KB), UPSC (photo 20–200 KB), SSC (signature about 4 × 2 cm, 10–20 KB) and RRB (signature at least 140 × 60, 30–49 KB). Other size lets people type any numbers from their notice.
- Where the notice calls its pixel size preferred or a minimum, or gives none, a file that stays under the smallest KB even at best quality gets a little more pixels (up to 3 times) and the message says so. UPSC and typed sizes keep their pixels and say the file is too small instead.
- Optional name and date strip under a photo, for forms that ask for it. Off unless ticked.
- The bank, NEET and SSC photo guides now open this tool.
- Share picture for the new tool is the site's default card for now (scripts/makeShareImages.js needs a browser to draw a new one).
- Honest limits: the sizes come from notices and exam bulletins as reported in Dec 2026 (bank: the scanning guidelines in a Nov 2025 bank notice in the IBPS format; RRB and JEE from coaching sites quoting the 2026 notices; UPSC from the UPSC upload instructions). Each exam's own notice wins. Hindi not checked by a native speaker.
## Clearer site structure for search engines and ad reviewers
- Every ready-made page (the copy search engines and Google's advert check read without running scripts) now starts with the main menu: Home, Guides, About us, Contact. Before, only the footer links were there.
- Tool pages and guides start with a short path back: Home › group, and Home › Guides.
- Sitemap dates: tool, group and text pages now use a fixed date (PAGES_DATE in scripts/routes.js) instead of the day of each build. Google ignores sitemap dates that change on every build without the words changing. Change PAGES_DATE by hand when those words change.
- About us: two new sections, "How we check each tool" and "How we write the guides" (English and Hindi). Fixed an old line that said the site does not read text from scans; it does (Scanned PDF to Text).
- Contact: two new sections, "What to write about" and "Corrections and privacy". The page had only one line before.
## Deeper guides (24 shortest guides)
- The 24 guides that had under 300 words each got three new sections in English and Hindi: a worked example with made-up numbers, common mistakes, and honest limits of the tool, all checked against the tool code. Median guide length went from about 290 to about 650 words.
- The new text lives in guideDeepAEn.js to guideDeepDHi.js and loads only on guide pages (useGuideDeep.js), so other pages do not get heavier. The search-engine copy of each guide includes it.
- Fixed steps that described settings the tools do not have: Watermark PDF (only the words can be chosen), Number Pages (the total style is "1 / 10", not "Page 1 of 10"), Passport Photo Sheet (no move or zoom; it crops from the centre and fills the sheet).
- These guides now show 15 Dec 2026 as their update date.
## Calmer calculator messages
- GST, EMI, SIP, compound interest, simple interest, FD/RD and CGPA calculators, and the Date Calculator: an empty box no longer shows the red "Please check what you typed" message. It shows a quiet grey line instead, such as "Fill in “Amount” to see the result." The red message now shows only when something typed is wrong (letters, a negative rate, 0 years). Shared piece: src/features/tools/calcKit/CalcProblem.jsx.
- Already fine and left as they are: Percentage, BMI, Age, Number to Words, Unit Converter and the text tools wait for something to be typed before they check it.
## Tool fixes (found by the Dec 2026 tool test)
- ZIP to PDF: zips whose pictures are stored, not packed (made with "store", some phone and backup apps) now work. Before, they gave "picture could not be read".
- Rotate, Reverse, Delete, Extract, Organize, Duplicate, Split by size, Halve, Redact and Repair: the new file is about the same size as the old one. Before, pictures and fonts used by many pages were copied once per page, so files came out about 4 times bigger (sample: 36 KB in, 160 KB out; now 35 KB).
- CSS Minifier: keeps the space in "div :first-child" (it changes what the rule matches) and never changes text inside quotes, even "/* ... */" written in a string.
- Timetable Maker: the day column is as wide as the longest day name in the chosen language, with a smaller font if needed, so "Wednesday" is no longer printed as "Wednesda". Hindi day names checked too.
- Markdown Preview: *italic*, _italic_ and `code` now show as italic and code, headings are bigger than body text, and links open in a new tab (only web and mail links; anything else stays plain text). Markdown to PDF still prints links as words with the address in brackets.
- Colour Palette: accepts a colour typed without # ("ff0000"), short ("#f00") or as rgb(255, 0, 0). The colour box and the CSS always use a proper #hex. Your own colour now stays exactly as typed in its palettes (#1d4ed8 no longer shows as #1d4fd7).
- Invoice Maker: after any change to the form, the old "Your file is ready / Download" disappears, so an old invoice cannot be downloaded by mistake (same for all document makers). Amounts like "50,000" and "5,00,000" are read correctly; a box that is not a number shows a message instead of quietly becoming 0.
- Word Counter: "3.5", "Dr.", "Rs.", "e.g." and initials such as "R. K." no longer count as the end of a sentence. "Letters" is now called "Characters", because it counts spaces and punctuation too.
- GST Calculator: rate buttons are now 5%, 18% and 40%, the main rates since 22 September 2025; 12% and 28% were removed for most goods. Any other rate (0%, 0.25%, 3%) can still be typed. Source checked: Press Information Bureau (Ministry of Finance), 3 Sept 2025, "Recommendations of the 56th Meeting of the GST Council" (https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163555): two rates, 18% standard and 5% merit, and a special 40% rate for a few goods, from 22 September 2025.
- All calculators and the invoice: number boxes accept "5,00,000", "50,000", "1,25,000.75", spaces and ₹. Anything else gets a clear message.
- Result figures on EMI, SIP, compound and simple interest, FD/RD and other calculators no longer break in the middle of a number on phones. Long figures get a smaller font.
- Typing mistakes now show "Please check what you typed" instead of "Something went wrong", which stays for real failures. SIP, compound interest, simple interest, FD/RD, EMI and GST now say which box is wrong (for example "Interest per year (%) cannot be less than 0").
- Honest limits: checked by tests, the build and PDF renders only, not in a real browser or on a phone. The figure-fitting CSS was checked by reasoning for 320px to 500px screens, not on a device. Markdown to PDF still draws inline code in the normal font (there is no monospace font in the PDF font set). Hindi not checked by a native speaker.

## Type your own colour (hex or rgba)
- New shared colour chooser (src/shared/ui/ColourInput.jsx) with a reader for typed colours (src/shared/lib/parseColour.js): #RGB, #RGBA, #RRGGBB, #RRGGBBAA (with or without #), rgb() and rgba() (see-through as 0 to 1 or a percent), spaces and any case, and common names like white or light blue. A colour swatch fills the text box with hex; a wrong colour shows a short message and is not used; a small preview shows see-through colours on a checker pattern.
- PDF Background Colour: new "Custom colour" choice next to the ready colours. The see-through number is used as the colour's opacity in the PDF. The typed colour is remembered on this device.
- Photo Collage Maker: "Custom colour" background. The collage is a JPG, so a see-through colour is mixed with white.
- Remove Picture Background: besides tapping the picture, you can type the colour to remove (hex or rgb). See-through is ignored there, and the page says so.
- Black and White Image, Border (border colour) and Text to Image (background colour, text colour chosen for you): "Custom colour" too.
- Left as they are: Add Text to Image, Stamp PDF and QR Code Generator (text or code colours, not backgrounds; a custom QR colour can make the code hard to scan), Certificate and Name Plate (ready styles only), Passport Photo Sheet, Barcode Maker, Rotate, Crop and GIF Maker (no colour choice today, white is fixed).
- Not checked in a real browser (no browser was available): checked by tests (colour reader, chooser, PDF background task, text colour choice) and the build only. Hindi not checked by a native speaker.

## Easier to find tools
- Search: a tool shows when any useful word matches, best match first, in one ranked list. Words in the tool name count more. Everyday words work ("reduce", "shrink", "size", "KB" find Compress; "combine" finds Merge; "photo" finds image tools; a few Hindi words too, in src/shared/lib/searchSynonyms.js). "PDF" alone does not keep a tool when better words were typed. On the Hindi site the English tool words are searched too.
- Home page: a row of group buttons with counts under Popular tools (plain #group links; they open the group). On phones the row scrolls sideways inside itself.
- Home page only: Fill & Sign is shown inside "Edit and sign", PDF to Image inside "Convert to and from PDF", Compress inside "Organize and compress" (11 groups instead of 14). Group pages (/tools/...), addresses, sitemap and breadcrumbs keep the 14 real groups.
- Home page ends with a short "About this site" text and 6 popular guides with a "See all guides" link.
- Tool pages: a question is not repeated when it is already a heading in the text above (Compress PDF had it twice; the Hindi question was changed to match its heading). Every guide for a tool is listed, not only the first.
- Guides page: guides sit under headings (Compress, Organize, Edit and sign, Convert and scan, Image tools, Documents, calculators and typing).
- Home headline wraps evenly on wide screens; the menu's "All tools" goes to the tool list.
- Not checked in a real browser (no browser was available): checked by tests (searching, grouping, questions, prerender) and the build only. Hindi not checked by a native speaker.

## About page wording
- The "Who we are" section of the About page (English and Hindi) now reads as an independent website based in India, with the site email. No personal name, and no claim of a company. Hindi not checked by a native speaker.

## Content pass 6: every tool page now has four text blocks
- Third and fourth text block (English and Hindi) for the last 69 tool pages, so no tool page is left with the short two-block text. Each block was written from the tool's own code, with real uses, what to check and honest limits.
- The first question on 40 tools that take no file no longer asks "Is my file uploaded?". It now asks something a user of that tool would ask.
- Fixed six old lines that did not match the tools: Long Image to PDF page size, Markdown to PDF preview, Text Line Tools sorting, the form filler's name, the EMI table (by year, not month) and the resume maker's save option.
- Honest limits: Hindi not checked by a native speaker. Checked by tests and build only.

## About page says who runs the site
- The "Who runs it" section of the About page (English and Hindi) now says the site is made by one software developer in India (no name, by the owner's choice), and gives the site email. AdSense reviewers look for a real person or business behind a site.
- Checked: sitemap already lists guides, the guides index and the About, Privacy, Terms, Contact, Help and Licences pages (414 addresses). Hindi not checked by a native speaker.

## Content pass 5: longer text on 12 more page tools
- Third and fourth text block (English and Hindi) added to Background Colour, Booklet, Highlight Words, Find and Replace, Add QR Code, Attach Files, Extract Attachments, Split by Bookmarks, Check PDF, Invert, Halve and Poster. About 68 tools still have the short two-block text. Hindi not checked by a native speaker.

## Content pass 4: longer text on 12 page tools
- Added a third and fourth text block (English and Hindi) to Reverse, Duplicate, Split by Size, Pages per Sheet, Resize, Header and Footer, Bookmarks, Compare, Grayscale, Remove Blank, Margins and Borders, Stamp. About 80 tools still have the short two-block text.
- Honest limit: Hindi not checked by a native speaker. Checked by tests and build only.
## Content pass 3: AdSense research fixes
- Tool pages can now show a fourth and fifth text block. Added them (English and Hindi) to eight main tools: Merge, Split, Compress, JPG to PDF, Sign, Rotate, PDF to JPG, Form Filler.
- The 'for guidance only, not financial advice' note now shows on SIP, compound, GST, FD/RD and simple interest calculators too (EMI had it already).
- Honest limit: most tool pages are still about 300 to 500 words; reports from other sites suggest 800. Hindi not checked by a native speaker.

## Content pass 2: 5 more long guides
- Clear phone scans, PDF or JPG, resume PDF, sending large PDFs, how loan EMI is calculated (worked example checked against the formula). English and Hindi. Hindi not checked by a native speaker.

## Content pass: 5 long guides (AdSense low-value-content fix)
- Five in-depth guides in English and Hindi (about 700 words each): portal uploads, protecting private details, how PDF compression works, combining documents for a visa or loan, and whether online PDF tools are safe. Guide pages can now show extra headed sections; prerender includes them.
- Honest limits: this is our best guess at why AdSense said no (low-value content); Google gave no reason. Hindi was not checked by a native speaker. Checked by tests and build only.
## Growth pass 10: more India calculators
- New tools GST Calculator (add or remove GST, CGST/SGST split), FD and RD Calculator (interest added every 3 months) and Simple Interest Calculator, English and Hindi, with steps, questions, three written sections and share pictures.
- Honest limits: GST rate is typed by the user (the page does not know the item's real rate). FD/RD ignore tax, early-exit penalty and senior-citizen rates; banks may count days differently. Checked in Chrome only at 360px.
- Research note: password generator, invoice generator, EMI, PDF compare, table-to-CSV and a colour-based background remover already exist, so they were not rebuilt.
## Growth pass 9: India calculators
- New tools CGPA to Percentage (CBSE x 9.5, plain x 10, Mumbai University), SIP Calculator and Compound Interest Calculator, English and Hindi, each with its own address, steps, questions and three written sections.
- Also added the share pictures for the two OCR tools, which were missing.
- Honest limits: CGPA rules differ by board and university, so the page says to use the official rule for forms. SIP assumes a fixed return and is not financial advice. Checked in Chrome only.

## Growth pass 8: OCR (text from pictures)
- New tools Image to Text and Scanned PDF to Text. They read English, Hindi or both, show the text to copy and offer a .txt download. All work happens in the browser; the reading program and language files are hosted on our own site under /ocr (about 16 MB, loaded only when the tool is used).
- PDF input reads the first 30 pages (config.limits.maxOcrPages).
- Security rule widened by one word: script-src now has 'wasm-unsafe-eval' so WebAssembly can run.
- Updated the older texts that said OCR is not offered (PDF to Text, Help, CLAUDE.md, roadmap).
- Not tested yet: Firefox, Safari, phones. Accuracy on Hindi is lower than English.

## Growth pass 7: easier start and next steps
- After comparing the live Merge PDF pages of iLovePDF, Smallpdf and PDF24 with ours: all three have one big filled "choose files" button as the focus. Ours was a small outline button. It is now a large filled button.
- On phones and tablets the "Drop your files here" line is hidden (nobody drags files on a phone); the button and the privacy line stay.
- The "Add to favourites" button is now a small star next to the title, so the file box starts higher.
- After a file is ready, 3 links show what people often do next (Compress PDF first, then tools of the same group).
- Checked at 320, 390 and 1440 px in Chrome only; no sideways scroll. Not checked in other browsers.

## Growth pass 6: format pages
- New pages PNG to PDF, JPEG to PDF, WebP to PDF and HEIC to PDF (own address, title, steps, questions and three written sections, English and Hindi). They use the same screen as JPG to PDF. Reason: people search for each file type by name.
- Also added the share pictures that were missing for 8 older tools (Invert, Halve, Poster, Assemble, Make Fillable, PDF Layer and others).
- HEIC still only works in browsers that can open HEIC (mainly Safari); the page says so.

## Growth pass 5: Google Analytics
- Google Analytics 4 (id in config.analytics) is added to every built page by scripts/analyticsSetup.js, with the security rules widened for it only. EEA, UK and Swiss visitors start with analytics cookies off. Privacy page updated in English and Hindi.
- Not tested: real data arriving in Google Analytics (needs the live site), and whether the consent default is enough for every EU rule; ask a lawyer.

## Growth pass 4: longer text on the 14 tool group pages
- Each group page (Organize, Edit, Sign, Convert to PDF, and so on) now has two written sections, English and Hindi, in the page and in the built plain-HTML page. Reason: Search Console showed many of these pages as "Crawled, not indexed" because they were mostly lists of links.
- New: src/shared/i18n/hubAboutEn.js, hubAboutHi.js and a test. Hindi wording needs a native speaker's check.

## Growth pass 3: size guides link to each other
- Each size guide now lists the other guides for the same tool ("Other size guides"), in the page and in the built plain-HTML page, English and Hindi. Helps visitors and gives search engines a clear group.

## Growth pass 2: search wording
- From Search Console (28 days): "compress pdf to 200kb" and similar get many views and no clicks. The 200 KB guide and tool page already existed, so only the descriptions were reworded ("reduce PDF size to 200 KB", "PDF compressor"). Split PDF title now also says "PDF cutter" (people search that). Position data was not seen, so the cause (low ranking vs weak snippet) is a guess.

## Growth pass 1: exact-size guides
- 7 new guides (English and Hindi, 29 guides in all): PDF to 50 KB, 100 KB, 500 KB, 1 MB and photo to 20 KB, 100 KB, 200 KB. They aim at "compress to N KB" searches. Each has its own steps, tips and text, and links to the Compress PDF to Size or Image to Exact Size tool.
- New: guideSizeList.js, guideSizeEn.js, guideSizeHi.js. They are merged into the existing guide lists, so the guides index, sitemap and prerender pick them up.
- Not tested: real search ranking, Hindi wording (needs a native speaker), phones other than Chrome.

## AdSense content pass 3: the last 93 tool pages
- Every tool page now has written text (aboutEn3.js, aboutHi3.js, built from the rows files by buildAbout.js): two short sections for the 93 smaller tools. A check of the built pages shows every tool page has at least about 970 characters of readable text. English and Hindi.
- Still short on purpose or by nature: Contact, and the category pages (about 400 to 550 characters). Hindi text unchecked by a native speaker.
## AdSense content pass 2: 25 more tools and all 22 guides
- 25 more tool pages got the three-section text (aboutEn2.js, aboutHi2.js). Every guide got a "more help" section with two paragraphs (guideMoreEn.js, guideMoreHi.js). English and Hindi. The text is also in the plain HTML made at build.
- Still thin: about 90 smaller tool pages, the category pages and the Hindi text is unchecked by a native speaker.
## AdSense content pass 1: longer text on 16 tool pages
- Why: a check of the live site showed most tool pages had only about 500 characters of text, which AdSense can call "low value". 16 main tools now have three written sections each (about 190 words): what it does, tips, limits and privacy. English and Hindi.
- New: ToolAbout.jsx, aboutEn.js, aboutHi.js. The plain-HTML pages made at build (scripts/seoPages.js) include the text too, so crawlers that do not run scripts see it.
- Still thin: about 115 other tool pages and the 22 guides (guides are only about 100 words each). Hindi text needs a native reader.
## Step (r): Make PDF Fillable
- New tool: place text boxes, tick boxes and drop-down lists on pages and save a PDF with real fill-in fields (pdf-lib, no new library). Reuses the page editor with a new "field" item.
- Limits: field names and list words use plain English letters only; fields on turned pages not checked in real viewers; not tried in Firefox, Safari or on phones.
## Step (q): five tools from the pdf24 comparison
- New: Invert PDF Colors, Halve PDF Pages, Print PDF as Poster, PDF Overlay (on top or behind), Assemble PDF (choose pages from each file). All browser-only, no new library.
- Limits: Invert makes pages into pictures (text not selectable). Overlay "behind" loses links and form boxes. Poster sheets do not overlap. Only tested in unit tests so far, not in Firefox, Safari or on phones.
## Step (p): audio and video
- Audio trimmer (cuts a part, saves WAV; own WAV writer), voice recorder, screen recorder (browser MediaRecorder). New group "Audio and video".
- No big libraries: no MP3 or video converting or trimming (needs ffmpeg or lame, which are heavy and have tricky licences).
- Permissions-Policy now allows microphone and screen capture for this site only. CSP got media-src blob: (needed for previews).
- Video frame grabber now fully tested (seeking works). Screen recorder does not work on most phones; the page says so.
## Step (o): document makers
- New group "Make a document": invoice (plain tax percent, no GST advice), resume, letters (leave, resignation, complaint; English or Hindi), visiting cards, certificate, name plate, calendar (year or month, English or Hindi), timetable. Hindi typing (English letters to Hindi) added to the text group.
- The GST calculator was removed at the owner's request (page, texts, SEO, notice). The invoice keeps only a plain "tax rate" field.
- The rupee sign now uses the Hindi font (the English font lacks it).
- ID card maker left out on purpose. Calendar shows no holidays (dates differ by place).
## Step (n): calculators
- New group "Calculators" (6 tools after the GST calculator was removed at the owner's request): age, date calculator, EMI, percentage, unit converter, number to words in rupees (English and Hindi).
- Dates are worked on as plain text (no time zone problems). Bigha is left out of the unit converter on purpose (it differs by state).
- Notes under EMI ("for guidance only") and number to words ("check before writing on a cheque").
- EMI checked against a known loan (10 lakh, 9%, 10 years = 12,667.58).
## Step (m): text and data tools
- New group "Text and data tools" (13 tools, no file needed): JSON formatter, CSV/JSON converter, text compare, find and replace, line tools, lorem ipsum, password maker, Base64/URL, Markdown preview, text to speech, word counter, case converter, QR code maker.
- New tool type "none" in the catalog for tools that take typed text instead of a file. Styles in src/styles/text.css. Colours for the next groups (calculators, documents, media) are added.
- QR codes checked by reading them back with jsQR. Text to speech depends on the voices on the device (not testable here).
## Step (l): more image tools
- Crop, hide parts (blocks or black), remove a plain background, add text or watermark (Hindi works), collage, GIF maker (own encoder, 256 colours), video frame grabber (new "video" file type).
- Picture styles moved to src/styles/images.css.
- Checked in Chrome only. The video grabber could not be fully tested here (the test browser refuses local video links), so test it by hand with a real MP4 or WebM. Seeking with the +/- buttons is also unchecked.
## Step (k): Office basics
- Word, Excel and PowerPoint to PDF (text only), PDF to Word, Excel and PowerPoint (rough, text only).
- The zip reader moved to shared/lib/zipRead.js and now works in older browsers too (pako).
- Checked with LibreOffice and python-docx/openpyxl/python-pptx. NOT checked with Microsoft Office itself.

## Step (j): extra PDF tools
- 16 new tools: compress to size, remove blank pages, grayscale, margins and borders, background colour, stamp, booklet, repair, QR on pages, highlight words, find and replace, attach and extract files, split by bookmarks or blank pages, passport photo sheet, check PDF.
- Legal: Licences page and licences.txt, responsible-use notes on tools, Terms section 6, docs/10-legal.md.

## Step (i): site polish
- Dark mode (follows the device, with a switch). Install as an app and work offline (service worker written at build time).
- The site remembers recent options on this device only; a footer button forgets them.
- Drag to reorder pages and files (arrow buttons stay for keyboard). Zoom bar in the page editors.
- Limits: Firefox desktop cannot install the site as an app; iPhone uses Add to Home Screen. Zoom only scales the editor view.

## Step (h): more converts
- Markdown to PDF, long image to PDF, PDF to HTML, PDF to Markdown, text to image (new group Image tools).
- Pictures: WebP now works everywhere; HEIC only where the browser opens it (Safari).

## Step (g): 11 more PDF tools
- Reverse, duplicate, split by size, PDF info, header and footer, bookmarks, pages per sheet, resize to A4/Letter, compare, extract images, PDF to text.
- New group "Check and extract". Site name is now PDF Shortener (set in src/config.js only).

## Design port, part 2
- Language switch is now a two-part EN | हिन्दी control.
- Annotate, Edit, Sign and Redact editors sit in a card with a page strip (thumbnails), tool chips and a dotted stage.
- Not built from the design: zoom bar, drag-to-reorder, millimetre crop boxes (they would change how tools work).

## Design port
- New look from the ClearPDF design: colours, self-hosted fonts, icons, header with menu, dark footer, new home, tool page, info pages, contact form and 404.
- Added a Start over button after a download. Tools work as before.

## Step A - base
- Base layout, home page with 8-tool grid, tool page shell (steps, questions, working area).
- Shared pieces: drop-zone, file list, progress bar, download button, messages, ad slot (off).
- English and Hindi text with a key-match test.
- Security headers and redirects files.

## Step B - tools 1-4
- Merge PDF, Split PDF (page range, or every page as a zip), Rotate and reorder pages (page pictures), Delete pages.
- Shared: page-building helper, page-range reader, own small zip maker, loading/progress/error job hook, text box and choice group, page picture.
- Tools load only when opened. pdf.js (legacy build) loads only for the page-picture tools.
- Damaged and password-protected PDFs show plain messages.
- Build target widened for older browsers; focus ring has a fallback for older Safari.

## Step C - tools 5-8
- Image to PDF (JPG, PNG; phone photos stored sideways are turned upright; page size "same as photo" or A4).
- PDF to image (PNG or JPG, all pages in one zip; very large pages are scaled to stay inside browser limits).
- Watermark and page numbers (slanted text mark, page numbers bottom middle or right; works on turned pages; English letters, numbers and simple signs only).
- Compress (re-saves the file and shrinks big JPG pictures; shows the before and after size; says so when it cannot get smaller).
- Fixed: closing pdf.js documents used a call that does not exist in this version.

## Step D - SEO, text pages, deploy
- Each page has its own title, description, canonical address and social tags (English and Hindi in the browser tab).
- Prerendered HTML for all 12 pages plus 404.html; sitemap.xml and robots.txt made at build time.
- Privacy, Terms and Contact pages with footer links.
- `config.js` now has `siteUrl` and `contactEmail` (placeholders to change before launch).
- Deploy guide for Cloudflare Pages; `.node-version`; cache header for built files.

## Brief v2, step (a) - base, catalog, worker
- One tool catalog (`shared/lib/toolCatalog.js`) with categories; feeds home, tool pages, search, sitemap and prerender.
- Home: tools grouped by category, search box with clear button and spoken result count, "no result" message.
- Web Worker runner for pdf-lib jobs (merge, split, rotate/delete pages, JPG to PDF, watermark, compress) with progress and a page-only fallback.
- Tools renamed to the new list: JPG to PDF (`/jpg-to-pdf`), PDF to JPG (`/pdf-to-jpg`), PDF to PNG (`/pdf-to-png`).
- Removed the old roadmap file; the tools list is now `docs/03-tools.md`.
- Fixed while testing: handing a picture to the page for shrinking could empty the PDF's own data; call-backs now always copy.

## Brief v2, step (b) - Organize
- Rotate PDF (turn one page or all pages), Extract PDF Pages (tick pages or type numbers), Organize PDF (reorder, turn and remove in one place).
- Delete pages can also pick pages by typing numbers.
- Shared page-editing pieces in `features/tools/pageEditor/` (edit plans, page grids, selection tools).

## Brief v2, step (c) - Convert to PDF
- TXT to PDF, CSV to PDF, HTML to PDF (simple pages) and ZIP to PDF. TXT, CSV and HTML also accept pasted text.
- English and Hindi text in the PDFs: Noto Sans fonts (Latin and Hindi, normal and bold) are fetched only when one of these tools runs, and only the letters used are saved into the PDF.
- Shared pieces: font book, text wrapping, page writer, table drawing, CSV reader, text decoder (UTF-8, UTF-16 and old Windows text).
- HTML is read in an inert page, only an allow-list of plain content is kept (headings, paragraphs, lists, tables, bold). Scripts, styles, frames, forms, pictures and links are dropped and nothing is loaded.
- ZIP: own reader on the browser's built-in unzip, with limits on number of files, size and unpacked size.

## Brief v2, step (d1) - Number Pages, Crop, Watermark, Flatten
- Number Pages: top or bottom, left, middle or right; "1" or "1 / 10"; start number; skip the first page.
- Crop PDF: page 1 preview with shaded cut parts and four sliders; same share cut from every page; works on turned pages. Cut parts are hidden, not erased (the page says so).
- Watermark PDF now takes English and Hindi words (page numbers moved to their own tool).
- Flatten PDF: form fields only (text stays selectable) or everything (pages become pictures, 150 dpi, up to 100 pages).
- Fixed: pdf-lib left dead pointers to removed form fields after flattening; we remove them.

## Brief v2, step (d2) - Redact, Reader, Annotator, Form Filler, Edit PDF, Sign
- One shared page editor (`features/tools/overlay/`): page picture with an SVG layer, pen, highlighter, black box, rectangle, oval, line, text (English and Hindi), pictures; move, resize, nudge with buttons, delete, undo. Works on turned pages.
- Annotate and Edit PDF add things on top of pages. Edit PDF cannot change the original text and says so.
- Sign PDF: draw, type or upload a signature, place it, move it, resize it. It is a picture of a signature, not a certified digital signature.
- Redact PDF: pages with black boxes are redrawn as pictures with the boxes painted in, so the hidden text is truly gone (those pages lose text search). Other pages are kept as they are.
- PDF Reader: page by page with zoom (pages are pictures, so no text copy).
- Form Filler: text, tick boxes, drop-downs, radio buttons; optional lock after filling. English letters only (pdf-lib limit); forms without fields get a clear message.

## Brief v2, step (e) - Compress and Scanner
- Compress PDF: new "Strongest" choice that turns pages into small pictures (much smaller, text can no longer be selected). The two normal choices only shrink JPG pictures.
- PDF Scanner: take a photo (phone camera through the file chooser) or choose photos; turn left or right and cut the edges of each page; black and white, grey or colour look; A4 or photo-size pages; reorder and remove pages.

## Search and sharing step
- Hindi pages have their own addresses: /hi, /hi/merge-pdf and so on. Both languages are prerendered, with canonical links, hreflang (en, hi, x-default), Open Graph and Twitter cards, and a share picture for every tool.
- Structured data (JSON-LD) only where the page shows the same content: WebApplication, HowTo, FAQPage and BreadcrumbList on tools; Organization and WebSite on home; Article, HowTo and BreadcrumbList on guides. No ratings or reviews.
- 16 how-to guides in English and Hindi (/guides), 14 group pages (/tools/<name>), "Related tools" on each tool page, link to the guide when there is one.
- Share line (Share button where the phone supports it, Copy link) on guides and after a download. Nothing is tracked.
- Sitemap lists every page in both languages with language links. robots.txt unchanged.
- Speed: Hindi text loads only when needed (main file 185 KB to 135 KB gzip); the empty box where a tool loads now keeps its height (layout shift 0.26 to 0.02). Lighthouse on a local copy (phone settings): accessibility 100, best practices 100, SEO 100, performance 84 to 85.
- docs/11-seo-growth.md has the launch checklist.

## Queued tools, batch 1 (PDF tools)
- Scan Pack (A4, Letter or fit; four margins), Signature from a Photo (paper made see-through, optional black or blue ink, PNG), Date, Time and Name Stamp (English and Hindi), PDF Table to CSV (rough, text PDFs only), PDF Metadata Cleaner, and Hindi or Roman digits in Number Pages.

## Queued tools, batch 2 (text and calculators)
- BMI calculator, time zone converter (browser clock data, no internet), currency converter (you type the rate), hash and checksum tool (SHA-1/256/384/512, no MD5), saved details (kept only on this device), resume checker (plain rules, no AI), typing speed test (English and Hindi).

## Queued tools, batch 3
- Barcode maker (Code 128 and EAN-13, checked with a second decoder), QR reader from a photo (jsQR), colour palette and gradient maker, CSS minifier, regex tester (runs in a worker, stopped after 2 seconds).

## Site items (list M)
- Home page rows "Your favourites" and "Used lately" (star button on each tool page), stored on the device and removed by Forget my settings.
- Press / on the home page to search; paste a copied file with Ctrl+V or Cmd+V on tool pages.
- Help page (/help) in English and Hindi. The 16 guides were already in Hindi.

## Copy polish
- Home headline, subtitle, footer line, app description, privacy and terms descriptions now say PDFs, photos and documents (not PDF only). Group jump buttons on the home page. Share pictures redrawn.

## SEO pass 2
- Text pages (Privacy, Terms, Contact, Help, Licences) have descriptive search titles instead of one-word titles.
- Tool pages show and mark up Home > Group > Tool breadcrumbs. Group pages list their tools as structured data (ItemList).
- Home group headings link to the group pages, and the footer links to all 14 group pages, so every tool is reachable in two clicks from every page.
- Share tags now include picture size and description text.

## Privacy and Terms for AdSense
- Privacy now has 10 sections (files, device storage, host, analytics, adverts and cookies, ad choices, Europe/UK consent, children, emails, changes) and Terms has 9 (adds adverts, our work and open-source, not professional advice). English and Hindi. Written fresh, not copied from any other site.
- New docs/12-adsense.md: AdSense checklist and the security-rule changes needed when ads go live. Ads stay off.

## About page
- New /about page (English and Hindi), linked in the footer, in the sitemap (now 332 addresses). Written honestly: what the site is, how it works, its limits, how to reach us. It does not name a person; add one if you want.

## AdSense setup (dormant) and 6 more guides
- Ads stay off. config.ads now has publisherId and slots. scripts/adsSetup.js writes ads.txt and widens the security rules only when ads are on. src/shared/lib/adScript.js loads Google's script only when allowed. AdSlot shows one footer advert when set up.
- 6 new guides (22 in all), English and Hindi: hide private details (redact), scan with a phone, shrink a PDF for email, resize a photo for forms, work out a loan EMI, save only some pages.

## Privacy page, round 2
- Privacy now has 13 sections. New or fuller: schools and children, how long we keep things (we keep no files; emails deleted after about 12 months), data in other countries, your rights and a privacy contact (reply within 30 days). Written fresh.

## Honest limits on four tool pages
- Currency Converter, Resume Checker, PDF Table to CSV and Date/Name Stamp now show a short note saying what they do not do (typed rate, rules not AI, rough and text-only, plain not certified).

## AdSense site check
- Publisher ID is in config. Every page now carries a google-adsense-account meta label (a plain label, no ad code, no cookies) so Google can verify ownership. Ads stay off.
- Also added Google's own site-check script to every page head (as asked), plus ads.txt and the security-rule change, because a publisher id is now set. Ads still show nowhere.
- Footer page links (About, Privacy, Terms, Contact...) are now also in the plain page HTML, so crawlers that do not run scripts, like the AdSense check, can find the Privacy page.
- Re-linked the Cloudflare project to GitHub (done by the owner); this note triggers a fresh deploy from the newest code.

## Security additions
- Added HSTS (1 year, no subdomains, no preload), Cross-Origin-Resource-Policy on /assets, and .well-known/security.txt (expires 2027-11-12: renew it each year).

## Search visibility
- Every tool page now has a Share / Copy link line near the bottom (the Share button shows only on browsers that support it, mostly phones).
- config.seo has empty slots for the Google and Bing ownership codes; they add the meta tag to every page once filled.
