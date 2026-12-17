# 07 - Master list (everything asked for)

One list of every tool and feature the owner asked for after the first 25 tools.
Status: `[x]` done and pushed, `[ ]` to do, `[-]` skipped (reason given). Tick items off when a step is pushed.
Every item must work fully in the browser, with no server and no upload.

## Left out on purpose (never to be built here)
- [x] OCR (Image to Text and Scanned PDF to Text, English and Hindi): built with tesseract.js, files hosted on our own site. Accuracy is lower than paid cloud OCR.
- [-] Password lock and unlock for PDFs: ruled out earlier.
- [-] Certified digital signatures: need a server and a trusted authority.
- [-] AI background removal: needs an AI model. Only a simple colour-based remover may be built (weak, stated on its page).
- [-] Request signatures, Share PDF, PDF/A (full), all AI tools, Translate: need a server or AI.
- [-] Word, Excel, PowerPoint exact conversion (either direction): only rough, text-only versions are listed below.

## A. More PDF tools (step 1)
- [x] Reverse pages
- [x] Duplicate pages
- [x] Split by size
- [x] PDF info: add or edit title, author and other info
- [x] Add headers and footers
- [x] Bookmarks (table of contents)
- [x] Pages per sheet (2 or 4 per page) for printing
- [x] Resize pages to A4 or Letter
- [x] Compare two PDFs (text compare, page by page; no picture compare)
- [x] Extract all images from a PDF
- [x] PDF to text (also covers "extract text")

## B. More converts (step 2)
- [x] Markdown to PDF
- [x] Image to PDF for WebP
- [x] Image to PDF for HEIC (only in browsers that can open HEIC, such as Safari)
- [x] PDF to HTML / Markdown
- [x] Text to image, long image to PDF

## C. Site polish (step 3)
- [x] Install as an app, works offline
- [x] Dark mode
- [x] Remember recent settings (watermark text and similar; never files)
- [x] Drag to reorder pages
- [x] Zoom bar in the page editor (Annotate, Edit, Sign, Redact)

## D. Extra PDF tools
- [x] Compress PDF to a target size (for example under 200 KB)
- [x] Passport / ID photo sheet maker
- [x] Remove blank pages
- [x] Split by bookmarks or by blank page
- [x] Booklet printing
- [x] Grayscale or black and white PDF
- [x] Page borders, margins, blank page insert
- [x] Background colour and stamps (Approved, Draft). Picture backgrounds were not built.
- [x] QR code on pages (barcodes not built)
- [x] Attach files to a PDF, extract attachments
- [x] Highlight search results
- [x] Basic repair
- [x] PDF info viewer (size, pages, fonts, version)
- [-] Fast web view (linearize), basic PDF/A (not possible to do honestly in the browser: no safe linearizer, and real PDF/A needs checking tools)
- [x] Find and replace words (hide and retype overlay)

## E. Office files (basic only, limits stated on each page)
- [x] DOCX to PDF (plain text, headings, lists)
- [x] XLSX to PDF (cell values as a table)
- [x] PPTX to PDF (text of each slide)
- [x] PDF to Word (rough, text only)
- [x] PDF to Excel (rough, text only)
- [x] PDF to PowerPoint (rough, text only)

## F. Image tools
- [x] Resize
- [x] Compress
- [x] Crop
- [x] Rotate
- [x] Convert PNG / JPG / WebP
- [x] Image to a target size (for example 50 KB)
- [x] Remove EXIF data
- [x] Background remover (colour-based, weak)
- [x] Add text or watermark
- [x] Blur or hide parts
- [x] Collage / combine images
- [x] Black and white, or add a border
- [x] GIF maker, video frame grabber
- [x] Favicon maker, image to Base64 (both built)
- [x] Colour picker from an image

## G. Text and data tools
- [x] JSON formatter
- [x] CSV to JSON, JSON to CSV
- [x] Text diff (compare two texts)
- [x] Find and replace, remove duplicate lines, sort lines
- [x] Lorem ipsum, password generator
- [x] Base64 and URL encode / decode
- [x] Markdown preview
- [x] Text to speech (browser voice)
- [x] Word counter
- [x] Case converter
- [x] QR code maker

## H. Calculators
- [x] Age
- [x] Date difference
- [x] EMI / loan
- [-] GST calculator: removed by the owner's choice.
- [x] Income tax calculator, old vs new regime (slabs, rebate with marginal relief, surcharge, cess, old regime deductions, senior slabs)
- [x] Percentage
- [x] Unit converter
- [x] Number to words (rupees)

## I. Document makers (download a PDF)
- [x] Invoice / bill maker
- [x] Resume maker
- [x] Letter and application templates (English and Hindi)
- [x] Visiting card maker (ID card left out on purpose: it could be used to make a fake ID)
- [x] Name plate and certificate maker
- [x] Timetable / calendar maker
- [x] Hindi typing (English letters to Devanagari)
- [x] Rent receipt generator (monthly receipts for HRA, rent change, landlord PAN, revenue stamp box for cash above ₹5,000)
- [x] Marriage biodata maker (personal, family and contact details, optional photo, English or Hindi labels, one A4 page)

## J. Audio and video (small files only, limits stated)
- [x] Audio trimmer and converter (small files)
- [x] Voice recorder
- [x] Screen recorder

## K. Site ideas (suggested by Claude, not yet asked for)
Tool favourites and recent tools row, share-a-tool link, several-files queue, blog and guides, more languages
(Spanish, Arabic, Bengali, Tamil, French), keyboard shortcuts and paste-a-file, visit counts without cookies.
Not built unless the owner asks.

