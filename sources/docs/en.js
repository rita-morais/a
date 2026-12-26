/*
 * "Documents" text in English (translation of pt.js, in this folder), shown centred below the top menu
 * labels, under the GoFundMe image (sources/media/gofundme.jpg, above all the texts), when the fourth
 * label is clicked, in place of the other texts, with a preview of the report in English
 * (sources/docs/relatorio_en.pdf, translation of relatorio_pt.pdf; loaded by app.js) below it. Write the
 * text between the two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * A line that starts with an asterisk (*) is a note, shown in smaller letters (like the last line here).
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['docs/en'] = `
Medical Report
* Original Report in Portuguese
`;
