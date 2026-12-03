// Builds the batch 3 Hindi "about" keys (two sections per tool) from the text rows.
import { rowsHiA } from './aboutRowsHiA.js';
import { rowsHiB } from './aboutRowsHiB.js';
import { rowsHiC } from './aboutRowsHiC.js';
import { buildAbout } from './buildAbout.js';

export const aboutHi3 = buildAbout([...rowsHiA, ...rowsHiB, ...rowsHiC], 'यह टूल क्या करता है', 'सुझाव और सीमाएँ');