## L. Later tools (queued after step J)
- [x] Scan pack: merge images into a PDF with page size and margin choices
- [x] Sign with a photo of your signature (background removed by colour)
- [x] Date, time and name stamp on pages
- [x] Table extractor: PDF tables to CSV (rough, text PDFs only)
- [x] Page numbers in Hindi digits and other styles
- [x] Saved details (name, address) kept on the device, to copy into forms
- [x] Metadata cleaner for PDFs (author, device info)
- [x] Resume checker (length, fonts, simple tips, no AI)
- [x] Typing speed test, and typing practice in Hindi
- [x] Currency, time zone and BMI calculators (currency rates need the internet: only with a clear note, or fixed manual rate)
- [x] Hash / checksum tool (SHA-256 and others) to check a file was not changed
- [x] Barcode maker (Code128, EAN) and QR reader from a photo
- [x] Developer tools: colour palette and gradient maker, CSS minifier, regex tester

## M. Site items (queued after step J)
- [x] "My recent tools" row and favourites on the home page, stored on the device
- [x] Keyboard shortcuts, and paste a file from the clipboard
- [x] Help page that explains common errors in plain words
- [x] Hindi guides

## N. More languages (queued last)
- [ ] Bengali, Tamil, Marathi, Gujarati, Urdu (right-to-left), Arabic (right-to-left), Spanish
- Note: a machine translation is not good enough for a public site. Each language needs a native speaker to check it. Until then these stay partial files and fall back to English. Urdu and Arabic also need a right-to-left layout check.

## K2. Search and sharing (done)
- [x] Hindi addresses, hreflang, canonical, prerender in both languages
- [x] Structured data, Open Graph and Twitter cards, share pictures
- [x] 16 guides (English and Hindi), group pages, related tools, share line
- [x] Speed and accessibility report, docs/11-seo-growth.md

## Q. From the pdf24 comparison
- [x] Invert colours, Halve pages, Poster, PDF overlay, Assemble PDF
- [x] Make PDF fillable
- [ ] Ideas not built yet: SVG to PDF/PNG, TIFF to PDF (needs a small MIT library), PDF to SVG, Print PDF. Not possible in the browser: Word/Excel/PowerPoint conversions, PDF/A, passwords.

## Launch (not tools, matters most)
- [ ] Deploy per docs/05-deploy.md, set siteUrl and contactEmail in src/config.js, have Privacy and Terms reviewed (docs/10-legal.md), test on real phones and in Firefox and Safari.

## Easier to find tools (Dec 2026)
- [x] Smarter search: any matching word, best first, everyday words and a few Hindi words
- [x] Group buttons with counts on the home page; the three 2-tool groups shown inside bigger groups (home page only)
- [x] "About this site" and popular guides on the home page
- [x] Tool pages: no repeated question, all guides of the tool listed; guides page under headings
- [ ] Check the home page and group buttons on real phones (320 to 400 px), Safari and Firefox

## Type your own colour (Dec 2026)
- [x] Shared colour chooser: swatch plus a text box for hex or rgba, with a preview and a friendly message for a wrong colour
- [x] Custom colour in PDF Background Colour (see-through as opacity), Photo Collage, Black and White Image border and Text to Image
- [x] Remove Picture Background: type the colour to remove (see-through ignored)
- [ ] Check the colour chooser on real phones (iPhone Safari and Android Chrome colour pickers), Firefox and Samsung Internet

## AdSense content (Dec 2026)
- [x] Every tool page has four text blocks in English and Hindi, About page names the owner, Contact shows the email
- [ ] Wait for Search Console's "Crawled, currently not indexed" check to finish, then ask AdSense to review again
- [ ] Have a native speaker read the Hindi text

## Tool fixes (Dec 2026 tool test)
- [x] ZIP to PDF with stored zips, page tools file size (one copy of shared pictures and fonts), timetable day names
- [x] CSS minifier (selector spaces, quoted strings), Markdown preview (italic, code, headings, safe links), word counter sentences and "Characters" label
- [x] Colour palette (#f00, ff0000, rgb(), exact base colour), invoice (no stale download, commas)
- [x] GST rate chips 5/18/40 (from 22 Sept 2025), commas in all number boxes, figures not split on phones, calmer error heading that names the box
- [ ] Check the fixes by hand in Chrome, Firefox and Safari on a phone (320px and 500px), especially result figures and the Markdown preview
- [ ] Markdown to PDF: draw inline code in a monospace font (needs a monospace font file that covers ₹ and Hindi)

## Reach (Dec 2026)
- [x] Guides for searches people make: US passport photo 2 x 2, bank exam, NEET and SSC photo and signature sizes, PDF to 300 KB and 2 MB (English and Hindi)
- [x] www address moves to the main address; guides carry their own date in the sitemap; Hindi home page no longer downloads English until someone searches
- [ ] Add a www to main address Redirect Rule in Cloudflare (stronger than the in-page move)
- [ ] Load guide words per language, like the tool words, so the main file gets smaller again
- [ ] Exam photo presets in Image to Exact Size (pick "Bank exam photo" and get 200 x 230, under 50 KB in one step)
- [x] Rent receipt generator, item 1 of the Dec 15 reach list (rent receipts, marriage biodata, income tax old vs new, more exam photo pages, Aadhaar PDF password)
- [x] Marriage biodata maker, item 2 of the Dec 15 reach list
- [x] Income tax calculator old vs new regime (tax year 2026-27), item 3 of the Dec 15 reach list
- [x] 200 KB guide: new title and description for the searches it already shows up for, and a section on photos to a PDF under 50 or 100 KB
- [ ] Next languages: Portuguese (Brazil), then Bengali or Marathi, then Spanish and Indonesian
