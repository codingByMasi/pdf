# Tools list

The final list is 25 browser-only tools (see CLAUDE.md). The one list in code is `src/shared/lib/toolCatalog.js`. A tool only appears on the site when it is in that list and has a screen in `src/features/tools/toolRegistry.js` (a test checks both match).

Legend: built = works now. Planned steps: (b) Organize, (c) Convert and PDF to Image, (d) Edit, Sign, Flatten, (e) Compress and Scanner, (f) SEO and deploy checks.

| # | Tool | Category | Status | Folder |
|---|---|---|---|---|
| 1 | Merge PDF | Organize | built | merge |
| 2 | Split PDF | Organize | built | split |
| 3 | Rotate PDF | Organize | built | rotate |
| 4 | Delete PDF Pages | Organize | built | delete |
| 5 | Extract PDF Pages | Organize | built | extract |
| 6 | Organize PDF | Organize | built | organize |
| 7 | Number Pages | Edit | built | numberPages |
| 8 | Crop PDF | Edit | built | crop |
| 9 | Watermark PDF | Edit | built | watermark |
| 10 | Redact PDF (basic) | Edit | built | redact |
| 11 | PDF Reader | Edit | built | reader |
| 12 | PDF Annotator | Edit | built | annotate |
| 13 | PDF Form Filler | Edit | built | formFill |
| 14 | Edit PDF (add on top only) | Edit | built | editPdf |
| 15 | Sign PDF | Fill & Sign | built | sign |
| 16 | JPG to PDF (also PNG) | Convert to PDF | built | jpgToPdf |
| 17 | TXT to PDF | Convert to PDF | built | txtToPdf |
| 18 | CSV to PDF | Convert to PDF | built | csvToPdf |
| 19 | HTML to PDF (simple pages) | Convert to PDF | built | htmlToPdf |
| 20 | ZIP to PDF | Convert to PDF | built | zipToPdf |
| 21 | PDF to JPG | PDF to Image | built | pdfToJpg (uses pdfToImage) |
| 22 | PDF to PNG | PDF to Image | built | pdfToPng (uses pdfToImage) |
| 23 | Flatten PDF | Protect | built | flatten |
| 24 | Compress PDF | Compress | built (basic, plus a strongest option) | compress |
| 25 | PDF Scanner | Scan | built | scanner |

Not built, on purpose (need a server or a paid service): PDF to Word/Excel/PPT, Word/Excel/PPT to PDF, ODT/ODS/ODP/RTF/HWP/EPUB/Pages to PDF, PDF/A, AI tools, Translate, password Unlock/Protect, Request Signatures, Share PDF.

## Screens
- Home: tools grouped by category (the three 2-tool groups are shown inside bigger groups, see src/features/home/homeGroups.js), group buttons, a search box (any useful word, best match first, everyday words from src/shared/lib/searchSynonyms.js), "Your files never leave your device.", a short about text and popular guides.
- Tool page: title, working area (drop-zone, file list, options, messages, progress, download), 3-step guide, questions and answers.
- Privacy, Terms, Contact (footer links), and the 404 page.

## Known weaker points (be honest with users)
- Compress only shrinks JPG pictures; text-only PDFs barely change.
- Very large PDFs may still be slow or fail on older phones, even with the worker.

## Added later (step g)
Reverse, Duplicate, Split by size, PDF info, Header and footer, Bookmarks, Pages per sheet, Resize to A4/Letter,
Compare (words only), Extract images, PDF to text. Limits: Resize and Pages per sheet drop links and form boxes;
Compare ignores pictures and layout; PDF to text cannot read scanned PDFs. See docs/07-roadmap.md for the full list.
