// Builds the batch 3 English "about" keys (two sections per tool) from the text rows.
import { rowsEnA } from './aboutRowsEnA.js';
import { rowsEnB } from './aboutRowsEnB.js';
import { rowsEnC } from './aboutRowsEnC.js';
import { buildAbout } from './buildAbout.js';

export const aboutEn3 = buildAbout([...rowsEnA, ...rowsEnB, ...rowsEnC], 'What this tool does', 'Tips and limits');
