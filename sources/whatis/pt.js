/*
 * "What is" text in Portuguese (what a glioblastoma is), shown centred 100px below the top menu
 * labels when the second label is clicked, in place of the "who is" text (sources/whois/pt.js).
 * Write the text between the two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * Translations in this folder: en.js (English), fr.js (French) and es.js (Spanish); when the text
 * changes here, change it there too.
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['whatis/pt'] = `
O Glioblastoma é um tumor de nível 4 extremamente agressivo.
As células cancerígenas do glioblastoma crescem rapidamente e formam tumores que invadem o cérebro.
`;
