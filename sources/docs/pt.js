/*
 * "Documents" text in Portuguese, shown centred below the top menu labels, under the GoFundMe image
 * (sources/media/gofundme.jpg, above all the texts), when the fourth label (Documentos) is clicked, in
 * place of the other texts, with a preview of the report in Portuguese (sources/docs/relatorio_pt.pdf, the
 * original; loaded by app.js) below it.
 * Write the text between the two backticks (`); the line breaks are kept.
 * Do not use the backtick character (`) inside the text.
 * A line that starts with an asterisk (*) is a note, shown in smaller letters (like the last line here).
 * Translations in this folder: en.js (English), fr.js (French) and es.js (Spanish); when the text
 * changes here, change it there too. The same for the report: relatorio_en.pdf, relatorio_fr.pdf and
 * relatorio_es.pdf are translations of relatorio_pt.pdf, shown with those texts.
 *
 * This is a .js file (not .txt) because browsers block reading .txt files from a page
 * opened directly from disk (file://), but they do load .js files.
 */
window.RITA_TEXTS = window.RITA_TEXTS || {};
window.RITA_TEXTS['docs/pt'] = `
Relatório Médico
* Relatório Original em Português
`;
